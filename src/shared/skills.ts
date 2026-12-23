import sets from '../../content/exercises/introductions.json' with {type:'json'}
import type {Study} from './study.ts'
import {skillLevel,type Evidence} from './review.ts'
import {lexicon} from './vocabulary.ts'
export function skillEvidence(study:Study){
  const rows:{key:string,objective:string,answer:string,correction:string,explanation:string,incidental:boolean,evidence:Evidence}[]=[]
  for(const set of sets)for(const q of set.questions){
    for(const [index,a]of (study.lesson?.history[q.id]??[]).entries()){
      const key='grammar/'+q.id+'/'+index
      rows.push({key,objective:q.objective,answer:a.answer,correction:a.correction,explanation:a.explanation,incidental:a.feedback==='incidental',
        evidence:{id:key,set:set.id,day:null,correct:a.correct,assisted:a.assisted,fresh:false}})
    }
  }
  for(const a of study.vocabulary?.attempts??[])rows.push({key:a.id,objective:'vocabulary-'+a.direction,answer:a.answer,correction:lexicon.find(e=>e.id===a.entry)?.[a.direction==='recognition'?'meaning':'word']??'Unknown entry',explanation:'Compare your answer with the dictionary entry.',incidental:false,
    evidence:{id:a.id,set:a.set,day:a.day,correct:a.correct,assisted:a.assisted,fresh:false}})
  return rows
}
export function skillSummary(study:Study){
  const rows=skillEvidence(study)
  return [...new Set(rows.map(r=>r.objective))].map(objective=>{
    const observations=rows.filter(r=>r.objective===objective)
    const independent=observations.filter(r=>!r.evidence.assisted)
    return {objective,level:skillLevel(observations.map(r=>r.evidence)),attempts:independent.length,correct:independent.filter(r=>r.evidence.correct).length,mistakes:observations.filter(r=>!r.evidence.correct)}
  })
}
