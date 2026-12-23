import {useRef,useState} from 'react'
import {lexicon} from '../shared/vocabulary.ts'
import {normalize} from '../shared/vocabulary-study.ts'
export function WordLookup(){
  const [query,write]=useState('')
  const dialog=useRef<HTMLDialogElement>(null)
  const trigger=useRef<HTMLButtonElement>(null)
  const matches=lexicon.filter(e=>[e.word,e.word.replace(/^(der|die|das) /,''),...(e.forms?.aliases??[])].some(s=>normalize(s)===normalize(query)))
  return <>
    <button ref={trigger} type="button" onClick={()=>dialog.current?.showModal()}>Look up German word</button>
    <dialog ref={dialog} aria-label="Word lookup" onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dialog.current?.close();requestAnimationFrame(()=>trigger.current?.focus())}}} onClose={()=>requestAnimationFrame(()=>trigger.current?.focus())}>
      <label htmlFor="lookup">German word</label><input id="lookup" type="search" value={query} onChange={e=>write(e.target.value)}/>
      {!matches.length&&<p>No prepared meaning for this word.</p>}
      {matches.map(e=><section key={e.id}><h2>{e.word}</h2><p>{e.meaning} · {e.pos}</p>
        <p>{e.forms?.article}{e.forms?.plural===null?' · No plural in this sense':e.forms?.plural?' · '+e.forms.plural:''}{e.forms?.present?.join(' / ')}</p>
      </section>)}
      <button onClick={()=>dialog.current?.close()}>Close lookup</button>
    </dialog>
  </>
}
