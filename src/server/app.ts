import {randomUUID} from 'node:crypto'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {extname} from 'node:path'
import {once} from 'node:events'
import {valid} from '../shared/preferences.ts'
import {openPreferences} from './storage.ts'

const mime:Record<string,string>={
  '.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2'
}

export async function launch(file:string) {
  const store=openPreferences(file)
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
    try {
      if (path==='/preferences') {
        if (req.method==='POST') {
          if (req.headers.origin!==origin) return stop(403)
          let body=''
          for await (const chunk of req) {
            body+=chunk
            if (body.length>1024) return stop(413)
          }
          const data:unknown=JSON.parse(body)
          if (!valid(data)) return stop(400)
          store.save(data)
          return stop(204)
        }
        if (req.method!=='GET') return stop(405)
        res.setHeader('Content-Type','application/json')
        return res.end(JSON.stringify(store.read()))
      }
      const resource=path==='/'?'/index.html':path
      if (req.method!=='GET'||!resource||
          (resource!=='/index.html'&&!/^\/assets\/[\w.-]+\.(js|css|woff2)$/.test(resource))) return stop(404)
      res.setHeader('Content-Type',mime[extname(resource)])
      res.end(readFileSync('dist'+resource))
    } catch (error) {
      stop(error instanceof SyntaxError?400:500)
    }
  })
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const address=server.address()
  if (!address || typeof address==='string') throw new Error('No local port')
  origin='http://127.0.0.1:'+address.port
  return {origin,link:origin+'/open/'+secret,close:async()=>{
    server.close()
    server.closeAllConnections()
    await once(server,'close')
    store.close()
  }}
}
