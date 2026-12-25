import {createContext,useContext,useRef,useState} from 'react'
import notes from '../../content/grammar/introductions.md?raw'
import sets from '../../content/exercises/introductions.json'
import {answerLimit,done,completeLesson,checkSet,editing,emptyLesson,retry,type Lesson} from '../shared/exercise.ts'
import type {Study} from '../shared/study.ts'
import styles from './grammar.module.css'
import {WordLookup} from './WordLookup.tsx'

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
const termPattern=new RegExp('\\b('+terms.map(([name])=>name).join('|')+')\\b','gi')
function TeachingNotes({id}:{id:string}){
  const reference=useRef<HTMLDetailsElement>(null)
  function lookup(term:string){
    filter(term)
    if(reference.current){
      reference.current.open=true
      reference.current.querySelector('input')?.focus()
    }
  }
  const [query,filter]=useState('')
  // Filter by exact term name so clicking a term shows ONLY that term's info,
  // not terms whose descriptions merely contain the word.
  const entries=terms.filter(([term])=>term.toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <details open><summary>Lesson</summary>
      {explanations[id].map((line:string)=><p key={line}>
        {line.split(termPattern).map((part,i)=>i%2===0 ? part :
          <button key={i} className={styles.term} onClick={()=>lookup(part)}>{part}</button>)}
      </p>)}
    </details>
    <details ref={reference}>
    <summary>Verb table and grammar terms</summary>
    <table><thead><tr>{['Pronoun','Meaning','sein','haben'].map(h=><th key={h}>{h}</th>)}</tr></thead>
      <tbody>{forms.map(row=><tr key={row[0]}>{row.map(word=><td key={word}>{word}</td>)}</tr>)}</tbody>
    </table>
    <input type="search" aria-label="Find a grammar term" placeholder="Find a grammar term" value={query} onChange={e=>filter(e.target.value)}/>
    <dl>{entries.map(([term,text])=><div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
    <div><WordLookup word="sein"/><WordLookup word="haben"/></div>
    {!entries.length && <p>No matching terms.</p>}
    </details>
  </>
}

import type {Target} from '../shared/tutor.ts'
export const SelectQuestion=createContext<(target:Target)=>void>(()=>{})
type Question=typeof sets[number]['questions'][number]
const objectives:Record<string,string>={order:'Word order',pronouns:'Pronouns',sein:'Form of sein',haben:'Form of haben'}
type ItemProps={question:Question,n:number,lesson:Lesson,save:(next:Lesson)=>void}
function Item({question:q,n,lesson,save}:ItemProps){
  const select=useContext(SelectQuestion)
  const id=q.id
  const attempts=lesson.history[id]??[]
  const last=attempts.at(-1)
  const open=editing(lesson,id)
  const hinted=lesson.hints.includes(id)
  return <div className={styles.item}>
    <small>{objectives[q.objective]}</small>
    <div id={id+'-prompt'}><strong>{n}.</strong> {q.prompt}</div>
    {attempts.map((a,i)=><div key={i}>
      <div className={styles.attempt}>
        <span lang="de">{a.answer}</span>
        <small data-correct={a.correct}>{a.correct?'Correct':'Review'}</small>
        <small>{a.assisted?'Assisted':'Independent'}</small>
      </div>
      {a.feedback!=='exact' && <p>
        {a.feedback==='incidental'?'Word order correct. Article correction':a.feedback==='form'?'Standard spelling':'Expected answer'} · <strong lang="de">{a.correction}</strong>
      </p>}
      {!a.correct&&<button type="button" onClick={()=>select({question:id,attempt:i})}>Review with tutor</button>}
      <details><summary>Why?</summary>{a.explanation}</details>
    </div>)}
    {last && !open && !last.correct &&
      <button type="button" aria-label={'Retry '+n} onClick={()=>save(retry(lesson,[id]))}>Retry</button>}
    {open && <>
      <div className={styles.line}>
        <input onFocus={()=>select({question:id,attempt:null})} lang="de" aria-labelledby={id+'-prompt'} required maxLength={answerLimit}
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

export function Grammar({study,change,back}:{study:Study,change:(study:Study)=>void,back:()=>void}){
  const lesson=study.lesson??emptyLesson
  const index=Math.max(0,sets.findIndex(s=>s.id===lesson.current))
  const set=sets[index]
  const heading=useRef<HTMLHeadingElement>(null)
  const complete=completeLesson(lesson,sets)
  const submitted=done(lesson,set)
  const missed=set.questions.filter(q=>lesson.history[q.id]?.at(-1)?.correct===false)
  const oldDraft=study.sections.grammar?.draft??''
  function save(next:Lesson){
    change({...study,lesson:next,sections:{...study.sections,grammar:{
      draft:oldDraft,complete:completeLesson(next,sets)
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
      <TeachingNotes id={set.id}/>
      <form onSubmit={e=>{e.preventDefault();save(checkSet(lesson,set.questions,{day:study.day,set:set.id,fresh:false}))}}>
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
