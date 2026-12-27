import {randomBytes} from 'node:crypto'
import {config} from '../src/shared/config.ts'

export function freeRouterConfigured(){
  return config.tutor.model==='openrouter/free'
}
export const sample = 'Heute ich bin müde.\nIch habe eine Termin.\nMorgen arbeite ich im Büro.'

// Profile is just { host, client, subject } — defined inline where needed

export class Notice extends Error {}

export function begin(profile, redirect) {
  // OpenRouter requires no OAuth flow; return a dummy attempt.
  return {attempt:{state:randomBytes(32).toString('base64url'),nonce:randomBytes(32).toString('base64url'),verifier:'',redirect,expires:Date.now()+300000},url:null}
}

export async function exchange(profile,attempt,params,send=fetch) {
  const key=process.env.OPENROUTER_API_KEY
  if(!key) throw new Notice('OpenRouter API key not configured.')
  if(!freeRouterConfigured()) throw new Notice('Only openrouter/free is allowed.')
  return {expires:Infinity,profile:{host:profile.host,client:profile.client,subject:'openrouter-user'},token:key}
}

export async function infer(token,content,send=fetch) {
  const model=config.tutor.model
  if(model!=='openrouter/free') throw Object.assign(new Notice('Only openrouter/free is allowed.'),{code:'model'})
  const response=await send('https://openrouter.ai/api/v1/chat/completions',{
    method:'POST',redirect:'error',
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

export async function runCheck(token,send=fetch) {
  const result=await infer(token,'Tutor an A1 German learner. Check these three sentences. For each, give the correct German and one short English explanation. Mark correct sentences OK. No Markdown.\n'+sample,send)
  return result.text
}
