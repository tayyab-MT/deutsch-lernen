import {useRef,useState} from 'react'
import notes from '../../content/grammar/introductions.md?raw'
import sets from '../../content/exercises/introductions.json'
import {answerLimit,checkSet,editing,emptyLesson,retry,type Lesson} from '../shared/exercise.ts'
import type {Study} from '../shared/study.ts'
import styles from './grammar.module.css'

const explanations=Object.fromEntries(notes.replaceAll('\r','').split(/^## /m).filter(Boolean).map(block=>{
  const [id,...paragraphs]=block.trim().split('\n\n')
  return [id,paragraphs]
}))
const terms=[
  ['Subject','Who or what a sentence is about. In “Alex ist hier”, Alex is the subject.'],
  ['Pronoun','A word used in place of a name or noun, like ich (I) or wir (we).'],
  ['Verb','A word for an action or state. Sein means to be.'],
  ['Infinitive','The dictionary form of a verb, such as haben.'],
  ['Conjugation','Changing the verb to match its subject and tense. Ich habe, du hast.'],
  ['Main clause','A group of words that can stand as a sentence on its own.'],
  ['Position','A place in sentence order. Am Montag takes a single position.']
]
const forms=[
  ['ich','I','bin','habe'],['du','you · familiar','bist','hast'],
  ['er / sie / es','he / she / it','ist','hat'],['wir','we','sind','haben'],
  ['ihr','you · familiar plural','seid','habt'],['sie / Sie','they / formal you','sind','haben']
]
function Reference(){
  const [query,filter]=useState('')
  const entries=terms.filter(row=>row.join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return <details>
    <summary>Verb table and grammar terms</summary>
    <table><thead><tr>{['Pronoun','Meaning','sein','haben'].map(h=><th key={h}>{h}</th>)}</tr></thead>
      <tbody>{forms.map(row=><tr key={row[0]}>{row.map(word=><td key={word}>{word}</td>)}</tr>)}</tbody>
    </table>
    <input type="search" aria-label="Find a grammar term" placeholder="Find a grammar term" value={query} onChange={e=>filter(e.target.value)}/>
    <dl>{entries.map(([term,text])=><div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
    {!entries.length && <p>No matching terms.</p>}
  </details>
}

type Question=typeof sets[number]['questions'][number]
type ItemProps={question:Question,n:number,lesson:Lesson,save:(next:Lesson)=>void}
function Item({question:q,n,lesson,save}:ItemProps){
  const id=q.id
  const attempts=lesson.history[id]??[]
  const last=attempts.at(-1)
  const open=editing(lesson,id)
  const hinted=lesson.hints.includes(id)
  return <div className={styles.item}>
    <div id={id+'-prompt'}><strong>{n}.</strong> {q.prompt}</div>
    {attempts.map((a,i)=><div key={i} className={styles.attempt}>
      <span lang="de">{a.answer}</span>
      <small data-correct={a.correct}>{a.correct?'Correct':'Review'}</small>
      <small>{a.assisted?'Assisted':'Independent'}</small>
    </div>)}
    {last && !open && <>
      {last.feedback!=='exact' && <p>
        {last.feedback==='incidental'?'Word order correct. Article correction':last.feedback==='form'?'Standard spelling':'Expected answer'} · <strong lang="de">{last.correction}</strong>
      </p>}
      <details><summary>Why?</summary>{last.explanation}</details>
      {!last.correct && <button type="button" aria-label={'Retry '+n} onClick={()=>save(retry(lesson,[id]))}>Retry</button>}
    </>}
    {open && <>
      <div className={styles.line}>
        <input lang="de" aria-labelledby={id+'-prompt'} required maxLength={answerLimit}
          autoComplete="off" spellCheck={false} value={lesson.drafts[id]??''}
          onChange={e=>save({...lesson,drafts:{...lesson.drafts,[id]:e.target.value}})}/>
        {!hinted && <button type="button" aria-label={'Hint '+n}
          onClick={()=>save({...lesson,hints:[...lesson.hints,id]})}>Hint</button>}
      </div>
      {hinted && <p>{q.hint}</p>}
      {(hinted||last) && <small>This attempt counts as assisted.</small>}
    </>}
  </div>
}

function done(lesson:Lesson,set:typeof sets[number]){
  return set.questions.every(q=>!editing(lesson,q.id))
}
export function Grammar({study,change,back}:{study:Study,change:(study:Study)=>void,back:()=>void}){
  const lesson=study.lesson??emptyLesson
  const index=Math.max(0,sets.findIndex(s=>s.id===lesson.current))
  const set=sets[index]
  const heading=useRef<HTMLHeadingElement>(null)
  const complete=sets.every(s=>done(lesson,s))
  const submitted=done(lesson,set)
  const missed=set.questions.filter(q=>lesson.history[q.id]?.at(-1)?.correct===false)
  const oldDraft=study.sections.grammar?.draft??''
  function save(next:Lesson){
    change({...study,lesson:next,sections:{...study.sections,grammar:{
      draft:oldDraft,complete:sets.every(s=>done(next,s))
    }}})
  }
  function go(id:string){
    save({...lesson,current:id})
    heading.current?.focus()
    heading.current?.scrollIntoView({block:'start'})
  }
  return <article className={styles.lesson}>
    <div className={styles.line}>
      <span>Day 1 / Grammar</span>
      <select aria-label="Question set" value={set.id} onChange={e=>go(e.target.value)}>
        {sets.map((s,i)=><option key={s.id} value={s.id}>{i+1}. {s.title}{done(lesson,s)?' · Done':''}</option>)}
      </select>
    </div>
    <h1 tabIndex={-1} ref={heading}>{set.title}</h1>
    <p>Set {index+1} of {sets.length} · {set.questions.length} questions</p>
    {oldDraft && <details><summary>Your earlier grammar draft</summary><p>{oldDraft}</p></details>}
    <div key={set.id}>
      <details open><summary>Lesson</summary>
        {explanations[set.id].map((line:string)=><p key={line}>{line}</p>)}
      </details>
      <Reference/>
      <form onSubmit={e=>{e.preventDefault();save(checkSet(lesson,set.questions))}}>
        <h2>{set.id==='check'?'Final practice check':'Practice'}</h2>
        <p>{set.instructions}</p>
        {set.questions.map((q,i)=><Item key={q.id} question={q} n={i+1} lesson={lesson} save={save}/>)}
        {!submitted && <button className={styles.primary} disabled={set.questions.some(q=>
          editing(lesson,q.id)&&!lesson.drafts[q.id]?.trim())}>Check answers</button>}
      </form>
    </div>
    {submitted && <div aria-live="polite">
      <strong>{set.questions.length-missed.length} of {set.questions.length} correct</strong>
      {missed.length>0 && <button onClick={()=>save(retry(lesson,missed.map(q=>q.id)))}>Retry missed</button>}
      {complete && <p>Grammar complete. Use a pronoun, match sein or haben to it, and put the verb second in a statement. Mastery needs a later review.</p>}
    </div>}
    <div className={styles.line}>
      <button onClick={back}>Back to overview</button>
      {index>0 && <button onClick={()=>go(sets[index-1].id)}>Previous set</button>}
      {index<sets.length-1 && <button className={styles.primary} onClick={()=>go(sets[index+1].id)}>Next set</button>}
    </div>
  </article>
}
