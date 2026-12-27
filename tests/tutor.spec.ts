import {test,expect} from '@playwright/test'
import {randomUUID} from 'node:crypto'
import {launch} from '../src/server/app.ts'
import {config} from '../src/shared/config.ts'
import {emptyTutor} from '../src/shared/tutor.ts'
import {emptyWriting,submitWriting} from '../src/shared/writing.ts'
import {emptyActivity} from '../src/shared/literacy.ts'
import {simulated,completion,deferred} from './simulated.ts'

const key=randomUUID()
test.beforeEach(()=>{
  const previous=process.env.OPENROUTER_API_KEY
  process.env.OPENROUTER_API_KEY=key
  restore=()=>{
    if(previous===undefined) delete process.env.OPENROUTER_API_KEY
    else process.env.OPENROUTER_API_KEY=previous
  }
})
let restore:()=>void
test.afterEach(()=>restore())

async function workspace(){
  const provider=simulated()
  const app=await launch(test.info().outputPath('study.sqlite'),provider.send)
  const {origin}=app
  const opened=await fetch(app.link,{redirect:'manual'})
  const cookie=opened.headers.get('set-cookie')!.split(';')[0]
  const post=(path:string,data={},source=origin)=>fetch(origin+path,{
    method:'POST',headers:{origin:source,cookie},body:JSON.stringify(data),redirect:'manual'
  })
  const get=(path:string)=>fetch(origin+path,{headers:{cookie}})
  const id=randomUUID()
  const study={
    day:1,last:null,sections:{},
    tutor:{...emptyTutor,started:1,pending:{id,intent:'question',target:null,text:'Warum bin?'}}
  }
  async function prepare(saved:unknown=study){
    const connected=await post('/tutor/connect')
    expect(connected.status).toBe(200)
    expect(connected.headers.get('content-type')).toContain('application/json')
    const status=await connected.json()
    expect(JSON.stringify(status).includes(key)).toBe(false)
    expect(status).toMatchObject({connected:true})
    expect((await post('/study',{version:0,study:saved})).status).toBe(204)
  }
  const ask=async()=> (await post('/tutor/ask',{version:1,id})).json()
  return {...app,provider,post,get,prepare,ask,study,id}
}

test('one saved question reaches only the configured free route',async()=>{
  const app=await workspace()
  try{
    await app.prepare()
    app.provider.respond=async()=>completion('Ich bin.')
    expect(await app.ask()).toMatchObject({answer:'Ich bin.',tokens:42})
    expect(await app.ask()).toEqual({error:'stale'})
    expect(app.provider.requests).toHaveLength(1)
    expect(config.tutor.model).toMatch(/\/free$/)
    expect(app.provider.requests[0].includes(key)).toBe(false)
    expect((await (await app.get('/export')).text()).includes(key)).toBe(false)
    expect(JSON.parse(app.provider.requests[0])).toEqual({
      model:config.tutor.model,messages:[{role:'user',content:expect.stringContaining('Warum bin?')}]
    })
  }finally{await app.close()}
})

test('connection requires a local key, launch cookie and matching origin',async()=>{
  const app=await workspace()
  try{
    delete process.env.OPENROUTER_API_KEY
    const response=await app.post('/tutor/connect')
    expect(response.status).toBe(200)
    expect(await response.json()).toMatchObject({connected:false,confirmed:false})
    process.env.OPENROUTER_API_KEY=key
    expect((await fetch(app.origin+'/tutor/connect',{method:'POST',headers:{origin:app.origin}})).status).toBe(403)
    expect((await app.post('/tutor/connect',{},'https://example.invalid')).status).toBe(403)
    expect((await (await app.get('/tutor/status')).json()).connected).toBe(false)
    expect(app.provider.requests).toHaveLength(0)
  }finally{await app.close()}
})

for(const [status,error] of [[429,'quota'],[503,'offline'],[401,'expired']] as const){
  test('HTTP '+status+' preserves independent work without automatic retry',async()=>{
    const app=await workspace()
    try{
      await app.prepare()
      app.provider.respond=async()=>new Response(null,{status})
      expect(await app.ask()).toEqual({error})
      const {study,version}=await (await app.get('/study')).json()
      expect(study.tutor.pending.id).toBe(app.id)
      study.sections.grammar={draft:'ich bin',complete:false}
      expect((await app.post('/study',{study,version})).status).toBe(204)
      if(status===401)expect((await (await app.get('/tutor/status')).json()).connected).toBe(false)
      expect(app.provider.requests).toHaveLength(1)
    }finally{await app.close()}
  })
}

test('disconnect discards a late reply and blocks further requests',async()=>{
  const app=await workspace()
  const gate=deferred()
  try{
    await app.prepare()
    app.provider.respond=()=>gate.promise
    const reply=app.ask()
    await expect.poll(()=>app.provider.requests.length).toBe(1)
    expect(await (await app.post('/tutor/disconnect')).json()).toMatchObject({connected:false})
    gate.resolve(completion('Late'))
    expect(await reply).toEqual({error:'stale'})
    expect(await app.ask()).toEqual({error:'expired'})
    expect(app.provider.requests).toHaveLength(1)
  }finally{gate.resolve(completion('Late'));await app.close()}
})

test('writing sends only the frozen submission and rejects feedback after an edit',async()=>{
  const app=await workspace()
  const gate=deferred()
  try{
    const revision=randomUUID()
    const writing=submitWriting({...emptyWriting,draft:'Ich habe eine Termin.'},revision,1)
    writing.draft='PRIVATE-DRAFT'
    const study={...app.study,writing,
      literacy:{reading:{...emptyActivity,current:'facts',notes:[
        {id:'private',revision:1,block:'profile',start:0,end:5,quote:'Hallo',text:'PRIVATE-NOTE'}
      ]}},
      tutor:{...app.study.tutor,pending:{id:app.id,intent:'writing',revision,text:'',target:null}}
    }
    await app.prepare(study)
    app.provider.respond=()=>gate.promise
    const reply=app.ask()
    await expect.poll(()=>app.provider.requests.length).toBe(1)
    expect(app.provider.requests[0]).toContain('Ich habe eine Termin.')
    expect(app.provider.requests[0]).not.toContain('PRIVATE-')
    writing.draft='Ich habe einen Termin.'
    expect((await app.post('/study',{study,version:1})).status).toBe(204)
    gate.resolve(completion(JSON.stringify({summary:'Old reply',issues:[],alternatives:[],vocabulary:[],level:null})))
    expect(await reply).toEqual({error:'stale'})
    expect((await (await app.get('/study')).json()).study.writing.draft).toBe(writing.draft)
  }finally{gate.resolve(completion('Late'));await app.close()}
})
