import { test } from 'node:test'
import assert from 'node:assert/strict'
import { runCheck } from './plan.mjs'

const luna = {slug:'gpt-6-luna', visibility:'list'}
const other = {slug:'gpt-6.3-astra', visibility:'list'}
function fake(models, status = 200, event = 'response.completed') {
  const calls = []
  async function send(url, opts) {
    calls.push({url, ...opts})
    if (url.endsWith('/models')) return Response.json({models})
    const response = {model:luna.slug, status:'completed', output:[
      {type:'message', content:[{type:'output_text',text:'Heute bin ich müde.'}]}
    ]}
    return new Response('data: '+JSON.stringify({type:event,response})+'\r\n\r\n',{status})
  }
  return {send,calls}
}
test('one GPT-6 Luna correction at low effort even if Astra appears first', async () => {
  const {send,calls} = fake([other,luna])
  assert.equal(await runCheck('plan-token',send),'Heute bin ich müde.')
  assert.equal(calls.length,2)
  const request = JSON.parse(calls[1].body)
  assert.equal(request.model,luna.slug)
  assert.equal(request.reasoning.effort,'low')
  assert.equal(request.store,false)
  assert.equal(calls[1].headers.Authorization,'Bearer plan-token')
})
test('no inference if Luna is absent, hidden or only a floating alias is available',async()=>{
  const {send,calls} = fake([other,{...luna,visibility:'hide'},{slug:'chat-latest',visibility:'list'}])
  await assert.rejects(runCheck('plan-token',send),/unavailable/)
  assert.equal(calls.length,1)
})
test('limit stops the request without retries or a paid fallback',async()=>{
  const {send,calls} = fake([luna],429)
  await assert.rejects(runCheck('plan-token',send),/429/)
  assert.equal(calls.length,2)
})
test('an unfinished stream cannot pass',async()=>{
  await assert.rejects(runCheck('plan-token',fake([luna],200,'response.created').send),/incomplete/)
})
