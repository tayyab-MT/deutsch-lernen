import {useEffect,useRef,useState} from 'react'
import {config} from '../shared/config.ts'
import {createRoot} from 'react-dom/client'
import {bounds,scales,valid,type Preferences} from '../shared/preferences.ts'
import styles from './workspace.module.css'

import {Backups} from './Backups.tsx'
import {Skills} from './Skills.tsx'
import {SelectQuestion} from './Grammar.tsx'
import type {Target} from '../shared/tutor.ts'
import {Tutor} from './Tutor.tsx'
import {Plan,title} from './Plan.tsx'
import {useStudy} from './useStudy.ts'
import {ids,type Progress,type Section} from '../shared/study.ts'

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

function Workspace({initial,progress}:{initial:Preferences,progress:Progress}) {
  const [preferences,setPreferences]=useState(initial)
  const [section,setSection]=useState<Section|null>(null)
  const answer=useRef<HTMLInputElement|null>(null)
  const [target,targetQuestion]=useState<Target|null>(null)
  const learner=useStudy(progress)
  const {study,change}=learner
  function select(id:Section|null){
    showSkills(false)
    showAssessment(false)
    targetQuestion(null)
    setSection(id)
    if(id && study.last!==id) change({...study,last:id})
  }
  const [copies,showCopies]=useState(false)
  const [skills,showSkills]=useState(false)
  const [assessment,showAssessment]=useState(false)
  const [focus,setFocus]=useState(false)
  const [saving,setSaving]=useState(false)
  const [status,report]=useState('')
  const dialog=useRef<HTMLDialogElement>(null)
  const pending=useRef(Promise.resolve())
  const revision=useRef(0)
  function update(patch:Partial<Preferences>) {
    setSaving(true)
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
    .finally(()=>{if(id===revision.current) setSaving(false)})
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
      <div className={styles.brand}>{config.app.name}</div>
      <button aria-current={section===null?'page':undefined} onClick={()=>select(null)}>Today</button>
      <button onClick={()=>{targetQuestion(null);showSkills(!skills)}}>Mistakes and skill progress</button>
      <div className={styles.label}>Day {study.day}</div>
      <details>
        <summary>Day {study.day}</summary>
        {ids.map(id=><button key={id} aria-current={section===id?'page':undefined} onClick={()=>select(id)}>{title(id)}</button>)}
      </details>
      <footer>Course preview</footer>
    </nav>
    <Handle side="left" value={preferences.left} change={left=>update({left})}/></>}
    <main onFocus={e=>{if(e.target instanceof HTMLInputElement && e.target.lang==='de') answer.current=e.target}}>
      <header>
        {!focus && <button aria-expanded={nav} onClick={()=>update({navigation:!nav})}>{nav?'←':'→'}</button>}
        <span className={styles.spacer}/>
        <button onClick={()=>setFocus(!focus)}>{focus?'Exit focus':'Focus'}</button>
        <button onClick={()=>dialog.current?.showModal()}>Settings</button>
        {!focus && <button aria-expanded={tutor} onClick={()=>{update({tutor:!tutor});if(tutor) answer.current?.focus()}}>Tutor</button>}
      </header>
      <SelectQuestion.Provider value={ref=>{
        targetQuestion(ref)
        if(ref.attempt!==null){
          setFocus(false)
          if(!preferences.tutor) update({tutor:true})
          requestAnimationFrame(()=>document.querySelector<HTMLElement>('aside h2')?.focus())
        }
      }}>
      {skills?<><button onClick={()=>showSkills(false)}>Back to learning</button><Skills study={study} change={change} openSection={id=>{targetQuestion(null);setSection(id);showSkills(false)}}/></>:<Plan learner={learner} assessment={assessment} showAssessment={showAssessment} study={study} section={section} select={select} change={next=>{if(next.lesson?.current!==study.lesson?.current) targetQuestion(null);change(next)}}/>}
      </SelectQuestion.Provider>
      <div className={styles.notice} aria-live="polite">{learner.message}
        {learner.failed && <button onClick={learner.retry}>Retry</button>}
      </div>
      <div role="status">{status}</div>
    </main>
    {tutor && <><Handle side="right" value={preferences.right} change={right=>update({right})}/></>}
      <aside hidden={!tutor} style={{width:preferences.right}}><Tutor visible={tutor} learner={learner} section={skills?null:section} target={target} clear={()=>targetQuestion(null)}/></aside>
    <dialog ref={dialog} aria-label="Settings" onClose={()=>showCopies(false)}>
      {copies?<Backups version={learner.version.current} back={()=>showCopies(false)}/>:<>
      <h2>Settings</h2>
      <label>Dark mode<input type="checkbox" checked={preferences.dark} onChange={e=>update({dark:e.target.checked})}/></label>
      <label>Text size<select value={preferences.scale} onChange={e=>update({scale:Number(e.target.value)})}>
        {scales.map(n=><option key={n} value={n}>{n}%</option>)}
      </select></label>
      <button disabled={learner.busy||saving} onClick={()=>showCopies(true)}>Backups</button>
      <button className={styles.primary} onClick={()=>dialog.current?.close()}>Done</button>
      </>}
    </dialog>
  </div>
}

document.title=config.app.name+' · Day 1'
const root=createRoot(document.getElementById('root')!)
Promise.all(['/preferences','/study'].map(path=>fetch(path).then(r=>r.json()))).then(([data,progress])=>{
  if(progress.damaged){
    root.render(<div className={styles.shell}><article>
      <h1>Progress could not be read</h1>
      <p>Restore a saved copy. Unreadable records will be kept separately.</p>
      <Backups version={progress.version}/>
    </article></div>)
    return
  }
  if(!valid(data)||!progress.study) throw new Error()
  root.render(<Workspace initial={data} progress={progress}/>)
}).catch(()=>root.render(<p>Could not load workspace. Restart {config.app.name}.</p>))
