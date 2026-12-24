import {config} from '../src/shared/config.ts'
import {generateKeyPairSync,sign} from 'node:crypto'
const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048})
const encode=(value:unknown)=>Buffer.from(JSON.stringify(value)).toString('base64url')
export function simulated(){
  const fake={
    nonce:'',sub:'synthetic-owner',scope:'openrouter.tokens.use.direct',exp:Date.now()/1000+300,
    models:[{visibility:'list',slug:config.tutor.model}] as {visibility:string,slug:string}[],requests:[] as string[],
    respond:async()=>new Response('',{status:429}),
    callback(url:string){
      const params=new URL(url).searchParams
      fake.nonce=params.get('nonce')!
      return params.get('redirect_uri')+'?client_id=client&code=test&state='+params.get('state')
    },
    send:async(input:Parameters<typeof fetch>[0],options?:RequestInit)=>{
      const url=String(input)
      if(url.endsWith('/jwks.json')) return Response.json({keys:[{...publicKey.export({format:'jwk'}),kid:'k'}]})
      if(url.endsWith('/token')){
        const {sub,exp,nonce,scope}=fake
        const data=encode({alg:'RS256',kid:'k'})+'.'+encode({sub,exp,nonce,iss:'https://auth.openai.com',aud:'client'})
        const id_token=data+'.'+sign('RSA-SHA256',Buffer.from(data),privateKey).toString('base64url')
        return Response.json({id_token,scope,token_type:'Bearer',access_token:'synthetic-token'})
      }
      if(url.endsWith('/models')) return Response.json({models:fake.models})
      if(!url.endsWith('/responses')) throw Error()
      fake.requests.push(String(options?.body))
      return fake.respond()
    }
  }
  return fake
}

export function completion(text='Use bin.',model:string=config.tutor.model,status='completed'){
  const response={model,status,usage:{total_tokens:42},output:[{type:'message',content:[{type:'output_text',text}]}]}
  return new Response('data: '+JSON.stringify({type:'response.completed',response})+'\n\n')
}

export function deferred(){
  let resolve!:(r:Response)=>void
  const promise=new Promise<Response>(done=>{resolve=done})
  return {resolve,promise}
}
