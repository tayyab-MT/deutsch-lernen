import {test} from 'node:test'
import assert from 'node:assert/strict'
import {generateKeyPairSync,sign,createHash} from 'node:crypto'
import {begin,exchange} from './plan.mjs'

const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048})
const profile={host:'urn:uuid:1234'}
const {attempt,url}=begin(profile,'http://127.0.0.1:12345/auth/callback')
const params=new URLSearchParams({state:attempt.state,code:'example',client_id:'client'})
const encode=v=>Buffer.from(JSON.stringify(v)).toString('base64url')
function provider(claims={},scope='chatgpt.tokens.use.direct'){
  return async (endpoint,{body})=>{
    if (endpoint.endsWith('/jwks.json')) return Response.json({keys:[{...publicKey.export({format:'jwk'}),kid:'k'}]})
    assert.equal(body.get('client_id'),'client')
    assert.equal(createHash('sha256').update(body.get('code_verifier')).digest('base64url'),new URL(url).searchParams.get('code_challenge'))
    const payload={sub:'me',aud:'client',iss:'https://auth.openai.com',nonce:attempt.nonce,exp:Date.now()/1000+60,...claims}
    const data=encode({alg:'RS256',kid:'k'})+'.'+encode(payload)
    const id_token=data+'.'+sign('RSA-SHA256',Buffer.from(data),privateKey).toString('base64url')
    return Response.json({id_token,scope,token_type:'Bearer',access_token:'test-only'})
  }
}
test('consented sign-in retains no credentials in the persisted profile',async()=>{
  const login=await exchange(profile,attempt,params,provider())
  assert.deepEqual(login.profile,{...profile,client:'client',subject:'me'})
  assert.equal(login.token,'test-only')
  assert.equal(new URL(begin(login.profile,attempt.redirect).url).searchParams.get('client_id'),'client')
})
test('rejects identity-only grant',async()=>{
  await assert.rejects(exchange(profile,attempt,params,provider({},'openid')),/permission/)
})
test('rejects invalid state before contacting provider',async()=>{
  await assert.rejects(exchange(profile,attempt,new URLSearchParams(),()=>assert.fail()),/expired or invalid/)
})
test('rejects wrong nonce, audience, issuer, expiration or changed account',async()=>{
  for (const claims of [{nonce:'wrong'},{aud:'wrong'},{iss:'wrong'},{exp:1},{sub:'someone-else'}])
    await assert.rejects(exchange({...profile,client:'client',subject:'me'},attempt,params,provider(claims)),/verify/)
})
