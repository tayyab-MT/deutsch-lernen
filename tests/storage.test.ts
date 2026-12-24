import {test, expect} from 'vitest'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {openWorkspace} from '../src/server/storage.ts'

test('preferences survive reopening the learner database', () => {
  const file=join(mkdtempSync(join(tmpdir(),'deutsch-')), 'test.sqlite')
  const store=openWorkspace(file)
  const prefs={...store.read(), dark:true, left:245}
  store.save(prefs)
  store.close()
  const reopened=openWorkspace(file)
  expect(reopened.read()).toEqual(prefs)
  reopened.close()
})

test('manual advancement retains the unfinished draft across a week away',()=>{
  const file=join(mkdtempSync(join(tmpdir(),'deutsch-')), 'test.sqlite')
  const store=openWorkspace(file,()=>new Date(2026,0,1))
  const {study,version}=store.progress()
  study.last='writing'
  study.sections.writing={draft:'Ich heiße Zoë.',complete:false}
  study.day=2
  store.saveStudy(study,version)
  store.close()
  const reopened=openWorkspace(file,()=>new Date(2026,0,8))
  expect(reopened.backups()).toEqual(['daily-2026-01-01.json'])
  expect(reopened.progress().study).toEqual(study)
  expect(()=>reopened.saveStudy(study,version)).toThrow('Stale')
  reopened.close()
})

test('rotate 14 daily copies independently of manual backups, restore safely and transfer',()=>{
  let day=1
  const root=mkdtempSync(join(tmpdir(),'deutsch-'))
  const store=openWorkspace(join(root,'first.sqlite'),()=>new Date(2026,0,day))
  const {study}=store.progress()
  const manual=store.backup()
  for(;day<=16;day++){
    study.sections.grammar={draft:String(day),complete:false}
    store.saveStudy(study,day-1)
  }
  expect(store.backups().length).toBe(15)
  expect(store.backups()).toContain(manual)
  expect(store.progress().study.day).toBe(1)
  const exported=store.snapshot()
  store.restore(store.loadBackup(manual),16)
  expect(store.progress().study.sections).toEqual({})
  expect(store.backups().length).toBe(16)
  expect(()=>store.restore({...exported,study:{day:-1}},17)).toThrow()
  expect(store.progress().study.sections).toEqual({})
  const other=openWorkspace(join(root,'other.sqlite'))
  other.restore(exported,0)
  expect(other.progress().study).toEqual(study)
  other.close()
  store.close()
})

test('two manual copies at the same clock reading keep distinct restore points',()=>{
  const file=join(mkdtempSync(join(tmpdir(),'deutsch-')), 'test.sqlite')
  const store=openWorkspace(file,()=>new Date(2026,0,1))
  const first=store.backup()
  store.save({...store.read(),dark:true})
  const second=store.backup()
  expect(first).not.toBe(second)
  store.restore(store.loadBackup(first),0)
  expect(store.read().dark).toBe(false)
  store.close()
})

test('recover from unreadable saved progress without requiring a working snapshot',async()=>{
  const {DatabaseSync}=await import('node:sqlite')
  const file=join(mkdtempSync(join(tmpdir(),'deutsch-')), 'test.sqlite')
  const initial=openWorkspace(file)
  const copy=initial.backup()
  initial.close()
  // Simulate damaged learner data before the next start.
  const damaged=new DatabaseSync(file)
  damaged.exec("UPDATE progress SET data='unreadable'")
  damaged.close()
  const store=openWorkspace(file)
  store.restore(store.loadBackup(copy),0)
  expect(store.progress().study.day).toBe(1)
  store.close()
})

test('upgrade twice and recover interrupted tutor work without replay or provider data',()=>{
  const root=mkdtempSync(join(tmpdir(),'upgrade-'))
  const file=join(root,'study.db')
  const store=openWorkspace(file)
  const lesson={revision:1,current:'people',drafts:{first:'Grüße'},hints:[],history:{}}
  const legacy={format:'deutsch-1',preferences:store.read(),study:{day:1,last:'grammar',sections:{},lesson}}
  store.restore(legacy,0)
  store.restore(legacy,1)
  const snapshot=store.snapshot()
  expect(snapshot).toMatchObject({format:'deutsch-2',study:{lesson,tutor:{pending:null,started:0}}})
  const pending={id:crypto.randomUUID(),intent:'question' as const,text:'Warum ü?',target:null}
  const next={...snapshot.study,tutor:{...snapshot.study.tutor!,started:1,pending}}
  store.saveStudy(next,2)
  expect(()=>store.saveStudy(next,2)).toThrow()
  store.close()
  const reopened=openWorkspace(file)
  const copy=openWorkspace(join(root,'copy.db'))
  copy.restore(reopened.snapshot(),0)
  expect(copy.progress().study).toEqual(next)
  for(const bad of [{...pending,id:'-'.repeat(36)},{...pending,token:'secret'},{...pending,text:'x'.repeat(2001)}]){
    expect(()=>copy.saveStudy({...next,tutor:{...next.tutor,pending:bad}},1)).toThrow()
  }
  expect(copy.progress().version).toBe(1)
  reopened.close()
  copy.close()
})

test('persist and restore a dismissed recommendation without changing the plan', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'deutsch-')), 'dismiss.sqlite')
  const store = openWorkspace(file)
  const { study, version } = store.progress()
  const dismissed = { ...study, dismissed: ['mistake-refresher'] }
  store.saveStudy(dismissed, version)
  store.close()
  const reopened = openWorkspace(file)
  expect(reopened.progress().study.dismissed).toEqual(['mistake-refresher'])
  expect(reopened.progress().study.sections).toEqual({})
  reopened.close()
})
