import {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {bounds,scales,valid,type Preferences} from '../shared/preferences.ts'
import styles from './workspace.module.css'

const sections=[
  ['Grammar','Introduce yourself with sein and haben.','Ich bin Alex. Ich habe Informatik studiert.','I’m Alex. I studied computer science.'],
  ['Vocabulary','Describe your education and interests.','das Studium · der Abschluss · die Erfahrung','university studies · qualification · experience'],
  ['Reading','Read a short professional profile.','Lea kommt aus Köln. Sie arbeitet in Berlin als Entwicklerin.','Lea is from Cologne. She works in Berlin as a developer.'],
  ['Listening','Recognise a greeting and a name.','Guten Morgen, mein Name ist Weber.','Good morning, my name is Weber.'],
  ['Writing','Open an email to a recruiter.','Vielen Dank für die Einladung zum Gespräch.','Thank you for inviting me to the interview.'],
  ['Speaking','Tell an interviewer about your interests.','Ich interessiere mich für Softwareentwicklung.','I’m interested in software development.']
].map(([title,goal,german,english])=>({title,goal,german,english}))

function Preview({section,select}:{section:number,select:(i:number)=>void}) {
  const item=sections[section]
  return <article>
    <div className={styles.label}>Day 1 &nbsp; / &nbsp; {item?.title ?? 'Overview'}</div>
    <h1 lang="de">Sich vorstellen</h1>
    <p>{item?.goal ?? 'Introduce yourself, talk about your studies and describe your interests.'}</p>
    <blockquote key={section}>
      <div lang="de">{item?.german ?? 'Hallo, ich bin Alex. Ich habe Informatik studiert und suche eine Stelle in der Softwareentwicklung.'}</div>
      <details><summary>English translation</summary>
        {item?.english ?? 'Hello, I’m Alex. I studied computer science and I’m looking for a job in software development.'}
      </details>
    </blockquote>
    {item ? <button className={styles.primary} onClick={()=>select(-1)}>Back to overview</button> :
      <><h2>Study sections</h2>
      {sections.map(({title,goal},i)=><button className={styles.row} key={title} onClick={()=>select(i)}>
        <strong>{title}</strong><span>{goal}</span>
      </button>)}</>}
  </article>
}

type Side='left'|'right'
function Handle({side,value,change}:{side:Side,value:number,change:(n:number)=>void}) {
  const start=useRef(0)
  const left=side==='left'
  const [min,max]=bounds[side]
  const sign=left?1:-1
  function resize(n:number){change(Math.max(min,Math.min(max,Math.round(n))))}
  return <div tabIndex={0} role="separator" aria-orientation="vertical"
    aria-label={left?'Navigation width':'Tutor width'} aria-valuemin={min} aria-valuemax={max}
    aria-valuenow={value} className={styles.handle}
    onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);start.current=value-e.clientX*sign}}
    onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)) resize(start.current+e.clientX*sign)}}
    onKeyDown={e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault()
        resize(value+(e.key==='ArrowRight'?10:-10)*sign)
      }
    }}/>
}

function Workspace({initial}:{initial:Preferences}) {
  const [preferences,setPreferences]=useState(initial)
  const [section,select]=useState(-1)
  const [focus,setFocus]=useState(false)
  const [status,report]=useState('')
  const dialog=useRef<HTMLDialogElement>(null)
  const pending=useRef(Promise.resolve())
  const revision=useRef(0)
  function update(patch:Partial<Preferences>) {
    report('Saving…')
    setPreferences(prev=>({...prev,...patch}))
  }
  useEffect(()=>{
    if(preferences===initial) return
    const id=++revision.current
    pending.current=pending.current.then(async()=>{
      const result=await fetch('/preferences',{method:'POST',body:JSON.stringify(preferences),keepalive:true})
      if(!result.ok) throw new Error()
      if(id===revision.current) report('Saved')
    }).catch(()=>{if(id===revision.current) report('Settings not saved')})
  },[preferences,initial])
  useEffect(()=>{
    function escape(e:KeyboardEvent){
      if(e.key==='Escape'&&!dialog.current?.open) setFocus(false)
    }
    window.addEventListener('keydown',escape)
    return ()=>window.removeEventListener('keydown',escape)
  },[])
  const nav=preferences.navigation&&!focus
  const tutor=preferences.tutor&&!focus
  return <div className={styles.shell} data-dark={preferences.dark} style={{fontSize:preferences.scale+'%'}}>
    {nav && <><nav style={{width:preferences.left}}>
      <div className={styles.brand}>Deutsch</div>
      <button aria-current={section===-1?'page':undefined} onClick={()=>select(-1)}>Today</button>
      <div className={styles.label}>Day 1</div>
      {sections.map(({title},i)=><button key={title} aria-current={section===i?'page':undefined} onClick={()=>select(i)}>{title}</button>)}
      <footer>Course preview</footer>
    </nav>
    <Handle side="left" value={preferences.left} change={left=>update({left})}/></>}
    <main>
      <header>
        {!focus && <button aria-expanded={nav} onClick={()=>update({navigation:!nav})}>{nav?'Hide menu':'Show menu'}</button>}
        <span className={styles.spacer}/>
        <button onClick={()=>setFocus(!focus)}>{focus?'Exit focus':'Focus'}</button>
        {!focus && <button aria-expanded={tutor} onClick={()=>update({tutor:!tutor})}>Tutor</button>}
        <button onClick={()=>dialog.current?.showModal()}>Settings</button>
      </header>
      <Preview section={section} select={select}/>
      <div role="status">{status}</div>
    </main>
    {tutor && <><Handle side="right" value={preferences.right} change={right=>update({right})}/>
      <aside style={{width:preferences.right}}><h2>Tutor</h2><p>Tutoring will be available in milestone 4.</p></aside></>}
    <dialog ref={dialog} aria-label="Settings">
      <h2>Settings</h2>
      <label>Dark mode<input type="checkbox" checked={preferences.dark} onChange={e=>update({dark:e.target.checked})}/></label>
      <label>Text size<select value={preferences.scale} onChange={e=>update({scale:Number(e.target.value)})}>
        {scales.map(n=><option key={n} value={n}>{n}%</option>)}
      </select></label>
      <button className={styles.primary} onClick={()=>dialog.current?.close()}>Done</button>
    </dialog>
  </div>
}

const root=createRoot(document.getElementById('root')!)
fetch('/preferences').then(r=>r.json()).then(data=>{
  if(!valid(data)) throw new Error()
  root.render(<Workspace initial={data}/>)
}).catch(()=>root.render(<p>Could not load preferences. Restart Deutsch.</p>))
