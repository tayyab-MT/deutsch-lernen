import {Writing} from './Writing.tsx'
import {Speaking} from './Speaking.tsx'
import {Assessment} from './Assessment.tsx'
import {manifest} from '../shared/curriculum.ts'
import {Practice,beginPractice} from './Practice.tsx'
import {done} from '../shared/exercise.ts'
import {practiceSets} from '../shared/skills.ts'
import type {useStudy} from './useStudy.ts'
import {Grammar} from './Grammar.tsx'
import {Literacy} from './Literacy.tsx'
import {Vocabulary} from './Vocabulary.tsx'
import {WordLookup,WordReferences} from './WordLookup.tsx'
import {referenceEntries} from '../shared/skills.ts'
import {ids,minutes,draftLimit,type Study,type Section} from '../shared/study.ts'
import styles from './workspace.module.css'

const sections:Record<Section,{title:string,goal:string,german:string,english:string}>={
  revision:{title:'Revision',goal:'Recall a greeting and introduce yourself.',german:'Guten Tag, ich heiße Alex.',english:'Good afternoon, my name is Alex.'},
  grammar:{title:'Grammar',goal:'Introduce yourself with sein and haben.',german:'Ich bin Alex. Ich habe Informatik studiert.',english:'I’m Alex. I studied computer science.'},
  vocabulary:{title:'Vocabulary',goal:'Describe your education and interests.',german:'das Studium · der Abschluss · die Erfahrung',english:'university studies · qualification · experience'},
  reading:{title:'Reading',goal:'Read a short professional profile.',german:'Lea kommt aus Köln. Sie arbeitet in Berlin als Entwicklerin.',english:'Lea is from Cologne. She works in Berlin as a developer.'},
  listening:{title:'Listening',goal:'Recognise a greeting and a name.',german:'Guten Morgen, mein Name ist Weber.',english:'Good morning, my name is Weber.'},
  writing:{title:'Writing',goal:'Open an email to a recruiter.',german:'Vielen Dank für die Einladung zum Gespräch.',english:'Thank you for inviting me to the interview.'},
  speaking:{title:'Speaking',goal:'Tell an interviewer about your interests.',german:'Ich interessiere mich für Softwareentwicklung.',english:'I’m interested in software development.'}
}
export const title=(key:Section)=>sections[key].title
function state(study:Study,id:Section) {
  const entry=study.sections[id]
  return entry?.complete?'Complete':entry?.draft||(id==='grammar'&&study.lesson)||(id==='writing'&&study.writing)||(id==='speaking'&&study.speaking)||(id==='reading'&&study.literacy?.reading)||(id==='listening'&&study.literacy?.listening)||(id==='vocabulary'&&study.vocabulary)||(id==='revision'&&study.vocabulary?.attempts.some(a=>a.review))?'In progress':'Not started'
}

