import {randomBytes} from 'node:crypto'
import {config,modelName,practiceName} from '../src/shared/config.ts'

const {model,reasoningEffort}=config.tutor
export const sample = 'Heute ich bin müde.\nIch habe eine Termin.\nMorgen arbeite ich im Büro.'

export type Profile = { host:string; client:string; subject:string }

export class Notice extends Error {}

export function begin(profile:Profile, redirect:string) {
  // OpenRouter requires no OAuth flow; return a dummy attempt.
  return {attempt:{state:randomBytes(32).toString('base64url'),nonce:randomBytes(32).toString('base64url'),verifier:'',redirect,expires:Date.now()+300000},url:null}
}

export async function exchange(profile:Profile,attempt:Record<string,unknown>,params:URLSearchParams,send:typeof fetch=fetch) {
  const key=process.env.OPENROUTER_API_KEY
  if(!key) throw new Notice('OpenRouter API key not configured.')
  try{
    const response=await send('https://openrouter.ai/api/v1/models',{
      headers:{Authorization:'Bearer '+key},
      signal:AbortSignal.timeout(60000)
    })
    if(!response.ok) throw Object.assign(new Notice('OpenRouter returned HTTP '+response.status+'. Check your key and limits.'),{status:response.status})
    const models=await response.json()
    if(!models.some((m:{slug:string})=>m.slug===model))
      throw new Notice(modelName+' is unavailable in your OpenRouter catalog.')
  }catch(e){
    if(e instanceof Notice) throw e
    throw Object.assign(new Notice('Could not verify OpenRouter access.'),{status:500})
  }
  return {expires:Infinity,profile:{host:profile.host,client:profile.client,subject:'openrouter-user'},token:key}
}

export async function catalog(token:string,send:typeof fetch=fetch) {
  if(!token) throw new Notice('Connect OpenRouter first.')
  const response=await send('https://openrouter.ai/api/v1/models',{
    headers:{Authorization:'Bearer '+token},
    signal:AbortSignal.timeout(60000)
  })
  if(!response.ok)
    throw Object.assign(new Notice('OpenRouter returned HTTP '+response.status+'. Check your key.'),{status:response.status})
  const models=await response.json()
  if(!models.some((m:{slug:string})=>m.slug===model))
    throw new Notice(modelName+' is unavailable in your OpenRouter catalog.')
}

export async function infer(token:string,content:string,send:typeof fetch=fetch) {
  const response=await send('https://openrouter.ai/api/v1/chat/completions',{
    method:'POST',
    headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify({model,messages:[{role:'user',content}]}),
    signal:AbortSignal.timeout(60000)
  })
  if(!response.ok) {
    const status=response.status
    await response.body?.cancel()
    throw Object.assign(new Notice('OpenRouter returned HTTP '+status+'. No retry or model switching.'),{status})
  }
  const data=await response.json()
  const text=data.choices?.[0]?.message?.content
  const tokens=data.usage?.total_tokens
  if(typeof text!=='string'||!text.trim())
    throw new Notice('Response incomplete. No retry.')
  return {text:text.trim(),tokens:Number.isSafeInteger(tokens)&&tokens>=0?tokens:undefined}
}

export async function runCheck(token:string,send:typeof fetch=fetch) {
  const result=await infer(token,'Tutor an A1 German learner. Check these three sentences. For each, give the correct German and one short English explanation. Mark correct sentences OK. No Markdown.\n'+sample,send)
  return result.text
}
