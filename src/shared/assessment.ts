import bank from '../../content/activities/assessment.json' with {type:'json'}
import {grade} from './grading.ts'
import type {Study,Section} from './study.ts'
export {bank}
export const areas=['grammar','vocabulary','reading','listening','writing','speaking'] as const
export type Area=typeof areas[number]
export type Assessment={id:string,day:number,kind:'diagnostic'|'scheduled'|'optional',current:Area,path:string[],drafts:Record<string,string>,answers:Record<string,{answer:string,correct:boolean,assisted:boolean}>,skipped:boolean,unavailable:Area[],writingSubmitted:boolean,speakingComplete:boolean,complete:boolean,help?:string[],seen?:string[]}
export type Allocation={minutes:Record<Section,number>,assessment:number,day:number,assessmentId?:string}
export type Assessments={records:Assessment[],active:string|null,allocation:Allocation|null,dismissed:boolean}
export const emptyAssessments:Assessments={records:[],active:null,allocation:null,dismissed:false}
export const baseline={revision:30,grammar:60,vocabulary:45,reading:40,listening:45,writing:40,speaking:40}
const natural=(n:unknown)=>Number.isSafeInteger(n)&&Number(n)>=1
const rec=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v)
export function validAllocation(a:Allocation){return rec(a)&&Object.keys(a).length===3+('assessmentId' in a?1:0)&&(!('assessmentId' in a)||typeof a.assessmentId==='string'&&/^[a-z0-9-]{1,80}$/.test(a.assessmentId))&&natural(a.day)&&[0,45,75].includes(a.assessment)&&rec(a.minutes)&&Object.keys(a.minutes).length===7&&Object.keys(baseline).every(k=>Number.isSafeInteger(a.minutes[k as Section])&&a.minutes[k as Section]>=0)&&Object.values(a.minutes).reduce((x,y)=>x+y,0)+a.assessment===300}
export function reserveFor(state:Assessments,a:Assessment|undefined,day:number):0|45|75{
  if(!a||a.day!==day||a.skipped||a.complete||state.allocation?.assessmentId===a.id)return 0
  return a.kind==='diagnostic'?45:75
}
export function beginAssessment(state:Assessments,id:string,day:number,kind:Assessment['kind']):Assessments{
  if(kind==='scheduled'&&day%7!==0)return state
  if(state.records.some(r=>r.id===id))return {...state,active:id}
  const scheduled=state.records.find(r=>r.kind===kind&&(kind==='diagnostic'||kind==='scheduled'&&r.day===day))
  if(scheduled)return {...state,active:scheduled.id}
  if(!/^[a-z0-9-]{1,80}$/.test(id)||state.records.length>=200)return state
  const record:Assessment={id,day,kind,current:'grammar',path:['grammar-A1-probe','vocabulary-A1-probe','reading-A1-probe'],drafts:{},answers:{},skipped:false,unavailable:[],writingSubmitted:false,speakingComplete:false,complete:false,seen:[...new Set(state.records.flatMap(r=>Object.keys(r.answers)))]}
  return {...state,active:id,records:[...state.records,record]}
}
export function checkAssessment(a:Assessment,setId:string,assisted=false):Assessment{
  const set=bank.find(s=>s.id===setId)
  if(!set||!a.path.includes(setId)||set.questions.some(q=>!a.drafts[q.id]?.trim())||set.questions.every(q=>a.answers[q.id]))return a
  assisted=assisted||a.help?.includes(setId)===true||set.questions.some(q=>a.seen?.includes(q.id))
  const answers={...a.answers}
  for(const q of set.questions)if(!answers[q.id])answers[q.id]={answer:a.drafts[q.id],correct:grade(q,a.drafts[q.id]).correct,assisted}
  const score=set.questions.filter(q=>answers[q.id].correct&&!answers[q.id].assisted).length
  const path=[...a.path]
  if(set.kind==='probe'){
    const level=score===3?['A1','A2','B1'][['A1','A2','B1'].indexOf(set.level)+1]:score===2?set.level:null
    const next=level&&`${set.area}-${level}-${score===2?'confirm':'probe'}`
    if(next&&!path.includes(next))path.push(next)
  }
  return {...a,answers,path}
}
export function checkAssessmentRecord(state:Assessments,id:string,setId:string):Assessments{
  const a=state.records.find(r=>r.id===id)
  if(!a)return state
  const seen=[...new Set([...(a.seen??[]),...state.records.filter(r=>r.id!==id).flatMap(r=>Object.keys(r.answers))])]
  const next=checkAssessment({...a,seen},setId)
  return {...state,records:state.records.map(r=>r.id===id?next:r)}
}
export function previewAllocation(study:Study,state:Assessments,a:Assessment|undefined):Allocation{
  const accepted=state.allocation
  if(a&&accepted?.day===study.day&&accepted.assessmentId===a.id)return {...accepted,minutes:{...accepted.minutes}}
  const reserve=reserveFor(state,a,study.day)
  return {...proposal(study,reserve),...(reserve&&a?{assessmentId:a.id}:{})}
}
export function finishAssessment(a:Assessment){
  const short=a.path.every(id=>bank.find(s=>s.id===id)!.questions.every(q=>a.answers[q.id]))
  return {...a,complete:short&&(a.unavailable.includes('listening'))&&(a.writingSubmitted||a.unavailable.includes('writing'))&&(a.speakingComplete||a.unavailable.includes('speaking'))}
}
export function assessmentEstimate(a:Assessment,area:Area){
  const sets=bank.filter(s=>s.area===area&&a.path.includes(s.id))
  const rows=sets.flatMap(s=>s.questions.flatMap(q=>a.answers[q.id]?[a.answers[q.id]]:[]))
  const independent=rows.filter(r=>!r.assisted)
  const passed=sets.filter(s=>s.questions.every(q=>a.answers[q.id]?.correct&&!a.answers[q.id]?.assisted))
  const level=passed.sort((x,y)=>x.level.localeCompare(y.level)).at(-1)?.level??null
  return {area,level,correct:independent.filter(r=>r.correct).length,total:independent.length,assisted:rows.length-independent.length,status:area==='speaking'?'Unassessed independent practice':a.unavailable.includes(area)?'Unavailable':area==='writing'?'Pending expert grading':!rows.length?'Not attempted':level?'Tentative, low confidence':'Insufficient evidence; practise A1'}
}
export function proposal(study:Study,reserve:0|45|75):Allocation{
  const target=reserve===45?{revision:15,grammar:50,vocabulary:40,reading:35,listening:40,writing:35,speaking:40}:reserve===75?{revision:20,grammar:45,vocabulary:35,reading:30,listening:35,writing:30,speaking:30}:baseline
  return {minutes:{...target},assessment:reserve,day:study.day}
}
export function validAssessments(state:Assessments){
  if(!rec(state)||Object.keys(state).length!==4||!Array.isArray(state.records)||state.records.length>200||typeof state.dismissed!=='boolean'||!(state.allocation===null||validAllocation(state.allocation)))return false
  const ids=new Set<string>()
  return state.records.every(a=>{
    if(!rec(a)||Object.keys(a).length!==12+('help' in a?1:0)+('seen' in a?1:0)||typeof a.id!=='string'||!/^[a-z0-9-]{1,80}$/.test(a.id)||ids.has(a.id)||!natural(a.day)||!['diagnostic','scheduled','optional'].includes(a.kind)||(a.kind==='scheduled'&&a.day%7!==0)||!areas.includes(a.current)||!Array.isArray(a.path)||new Set(a.path).size!==a.path.length||!a.path.every(id=>bank.some(s=>s.id===id))||!rec(a.drafts)||!rec(a.answers)||![a.skipped,a.writingSubmitted,a.speakingComplete,a.complete].every(v=>typeof v==='boolean')||!Array.isArray(a.unavailable)||!a.unavailable.every(x=>areas.includes(x))||('help' in a&&(!Array.isArray(a.help)||!a.help.every(id=>a.path.includes(id))))||('seen' in a&&(!Array.isArray(a.seen)||!a.seen.every(id=>bank.some(s=>s.questions.some(q=>q.id===id))))))return false
    ids.add(a.id)
    const qs=bank.filter(s=>a.path.includes(s.id)).flatMap(s=>s.questions)
    return Object.entries(a.drafts).every(([id,text])=>qs.some(q=>q.id===id)&&typeof text==='string'&&text.length<=2000)&&Object.entries(a.answers).every(([id,v])=>qs.some(q=>q.id===id)&&rec(v)&&Object.keys(v).length===3&&typeof v.answer==='string'&&v.answer.length<=2000&&typeof v.correct==='boolean'&&typeof v.assisted==='boolean')
  })&&(state.active===null||ids.has(state.active))
}
