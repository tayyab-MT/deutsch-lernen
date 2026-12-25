import {createContext,useContext,useEffect,useId,useRef,useState} from 'react'
import {lexicon,lookupEntries} from '../shared/vocabulary.ts'
import styles from './workspace.module.css'
export const WordReferences=createContext<(ids:string[])=>void>(()=>{})
export function WordName({entry:e}:{entry:typeof lexicon[number]}){
  return <span className={styles.gender} data-article={e.forms?.article}>{e.word}</span>
}
export function WordForms({entry:e}:{entry:typeof lexicon[number]}){
  const f=e.forms
  if(!f)return null
  return <p>{f.article&&<>Article: <span className={styles.gender} data-article={f.article}>{f.article}</span> · Plural: {f.plural??'No plural in this sense'}</>}{f.present&&<>Present: {f.present.join(' / ')} · Past: {f.preterite} · Participle: {f.participle} · Auxiliary: {f.auxiliary}{!!f.governedCases?.length&&<> · Governed case: {f.governedCases.join(', ')}</>}</>}</p>
}
export function WordLookup({word}:{word?:string}={}){
  const reference=useContext(WordReferences)
  const [open,setOpen]=useState(false)
  const inputId=useId()
  const [query,write]=useState(word??'')
  const dialog=useRef<HTMLDialogElement>(null)
  const trigger=useRef<HTMLButtonElement>(null)
  useEffect(()=>write(word??''),[word])
  const matches=lookupEntries(query)
  useEffect(()=>{if(open)reference(matches.map(e=>e.id))},[open,query,reference])
  // When the lookup button is clicked without a word, show a prompt instead of all entries.
  const showPrompt=!word&&open
  return <>
    <button ref={trigger} type="button" onClick={()=>{const q=word??'';write(q);setOpen(true);dialog.current?.showModal()}}>{word?`Look up ${word}`:'Look up German word'}</button>
    <dialog ref={dialog} aria-label="Word lookup" onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dialog.current?.close();requestAnimationFrame(()=>trigger.current?.focus())}}} onClose={()=>{setOpen(false);requestAnimationFrame(()=>trigger.current?.focus())}}>
      <label htmlFor={inputId}>German word</label>
      <input className={styles.search} id={inputId} type="search" value={query} onChange={e=>write(e.target.value)} placeholder={showPrompt?'Type a German word to search':undefined}/>
      {showPrompt&&<p>Type a German word to see matches.</p>}
      {!matches.length&&!showPrompt&&<p>No prepared meaning for this word.</p>}
      {matches.map(e=><section key={e.id}><h2><WordName entry={e}/></h2><p>{e.meaning} · {e.pos}</p>
        <WordForms entry={e}/>
      </section>)}
      {showPrompt&&matches.length===lexicon.length&&<p>Type a German word to refine the list.</p>}
      {matches.map(e=><section key={e.id}><h2><WordName entry={e}/></h2><p>{e.meaning} · {e.pos}</p>
        <WordForms entry={e}/>
      </section>)}
      <button onClick={()=>dialog.current?.close()}>Close lookup</button>
    </dialog>
  </>
}
