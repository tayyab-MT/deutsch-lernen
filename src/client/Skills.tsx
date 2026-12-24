import {useState} from 'react'
import sets from '../../content/exercises/introductions.json'
import {retry,emptyLesson} from '../shared/exercise.ts'
import {emptyVocabulary,pendingRecall} from '../shared/vocabulary-study.ts'
import type {Study,Section} from '../shared/study.ts'
import {adaptiveRecommendation,skillEvidence,skillSummary,targetedVariants,dueSkillCheck,objectiveNames,practiceSets,referenceEntries} from '../shared/skills.ts'
import {Practice,beginPractice} from './Practice.tsx'
import styles from './workspace.module.css'

export function Skills({study,change,openSection}:{study:Study,change:(study:Study)=>void,openSection:(section:Section)=>void}){
  const [practising,practice]=useState(false)
  const summaries=skillSummary(study)
  const rows=skillEvidence(study)
  const incidental=rows.filter(r=>r.incidental)
  const recommendation=adaptiveRecommendation(study)
  const pendingVocabulary=study.vocabulary?pendingRecall(study.vocabulary):false
  function start(id:string){change(beginPractice(study,id));practice(true)}
  function original(row:typeof rows[number]){
    const set=sets.find(s=>s.questions.some(q=>q.id===row.target))
    const authored=practiceSets.find(s=>s.questions.some(q=>q.id===row.target))
    if(set){change({...study,lesson:{...retry(study.lesson??emptyLesson,[row.target]),current:set.id}});openSection('grammar')}
    else if(authored){change({...study,practice:{...retry(study.practice!,[row.target]),current:authored.id}});practice(true)}
    else if(row.objective.startsWith('vocabulary-')){
      if(pendingVocabulary){openSection('vocabulary');return}
      const state=study.vocabulary??emptyVocabulary
      change({...study,vocabulary:{...state,set:crypto.randomUUID(),selected:row.target,direction:row.objective==='vocabulary-production'?'production':'recognition',drafts:{},revealed:[row.target],active:{ids:[row.target],review:false,mode:'recall'}}})
      openSection('vocabulary')
    }
  }
  return <article>
    <h1>Mistakes and skill progress</h1>
    <p>Proficient requires 12 independent attempts across multiple sets, with at least 85% correct. Mastered requires three fresh correct answers on a later study day. Assisted attempts do not enter the score.</p>
    {practising&&study.practice?<Practice study={study} change={change} back={()=>practice(false)}/>:<>
      {!rows.length&&<p>No evidence yet. Start with Grammar or Vocabulary.</p>}
      {study.practice&&<button onClick={()=>practice(true)}>Resume targeted practice</button>}
      {summaries.map(s=>{
        const variants=targetedVariants(s.objective)
        const due=dueSkillCheck(study,s.objective)
        const groups=[...new Set(s.mistakes.map(m=>m.target))].map(target=>s.mistakes.filter(m=>m.target===target))
        return <section className={styles.practiceItem} key={s.objective} aria-label={objectiveNames[s.objective]}>
          <h2>{objectiveNames[s.objective]} · {s.level}</h2><p>{s.correct} correct of {s.attempts} independent attempts · {s.mistakes.length} mistakes</p>
          {groups.map(group=><details key={group[0].target} onToggle={e=>{if(e.currentTarget.open){const next=referenceEntries(study,group.map(m=>m.pattern));if(next!==study)change(next)}}}><summary>{group[0].target} · {group.length} {group.length===1?'mistake':'mistakes'}</summary>
            {group.map(m=><div key={m.key}><p>{m.answer} → {m.correction}</p><p>{m.explanation}</p><p>{m.evidence.assisted?'Assisted':'Independent'} · {m.evidence.day===null?'Study day unknown':'Study day '+m.evidence.day}</p></div>)}
            <button onClick={()=>original(group.at(-1)!)}>{pendingVocabulary&&group[0].key.startsWith('vocabulary/')?'Resume saved vocabulary set':'Retry original'}</button>
          </details>)}
          <div className={styles.actions}><button onClick={()=>start(variants.prerequisite.id)}>Prerequisite practice · {objectiveNames[variants.prerequisite.objective]}</button>
            <button onClick={()=>start(variants.easier.id)}>Easier practice</button>{variants.harder&&<button onClick={()=>start(variants.harder!.id)}>Harder practice</button>}
            {due&&<button onClick={()=>start(due.id)}>Start fresh retention check</button>}
          </div>
          {s.level==='Proficient'&&!due&&<p>A fresh check requires a later study day and unused authored items. Completed or hinted checks cannot be replayed for mastery. This pilot supplies two fresh checks per objective.</p>}
        </section>
      })}
      {incidental.length>0&&<section><h2>Article patterns · {incidental.length}</h2><p>These answers earned word-order credit. An article correction does not establish a gender or case diagnosis.</p>
        {incidental.map(m=><div key={m.key}><p>{m.answer} → {m.correction}</p><p>{m.explanation}</p></div>)}
        <button onClick={()=>start('articles-easier')}>Practise articles separately</button>
      </section>}
      {recommendation&&!(study.dismissed??[]).includes(recommendation.id)&&<section><h2>Suggested refresher</h2><p><strong>Evidence:</strong> {recommendation.reason}</p><p>{recommendation.proposal}</p><button onClick={()=>change({...study,dismissed:[...new Set([...(study.dismissed??[]),recommendation.id])]})}>Dismiss suggestion</button></section>}
    </>}
  </article>
}
