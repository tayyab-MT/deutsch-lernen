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
  return {app,fake,post,status,connect,callback,file}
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
    for(const [slug,visibility] of [['other','list'],['gpt-6.2-sol','hide'],['gpt-6.2-sol-latest','list']]){
      fake.models=[{slug,visibility}]
      expect(await confirm(true)).toMatchObject({confirmed:false,error:'model'})
    }
    fake.models=[{slug:'gpt-6.2-sol',visibility:'list'}]
    expect((await confirm(true)).confirmed).toBe(true)
    await post('disconnect')
    expect(await status()).toMatchObject({connected:false,confirmed:false})
    expect(fake.requests).toHaveLength(0)
  }finally{await app.close()}
})
