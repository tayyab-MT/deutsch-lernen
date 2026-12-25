import {useEffect,useState} from 'react'
import {lexicon} from '../shared/vocabulary.ts'
import {emptyVocabulary,dueEntries,pendingRecall,recallResult,classifyRecall,type VocabularyState,type RecallSet} from '../shared/vocabulary-study.ts'
import {checkVocabulary,referenceEntries} from '../shared/skills.ts'
import type {Study} from '../shared/study.ts'
import {WordForms,WordName} from './WordLookup.tsx'
import styles from './workspace.module.css'

export function Vocabulary({study,change,review=false,back}: {study:Study,change:(s:Study)=>void,review?:boolean,back?:()=>void}){
  const state=study.vocabulary??emptyVocabulary
  const section=review?'revision':'vocabulary'
  const earlier=study.sections[section]?.draft
  const [query,filter]=useState('')
  const [browsing,browse]=useState(false)
  const entries=(review?dueEntries(state,study.day):lexicon).filter(e=>(e.word+' '+e.meaning+' '+e.category).toLowerCase().includes(query.toLowerCase()))
  const selected=entries.find(e=>e.id===state.selected)??entries[0]
  const result=(id:string)=>recallResult(state,id)
  const pending=pendingRecall(state)
  const active=!browsing&&(state.active?.review===review||pending)?state.active:undefined
  const group=active?.ids.map(id=>lexicon.find(e=>e.id===id)!)??[]
  const submitted=group.length>0&&group.every(e=>result(e.id))
  const save=(next:VocabularyState)=>change({...study,vocabulary:next})
  useEffect(()=>{
    let next=study
    if(active){
      const shown=submitted?active.ids:active.ids.filter(id=>state.revealed.includes(id))
      next=referenceEntries(next,shown)
    }else if(!review&&selected){
      const introduced=state.introduced[selected.id]===undefined
      const revealed=state.active?.ids.includes(selected.id)&&!state.revealed.includes(selected.id)
      if(introduced||revealed)next={...study,vocabulary:{...state,introduced:introduced?{...state.introduced,[selected.id]:study.day}:state.introduced,revealed:revealed?[...state.revealed,selected.id]:state.revealed}}
      next=referenceEntries(next,[selected.id])
    }
    if(next!==study)change(next)
  },[active,selected,state,study.day])
  useEffect(() => {
    if (review) {
      save({ ...state, revealed: [] })
    }
  }, [])

  function start(mode:RecallSet['mode'],next=false){
    let pool=entries
    if(next&&!review){
      const after=lexicon.findIndex(e=>e.id===group.at(-1)?.id)+1
      pool=[...lexicon.slice(after),...lexicon.slice(0,after)]
    }else if(!next&&!review&&selected){
      pool=entries.slice(entries.indexOf(selected))
    }
    const ids=pool.slice(0,3).map(e=>e.id)
    if(!ids.length)return
    // The detail just displayed this answer. Never label that item unaided.
    const revealed=!next&&!review&&selected?[selected.id]:[]
    save({...state,set:crypto.randomUUID(),selected:ids[0],drafts:{},revealed,active:{ids,review,mode},direction:mode==='context'?'recognition':state.direction})
    browse(false)
  }
  return <article><div className={styles.bread}><button onClick={back}>Day 1</button> · {review?'Revision':'Vocabulary'}</div><h1>{review?'Revision':'Vocabulary'}</h1>
    {earlier&&<details><summary>Your earlier {section} draft</summary><p>{earlier}</p></details>}
    <p>{review?'Reviews follow study days.':'30 words and phrases for introductions.'} No audio is available yet. These exercises use text.</p>
    {!active&&<>
      <label htmlFor="find-word">Find a word or category</label>
      <input className={styles.search} id="find-word" type="search" value={query} onChange={e=>filter(e.target.value)}/>
      {!entries.length&&<p>{review?'No vocabulary is due on this study day.':'No matching entries.'}</p>}
      {!!entries.length&&<>
        {review?<p>{entries.length} items due. Answers stay hidden until you check or reveal.</p>:<><div className={styles.wordList}><table><caption>Day 1 vocabulary</caption><thead><tr><th>German</th><th>Category</th><th>Review</th></tr></thead>
          <tbody>{entries.map(e=><tr key={e.id}><td><button aria-pressed={selected?.id===e.id} onClick={()=>save({...state,selected:e.id})}><WordName entry={e}/></button></td><td>{e.category}</td><td>{state.introduced[e.id]?'Seen':'New'}</td></tr>)}</tbody>
        </table></div>
        {selected&&<section aria-label="Entry details"><h2 lang="de"><WordName entry={selected}/></h2><p>{selected.meaning} · {selected.pos}</p><WordForms entry={selected}/><p lang="de">{selected.example}</p></section>}
        <button onClick={()=>{const index=entries.indexOf(selected!);save({...state,selected:entries[(index+1)%entries.length].id})}}>Skip known item</button></>}
        <label>Practice direction<select disabled={pending} value={state.direction} onChange={e=>{const {active:previous,...rest}=state;save({...rest,drafts:{},revealed:[],direction:e.target.value as VocabularyState['direction']})}}>
          <option value="recognition">Recognition</option><option value="production">Written recall</option>
        </select></label>
        <button disabled={pending} onClick={()=>start('recall')}>Start recall set</button><button disabled={pending} onClick={()=>start('context')}>Context questions</button><button disabled={pending} onClick={()=>start('flashcards')}>Flashcards</button>
      </>}
      {state.active&&<button onClick={()=>browse(false)}>Resume saved set</button>}
    </>}
    {active&&<>
      {active.review!==review&&<p>Your saved {active.review?'review':'vocabulary'} set is open. Finish it before starting another set.</p>}
      <p>{active.mode==='context'?'Read each original sentence and give the named word’s English meaning.':active.mode==='flashcards'?'Try recalling each answer before revealing it.':'Answer the short set, then check together.'} Revealed answers count as assisted.</p>
      <button onClick={()=>{save({...state,revealed:[...new Set([...state.revealed,...(state.direction==='production'?active.ids:[state.selected])])]});browse(true)}}>Browse library</button>
      <form onSubmit={e=>{e.preventDefault();change(checkVocabulary(study,active.ids,active.review))}}>
        {group.map(e=><div key={e.id} className={styles.practiceItem}>
          {active.mode==='context'&&<p lang="de">{e.example}</p>}
          <label htmlFor={'recall-'+e.id}>{state.direction==='recognition'?e.word+' — English meaning':e.meaning+(e.pos==='noun'?' (include noun article)':'')}</label>
          <textarea id={'recall-'+e.id} maxLength={2000} value={state.drafts[e.id]??''} onChange={event=>save({...state,drafts:{...state.drafts,[e.id]:event.target.value}})}/>
          {!submitted&&<button type="button" onClick={()=>save({...state,revealed:[...new Set([...state.revealed,e.id])]})}>Reveal answer</button>}
          {state.revealed.includes(e.id)&&!submitted&&<p>{state.direction==='recognition'?e.meaning:e.word} · Assisted</p>}
          {submitted&&<p>{result(e.id)?.correct?'Correct':'Review'} · {state.direction==='recognition'?e.meaning:e.word} · {result(e.id)?.assisted?'Assisted':'Independent'}</p>}{!submitted&&!result(e.id)?.correct && <p>{result(e.id)?.correct?'Correct':'Review'} · {state.direction==='recognition'?e.meaning:e.word} · {result(e.id)?.assisted?'Assisted':'Independent'} · {classifyRecall(e, state.direction, state.drafts[e.id] ?? '')}</p>}
        </div>)}
        {!submitted&&<>
        <button className={styles.primary} disabled={group.some(e=>!state.drafts[e.id]?.trim())}>Check vocabulary set</button>
        {group.some(e=>!state.drafts[e.id]?.trim())&&<p className={styles.hint}>Enter a meaning for each word before checking</p>}
      </>}
      </form>
      {submitted&&<div role="status">Set checked. {group.filter(e=>result(e.id)?.correct).length} of {group.length} correct.</div>}
      {submitted&&<button onClick={()=>start(active.mode,true)}>Next recall set</button>}
      {review&&submitted&&!entries.length&&<p>No further vocabulary is due.</p>}
    </>}
    <p>Independent recognition · {state.attempts.filter(a=>a.direction==='recognition'&&!a.assisted&&a.correct).length} correct of {state.attempts.filter(a=>a.direction==='recognition'&&!a.assisted).length} attempts</p>
    <p>Independent production · {state.attempts.filter(a=>a.direction==='production'&&!a.assisted&&a.correct).length} correct of {state.attempts.filter(a=>a.direction==='production'&&!a.assisted).length} attempts</p>
    <details onToggle={e=>{if(e.currentTarget.open){const next=referenceEntries(study,state.attempts.map(a=>a.entry));if(next!==study)change(next)}}}><summary>Previous answers</summary>{state.attempts.map(a=><p key={a.id}>{a.answer} · {a.correct?'Correct':'Review'} · {a.assisted?'Assisted':'Independent'}</p>)}</details>
    <button onClick={()=>{const section=review?'revision':'vocabulary';const entry=study.sections[section]??{draft:'',complete:false};change({...study,sections:{...study.sections,[section]:{...entry,complete:!entry.complete}}})}}>{study.sections[review?'revision':'vocabulary']?.complete?'Mark unfinished':'Mark complete'}</button>
  </article>
}
