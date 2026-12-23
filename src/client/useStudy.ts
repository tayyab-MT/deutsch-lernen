import {useEffect,useRef,useState} from 'react'
import type {Progress,Study} from '../shared/study.ts'

export function useStudy(initial:Progress){
  const [study,setStudy]=useState(initial.study)
  const [message,setMessage]=useState('')
  const current=useRef(initial.study)
  const version=useRef(initial.version)
  const waiting=useRef<Study|null>(null)
  const active=useRef(false)
  const [saving,setSaving]=useState(false)
  const [failed,setFailed]=useState(false)
  async function flush(){
    if(active.current) return
    active.current=true
    setSaving(true)
    setFailed(false)
    setMessage('Saving progress…')
    try{
      while(waiting.current){
        const latest=waiting.current
        const body=JSON.stringify({study:latest,version:version.current})
        const res=await fetch('/study',{method:'POST',body,keepalive:new Blob([body]).size<60000})
        if(res.status===409) throw new Error('conflict')
        if(!res.ok) throw new Error()
        version.current++
        if(waiting.current===latest) waiting.current=null
      }
      setMessage('Progress saved')
      return true
    } catch(error) {
      setFailed(true)
      setMessage(error instanceof Error && error.message==='conflict'
        ?'Another session changed this plan. Copy your draft before reloading.'
        :'Progress not saved. Check the launcher and retry.')
    } finally {active.current=false;setSaving(false)}
  }
  useEffect(()=>{
    function warn(e:BeforeUnloadEvent){
      if(waiting.current) e.preventDefault()
    }
    window.addEventListener('beforeunload',warn)
    return ()=>window.removeEventListener('beforeunload',warn)
  },[])
  function change(next:Study){
    current.current=next
    setStudy(next)
    waiting.current=next
    return flush()
  }
  return {current,study,change,version,message,failed,retry:flush,busy:saving||failed}
}
