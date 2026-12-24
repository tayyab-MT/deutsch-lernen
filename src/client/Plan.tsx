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
  return entry?.complete?'Complete':entry?.draft||(id==='grammar'&&study.lesson)||(id==='vocabulary'&&study.vocabulary)||(id==='revision'&&study.vocabulary?.attempts.some(a=>a.review))?'In progress':'Not started'
}

type Props={
  study:Study
  section:Section|null
  select:(id:Section|null)=>void
  change:(study:Study)=>void
}
export function Plan({study,section,select,change}:Props) {
  if(section==='reading'||section==='listening')return <Literacy key={section} id={section} study={study} change={change}/>
  if(section==='vocabulary'||section==='revision')return <Vocabulary study={study} change={change} review={section==='revision'}/>
  if(section==='grammar') return <WordReferences.Provider value={ids=>{const next=referenceEntries(study,ids);if(next!==study)change(next)}}><WordLookup/><Grammar study={study} change={change} back={()=>select(null)}/></WordReferences.Provider>
  const unfinished=ids.filter(id=>!study.sections[id]?.complete)
  if(study.day===2) return <article>
    <div className={styles.label}>Day 2</div>
    <h1>End of the Day 1 pilot</h1>
    <button onClick={()=>select('revision')}>Review Day 1 vocabulary</button>
    <p>Day 2 lessons are not available yet. Your Day 1 work is saved.</p>
    <h2 className={styles.subhead}>Unfinished from Day 1</h2>
    {!unfinished.length && <p>All sections complete.</p>}
    {unfinished.map(id=><p key={id}>{title(id)} · {state(study,id)}</p>)}
    <button className={styles.primary} onClick={()=>change({...study,day:1})}>Previous day</button>
  </article>
  if(section){
    const item=sections[section]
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
