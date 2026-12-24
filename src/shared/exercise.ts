import {grade} from './grading.ts'

type Question=Parameters<typeof grade>[0] & {id:string,objective:string,why?:string}
type Attempt=ReturnType<typeof grade> & {answer:string,assisted:boolean,objective:string,revision:number,correction:string,explanation:string,help:string,day?:number,set?:string,fresh?:boolean}
export type Lesson={
  revision:1
  current:string
  drafts:Record<string,string>
  hints:string[]
  history:Record<string,Attempt[]>
}
export const emptyLesson:Lesson={revision:1,current:'people',drafts:{},hints:[],history:{}}
export const answerLimit=150

export function editing(lesson:Lesson,id:string){
  return !lesson.history[id]?.length || Object.hasOwn(lesson.drafts,id)
}

type QuestionSet={questions:Question[]}
export function done(lesson:Lesson,set:QuestionSet){
  return set.questions.every(q=>!editing(lesson,q.id))
}
export function completeLesson(lesson:Lesson,sets:QuestionSet[]){
  return sets.every(set=>done(lesson,set))
}

export function checkSet(lesson:Lesson,questions:Question[],context?:{day:number,set:string,fresh:boolean,assisted?:string[]}):Lesson{
  const open=questions.filter(q=>editing(lesson,q.id))
  if(!open.length || open.some(q=>!lesson.drafts[q.id]?.trim())) return lesson
  const history={...lesson.history}
  const drafts={...lesson.drafts}
  for(const q of open){
    const previous=history[q.id]??[]
    const answer=drafts[q.id]
    // A retry follows the revealed answer, so it cannot prove independent recall.
    const help=lesson.hints.includes(q.id)?'hint':previous.length?'retry':context?.assisted?.includes(q.id)?'reference':'none'
    history[q.id]=[...previous,{
      answer,assisted:help!=='none',help,objective:q.objective,revision:lesson.revision,
      correction:q.answer,explanation:q.why??'',...grade(q,answer),
      ...(context?{day:context.day,set:context.set,fresh:context.fresh&&previous.length===0}:{})
    }]
    delete drafts[q.id]
  }
  return {...lesson,drafts,history}
}

export function retry(lesson:Lesson,ids:string[]):Lesson{
  const drafts={...lesson.drafts}
  for(const id of ids){
    if(lesson.history[id]?.at(-1)?.correct===false && !editing(lesson,id)) drafts[id]=''
  }
  return {...lesson,drafts,hints:lesson.hints.filter(id=>!ids.includes(id))}
}

function key(id:unknown):id is string{
  return typeof id==='string' && /^[a-z][a-z0-9-]{0,48}$/.test(id) && !(id in Object.prototype)
}
function record(data:unknown){
  return data!==null && typeof data==='object' && !Array.isArray(data)
}
function answer(value:unknown){
  return typeof value==='string' && value.length<=answerLimit
}
export function validLesson(data:unknown):data is Lesson{
  const l=data as Lesson
  return record(l) && Object.keys(l).length===5 && l.revision===1 && key(l.current)
    && Array.isArray(l.hints) && l.hints.every(key)
    && record(l.drafts) && Object.entries(l.drafts).every(([id,a])=>key(id)&&answer(a))
    && record(l.history) && Object.entries(l.history).every(([id,list])=>key(id)
      && Array.isArray(list) && list.length>0 && list.every(a=>record(a)
        && (Object.keys(a).length===9 || (Object.keys(a).length===12 && Number.isSafeInteger(a.day) && a.day!>=1 && key(a.set) && typeof a.fresh==='boolean')) && a.revision===1 && answer(a.correction)
        && typeof a.explanation==='string' && a.explanation.length<=500
        && ['hint','retry','reference','none'].includes(a.help) && answer(a.answer) && key(a.objective)
        && typeof a.assisted==='boolean' && typeof a.correct==='boolean'
        && ['exact','form','incidental','miss'].includes(a.feedback)))
}
