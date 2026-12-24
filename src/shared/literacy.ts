import {checkSet,emptyLesson,validLesson,type Lesson} from './exercise.ts'
import type {Study} from './study.ts'
import {emptyVocabulary,submitRecall} from './vocabulary-study.ts'

import authored from '../../content/activities/day-1.json' with {type:'json'}
export const activities=authored
export type Activity=typeof activities[keyof typeof activities]
export type Annotation={id:string,revision:number,block:string,start:number,end:number,quote:string,text:string}
export type ActivityState={current:string,lesson:Lesson,transcript:boolean,textFallback:boolean,mock:boolean,notes:Annotation[],pendingNote?:{start:number,end:number,quote:string,text:string}}
export const emptyActivity:ActivityState={current:'',lesson:emptyLesson,transcript:false,textFallback:false,mock:false,notes:[]}
export function anchorAttached(note:Annotation,activity:Activity){return note.revision===activity.revision&&note.block===activity.block&&note.start>=0&&note.end<=activity.text.length&&activity.text.slice(note.start,note.end)===note.quote}
export function submitActivity(state:ActivityState,activity:Activity,setId:string,day:number):ActivityState{
  const set=activity.sets.find(s=>s.id===setId)
  if(!set)return state
  const questions=set.questions.map(q=>({...q,objective:activity.id==='reading'?'reading':state.textFallback?'listening-text-fallback':set.id==='recognition'?'listening-vocabulary':'listening'}))
  const assisted=activity.id==='listening'&&(state.transcript||state.textFallback)?questions.map(q=>q.id):[]
  return {...state,lesson:checkSet(state.lesson,questions,{day,set:activity.id+'-'+setId,fresh:false,assisted})}
}
export function validActivity(value:unknown,id:keyof typeof activities):value is ActivityState{
  const s=value as ActivityState,a=activities[id]
  if(!s||Object.keys(s).length!==6+('pendingNote' in s?1:0)||!a.sets.some(set=>set.id===s.current)||!validLesson(s.lesson)||![s.transcript,s.textFallback,s.mock].every(v=>typeof v==='boolean')||!Array.isArray(s.notes)||s.notes.length>200)return false
  if('pendingNote' in s&&(!s.pendingNote||Object.keys(s.pendingNote).length!==4||typeof s.pendingNote.quote!=='string'||typeof s.pendingNote.text!=='string'||s.pendingNote.text.length>2000||!Number.isSafeInteger(s.pendingNote.start)||!Number.isSafeInteger(s.pendingNote.end)||s.pendingNote.end<=s.pendingNote.start||!anchorAttached({...s.pendingNote,id:'pending',revision:a.revision,block:a.block},a)))return false
  const keys=new Set(a.sets.flatMap(set=>set.questions.map(q=>q.id)))
  if(![...Object.keys(s.lesson.drafts),...Object.keys(s.lesson.history),...s.lesson.hints].every(k=>keys.has(k as never)))return false
  const ids=new Set<string>()
  return s.notes.every(n=>{
    if(!n||Object.keys(n).length!==7||typeof n.id!=='string'||!/^[-a-z0-9]{1,80}$/.test(n.id)||ids.has(n.id)||!Number.isSafeInteger(n.revision)||n.revision<1||typeof n.block!=='string'||n.block.length>80||!Number.isSafeInteger(n.start)||!Number.isSafeInteger(n.end)||n.start<0||n.end<=n.start||typeof n.quote!=='string'||n.quote.length>2000||typeof n.text!=='string'||n.text.length>2000)return false
    ids.add(n.id)
    return n.revision!==a.revision||anchorAttached(n,a)
  })
}

export function checkLiteracy(study:Study,id:'reading'|'listening'):Study{
  const state=study.literacy?.[id]
  if(!state)return study
  const next=submitActivity(state,activities[id],state.current,study.day)
  let vocabulary=study.vocabulary
  if(id==='listening'&&state.current==='recognition')for(const q of activities.listening.sets.find(s=>s.id==='recognition')!.questions){
    if(!('entry' in q))continue
    const list=next.lesson.history[q.id],a=list?.at(-1)
    if(!a)continue
    const original=vocabulary??emptyVocabulary
    const entry=String(q.entry)
    const temporary={...original,direction:'recognition' as const,drafts:{[entry]:a.answer},revealed:a.assisted?[entry]:[]}
    const checked=submitRecall(temporary,[entry],study.day,'listening-'+q.id+'-'+list.length)
    vocabulary={...original,attempts:checked.attempts,introduced:checked.introduced}
  }
  return {...study,...(vocabulary?{vocabulary}:{}),literacy:{...study.literacy,[id]:next}}
}
