import {useRef,useState} from 'react'
import {activities,emptyActivity,checkLiteracy,anchorAttached,type ActivityState} from '../shared/literacy.ts'
import {done,editing,retry} from '../shared/exercise.ts'
import type {Study} from '../shared/study.ts'
import {WordLookup,WordReferences} from './WordLookup.tsx'
import {referenceEntries} from '../shared/skills.ts'
import styles from './workspace.module.css'
import sources from '../../content/activities/sources.json'

export function Literacy({id,study,change,back}: {id:'reading'|'listening',study:Study,change:(s:Study)=>void,back?:()=>void}){
  const activity=activities[id]
  const state=study.literacy?.[id]??{...emptyActivity,current:activity.sets[0].id}
  const set=activity.sets.find(s=>s.id===state.current)!
  const passage=useRef<HTMLParagraphElement>(null)
  const [notice,report]=useState('')
  const note=state.pendingNote?.text??''
  const anchor=state.pendingNote
  const [mediaFailed,failMedia]=useState(false)
  const audio=useRef<HTMLAudioElement>(null)
  const listening=id==='listening'
  const [available,setAvailable]=useState(false)
  const playable=available&&!mediaFailed
  const submitted=done(state.lesson,set)
  function save(next:ActivityState){change({...study,literacy:{...study.literacy,[id]:next}})}
  function selectAnchor(){
    const selection=window.getSelection()
    if(!selection?.rangeCount||!passage.current)return report('Select a phrase in the passage first.')
    const range=selection.getRangeAt(0)
    if(!passage.current.contains(range.startContainer)||!passage.current.contains(range.endContainer))return report('Select within the passage.')
    const before=range.cloneRange();before.selectNodeContents(passage.current);before.setEnd(range.startContainer,range.startOffset)
    const start=before.toString().length,quote=range.toString()
    if(!quote.trim()||quote.length>2000)return report('Select a short nonempty phrase.')
    save({...state,pendingNote:{start,end:start+quote.length,quote,text:note}});report('Selection captured. Add a private note or save a highlight.')
  }
  return <WordReferences.Provider value={ids=>{const next=referenceEntries(study,ids);if(next!==study)change(next)}}><article><div className={styles.bread}><button onClick={back}>Day 1</button> · {id==='reading'?'Reading':'Listening'}</div><h1>{activity.title}</h1>
    <details><summary>Sources and access</summary>{sources.filter(s=>listening?s.id!=='profile':s.id==='profile').map(s=><section key={s.id}><h2>{s.title} · {s.level}</h2><p>{s.access} · Reviewed {s.reviewDate}</p><p>{s.rights}</p><p>Transcript: {s.transcript}. Fallback: {s.fallback}.</p></section>)}</details>
    {study.sections[id]?.draft&&<details><summary>Your earlier {id} draft</summary><p>{study.sections[id]!.draft}</p></details>}
    {listening&&<>
      <p>Original appointment exercise · A1. {playable?'Original local recording.':'Local audio unavailable.'} Text practice remains available and does not count as listening evidence.</p>
      <button onClick={()=>{void fetch('/media/appointment.wav',{method:'HEAD'}).then(r=>setAvailable(r.ok)).catch(()=>failMedia(true))}}>Check local recording</button>
      <p><a href="https://www.goethe.de/en/spr/prf/ueb/pa1.html" target="_blank" rel="noreferrer">Official Goethe A1 listening practice</a> · external link only. Playback and answers there are not tracked here.</p>
      {playable&&<><audio ref={audio} controls preload="none" src="/media/appointment.wav" onError={()=>failMedia(true)}/><button onClick={()=>{if(audio.current){audio.current.currentTime=0;void audio.current.play().catch(()=>failMedia(true))}}}>Replay</button><label>Playback speed<select onChange={e=>{if(audio.current)audio.current.playbackRate=Number(e.target.value)}} defaultValue="1"><option value="0.75">0.75×</option><option value="1">1×</option><option value="1.25">1.25×</option></select></label>{!state.mock&&<button onClick={()=>save({...state,transcript:true})}>Show transcript · assisted</button>}</>}
      <label>Mock practice<input type="checkbox" checked={state.mock} onChange={e=>save({...state,mock:e.target.checked})}/></label>
      {!state.mock&&<button onClick={()=>save({...state,textFallback:true,transcript:true})}>Use independent text fallback</button>}
      {state.mock&&!playable&&<p>No audio available for mock listening. Exit mock practice to use text practice.</p>}
    </>}
    {(!listening||(state.textFallback||state.transcript)&&!state.mock)&&<section aria-label="Source passage"><h2>{listening?state.textFallback?'Original text fallback':'Original transcript':'Read the profile'}</h2><p tabIndex={0} lang="de" ref={passage}>{activity.text}</p>
      <WordLookup/><WordLookup word={listening?'Vorstellungsgespräch':'Stelle'}/>
      <button onClick={selectAnchor}>Highlight selected phrase</button>
      {anchor&&<><p>Selected: {anchor.quote}</p><label htmlFor="private-note">Private note</label><textarea id="private-note" maxLength={2000} value={note} onChange={e=>save({...state,pendingNote:{...anchor,text:e.target.value}})}/><button onClick={()=>{const {pendingNote,...rest}=state;save({...rest,notes:[...state.notes,{id:crypto.randomUUID(),revision:activity.revision,block:activity.block,...anchor,text:note}]})}} disabled={state.notes.length>=200}>Save highlight and note</button></>}
    </section>}
    <p role="status">{notice}</p>
    {!state.mock&&<section aria-label="Private annotations"><h2>Highlights and private notes</h2>{state.notes.map(n=><div key={n.id}><p>{anchorAttached(n,activity)?n.quote:'Unattached highlight: '+n.quote}</p><label htmlFor={'note-'+n.id}>Note</label><textarea id={'note-'+n.id} maxLength={2000} value={n.text} onChange={e=>save({...state,notes:state.notes.map(old=>old.id===n.id?{...old,text:e.target.value}:old)})}/>{!anchorAttached(n,activity)&&<p>Source changed. Keep this note; select a new phrase to create a new highlight. No automatic reattachment.</p>}<button onClick={()=>save({...state,notes:state.notes.filter(old=>old.id!==n.id)})}>Delete annotation</button></div>)}</section>}
    <label>Question set<select value={state.current} onChange={e=>save({...state,current:e.target.value})}>{activity.sets.filter(s=>!listening||s.id!=='dictation'||playable).map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label>
    {(!listening||playable||state.textFallback&&!state.mock)&&<form onSubmit={e=>{e.preventDefault();change(checkLiteracy({...study,literacy:{...study.literacy,[id]:state}},id))}}>
      <h2>{set.title}{listening&&!playable?' · Text exercise':''}</h2>
      {set.questions.map(q=><div key={q.id} className={styles.practiceItem}><label htmlFor={q.id}>{q.prompt}</label>
        {state.lesson.history[q.id]?.map((a,i)=><div key={i}><p>{a.answer} · {a.correct?'Correct':'Review'} · {a.assisted?'Assisted':'Independent'}</p><p>Expected: {a.correction}</p><details><summary>Why?</summary>{a.explanation}</details></div>)}
        {editing(state.lesson,q.id)&&<textarea id={q.id} maxLength={150} required value={state.lesson.drafts[q.id]??''} onChange={e=>save({...state,lesson:{...state.lesson,drafts:{...state.lesson.drafts,[q.id]:e.target.value}}})}/>}
      </div>)}
      {!submitted&&<button className={styles.primary} disabled={set.questions.some(q=>editing(state.lesson,q.id)&&!state.lesson.drafts[q.id]?.trim())}>Check answers</button>}
      {submitted&&<><p role="status">Set checked.</p><button type="button" onClick={()=>save({...state,lesson:retry(state.lesson,set.questions.map(q=>q.id))})}>Retry missed</button></>}

    </form>}
    <button onClick={()=>{const entry=study.sections[id]??{draft:'',complete:false};change({...study,sections:{...study.sections,[id]:{...entry,complete:!entry.complete}}})}}>{study.sections[id]?.complete?'Mark unfinished':'Mark complete'}</button>
  </article></WordReferences.Provider>
}