type Props={
  learner:ReturnType<typeof useStudy>
  assessment:boolean
  showAssessment:(value:boolean)=>void
  study:Study
  section:Section|null
  select:(id:Section|null)=>void
  change:(study:Study)=>void
}
export function Plan({study,section,select,change,learner,assessment,showAssessment}:Props) {
  if(assessment)return <Assessment study={study} change={change} back={()=>showAssessment(false)}/>
  if(section==='writing')return <Writing study={study} change={change} learner={learner} back={()=>select(null)}/>
  if(section==='speaking')return <Speaking study={study} change={change} back={()=>select(null)}/>
  if(section==='revision'&&study.day===1&&!study.vocabulary?.attempts.length){
    const warmup=practiceSets.find(s=>s.id==='greetings-easier')!
    return <article><div className={styles.bread}><button onClick={()=>select(null)}>Day 1</button> · Revision</div><h1>Revision warm-up</h1><p>No earlier material yet. Practise greetings before starting the new lesson.</p>{study.practice?.current===warmup.id?<Practice study={study} change={next=>change({...next,sections:{...next.sections,revision:{draft:study.sections.revision?.draft??'',complete:done(next.practice!,warmup)}}})} back={()=>select(null)}/>:<button onClick={()=>change(beginPractice(study,warmup.id))}>Start revision warm-up</button>}<button onClick={()=>select('vocabulary')}>Open vocabulary practice</button></article>
  }
  if(section==='reading'||section==='listening')return <Literacy key={section} id={section} study={study} change={change} back={()=>select(null)}/>
  if(section==='vocabulary'||section==='revision')return <Vocabulary study={study} change={change} review={section==='revision'} back={()=>select(null)}/>
  if(section==='grammar') return <WordReferences.Provider value={ids=>{const next=referenceEntries(study,ids);if(next!==study)change(next)}}><WordLookup/><Grammar study={study} change={change} back={()=>select(null)}/></WordReferences.Provider>
  const unfinished=ids.filter(id=>!study.sections[id]?.complete)
  const allocation=study.assessments?.allocation
  const timings=allocation?.day===study.day?allocation.minutes:minutes
  const reserve=allocation?.day===study.day?allocation.assessment:0
  if(study.day>1) return <article>
    <div className={styles.label}>Day {study.day}</div>
    <h1>End of the Day 1 pilot</h1>
    <button onClick={()=>select('revision')}>Review Day 1 vocabulary</button>
    <p>Day 2 lessons are not available yet. Your Day 1 work is saved.</p>
    {allocation?.day===study.day&&<p>Accepted plan: {Object.entries(timings).map(([id,value])=>id+' '+value+' min').join(' · ')} · Assessment {reserve} min · Total 300 min.</p>}
    <h2 className={styles.subhead}>Unfinished from Day 1</h2>
    {!unfinished.length && <p>All sections complete.</p>}
    {unfinished.map(id=><p key={id}><button onClick={()=>select(id)}>{title(id)} · {state(study,id)}</button></p>)}
    <button onClick={()=>showAssessment(true)}>Diagnostic and assessment</button>
    <button onClick={()=>change({...study,day:Math.min(10000,study.day+1)})}>Next day</button>
    <button className={styles.primary} onClick={()=>change({...study,day:study.day-1})}>Previous day</button>
  </article>
  const resume=study.last && !study.sections[study.last]?.complete ? study.last : unfinished[0]??study.last??'revision'
  return <article>
    <div className={styles.label}>Day 1 &nbsp; / &nbsp; Introductions</div>
    <h1 lang="de">Sich vorstellen</h1>
    <p>Introduce yourself, talk about your studies and describe your interests.</p><button onClick={()=>showAssessment(true)}>Diagnostic and assessment</button>
    <details><summary>Curriculum</summary><p>Day 1: introductions. Later curriculum is planned.</p>{manifest.sections.map(s=><button key={s.id} onClick={()=>select(s.id as Section)}>{title(s.id as Section)} · {s.activity}</button>)}</details>
    <details><summary>Progress report</summary><p>Completion records submitted/reported work, not mastery.</p>{ids.map(id=><p key={id}>{title(id)}: {state(study,id)}</p>)}<p>Speaking: {study.speaking?.completed.length??0} independent tasks complete; unassessed. Writing: {study.writing?.submissions.length??0} submitted revisions. Listening audio remains unavailable; text fallback is labelled.</p></details>
    <div className={styles.actions}>
      <button className={styles.primary} onClick={()=>select(resume)}>
        {study.last?'Resume learning':'Start learning'}
      </button>
      <span>{title(resume)}</span>
    </div>
    <div className={styles.summary}>
      <strong>Study plan · 5 hours</strong>
      <span>{ids.length-unfinished.length} of {ids.length} complete</span>
    </div>
    {reserve>0&&<p>Assessment · {reserve} min · Total with sections: 300 min</p>}
    {ids.map(id=><button key={id} className={styles.row} onClick={()=>select(id)}>
      <strong>{title(id)}</strong>
      <span>{timings[id]} min</span>
      <span data-complete={study.sections[id]?.complete}>{state(study,id)}</span>
    </button>)}
    <div className={styles.advance}><button onClick={()=>change({...study,day:study.day+1})}>Next day</button></div>
  </article>
}
