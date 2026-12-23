import {config,practiceName,tutorLabel,modelName} from '../src/shared/config.ts'
import {createServer} from 'node:http'
import {randomUUID} from 'node:crypto'
import {mkdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {begin,exchange,runCheck,sample,Notice} from './plan.mjs'

const dir=new URL('../.local/',import.meta.url)
mkdirSync(dir,{recursive:true,mode:0o700})
const file=new URL('registration.json',dir)
let profile=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{host:'urn:uuid:'+randomUUID()}
const save=p=>writeFileSync(file,JSON.stringify(p),{mode:0o600})
save(profile)
const secret=randomUUID()
const cookie='practice_'+randomUUID().replaceAll('-','')+'='+secret
let origin,attempt,token,message='',result='',busy=false,used=false

const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function page(){
  const controls=token ? [
    '<p class="ok">Connected · Using ChatGPT plan</p>',
    used ? '' : '<form method="post" action="/check"><label><input required type="checkbox" name="guard" value="on"> I checked Usage. App credit use and auto-purchases are off, or this app’s limit is below 100%.</label><button>Check three sentences</button></form>',
    '<form method="post" action="/disconnect"><button class="quiet">Disconnect locally</button></form>'
  ].join(''):'<form method="post" action="/login"><button>Continue with ChatGPT</button></form>'
  return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(practiceName)+'</title><link rel="stylesheet" href="/style.css"><main>'+
    '<header>'+escape(practiceName)+' <span>'+escape(tutorLabel)+'</span></header>'+
    '<h1>Check my German</h1><p>One practice set tests word order and articles. Only these three sentences and a short grading instruction go to OpenAI.</p>'+
    '<ol>'+sample.split('\n').map(s=>'<li lang="de">'+s+'</li>').join('')+'</ol>'+
    (result?'<section><h2>Feedback from '+escape(modelName)+'</h2><div>'+escape(result)+'</div></section>':'')+
    (message?'<p role="alert">'+escape(message)+'</p>':'')+
    '<p>Uses your included allowance. <a href="'+escape(config.usage.url)+'" target="_blank" rel="noreferrer">Manage usage</a> before grading. Recommended limit '+config.usage.recommendedLimit+'%. This app cannot verify your credit settings.</p>'+
    controls+'<footer>Local test · One submission per sign-in · No API key or automatic retries</footer></main></html>'
}
const server=createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'self'; frame-ancestors 'none'; base-uri 'none'")
  res.setHeader('X-Content-Type-Options','nosniff')
  const stop=(code=403)=>{res.writeHead(code);res.end('Request blocked. Open the link printed by the local launcher.')}
  const redirect=(url='/')=>{res.writeHead(303,{Location:url});res.end()}
  if ('http://'+req.headers.host!==origin || !req.url.startsWith('/') || req.url.startsWith('//')) return stop()
  const {pathname,searchParams}=new URL(req.url,origin)
  if (req.method==='GET' && pathname==='/start/'+secret) {
    res.setHeader('Set-Cookie',cookie+'; Path=/; HttpOnly; SameSite=Lax')
    return redirect()
  }
  if (!req.headers.cookie?.split('; ').includes(cookie)) return stop()
  if (req.method==='GET' && pathname==='/style.css') {
    res.writeHead(200,{'Content-Type':'text/css'})
    return res.end(readFileSync(new URL('style.css',import.meta.url)))
  }
  if (req.method==='GET' && pathname==='/') {
    // Keep Origin on local form submissions without sending referrers off-site.
    res.setHeader('Referrer-Policy','same-origin')
    res.writeHead(200,{'Content-Type':'text/html;charset=utf-8'})
    return res.end(page())
  }
  const callback=req.method==='GET' && pathname==='/auth/callback'
  if (!callback && (req.method!=='POST' || req.headers.origin!==origin)) return stop()
  if (busy) return stop(409)
  busy=true
  try {
    if (callback) {
      if (!attempt || searchParams.get('state')!==attempt.state) return stop()
      const current=attempt
      attempt=undefined
      const login=await exchange(profile,current,searchParams)
      save(login.profile)
      profile=login.profile
      token=login.token
      used=false
      result=message=''
    } else if (pathname==='/login' && !token) {
      const flow=begin(profile,origin+'/auth/callback')
      attempt=flow.attempt
      return redirect(flow.url)
    } else if (pathname==='/disconnect') {
      token=attempt=undefined
      result=message=''
    } else if (pathname==='/check' && token && !used) {
      let body=''
      for await (const chunk of req) {
        body+=chunk
        if (body.length>64) return stop()
      }
      if (body!=='guard=on') return stop()
      used=true
      result=await runCheck(token)
      message=''
    } else return stop()
  } catch(e) {
    message=e instanceof Notice?e.message:'Could not complete the request. Check internet access and reconnect. No automatic retry.'
  } finally {busy=false}
  redirect()
})
server.listen(0,'127.0.0.1',()=>{
  origin='http://127.0.0.1:'+server.address().port
  const link=origin+'/start/'+secret
  console.log('Open in your browser: '+link+'\nPress Ctrl+C to stop.')
  if (process.argv.includes('--open') && process.platform==='win32')
    spawn('rundll32.exe',['url.dll,FileProtocolHandler',link],{windowsHide:true}).on('error',()=>console.log('Open the link above.'))
})
