import {test} from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {fileURLToPath} from 'node:url'

test('loopback app requires a session and same-origin action, redirects only to OpenAI', {timeout:8000},async t=>{
  const child=spawn(process.execPath,[fileURLToPath(new URL('server.mjs',import.meta.url))])
  t.after(()=>child.kill())
  const [chunk]=await once(child.stdout,'data')
  const link=chunk.toString().match(/http:\S+/)[0]
  const {origin}=new URL(link)
  const redirect='manual'
  assert.equal((await fetch(origin)).status,403)
  const start=await fetch(link,{redirect})
  const cookie=start.headers.get('set-cookie').split(';')[0]
  const page=await fetch(origin,{headers:{cookie}})
  assert.match(await page.text(),/Continue with ChatGPT/)
  assert.equal(start.headers.get('referrer-policy'),'no-referrer')
  const post=(path,from=origin)=>fetch(origin+path,{method:'POST',redirect,headers:{cookie,origin:from}})
  assert.equal((await post('/login','https://example.com')).status,403)
  assert.equal((await post('/login','null')).status,403)
  assert.equal((await post('/check')).status,403)
  // Browsers serialize the Origin of a form POST as null under no-referrer.
  const policy=page.headers.get('referrer-policy')
  const login=await post('/login',policy==='no-referrer'?'null':origin)
  assert.equal(login.status,303)
  assert.equal(policy,'same-origin')
  assert.equal(login.headers.get('referrer-policy'),'no-referrer')
  const target=new URL(login.headers.get('location'))
  assert.equal(target.origin,'https://auth.openai.com')
  assert.equal(target.searchParams.get('redirect_uri'),origin+'/auth/callback')
  assert.equal((await fetch(origin+'/auth/callback?state=bad',{headers:{cookie}})).status,403)
})
