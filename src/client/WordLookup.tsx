import {useEffect,useId,useRef,useState} from 'react'
import {lexicon,lookupEntries} from '../shared/vocabulary.ts'
import styles from './workspace.module.css'
export function WordForms({entry:e}:{entry:typeof lexicon[number]}){
  const f=e.forms
  if(!f)return null
  return <p>{f.article&&<>Article: {f.article} · Plural: {f.plural??'No plural in this sense'}</>}{f.present&&<>Present: {f.present.join(' / ')} · Past: {f.preterite} · Participle: {f.participle} · Auxiliary: {f.auxiliary}{!!f.governedCases?.length&&<> · Governed case: {f.governedCases.join(', ')}</>}</>}</p>
}
export function WordLookup({word}:{word?:string}={}){
  const inputId=useId()
  const [query,write]=useState(word??'')
  const dialog=useRef<HTMLDialogElement>(null)
  const trigger=useRef<HTMLButtonElement>(null)
  useEffect(()=>write(word??''),[word])
  const matches=lookupEntries(query)
  return <>
    <button ref={trigger} type="button" onClick={()=>{write(word??'');dialog.current?.showModal()}}>{word?`Look up ${word}`:'Look up German word'}</button>
    <dialog ref={dialog} aria-label="Word lookup" onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dialog.current?.close();requestAnimationFrame(()=>trigger.current?.focus())}}} onClose={()=>requestAnimationFrame(()=>trigger.current?.focus())}>
      <label htmlFor={inputId}>German word</label><input className={styles.search} id={inputId} type="search" value={query} onChange={e=>write(e.target.value)}/>
      {!matches.length&&<p>No prepared meaning for this word.</p>}
      {matches.map(e=><section key={e.id}><h2>{e.word}</h2><p>{e.meaning} · {e.pos}</p>
        <WordForms entry={e}/>
      </section>)}
      <button onClick={()=>dialog.current?.close()}>Close lookup</button>
    </dialog>
  </>
}
