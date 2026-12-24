import {randomUUID} from 'node:crypto'
import {createServer} from 'node:http'
import {readFileSync,existsSync} from 'node:fs'
import {extname} from 'node:path'
import {once} from 'node:events'
import {valid} from '../shared/preferences.ts'
import {InvalidBackup} from './backups.ts'
import {validStudy} from '../shared/study.ts'
import {config} from '../shared/config.ts'
import {session} from './session.ts'
import {Conflict,openWorkspace} from './storage.ts'

const mime:Record<string,string>={
  '.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2'
}

export async function launch(file:string,send:typeof fetch=fetch) {
  const store=openWorkspace(file)
  const tutor=session(file+'.registration.json',send)
  const secret=randomUUID()
  const cookie='deutsch_'+randomUUID()+'='+secret
  let origin:string
  const server=createServer(async (req,res)=>{
    res.setHeader('Cache-Control','no-store')
    res.setHeader('Referrer-Policy','no-referrer')
    res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'")
    res.setHeader('X-Content-Type-Options','nosniff')
    const stop=(code:number)=>{res.writeHead(code);res.end()}
    if ('http://'+req.headers.host!==origin) return stop(403)
    const path=req.url
    if (req.method==='GET' && path==='/open/'+secret) {
      res.writeHead(303,{'Set-Cookie':cookie+'; HttpOnly; SameSite=Lax; Path=/',Location:'/'})
      return res.end()
    }
    if (!req.headers.cookie?.split('; ').includes(cookie)) return stop(403)
    if(path==='/media/appointment.wav'&&(req.method==='GET'||req.method==='HEAD')){
      const file='content/media/appointment.wav'
      if(!existsSync(file))return stop(404)
      const bytes=readFileSync(file)
      res.setHeader('Content-Type','audio/wav');res.setHeader('Accept-Ranges','bytes')
      const range=req.headers.range
      if(range){
        const match=/^bytes=(\d+)-(\d*)$/.exec(range)
        const start=match?Number(match[1]):-1,end=match&&match[2]?Number(match[2]):bytes.length-1
        if(start<0||start>=bytes.length||end<start||end>=bytes.length){res.setHeader('Content-Range','bytes */'+bytes.length);return stop(416)}
        res.writeHead(206,{'Content-Range':`bytes ${start}-${end}/${bytes.length}`,'Content-Length':end-start+1})
        return res.end(req.method==='HEAD'?undefined:bytes.subarray(start,end+1))
      }
      res.setHeader('Content-Length',bytes.length)
      return res.end(req.method==='HEAD'?undefined:bytes)
    }
    try {
      const json=(data:unknown)=>{
        res.setHeader('Content-Type','application/json')
        res.end(JSON.stringify(data))
      }
      if(req.method==='GET'){
        if(path==='/tutor/status'){
          const {started,completed,failed}=store.progress().study.tutor!
          return json({...tutor.status(),counters:{started,completed,failed}})
        }
        if(path?.startsWith('/auth/callback?')){
          if(!await tutor.callback(new URL(path,origin).searchParams)) return stop(403)
          res.writeHead(303,{Location:'/signed-in'})
          return res.end()
        }
        if(path==='/signed-in') return res.end('Return to '+config.app.name+' to check your connection. You can close this tab.')
        if(path==='/study') return json(store.load())
        if(path==='/backups') return json(store.backups())
        if(path==='/export') {
          res.setHeader('Content-Disposition','attachment; filename="'+config.app.name+'.json"')
          return json(store.snapshot())
        }
      }
      async function bodyData(limit:number){
        req.setEncoding('utf8')
        let body=''
        for await(const chunk of req){
          body+=chunk
          if(body.length>limit) throw new RangeError()
        }
        return JSON.parse(body)
      }
      if(path?.startsWith('/tutor/')){
        if(req.method!=='POST'||req.headers.origin!==origin) return stop(403)
        if(path==='/tutor/connect'){
          const url=tutor.connect(origin)
          if(!url) return stop(409)
          res.writeHead(303,{Location:url})
          return res.end()
        }
        if(path==='/tutor/ask'){
          const controller=new AbortController()
          res.on('close',()=>controller.abort())
          return json(await tutor.ask(store.progress,await bodyData(256),controller.signal))
        }
        if(path==='/tutor/confirm') return json(await tutor.confirm((await bodyData(128))?.blocked===true))
        if(path==='/tutor/disconnect') tutor.disconnect()
        else return stop(404)
        return json(tutor.status())
      }
      if (path==='/preferences'||path==='/study'||path==='/backups'||path==='/restore') {
        if (req.method==='POST') {
          if (req.headers.origin!==origin) return stop(403)
          const data:unknown=await bodyData(4000000)
          if(path==='/backups') return json(store.backup())
          if(path==='/restore'||path==='/study'){
            if(!data || typeof data!=='object' || !('version' in data) ||
              typeof data.version!=='number'|| !Number.isSafeInteger(data.version)) return stop(400)
            if(path==='/restore'){
              const backup='name' in data && typeof data.name==='string'
                ? store.loadBackup(data.name) : 'snapshot' in data && data.snapshot
              store.restore(backup,data.version)
              tutor.disconnect()
            } else {
              if(!('study' in data)||!validStudy(data.study)) return stop(400)
              store.saveStudy(data.study,data.version)
            }
            return stop(204)
          }
          if (!valid(data)) return stop(400)
          store.save(data)
          return stop(204)
        }
        if (req.method!=='GET'||path!=='/preferences') return stop(405)
        res.setHeader('Content-Type','application/json')
        return res.end(JSON.stringify(store.read()))
      }
      const resource=path==='/'?'/index.html':path
      if (req.method!=='GET'||!resource||
          (resource!=='/index.html'&&!/^\/assets\/[\w.-]+\.(js|css|woff2)$/.test(resource))) return stop(404)
      if(resource==='/index.html') res.setHeader('Referrer-Policy','same-origin')
      res.setHeader('Content-Type',mime[extname(resource)])
      res.end(readFileSync('dist'+resource))
    } catch (error) {
      stop(error instanceof RangeError?413:error instanceof Conflict?409:error instanceof SyntaxError||error instanceof InvalidBackup?400:500)
    }
  })
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const address=server.address()
  if (!address || typeof address==='string') throw new Error('No local port')
  origin='http://127.0.0.1:'+address.port
  return {origin,link:origin+'/open/'+secret,close:async()=>{
    tutor.disconnect()
    server.close()
    server.closeAllConnections()
    await once(server,'close')
    store.close()
  }}
}
