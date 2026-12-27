export function simulated(){
  const fake={
    requests:[] as string[],
    respond:async()=>new Response(null,{status:429}),
    send:async(input:Parameters<typeof fetch>[0],options?:RequestInit)=>{
      fake.requests.push(String(options?.body))
      if(String(input)!=='https://openrouter.ai/api/v1/chat/completions'||options?.method!=='POST'||
        new Headers(options.headers).get('authorization')!=='Bearer '+process.env.OPENROUTER_API_KEY)
        throw Error('Unexpected provider request')
      return fake.respond()
    }
  }
  return fake
}

export function completion(content:string){
  return Response.json({choices:[{message:{role:'assistant',content}}],usage:{total_tokens:42}})
}

export function deferred(){
  let resolve!:(r:Response)=>void
  const promise=new Promise<Response>(done=>{resolve=done})
  return {resolve,promise}
}
