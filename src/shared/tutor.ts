import type {Lesson} from './exercise.ts'
import {uuid,type Writing} from './writing.ts'
import sets from '../../content/exercises/introductions.json' with {type:'json'}

export type Target={question:string,attempt:number|null}
export type Pending={id:string,intent:'review'|'question'|'writing',text:string,target:Target|null,revision?:string}
export type TutorData={draft:string,started:number,completed:number,failed:number,pending:Pending|null}
export const emptyTutor:TutorData={draft:'',started:0,completed:0,failed:0,pending:null}
const questions=sets.flatMap(s=>s.questions)
export function resolveTarget(lesson:Lesson|undefined,target:Target|null){
  const exercise=questions.find(q=>q.id===target?.question)
  const answer=target&&target.attempt!==null?lesson?.history[target.question]?.[target.attempt]?.answer:undefined
  return {exercise,answer}
}
const count=(n:number)=>Number.isSafeInteger(n)&&n>=0

export function validTutor(t:TutorData,lesson?:Lesson,writing?:Writing){
  if(!t||Object.keys(t).length!==5||typeof t.draft!=='string'||t.draft.length>2000||![t.started,t.completed,t.failed].every(count)
    ||t.completed+t.failed>t.started) return false
  const p=t.pending
  if(p===null) return true
  if(!p||Object.keys(p).length!==(p.intent==='writing'?5:4)||typeof p.id!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(p.id)
    ||typeof p.text!=='string'||p.text.length>2000) return false
  const ref=p.target
  if(ref!==null){
    if(!ref||Object.keys(ref).length!==2||!questions.some(q=>q.id===ref.question)) return false
    if(ref.attempt!==null && (!count(ref.attempt)||!lesson?.history[ref.question]?.[ref.attempt])) return false
  }
  if(p.intent==='writing')return ref===null&&!p.text&&uuid(p.revision)&&!!writing?.submissions.some(s=>s.id===p.revision)
  return p.intent==='question'?!!p.text.trim():p.intent==='review'&&!!ref&&ref.attempt!==null&&!p.text
}
