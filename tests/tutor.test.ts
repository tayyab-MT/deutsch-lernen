import {config} from '../src/shared/config.ts'
import {expect,test} from 'vitest'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {launch} from '../src/server/app.ts'
import {simulated} from './simulated.ts'

async function setup(){
  const fake=simulated()
  const file=join(mkdtempSync(join(tmpdir(),'tutor-')),'test.sqlite')
  const app=await launch(file,fake.send)
  const get=(url:string,cookie='')=>fetch(url,{redirect:'manual',headers:{cookie}})
  const cookie=(await get(app.link)).headers.get('set-cookie')!.split(';')[0]
  const post=(path:string,data={},origin=app.origin)=>fetch(app.origin+'/tutor/'+path,{
    method:'POST',redirect:'manual',headers:{cookie,origin},body:JSON.stringify(data)})
  const status=async()=> (await get(app.origin+'/tutor/status',cookie)).json()
  async function connect(){
    const res=await post('connect')
    expect(res.status).toBe(303)
    return fake.callback(res.headers.get('location')!)
  }
  const callback=(url:string)=>get(url,cookie)
  return {cookie,app,fake,post,status,connect,callback,file}
}

test('only one verified consent for the installed account can connect',async()=>{
  const {app,fake,post,status,connect,callback}=await setup()
  try{
    expect((await post('connect',{},'null')).status).toBe(403)
    const url=await connect()
    expect((await callback(url+'x')).status).toBe(403)
    await callback(url+'&error=access_denied')
    expect(await status()).toMatchObject({connected:false,error:'denied'})
    expect((await callback(url)).status).toBe(403)
    await callback(await connect())
    expect(await status()).toMatchObject({connected:true,confirmed:false})
    await post('disconnect')
    for(const patch of [{sub:'other'},{sub:'synthetic-owner',exp:1},{exp:Date.now()/1000+60,scope:'openid'}]){
      Object.assign(fake,patch)
      await callback(await connect())
      expect((await status()).connected).toBe(false)
    }
    expect(fake.requests).toHaveLength(0)
  }finally{await app.close()}
})

test('requires owner confirmation and exact visible model, clears confirmation on disconnect',async()=>{
  const {app,fake,post,status,connect,callback}=await setup()
  try{
    await callback(await connect())
    const confirm=async(blocked:boolean)=>(await post('confirm',{blocked})).json()
    expect((await confirm(false)).confirmed).toBe(false)
    for(const [slug,visibility] of [['other','list'],[config.tutor.model,'hide'],[config.tutor.model+'-latest','list']]){
      fake.models=[{slug,visibility}]
      expect(await confirm(true)).toMatchObject({confirmed:false,error:'model'})
    }
    fake.models=[{slug:config.tutor.model,visibility:'list'}]
    expect((await confirm(true)).confirmed).toBe(true)
    await post('disconnect')
    expect(await status()).toMatchObject({connected:false,confirmed:false})
    expect(fake.requests).toHaveLength(0)
  }finally{await app.close()}
})

import {completion,deferred} from './simulated.ts'

async function requestFixture(){
  const env=await setup()
  const {app,post}=env
  async function submit(){
    const {study,version}=await (await env.callback(app.origin+'/study')).json()
    const id=crypto.randomUUID()
    study.tutor.started++
    study.tutor.pending={intent:'question',text:'Warum?',target:null,id}
    const saved=await fetch(app.origin+'/study',{method:'POST',headers:{origin:app.origin,cookie:env.cookie},
      body:JSON.stringify({study,version})})
    expect(saved.status).toBe(204)
    return async()=> (await post('ask',{id,version:version+1})).json()
  }
  return {...env,submit}
}
test('one completed Luna response per submission, no partial or substituted answers',async()=>{
  const {app,fake,connect,callback,submit,post}=await requestFixture()
  try{
    expect(await (await submit())()).toMatchObject({error:'expired'})
    await callback(await connect())
    expect(await (await submit())()).toMatchObject({error:'guard'})
    await post('confirm',{blocked:true})
    expect(fake.requests.length).toBe(0)
    fake.respond=async()=>completion()
    const ask=await submit()
    const results=await Promise.all([ask(),ask()])
    expect(results.filter(r=>r.answer)).toHaveLength(1)
    expect(fake.requests).toHaveLength(1)
    expect(JSON.parse(fake.requests[0])).toMatchObject({model:'gpt-6-luna',reasoning:{effort:'low'},store:false})
    const partial=new Response('data: '+JSON.stringify({type:'response.completed',response:{
      model:config.tutor.model,status:'completed',output:[{type:'message',status:'incomplete',content:[{type:'output_text',text:'half'}]}]
    }})+'\n')
    for(const result of [partial,completion('bad','wrong'),completion(' '),completion('partial',undefined,'incomplete')]){
      fake.respond=async()=>result
      expect(await (await submit())()).toMatchObject({error:'invalidResponse'})
    }
  }finally{await app.close()}
})

test('quota, timeout and offline failures never auto-retry or expose provider details',async()=>{
  const {app,fake,connect,callback,submit,post}=await requestFixture()
  try{
    await callback(await connect())
    await post('confirm',{blocked:true})
    for(const error of ['quota','timeout','offline']){
      fake.respond=async()=>{
        if(error==='quota') return new Response('sensitive',{status:429})
        if(error==='timeout') throw new DOMException('sensitive','TimeoutError')
        throw new TypeError('sensitive')
      }
      expect(await (await submit())()).toEqual({error})
    }
    expect(fake.requests.length).toBe(3)
    const state=await (await callback(app.origin+'/tutor/status')).json()
    expect(state.counters).toEqual({started:3,completed:0,failed:0})
    expect(JSON.stringify(state)).not.toMatch(/Warum|synthetic/)
  }finally{await app.close()}
})

test('restoring the workspace invalidates delayed replies and consent',async()=>{
  const {app,fake,connect,callback,submit,post,cookie,status}=await requestFixture()
  try{
    await callback(await connect())
    await post('confirm',{blocked:true})
    const snapshot=await (await callback(app.origin+'/export')).json()
    const delayed=deferred()
    fake.respond=()=>delayed.promise
    const reply=(await submit())()
    await expect.poll(()=>fake.requests.length).toBe(1)
    const restore=await fetch(app.origin+'/restore',{method:'POST',headers:{origin:app.origin,cookie},
      body:JSON.stringify({version:1,snapshot})})
    delayed.resolve(completion('obsolete'))
    expect(restore.status).toBe(204)
    expect(await reply).not.toHaveProperty('answer')
    expect((await status()).connected).toBe(false)
  }finally{await app.close()}
})
