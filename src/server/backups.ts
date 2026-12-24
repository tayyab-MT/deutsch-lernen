import {mkdirSync,readFileSync,readdirSync,renameSync,unlinkSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'
import {valid,type Preferences} from '../shared/preferences.ts'
import {validStudy,type Study} from '../shared/study.ts'

export type Snapshot={format:'deutsch-1'|'deutsch-2'|'deutsch-3'|'deutsch-4'|'deutsch-5'|'deutsch-6',preferences:Preferences,study:Study}
export const snapshotFormat=(study:Study)=>study.writing||study.speaking||study.assessments?'deutsch-6':study.literacy?'deutsch-5':study.practice?'deutsch-4':study.vocabulary?'deutsch-3':study.tutor?'deutsch-2':'deutsch-1'
export class InvalidBackup extends Error {}
export function check(data:unknown):asserts data is Snapshot {
  const b=data as Snapshot
  if(!b || Object.keys(b).length!==3 || !valid(b.preferences)|| !validStudy(b.study)
    || b.format!==snapshotFormat(b.study))
    throw new InvalidBackup()
}

export function backups(dir:string,now:()=>Date){
  const list=()=>readdirSync(dir).filter(name=>/^(daily|manual|recovery)-[0-9T.Z-]+(?:_[a-f0-9-]+)?\.json$/.test(name)).sort().reverse()
  mkdirSync(dir,{recursive:true})
  function write(snapshot:Snapshot,kind:'daily'|'manual'|'recovery'){
    const date=now()
    const local=new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString()
    const stamp=kind==='daily'?local.slice(0,10):date.toISOString().replaceAll(':','-')
    const name=kind+'-'+stamp+(kind==='daily'?'':'_'+randomUUID())+'.json'
    const temp=join(dir,randomUUID()+'.tmp')
    writeFileSync(temp,JSON.stringify(snapshot),{mode:0o600})
    renameSync(temp,join(dir,name))
    if(kind==='daily'){
      for(const old of list().filter(n=>n.startsWith('daily-')).slice(14)) unlinkSync(join(dir,old))
    }
    return name
  }
  return {
    list,write,
    quarantine(data:unknown){
      writeFileSync(join(dir,'damaged-'+randomUUID()+'.txt'),JSON.stringify(data),{mode:0o600})
    },
    load(name:string):unknown{
      if(!list().includes(name)) throw new InvalidBackup()
      return JSON.parse(readFileSync(join(dir,name),'utf8'))
    }
  }
}
