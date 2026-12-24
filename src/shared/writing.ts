import prompt from '../../content/activities/writing.json' with {type:'json'}
export {prompt}
export const writingLimit=12000
export type Submission={id:string,text:string,objective:string,revision:number,day:number}
export type Writing={draft:string,selected:string|null,submissions:Submission[]}
export const emptyWriting:Writing={draft:'',selected:null,submissions:[]}
const record=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v)
export const uuid=(s:unknown):s is string=>typeof s==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(s)
export function validWriting(w:Writing){
  if(!record(w)||Object.keys(w).length!==3||typeof w.draft!=='string'||w.draft.length>writingLimit||!Array.isArray(w.submissions)||w.submissions.length>200)return false
  const ids=new Set<string>()
  return w.submissions.every(s=>{if(!record(s)||Object.keys(s).length!==5||!uuid(s.id)||ids.has(s.id)||typeof s.text!=='string'||!s.text.trim()||s.text.length>writingLimit||s.objective!==prompt.objective||s.revision!==prompt.revision||!Number.isSafeInteger(s.day)||s.day<1)return false;ids.add(s.id);return true})&&(w.selected===null||ids.has(w.selected))
}
export function submitWriting(w:Writing,id:string,day:number):Writing{
  if(!w.draft.trim()||w.draft.length>writingLimit||!uuid(id))return w
  const existing=w.submissions.find(s=>s.id===id)??w.submissions.at(-1)
  if(existing?.text===w.draft)return {...w,selected:existing.id}
  if(w.submissions.some(s=>s.id===id)||w.submissions.length>=200)return w
  return {...w,selected:id,submissions:[...w.submissions,{id,text:w.draft,objective:prompt.objective,revision:prompt.revision,day}]}
}
export type Issue={quote:string,occurrence:number,kind:'purpose'|'language',explanation:string,replacement:string,start:number|null,end:number|null}
export type WritingFeedback={summary:string,issues:Issue[],alternatives:string[],vocabulary:string[],level:string|null}
export function parseWritingFeedback(raw:string,text:string):WritingFeedback{
  const v:unknown=JSON.parse(raw)
  const line=(s:unknown):s is string=>typeof s==='string'&&s.length<=2000
  if(!record(v)||!line(v.summary)||!Array.isArray(v.issues)||v.issues.length>30||!Array.isArray(v.alternatives)||!Array.isArray(v.vocabulary)||v.alternatives.length>20||v.vocabulary.length>20||!v.alternatives.every(line)||!v.vocabulary.every(line)||!(v.level===null||line(v.level)))throw new SyntaxError('Invalid writing feedback')
  const ranges:{start:number,end:number}[]=[]
  const issues=v.issues.map((row:unknown)=>{
    if(!record(row)||!line(row.quote)||!Number.isSafeInteger(row.occurrence)||Number(row.occurrence)<1||!['purpose','language'].includes(String(row.kind))||!line(row.explanation)||!line(row.replacement))throw new SyntaxError('Invalid issue')
    let start=-1,from=0
    for(let i=0;i<Number(row.occurrence);i++){start=row.quote?text.indexOf(row.quote,from):-1;if(start<0)break;from=start+String(row.quote).length}
    const end=start+String(row.quote).length
    const anchored=start>=0&&!ranges.some(r=>start<r.end&&end>r.start)
    if(anchored)ranges.push({start,end})
    return {quote:row.quote,occurrence:Number(row.occurrence),kind:row.kind,explanation:row.explanation,replacement:row.replacement,start:anchored?start:null,end:anchored?end:null} as Issue
  })
  return {summary:v.summary,issues,alternatives:v.alternatives,vocabulary:v.vocabulary,level:v.level} as WritingFeedback
}
