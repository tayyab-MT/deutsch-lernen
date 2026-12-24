import sets from '../../content/exercises/introductions.json' with {type:'json'}
import practiceSets from '../../content/exercises/adaptation.json' with {type:'json'}
import type {Study} from './study.ts'
import type {Lesson} from './exercise.ts'
import {skillLevel,proficiencyDay,type Evidence} from './review.ts'
import {lexicon} from './vocabulary.ts'

export const objectiveNames:Record<string,string>={order:'Word order',pronouns:'Pronouns',sein:'Form of sein',haben:'Form of haben',articles:'Articles','vocabulary-recognition':'Vocabulary recognition','vocabulary-production':'Vocabulary production'}
export {practiceSets}
export function skillEvidence(study:Study){
  const rows:{key:string,target:string,objective:string,answer:string,correction:string,explanation:string,incidental:boolean,evidence:Evidence}[]=[]
  function collect(lesson:Lesson|undefined,bank:typeof sets|typeof practiceSets,area:string){
    for(const set of bank)for(const q of set.questions){
      for(const [index,a] of (lesson?.history[q.id]??[]).entries()){
        const key=area+'/'+q.id+'/'+index
        rows.push({key,target:q.id,objective:q.objective,answer:a.answer,correction:a.correction,explanation:a.explanation,
          incidental:q.objective==='order'&&'incidental' in q&&a.feedback==='incidental',
          evidence:{id:key,set:set.id,day:a.day??null,correct:a.correct,assisted:a.assisted,fresh:area==='practice'&&'kind' in set&&set.kind==='check'&&a.fresh===true}})
      }
    }
  }
  collect(study.lesson,sets,'grammar')
  collect(study.practice,practiceSets,'practice')
  for(const a of study.vocabulary?.attempts??[])rows.push({
    key:'vocabulary/'+a.id,target:a.entry,objective:'vocabulary-'+a.direction,answer:a.answer,
    correction:lexicon.find(e=>e.id===a.entry)?.[a.direction==='recognition'?'meaning':'word']??'Unknown entry',
    explanation:'Compare your answer with the dictionary entry. Noun recall includes the article.',incidental:false,
    evidence:{id:'vocabulary/'+a.id,set:a.set,day:a.day,correct:a.correct,assisted:a.assisted,fresh:false}
  })
  return rows.sort((a,b)=>(a.evidence.day??0)-(b.evidence.day??0))
}
export function skillSummary(study:Study){
  const rows=skillEvidence(study)
  return Object.keys(objectiveNames).map(objective=>{
    const observations=rows.filter(r=>r.objective===objective)
    const independent=observations.filter(r=>!r.evidence.assisted)
    const evidence=observations.map(r=>r.evidence)
    return {objective,level:skillLevel(evidence),proficientDay:proficiencyDay(evidence),attempts:independent.length,correct:independent.filter(r=>r.evidence.correct).length,mistakes:observations.filter(r=>!r.evidence.correct)}
  })
}
export function targetedVariants(objective:string){
  const prerequisite=objective==='order'?'pronouns':objective==='articles'?'articles':objective.startsWith('vocabulary-')?'vocabulary-recognition':'pronouns'
  return {
    prerequisite:practiceSets.find(s=>s.objective===prerequisite&&s.kind==='easier')!,
    easier:practiceSets.find(s=>s.objective===objective&&s.kind==='easier')!,
    harder:practiceSets.find(s=>s.objective===objective&&s.kind==='harder')
  }
}
export function dueSkillCheck(study:Study,objective:string){
  const summary=skillSummary(study).find(s=>s.objective===objective)
  if(!summary||summary.level!=='Proficient'||summary.proficientDay===null||study.day<=summary.proficientDay)return null
  const checks=practiceSets.filter(s=>s.objective===objective&&s.kind==='check')
  if(checks.some(s=>s.questions.some(q=>study.practice?.history[q.id]?.some(a=>a.day===study.day))))return null
  return checks.find(s=>s.questions.every(q=>!study.practice?.history[q.id]?.length))??null
}
export function adaptiveRecommendation(study:Study){
  const rows=skillEvidence(study)
  const independent=rows.filter(r=>r.objective==='vocabulary-production'&&!r.evidence.assisted)
  const recent=independent.slice(-12)
  const earlier=independent.slice(0,-12)
  if(earlier.length>=12&&earlier.filter(r=>r.evidence.correct).length*100<85*earlier.length&&recent.filter(r=>r.evidence.correct).length*100>=85*recent.length)
    return {id:'vocabulary-recovery',reason:`${recent.filter(r=>r.evidence.correct).length}/12 recent independent productive answers correct; retention improved.`,proposal:'Consider five more new vocabulary items, up to 30. Your five-hour plan and item count remain unchanged until you choose a future plan.'}
  if(independent.length>=12&&independent.filter(r=>r.evidence.correct).length*100<85*independent.length)
    return {id:'vocabulary-new-count',reason:`${independent.filter(r=>r.evidence.correct).length}/${independent.length} independent productive answers correct; below 85%.`,proposal:'Consider five fewer new vocabulary items on the next study day. On improved retention, recover toward 30 in increments of five. This is a proposal; your five-hour plan stays unchanged.'}
  const repeated=rows.find(r=>!r.evidence.correct&&!r.evidence.assisted&&new Set(rows.filter(other=>(!r.objective.startsWith('vocabulary-')||other.target===r.target)&&other.objective===r.objective&&!other.evidence.correct&&!other.evidence.assisted).map(other=>other.evidence.set)).size>=2)
  if(repeated)return {id:'mistake-refresher',reason:'Two independent misses on the same target across distinct sets.',proposal:'Try the easier variant and prerequisite refresher. Your five-hour plan stays unchanged.'}
  return null
}
