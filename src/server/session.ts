import {randomUUID} from 'node:crypto'
import {existsSync,readFileSync,renameSync,writeFileSync} from 'node:fs'
import {begin,catalog,exchange,type Profile} from '../../poc/plan.mjs'

export function session(file:string,send:typeof fetch){
  let pending:ReturnType<typeof begin>['attempt']|undefined
  let profile:Profile
  let login:Awaited<ReturnType<typeof exchange>>|undefined
  let generation=0
  let error=''
  let confirmed=false
  function disconnect(reason=''){
    generation++
    pending=login=undefined
    confirmed=false
    error=reason
  }
  function status(){
    if(login && Date.now()>=login.expires) disconnect('expired')
    if(pending && Date.now()>=pending.expires) disconnect('expired')
    return {connected:!!login,confirmed,error,connecting:!!pending}
  }
  function connect(origin:string){
    if(status().connected) return
    disconnect()
    if(!existsSync(file)) writeFileSync(file,JSON.stringify({host:'urn:uuid:'+randomUUID()}),{mode:0o600,flag:'wx'})
    profile=JSON.parse(readFileSync(file,'utf8'))
    const flow=begin(profile,origin+'/auth/callback')
    pending=flow.attempt
    return flow.url
  }
  async function callback(params:URLSearchParams){
    if(!pending || pending.state!==params.get('state')) return false
    const attempt=pending
    pending=undefined
    const id=generation
    try{
      const result=await exchange(profile,attempt,params,send)
      if(id!==generation) return false
      writeFileSync(file+'.tmp',JSON.stringify(result.profile),{mode:0o600})
      renameSync(file+'.tmp',file)
      login=result
    }catch{
      if(id===generation) disconnect(params.has('error')?'denied':'invalid')
    }
    return true
  }
  async function confirm(blocked:boolean){
    if(!status().connected||!login||!blocked) return status()
    const id=generation
    confirmed=false
    try{
      await catalog(login.token,send)
      if(id===generation){confirmed=true;error=''}
    }catch(e){
      if(id===generation){
        const code=(e as {status?:number}).status
        if(code===401||code===403) disconnect('expired')
        else error=code===429?'quota':e instanceof TypeError||code?'offline':'model'
      }
    }
    return status()
  }
  return {status,disconnect,connect,callback,confirm}
}
