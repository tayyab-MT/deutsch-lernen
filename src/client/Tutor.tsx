import {useEffect,useState} from 'react'
import styles from './workspace.module.css'

const messages:Record<string,string>={
  denied:'Sign-in declined.',invalid:'Could not verify account or plan permission.',
  expired:'Access expired. Reconnect ChatGPT.',offline:'Cannot reach the service. Check your connection.',
  quota:'Allowance reached. Continue independently.',model:'Sol medium unavailable. No other model will be used.'
}
const initial={connected:false,confirmed:false,error:'',connecting:false}
export function Tutor({visible,saving}:{visible:boolean,saving:boolean}){
  const [status,setStatus]=useState(initial)
  const [working,work]=useState(false)
  const {connected,confirmed,connecting,error}=status
  useEffect(()=>{
    if(!visible||working) return
    let active=true
    async function refresh(){
      try{
        const result=await (await fetch('/tutor/status')).json()
        if(active) setStatus(result)
      }catch{if(active) setStatus({...initial,error:'offline'})}
    }
    void refresh()
    const timer=setInterval(refresh,connected?4000:750)
    return ()=>{active=false;clearInterval(timer)}
  },[visible,working,connected])
  async function action(path:string){
    work(true)
    try{
      const response=await fetch('/tutor/'+path,{method:'POST',body:JSON.stringify({blocked:true})})
      setStatus(await response.json())
    }catch{setStatus({...initial,error:'offline'})}
    finally{work(false)}
  }
  return <>
    <h2>Tutor</h2>
    <p>{confirmed?'Ready · Sol medium':connected?'Connected · Check usage':connecting?'Awaiting sign-in':'Disconnected'}</p>
    {error && <p role="alert">{messages[error]}</p>}
    {!connected && !connecting && <form method="post" target="_blank" rel="noopener" action="/tutor/connect">
      <button className={styles.primary} disabled={saving||working}>Continue with ChatGPT</button>
    </form>}
    <p>Grammar checks run locally.</p>
    {connected && <p><a href="https://chatgpt.com/settings/usage" target="_blank" rel="noreferrer">Check Usage</a> · Set this app to 90%. Deutsch cannot verify billing.</p>}
    {connected&&!confirmed&&<form onSubmit={e=>{e.preventDefault();void action('confirm')}}>
      <label><input type="checkbox" required/>I verified app credits and automatic purchases are off.</label>
      <button disabled={working} className={styles.primary}>Confirm and check access</button>
    </form>}
    {(connected||connecting)&&<button onClick={()=>void action('disconnect')}>{connecting?'Cancel sign-in':'Disconnect ChatGPT'}</button>}
  </>
}
