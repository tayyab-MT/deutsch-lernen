import {sql} from 'drizzle-orm'
import {drizzle} from 'drizzle-orm/node-sqlite'
import {defaults,valid,type Preferences} from '../shared/preferences.ts'
import {upgrade,validStudy,type Study,type Progress} from '../shared/study.ts'
import {backups,check,type Snapshot} from './backups.ts'

export class Conflict extends Error {}

export function openWorkspace(file:string,now=()=>new Date()) {
  const copies=backups(file+'.backups',now)
  const db=drizzle(file)
  db.run('CREATE TABLE IF NOT EXISTS preferences (id INTEGER PRIMARY KEY, data TEXT NOT NULL)')
  db.run('CREATE TABLE IF NOT EXISTS progress (id INTEGER PRIMARY KEY, version INTEGER, data TEXT NOT NULL)')
  db.run(sql`INSERT OR IGNORE INTO progress VALUES(1,0,${JSON.stringify({day:1,last:null,sections:{}})})`)
  function raw(){
    return db.get<{version:number,data:string}>('SELECT version,data FROM progress WHERE id=1')!
  }
  function progress():Progress {
    const row=raw()
    const study:unknown=JSON.parse(row.data)
    if(!validStudy(study)) throw new SyntaxError('Invalid stored progress')
    return {version:row.version,study:upgrade(study)}
  }
  function update(study:Study,version:number){
    if(!validStudy(study)) throw new Error('Invalid study')
    const content=JSON.stringify(upgrade(study))
    if(content.length>3999000) throw new RangeError()
    const result=db.run(sql`UPDATE progress SET version=version+1,data=${content} WHERE id=1 AND version=${version}`)
    if(!result.changes) throw new Conflict('Stale progress')
  }
  function read():Preferences {
    const row=db.get<{data:string}>('SELECT data FROM preferences WHERE id=1')
    const data=row && JSON.parse(row.data)
    return valid(data) ? data : {...defaults}
  }
  function save(prefs:Preferences) {
    if (!valid(prefs)) throw new Error('Invalid settings')
    db.run(sql`INSERT OR REPLACE INTO preferences VALUES (1, ${JSON.stringify(prefs)})`)
  }
  function snapshot():Snapshot{
    const study=progress().study
    return {format:study.vocabulary?'deutsch-3':'deutsch-2',preferences:read(),study}
  }
  return {
    progress, read, save, snapshot,
    load(){
      try { return progress() }
      catch(error){
        if(!(error instanceof SyntaxError)) throw error
        return {damaged:true,version:raw().version}
      }
    },
    backups:copies.list, loadBackup:copies.load,
    backup:()=>copies.write(snapshot(),'manual'),
    saveStudy(study:Study,version:number){
      db.transaction(()=>{
        update(study,version)
        copies.write(snapshot(),'daily')
      })
    },
    restore(data:unknown,version:number){
      check(data)
      db.transaction(()=>{
        try {
          copies.write(snapshot(),'recovery')
        } catch(error) {
          if(!(error instanceof SyntaxError)) throw error
          copies.quarantine({progress:raw(),preferences:db.get('SELECT data FROM preferences WHERE id=1')})
        }
        update(data.study,version)
        save(data.preferences)

      })
    },
    close:()=>db.$client.close()
  }
}
