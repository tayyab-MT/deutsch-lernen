import {useEffect,useRef,useState} from 'react'
import {emptyWriting,prompt,writingLimit,submitWriting,parseWritingFeedback,type WritingFeedback} from '../shared/writing.ts'
import {emptyTutor} from '../shared/tutor.ts'
import type {Study} from '../shared/study.ts'
import type {useStudy} from './useStudy.ts'
import styles from './workspace.module.css'
export function Writing({study,change,learner,back}:{study:Study,change:(s:Study)=>void,learner:ReturnType<typeof useStudy>,back:()=>void}){
  const writing=study.writing??{...emptyWriting,draft:study.sections.writing?.draft??''}
  const selected=writing.submissions.find(s=>s.id===writing.selected)
  const [feedback,show]=useState<{revision:string,data:WritingFeedback}|null>(null)
  const [notice,report]=useState(''),[busy,setBusy]=useState(false)
  const running=useRef<AbortController|null>(null)
  useEffect(()=>()=>running.current?.abort(),[])
  useEffect(()=>{running.current?.abort();show(null)},[writing.draft,writing.selected])
  async function review(){
    if(!selected||running.current||learner.busy)return
    const observed=learner.current.current
    const controller=new AbortController();running.current=controller;setBusy(true);report('');show(null)
    const status=await fetch('/tutor/status',{signal:controller.signal}).then(r=>r.json()).catch(()=>null)
    if(controller.signal.aborted||learner.current.current!==observed){running.current=null;setBusy(false);return}
    if(!status?.connected){running.current=null;setBusy(false);report('Open Tutor, connect OpenRouter before requesting feedback. Independent writing remains available.');return}
    const tutor=study.tutor??emptyTutor
    const pending={id:crypto.randomUUID(),intent:'writing' as const,target:null,text:'',revision:selected.id}
    const next={...study,writing,tutor:{...tutor,pending,started:tutor.started+1}}
    try{
      if(!await learner.change(next)||controller.signal.aborted||learner.current.current!==next)return
      const res=await fetch('/tutor/ask',{method:'POST',signal:controller.signal,body:JSON.stringify({id:pending.id,version:learner.version.current})})
      if(!res.ok)throw Error()
      const value=await res.json()
      if(controller.signal.aborted||learner.current.current!==next)return
      if(value.id===pending.id&&value.revision===selected.id&&value.feedback){
        const data=parseWritingFeedback(JSON.stringify(value.feedback),selected.text)
        show({revision:selected.id,data})
        await learner.change({...next,tutor:{...next.tutor,pending:null,completed:tutor.completed+1}})
      }else{
        report(value.error==='invalid'?'OpenRouter rejected access. Check your key in .env and reconnect.':value.error==='quota'?'Allowance reached. Continue independently or retry manually.':'Feedback unavailable ('+String(value.error??'invalidResponse')+'). Draft and revision retained; retry manually.')
        await learner.change({...next,tutor:{...next.tutor,failed:tutor.failed+1}})
      }
    }catch{report(controller.signal.aborted?'Feedback cancelled. Revision retained.':'Feedback failed. Revision retained; retry manually.')}finally{running.current=null;setBusy(false)}
  }
  return <article><div className={styles.bread}><button onClick={back}>Day 1</button> · Writing</div><h1>Write to a recruiter</h1><p>{prompt.prompt}</p>
    <label htmlFor="draft">Your draft</label><textarea id="draft" lang="de" rows={10} value={writing.draft} onChange={e=>change({...study,writing:{...writing,draft:e.target.value},sections:{...study.sections,writing:{draft:study.sections.writing?.draft??'',complete:false}}})}/>
    <p>{writing.draft.trim()?writing.draft.trim().split(/\s+/u).length:0} words · Limit {writingLimit} characters. {writing.draft.length>writingLimit?'Over limit: copy or shorten your text before saving/submitting.':''}</p>
    <details><summary>Independent self-check</summary><ul>{prompt.checklist.map(item=><li key={item}>{item}</li>)}</ul></details>
    <button disabled={!writing.draft.trim()||writing.draft.length>writingLimit} onClick={()=>change({...study,writing:submitWriting(writing,crypto.randomUUID(),study.day)})}>Save submitted revision</button>
    <label>Submitted revision<select value={writing.selected??''} onChange={e=>change({...study,writing:{...writing,selected:e.target.value}})}><option value="" disabled>Select a revision</option>{writing.submissions.map((s,i)=><option key={s.id} value={s.id}>Revision {i+1}</option>)}</select></label>
    {selected&&<section aria-label="Frozen writing revision"><h2>Submitted text</h2><p style={{whiteSpace:'pre-wrap'}}>{selected.text}</p><p>{selected.objective}</p><button disabled={busy||learner.busy} onClick={()=>void review()}>Request feedback for this revision</button><button onClick={()=>change({...study,writing:{...writing,draft:selected.text}})}>Use as working draft</button></section>}
    {busy&&<button onClick={()=>running.current?.abort()}>Cancel feedback</button>}
    {study.tutor?.pending?.intent==='writing'&&!busy&&<p>Interrupted review retained. Select its revision and request feedback manually; nothing resends automatically.</p>}
    {feedback&&selected?.id===feedback.revision&&<section aria-label="Writing feedback"><h2>Feedback on submitted revision</h2><p>{feedback.data.summary}</p>
      {feedback.data.issues.map((issue,i)=><div key={i}><p>{issue.kind==='purpose'?'Task purpose':'Language'} · {issue.start===null?'Unanchored suggestion':`Characters ${issue.start+1}–${issue.end}`}</p><p><mark>{issue.quote}</mark> → {issue.replacement}</p><p>{issue.explanation}</p></div>)}
      <h2>Natural alternatives</h2>{feedback.data.alternatives.map((s,i)=><p key={i}>{s}</p>)}<h2>Useful vocabulary</h2>{feedback.data.vocabulary.map((s,i)=><p key={i}>{s}</p>)}<p>Unofficial estimate: {feedback.data.level??'Insufficient evidence'}. Not a certified level or mastery score.</p>
    </section>}
    <p role="status">{notice}</p><button onClick={()=>change({...study,writing,sections:{...study.sections,writing:{draft:study.sections.writing?.draft??'',complete:!study.sections.writing?.complete}}})}>{study.sections.writing?.complete?'Mark unfinished':'Mark complete'}</button>
  </article>
}
