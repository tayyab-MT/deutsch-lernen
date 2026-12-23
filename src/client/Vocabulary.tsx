import {useState} from 'react'
import {lexicon} from '../shared/vocabulary.ts'
import {emptyVocabulary,submitRecall,dueEntries,type VocabularyState} from '../shared/vocabulary-study.ts'
import type {Study} from '../shared/study.ts'
import styles from './workspace.module.css'

export function Vocabulary({study,change,review=false}:{study:Study,change:(s:Study)=>void,review?:boolean}){
  const state=study.vocabulary??emptyVocabulary
  const [query,filter]=useState('')
  const set=state.set
  const [feedback,show]=useState(false)
  const [practising,practice]=useState(false)
  const entries=(review?dueEntries(state,study.day):lexicon).filter(e=>(e.word+' '+e.meaning+' '+e.category).toLowerCase().includes(query.toLowerCase()))
  const selected=lexicon.find(e=>e.id===state.selected)!
  const group=entries.slice(Math.max(0,entries.findIndex(e=>e.id===state.selected)),Math.max(0,entries.findIndex(e=>e.id===state.selected))+3)
  const save=(next:VocabularyState)=>change({...study,vocabulary:next})
  const forms=selected.forms
  return <article>
    <h1>{review?'Revision':'Vocabulary'}</h1>
    <p>{review?'Reviews follow study days.':'30 words and phrases for introductions.'} No audio is available yet. These exercises use text.</p>
    {!practising&&<><label htmlFor="find-word">Find a word or category</label>
    <input id="find-word" type="search" value={query} onChange={e=>filter(e.target.value)}/>
    {!entries.length&&<p>No matching entries.</p>}
    <select aria-label="Vocabulary entry" value={state.selected} onChange={e=>{save({...state,set:crypto.randomUUID(),drafts:{},revealed:[],selected:e.target.value});show(false)}}>
      {entries.map(e=><option key={e.id} value={e.id}>{e.word}</option>)}
    </select>
    <h2>{selected.word}</h2><p>{selected.meaning} · {selected.pos} · {selected.category}</p>
    {forms&&<p>{'article' in forms?forms.article+' · '+(forms.plural??'No plural in this sense'):'present' in forms?forms.present?.join(' / ')+' · '+forms.preterite+' · '+forms.auxiliary+' '+forms.participle:''}</p>}
    <p lang="de">{selected.example}</p>
    <button onClick={()=>{const index=lexicon.findIndex(e=>e.id===selected.id);save({...state,set:crypto.randomUUID(),drafts:{},revealed:[],selected:lexicon[(index+1)%30].id});show(false)}}>Skip known item</button>
    <label>Practice direction<select value={state.direction} onChange={e=>{save({...state,set:crypto.randomUUID(),drafts:{},revealed:[],direction:e.target.value as VocabularyState['direction']});show(false)}}>
      <option value="recognition">Recognition</option><option value="production">Written recall</option>
    </select></label></>}
    <button onClick={()=>{if(!practising)save({...state,revealed:[...new Set([...state.revealed,state.selected])]});practice(!practising)}}>{practising?'Browse library':'Start recall set'}</button>
    {practising&&<>
    <form onSubmit={e=>{e.preventDefault();save(submitRecall(state,group.map(e=>e.id),study.day,set,review));show(true)}}>
      {group.map(e=><div key={e.id}>
        <label htmlFor={'recall-'+e.id}>{state.direction==='recognition'?e.example+' — '+e.word:e.meaning+' (include noun article)'}</label>
        <textarea id={'recall-'+e.id} readOnly={state.attempts.some(a=>a.id===set+'/'+e.id+'/'+state.direction)} maxLength={2000} value={state.drafts[e.id]??''} onChange={event=>save({...state,drafts:{...state.drafts,[e.id]:event.target.value}})}/>
    <button type="button" onClick={()=>save({...state,revealed:[...new Set([...state.revealed,e.id])]})}>Reveal answer</button>
        {state.revealed.includes(e.id)&&<p>{state.direction==='recognition'?e.meaning:e.word} · Assisted</p>}
        {feedback&&<p>{state.attempts.find(a=>a.id===set+'/'+e.id+'/'+state.direction)?.correct?'Correct':'Review'} · {state.direction==='recognition'?e.meaning:e.word}</p>}
      </div>)}
      {!!group.length&&<button className={styles.primary} disabled={group.some(e=>!state.drafts[e.id]?.trim())}>Check vocabulary set</button>}
    </form>
    </>}
    <p>Independent recognition · {state.attempts.filter(a=>a.direction==='recognition'&&!a.assisted&&a.correct).length}</p>
    <p>Independent production · {state.attempts.filter(a=>a.direction==='production'&&!a.assisted&&a.correct).length}</p>
    <details><summary>Previous answers</summary>{state.attempts.map(a=><p key={a.id}>{a.answer} · {a.correct?'Correct':'Review'} · {a.assisted?'Assisted':'Independent'}</p>)}</details>
  </article>
}
