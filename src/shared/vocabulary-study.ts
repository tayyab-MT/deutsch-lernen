import {lexicon} from './vocabulary.ts'
import {dueDay} from './review.ts'
export type Recall={id:string,entry:string,direction:'recognition'|'production',answer:string,correct:boolean,assisted:boolean,day:number,set:string}
export type VocabularyState={set:string,selected:string,direction:'recognition'|'production',drafts:Record<string,string>,revealed:string[],attempts:Recall[],introduced:Record<string,number>,reviewed:Record<string,number>}
export const emptyVocabulary:VocabularyState={set:'initial',selected:'sein',direction:'recognition',drafts:{},revealed:[],attempts:[],introduced:{},reviewed:{}}
const known=(id:string)=>lexicon.some(e=>e.id===id)
const natural=(n:unknown):n is number=>Number.isSafeInteger(n)&&Number(n)>=1
const text=(s:unknown):s is string=>typeof s==='string'&&s.length<=2000
const record=(v:unknown)=>v!==null&&typeof v==='object'&&!Array.isArray(v)
export function validVocabulary(v:VocabularyState){
  if(!v||Object.keys(v).length!==8||!text(v.set)||!v.set||!known(v.selected)||!['recognition','production'].includes(v.direction)||
    !record(v.drafts)||!record(v.introduced)||!record(v.reviewed)||!Array.isArray(v.revealed)||!v.revealed.every(known)||!Array.isArray(v.attempts))return false
  if(!Object.entries(v.drafts).every(([id,s])=>known(id)&&text(s))||
    !Object.entries(v.introduced).every(([id,n])=>known(id)&&natural(n))||
    !Object.entries(v.reviewed).every(([id,n])=>known(id)&&Number.isInteger(n)&&n>=0&&n<=4))return false
  const ids=new Set<string>()
  return v.attempts.every(a=>{
    if(!a||Object.keys(a).length!==8||!known(a.entry)||!text(a.id)||!a.id||ids.has(a.id)||!text(a.answer)||!text(a.set)||!a.set||
      !natural(a.day)||!['recognition','production'].includes(a.direction)||typeof a.correct!=='boolean'||typeof a.assisted!=='boolean')return false
    ids.add(a.id);return true
  })
}
export function dueEntries(state:VocabularyState,day:number){
  return lexicon.filter(e=>{
    const introduced=state.introduced[e.id]
    const due=introduced&&dueDay(introduced,state.reviewed[e.id]??0)
    return due!==null&&due!==undefined&&due<=day
  })
}
export const normalize=(s:string)=>s.trim().toLowerCase().normalize('NFC').replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').replaceAll('ß','ss').replace(/[.!?]$/,'')
export function submitRecall(state:VocabularyState,ids:string[],day:number,set:string,review=false):VocabularyState{
  const attempts=[...state.attempts],introduced={...state.introduced},reviewed={...state.reviewed}
  for(const entry of ids){
    const e=lexicon.find(e=>e.id===entry)
    if(!e||!state.drafts[entry]?.trim())return state
    const id=set+'/'+entry+'/'+state.direction
    if(attempts.some(a=>a.id===id))continue
    const assisted=state.revealed.includes(entry)||attempts.some(a=>a.entry===entry&&a.direction===state.direction&&a.day===day)
    const answer=state.drafts[entry]
    const correct=normalize(answer)===normalize(state.direction==='recognition'?e.meaning:e.word)
    attempts.push({id,entry,direction:state.direction,answer,correct,assisted,day,set})
    introduced[entry]??=day
    if(review&&correct&&!assisted&&dueEntries(state,day).some(e=>e.id===entry))reviewed[entry]=(reviewed[entry]??0)+1
  }
  return {...state,attempts,introduced,reviewed}
}
