import {useEffect,useState} from 'react'
import {config} from '../shared/config.ts'
import styles from './workspace.module.css'

type Selection={name:string}|{snapshot:unknown}

function label(name:string){
  const kind=name.split('-')[0]
  const stamp=name.slice(kind.length+1,-5).split('_')[0]
  const date=stamp.length===10 ? stamp : new Date(stamp.slice(0,11)+stamp.slice(11).replaceAll('-',':')).toLocaleString()
  return kind[0].toUpperCase()+kind.slice(1)+' · '+date
}

export function Backups({version,back}:{version:number,back?:()=>void}){
  const [names,list]=useState<string[]>([])
  const [notice,report]=useState('')
  const [selection,choose]=useState<Selection|null>(null)
  const [busy,lock]=useState(false)
  useEffect(()=>{
    fetch('/backups').then(r=>r.json()).then(names=>list(prev=>[...new Set<string>([...prev,...names])])).catch(()=>report('Could not list backups.'))
  },[])
  async function save(){
    lock(true)
    const hold=(e:Event)=>e.preventDefault()
    if(selection) document.addEventListener('cancel',hold,true)
    let restoring=false
    try{
      const res=await fetch(selection?'/restore':'/backups',{method:'POST',body:JSON.stringify({version,...selection})})
      if(!res.ok){
        report(res.status===409?'Progress changed. Reload before restoring.':'Could not save. Check the backup and try again.')
        return
      }
      if(selection){
        restoring=true
        return location.reload()
      }
      const name=await res.json()
      list(prev=>[name,...prev])
      report('Backup created')
    } catch { report('Connection lost. Check the launcher.') }
    finally {
      if(!restoring) {
        document.removeEventListener('cancel',hold,true)
        lock(false)
      }
    }
  }
  async function read(file:File){
    lock(true)
    try{
      if(file.size>12000000) throw new Error()
      choose({snapshot:JSON.parse(await file.text())})
      report('')
    } catch {report('Choose a valid '+config.app.name+' JSON export.')}
    finally {lock(false)}
  }
  return <div className={styles.copies}>
    <h2>Backups</h2>
    {selection ? <>
      <p>Replace your study progress and settings with {'name' in selection?label(selection.name):'the imported data'}? A recovery copy will be saved first.</p>
      <button disabled={busy} onClick={()=>{choose(null);report('')}}>Cancel</button>
      <button className={styles.primary} disabled={busy} onClick={save}>Confirm restore</button>
    </> : <>
      <p>Keep the latest 14 daily copies on this PC. Export to transfer your drafts and settings. Keep the file private.</p>
      {back && <div className={styles.actions}>
        <button disabled={busy} className={styles.primary} onClick={save}>Create backup</button>
        <a href="/export" download>Export data</a>
      </div>}
      <label>Import data<input type="file" accept=".json" disabled={busy}
        onChange={e=>{
          const file=e.target.files?.[0]
          if(file) void read(file)
          e.target.value=''
        }}/></label>
      <h2>Restore a copy</h2>
      <div className={styles.list}>
        {!names.length && <p>No backups yet.</p>}
        {names.map(name=><button key={name} disabled={busy}
          onClick={()=>{choose({name});report('')}}>{label(name)}</button>)}
      </div>
      {back && <button disabled={busy} onClick={back}>Back to settings</button>}
    </>}
    <p aria-live="polite">{notice}</p>
  </div>
}
