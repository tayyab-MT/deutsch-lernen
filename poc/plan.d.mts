export function infer(token:string,content:string,send:typeof fetch):Promise<{text:string,tokens?:number}>
export class Notice extends Error {status?:number}
export function catalog(token:string,send:typeof fetch):Promise<void>
export type Profile={host:string,client?:string,subject?:string}
type Attempt={state:string,expires:number}
export function begin(profile:Profile,redirect:string):{url:string,attempt:Attempt}
export function exchange(profile:Profile,attempt:Attempt,params:URLSearchParams,send:typeof fetch):Promise<{profile:Profile,token:string,expires:number}>
