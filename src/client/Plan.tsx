import {ids,minutes,draftLimit,type Study,type Section} from '../shared/study.ts'
import styles from './workspace.module.css'

const sections=[
  ['Revision','Recall a greeting and introduce yourself.','Guten Tag, ich heiße Alex.','Good afternoon, my name is Alex.'],
  ['Grammar','Introduce yourself with sein and haben.','Ich bin Alex. Ich habe Informatik studiert.','I’m Alex. I studied computer science.'],
  ['Vocabulary','Describe your education and interests.','das Studium · der Abschluss · die Erfahrung','university studies · qualification · experience'],
  ['Reading','Read a short professional profile.','Lea kommt aus Köln. Sie arbeitet in Berlin als Entwicklerin.','Lea is from Cologne. She works in Berlin as a developer.'],
  ['Listening','Recognise a greeting and a name.','Guten Morgen, mein Name ist Weber.','Good morning, my name is Weber.'],
  ['Writing','Open an email to a recruiter.','Vielen Dank für die Einladung zum Gespräch.','Thank you for inviting me to the interview.'],
  ['Speaking','Tell an interviewer about your interests.','Ich interessiere mich für Softwareentwicklung.','I’m interested in software development.']
].map(([title,goal,german,english])=>({title,goal,german,english}))


export const title=(key:Section)=>sections[ids.indexOf(key)].title
function state(study:Study,id:Section) {
  const entry=study.sections[id]
  return entry?.complete?'Complete':entry?.draft?'In progress':'Not started'
}

type Props={
  study:Study
  section:Section|null
  select:(id:Section|null)=>void
  change:(study:Study)=>void
}
export function Plan({study,section,select,change}:Props) {
  const unfinished=ids.filter(id=>!study.sections[id]?.complete)
  if(study.day===2) return <article>
    <div className={styles.label}>Day 2</div>
    <h1>End of the Day 1 pilot</h1>
    <p>Day 2 lessons are not available yet. Your Day 1 work is saved.</p>
    <h2 className={styles.subhead}>Unfinished from Day 1</h2>
    {!unfinished.length && <p>All sections complete.</p>}
    {unfinished.map(id=><p key={id}>{title(id)} · {state(study,id)}</p>)}
    <button className={styles.primary} onClick={()=>change({...study,day:1})}>Previous day</button>
  </article>
  if(section){
    const item=sections[ids.indexOf(section)]
    const entry=study.sections[section]??{draft:'',complete:false}
    function edit(draft:string,complete:boolean){
      change({...study,sections:{...study.sections,[section!]:{draft,complete}}})
    }
    return <article>
      <div className={styles.label}>Day 1 &nbsp; / &nbsp; {item.title}</div>
      <h1 lang="de">Sich vorstellen</h1>
      <p>{item.goal}</p>
      <blockquote key={section}><div lang="de">{item.german}</div>
        <details><summary>English translation</summary>{item.english}</details>
      </blockquote>
      <label htmlFor="draft">Your draft</label>
      <textarea lang="de" key={section} id="draft" rows={4} maxLength={draftLimit} value={entry.draft}
        placeholder="Write your own example…" onChange={e=>edit(e.target.value,false)}/>
      <div className={styles.actions}>
        <button className={styles.primary} onClick={()=>edit(entry.draft,!entry.complete)}>
          {entry.complete?'Mark unfinished':'Mark complete'}
        </button>
        <button onClick={()=>select(null)}>Back to overview</button>
      </div>
    </article>
  }
  const resume=study.last && !study.sections[study.last]?.complete ? study.last : unfinished[0]??study.last??'revision'
  return <article>
    <div className={styles.label}>Day 1 &nbsp; / &nbsp; Introductions</div>
    <h1 lang="de">Sich vorstellen</h1>
    <p>Introduce yourself, talk about your studies and describe your interests.</p>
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
    {ids.map(id=><button key={id} className={styles.row} onClick={()=>select(id)}>
      <strong>{title(id)}</strong>
      <span>{minutes[id]} min</span>
      <span data-complete={study.sections[id]?.complete}>{state(study,id)}</span>
    </button>)}
    <div className={styles.advance}><button onClick={()=>change({...study,day:2})}>Next day</button></div>
  </article>
}
