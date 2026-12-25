import {tasks,emptySpeaking} from '../shared/speaking.ts'
import type {Study} from '../shared/study.ts'
import styles from './workspace.module.css'
export function Speaking({study,change,back}:{study:Study,change:(s:Study)=>void,back:()=>void}){
  const state=study.speaking??emptySpeaking,task=tasks.find(t=>t.id===state.current)!
  function complete(){const completed=state.completed.includes(task.id)?state.completed.filter(id=>id!==task.id):[...state.completed,task.id];change({...study,speaking:{...state,completed},sections:{...study.sections,speaking:{draft:study.sections.speaking?.draft??'',complete:completed.length===tasks.length}}})}
  return <article><div className={styles.bread}><button onClick={back}>Day 1</button> · Speaking</div><h1>Independent speaking practice</h1><p>Read the instructions, speak on your own, then mark the task complete. No recording, transcription or automated assessment. Use your plan’s speaking allocation as guidance.</p>
    {study.sections.speaking?.draft&&<details><summary>Your earlier speaking draft</summary><p>{study.sections.speaking.draft}</p></details>}
    <label>Speaking task<select value={task.id} onChange={e=>change({...study,speaking:{...state,current:e.target.value}})}>{tasks.map(t=><option key={t.id} value={t.id}>{t.title}{state.completed.includes(t.id)?' · Complete':''}</option>)}</select></label>
    <h2>{task.title}</h2><p>{task.goal}</p><h2>Prepare</h2><p>{task.prepare}</p><h2>How to practise</h2><ol>{task.steps.map(step=><li key={step}>{step}</li>)}</ol><h2>What to say</h2><ul lang="de">{task.prompts.map(p=><li key={p}>{p}</li>)}</ul>
    <details><summary>Optional self-check</summary><ul>{task.check.map(p=><li key={p}>{p}</li>)}</ul></details>
    <button onClick={complete}>{state.completed.includes(task.id)?'Mark task unfinished':'Mark task complete'}</button><p>{state.completed.length} of {tasks.length} tasks complete · Practice reported by you; speaking remains unassessed.</p>
  </article>
}
