import {createHash, randomBytes, createPublicKey, verify} from 'node:crypto'
import {createInterface} from 'node:readline'
import {Readable} from 'node:stream'

const issuer = 'https://auth.openai.com'
const resource = 'https://api.openai.com/v1'
import {config,modelName,practiceName} from '../src/shared/config.ts'
const {model,reasoningEffort}=config.tutor
const scope = 'chatgpt.tokens.use.direct'
const random = () => randomBytes(32).toString('base64url')
export const sample = 'Heute ich bin müde.\nIch habe eine Termin.\nMorgen arbeite ich im Büro.'

export function begin(profile, redirect) {
  const {client,host} = profile
  const attempt = {state:random(),nonce:random(),verifier:random(),redirect,expires:Date.now()+300000}
  const params = new URLSearchParams({
    client_id:client || 'dynamic_agent_client', ext_agent_host_id:host,
    response_type:'code',redirect_uri:redirect,resource,
    scope:'openid profile email offline_access resource.invoke '+scope,
    state:attempt.state,nonce:attempt.nonce,code_challenge_method:'S256',
    code_challenge:createHash('sha256').update(attempt.verifier).digest('base64url')
  })
  if (!client) params.set('agent_name_hint',practiceName)
  return {attempt,url:issuer+'/api/accounts/authorize?'+params}
}

export class Notice extends Error {}
async function request(send,url,opts={}) {
  const result = await send(url,{...opts,redirect:'error',signal:AbortSignal.timeout(60000)})
  if (!result.ok) {
    await result.body?.cancel()
    throw Object.assign(new Notice('OpenAI returned HTTP '+result.status+'. Check your plan access and usage limits. No retry or model switching.'),{status:result.status})
  }
  return result
}

export async function exchange(profile,attempt,params,send=fetch) {
  if (!attempt || Date.now()>attempt.expires || params.get('state')!==attempt.state)
    throw new Notice('Sign-in expired or invalid. Please reconnect.')
  if (params.has('error')) throw new Notice('Sign-in cancelled or declined.')
  const client=params.get('client_id') ?? profile.client
  const code=params.get('code')
  if (!code || !client || client==='dynamic_agent_client' || (profile.client && profile.client!==client))
    throw new Notice('Registration mismatch. No request sent.')
  const body=new URLSearchParams({grant_type:'authorization_code',client_id:client,
    code,code_verifier:attempt.verifier,redirect_uri:attempt.redirect,resource})
  const tokens=await (await request(send,issuer+'/api/accounts/oauth/token',{method:'POST',body})).json()
  if (!tokens.scope?.split(' ').includes(scope) || !tokens.access_token || !/^bearer$/i.test(tokens.token_type))
    throw new Notice('ChatGPT plan usage permission missing.')
  const [head,payload,sig,...extra]=tokens.id_token.split('.')
  const decode=x=>JSON.parse(Buffer.from(x,'base64url').toString('utf8'))
  const header=decode(head)
  if (extra.length || header.alg!=='RS256' || !header.kid) throw new Notice('Unsupported sign-in signature.')
  const {keys}=await (await request(send,issuer+'/.well-known/jwks.json')).json()
  const key=keys.find(k=>k.kid===header.kid && k.kty==='RSA' && (!k.use || k.use==='sig') && (!k.alg || k.alg==='RS256'))
  if (!key || !verify('RSA-SHA256',Buffer.from(head+'.'+payload),
    createPublicKey({key,format:'jwk'}),Buffer.from(sig,'base64url'))) throw new Notice('Invalid sign-in signature.')
  const id=decode(payload)
  const now=Date.now()/1000
  if (id.iss!==issuer || ![id.aud].flat().includes(client) || (id.azp && id.azp!==client)
    || !Number.isFinite(id.exp) || id.exp<=now || id.nbf>now || id.nonce!==attempt.nonce
    || typeof id.sub!=='string' || !id.sub || (profile.subject && profile.subject!==id.sub))
    throw new Notice('Could not verify the selected ChatGPT account.')
  const expires=Math.min(id.exp*1000,tokens.expires_in===undefined?Infinity:Date.now()+Number(tokens.expires_in)*1000)
  if(!Number.isFinite(expires)||expires<=Date.now()||typeof tokens.access_token!=='string') throw new Notice('Expired access.')
  return {expires,profile:{host:profile.host,client,subject:id.sub},token:tokens.access_token}
}

export async function catalog(token,send=fetch) {
  if (!token) throw new Notice('Connect ChatGPT first.')
  const headers={Authorization:'Bearer '+token}
  const {models}=await (await request(send,resource+'/models',{headers})).json()
  if (!models?.some(m=>m.visibility==='list' && m.slug===model))
    throw new Notice(modelName+' is unavailable in your plan catalog. No grading request sent.')
}

export async function runCheck(token,send=fetch) {
  const result=await infer(token,'Tutor an A1 German learner. Check these three sentences. For each, give the correct German and one short English explanation. Mark correct sentences OK. No Markdown.\n'+sample,send)
  return result.text
}

export async function infer(token,content,send){
  await catalog(token,send)
  const headers={Authorization:'Bearer '+token}
  const response=await request(send,resource+'/responses',{
    method:'POST',headers:{...headers,'Content-Type':'application/json'},
    body:JSON.stringify({model,reasoning:{effort:reasoningEffort},store:false,stream:true,
      input:[{role:'user',content}]})
  })
  const stream=Readable.fromWeb(response.body)
  const lines=createInterface({input:stream,crlfDelay:Infinity})
  try {
    for await (const line of lines) {
      if (!line.startsWith('data:')) continue
      const data=line.slice(5).trim()
      if (!data || data==='[DONE]') continue
      const {type,response:r}=JSON.parse(data)
      if (['error','response.failed','response.incomplete'].includes(type)) break
      if (type!=='response.completed' || r?.status!=='completed') continue
      if (typeof r.model!=='string'||(r.model!==model && r.model.replace(/-\d{4}-\d{2}-\d{2}$/,'')!==model))
        throw new Notice('Returned model did not match '+modelName+'. Test stopped.')
      if(!Array.isArray(r.output)) break
      if(r.output.some(o=>!['message','reasoning'].includes(o?.type))) break
      const messages=r.output.filter(o=>o.type==='message')
      if(messages.some(m=>(m.status!==undefined&&m.status!=='completed')||
        !Array.isArray(m.content)||!m.content.length)) break
      const parts=messages.flatMap(m=>m.content)
      if(parts.some(c=>c?.type!=='output_text'||typeof c.text!=='string'||!c.text.trim())) break
      const text=parts.map(c=>c.text).join('\n').trim()
      const tokens=r.usage?.total_tokens
      if (text) return {text,tokens:Number.isSafeInteger(tokens)&&tokens>=0?tokens:undefined}
    }
    throw new Notice('Response incomplete. No retry.')
  } finally {stream.destroy()}
}
