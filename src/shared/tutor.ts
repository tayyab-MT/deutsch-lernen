import type {Lesson} from './exercise.ts'
import sets from '../../content/exercises/introductions.json' with {type:'json'}

export type Target={question:string,attempt:number|null}
export type Pending={id:string,intent:'review'|'question',text:string,target:Target|null}
export type TutorData={started:number,completed:number,failed:number,pending:Pending|null}
export const emptyTutor:TutorData={started:0,completed:0,failed:0,pending:null}
export const questions=sets.flatMap(s=>s.questions)
const count=(n:number)=>Number.isSafeInteger(n)&&n>=0

export function validTutor(t:TutorData,lesson?:Lesson){
  if(!t||Object.keys(t).length!==4||![t.started,t.completed,t.failed].every(count)
    ||t.completed+t.failed>t.started) return false
  const p=t.pending
  if(p===null) return true
  if(!p||Object.keys(p).length!==4||typeof p.id!=='string'||!/^[a-f0-9-]{36}$/.test(p.id)
    ||typeof p.text!=='string'||p.text.length>2000) return false
  const ref=p.target
  if(ref!==null){
    if(!ref||Object.keys(ref).length!==2||!questions.some(q=>q.id===ref.question)) return false
    if(ref.attempt!==null && (!count(ref.attempt)||!lesson?.history[ref.question]?.[ref.attempt])) return false
  }
  return p.intent==='question'?!!p.text.trim():p.intent==='review'&&!!ref&&ref.attempt!==null&&!p.text
}
