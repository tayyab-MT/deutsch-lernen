import {config,tutorLabel} from '../shared/config.ts'
import type {useStudy} from './useStudy.ts'
import {emptyTutor,resolveTarget,type Target,type Pending} from '../shared/tutor.ts'
import {useLayoutEffect,useEffect,useState,useRef} from 'react'
import styles from './workspace.module.css'

const messages:Record<string,string>={
  invalidResponse:'Incomplete or unexpected response. No feedback applied.',guard:'Check Usage before sending.',
  busy:'Another request is running.',stale:'Exercise changed. Request stopped.',cancelled:'Request cancelled.',
  timeout:'Request timed out. Check Usage before retrying.',
  denied:'Sign-in declined.',invalid:'Could not verify account or plan permission.',
  expired:'Access expired. Reconnect ChatGPT.',offline:'Cannot reach the service. Check your connection.',
  quota:'Allowance reached. Continue independently.',model:tutorLabel+' unavailable. No other model will be used.'
}
const initial={connected:false,confirmed:false,error:'',connecting:false}
export function Tutor({visible,learner,target,clear,section}:{section:string|null,target:Target|null,clear:()=>void,visible:boolean,learner:ReturnType<typeof useStudy>}){
  const {study,busy:saving,change,version,current}=learner
  const data=study.tutor??emptyTutor
  const {pending}=data
  const [tokens,usage]=useState<number>()
  const [replyTarget,remember]=useState<Target|null>(null)
  const [feedback,show]=useState('')
  const selected=pending?pending.target:feedback?replyTarget:target
  const {exercise,answer:original}=resolveTarget(study.lesson,selected)
  const text=data.draft
  const [busy,setBusy]=useState(false)
  const running=useRef<AbortController|null>(null)
  const [notice,report]=useState('')
  function invalidate(){
    if(running.current){
      running.current.abort()
      report(messages.cancelled)
    }
    show('')
    remember(null)
    usage(undefined)
  }
  useLayoutEffect(invalidate,[target?.question,target?.attempt,section,study.lesson,study.day,study.sections])
  async function ask(item:Pending){
    if(running.current||saving||!confirmed) return
    const controller=new AbortController()
    running.current=controller
    setBusy(true)
    report('')
    show('')
    remember(null)
    usage(undefined)
    const tutor={...data,draft:item.intent==='question'?'':text,pending:item,started:data.started+1}
    const next={...study,tutor}
    try{
      if(!await change(next)||current.current!==next||controller.signal.aborted) return
      const response=await fetch('/tutor/ask',{method:'POST',signal:controller.signal,
        body:JSON.stringify({id:item.id,version:version.current})})
      if(!response.ok) throw Error()
      const result=await response.json()
      if(controller.signal.aborted||current.current!==next) return
      if(result.id===item.id&&result.answer){
        show(result.answer)
        remember(item.target)
        usage(result.tokens)
        void change({...next,tutor:{...tutor,pending:null,completed:tutor.completed+1}})
      }else{
        report(messages[result.error]??messages.invalidResponse)
        void change({...next,tutor:{...tutor,failed:tutor.failed+1}})
      }
    }catch{
      if(!controller.signal.aborted) report(messages.offline)
    }finally{
      running.current=null
      setBusy(false)
    }
  }
  const [status,setStatus]=useState(initial)
  const [working,work]=useState(false)
  const {connected,confirmed,connecting,error}=status
  useEffect(()=>{
    if(!visible||working) return
    let active=true
    async function refresh(){
      try{
        const result=await (await fetch('/tutor/status')).json()
        if(active){
          if(!result.connected) invalidate()
          setStatus(result)
        }
      }catch{if(active) setStatus({...initial,error:'offline'})}
    }
    void refresh()
    const timer=setInterval(refresh,connected?4000:750)
    return ()=>{active=false;clearInterval(timer)}
  },[visible,working,connected])
  async function action(path:string){
    if(path==='disconnect') invalidate()
    work(true)
    try{
      const response=await fetch('/tutor/'+path,{method:'POST',body:JSON.stringify({blocked:true})})
      setStatus(await response.json())
    }catch{setStatus({...initial,error:'offline'})}
    finally{work(false)}
  }
  return <>
    <h2 tabIndex={-1}>Tutor</h2>
    <p>{confirmed?'Ready · '+tutorLabel:connected?'Connected · Check usage':connecting?'Awaiting sign-in':'Disconnected'}</p>
    {error && <p role="alert">{messages[error]}</p>}
    {!connected && !connecting && <form method="post" target="_blank" rel="noopener" action="/tutor/connect">
      <button className={styles.primary} disabled={saving||working}>Continue with ChatGPT</button>
    </form>}
    <p>Grammar checks run locally.</p>
    {connected && <p><a href={config.usage.url} target="_blank" rel="noreferrer">Check Usage</a> · Set this app to {config.usage.recommendedLimit}%. {config.app.name} cannot verify billing.</p>}
    {connected&&!confirmed&&<form onSubmit={e=>{e.preventDefault();void action('confirm')}}>
      <label><input type="checkbox" required/>I verified app credits and automatic purchases are off.</label>
      <button disabled={working} className={styles.primary}>Confirm and check access</button>
    </form>}
    {exercise&&<p>{exercise.prompt}{original&&<><br/>Attempt {(selected?.attempt??0)+1} · {original}</>}</p>}
    {feedback&&<output>{feedback}</output>}
    {busy?<p>Asking tutor… <button onClick={invalidate}>Cancel request</button></p>:pending?<div>
      <p>Waiting · {pending.text||'Answer review'}</p>
      {pending.intent==='writing'?<p>Open Writing to retry this frozen revision.</p>:<button disabled={!confirmed||saving} onClick={()=>void ask({...pending,id:crypto.randomUUID()})}>Retry request</button>}
      <button disabled={saving} onClick={()=>void change({...study,tutor:{...data,pending:null}})}>Dismiss request</button>
    </div>:confirmed&&original&&!feedback?<><button disabled={saving} className={styles.primary}
      onClick={()=>void ask({intent:'review',target,text:'',id:crypto.randomUUID()})}>Send review</button>
      <button onClick={clear}>Clear selection</button></>:confirmed&&<form onSubmit={e=>{e.preventDefault();void ask({intent:'question',text,target:selected,id:crypto.randomUUID()})}}>
      <label htmlFor="question">Ask about German</label>
      <textarea id="question" maxLength={2000} value={text} onChange={e=>void change({...study,tutor:{...data,draft:e.target.value}})}/>
      <button className={styles.primary} disabled={saving||!text.trim()}>Ask tutor</button>
    </form>}
    <p aria-live="polite">{notice}</p>
    {data.started>0&&<>
      <p>{data.started} started · {data.completed} completed · {data.failed} failed</p>
      {data.started>data.completed+data.failed&&<p>{data.started-data.completed-data.failed} in progress or interrupted</p>}
    </>}
    {tokens!==undefined&&<p>Last reply · {tokens} tokens</p>}
    {(connected||connecting)&&<button onClick={()=>void action('disconnect')}>{connecting?'Cancel sign-in':'Disconnect ChatGPT'}</button>}
  </>
}
