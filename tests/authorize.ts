import type {BrowserContext} from '@playwright/test'

// Keep the private URL out of Playwright navigation and request diagnostics.
export async function authorize(context:BrowserContext,app:{link:string,origin:string}){
  const response=await fetch(app.link,{redirect:'manual'})
  const cookie=response.headers.get('set-cookie')
  if(response.status!==303 || response.headers.get('location')!=='/' || !cookie)
    throw Error('Expected private launch to set a cookie and redirect home')
  const [pair,...attributes]=cookie.split(';').map(part=>part.trim())
  if(!attributes.includes('HttpOnly') || !attributes.includes('SameSite=Lax') || !attributes.includes('Path=/'))
    throw Error('Missing required private launch cookie attributes')
  const [name,value]=pair.split('=')
  await context.addCookies([{name,value,url:app.origin,httpOnly:true,sameSite:'Lax'}])
}
