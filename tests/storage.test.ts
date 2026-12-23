import {test, expect} from 'vitest'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {openPreferences} from '../src/server/storage.ts'

test('preferences survive reopening the learner database', () => {
  const file=join(mkdtempSync(join(tmpdir(),'deutsch-')), 'test.sqlite')
  const store=openPreferences(file)
  const prefs={...store.read(), dark:true, left:245}
  store.save(prefs)
  store.close()
  const reopened=openPreferences(file)
  expect(reopened.read()).toEqual(prefs)
  reopened.close()
})

test('manual advancement retains the unfinished draft across a week away',()=>{
  const file=join(mkdtempSync(join(tmpdir(),'deutsch-')), 'test.sqlite')
  const store=openPreferences(file)
  const {study,version}=store.progress()
  study.last='writing'
  study.sections.writing={draft:'Ich heiße Zoë.',complete:false}
  study.day=2
  store.saveStudy(study,version)
  store.close()
  const reopened=openPreferences(file)
  expect(reopened.progress().study).toEqual(study)
  expect(()=>reopened.saveStudy(study,version)).toThrow('Stale')
  reopened.close()
})

test('rotate 14 daily copies independently of manual backups, restore safely and transfer',()=>{
  let day=1
  const root=mkdtempSync(join(tmpdir(),'deutsch-'))
  const store=openPreferences(join(root,'first.sqlite'),()=>new Date(2026,0,day))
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
  const other=openPreferences(join(root,'other.sqlite'))
  other.restore(exported,0)
  expect(other.progress().study).toEqual(study)
  other.close()
  store.close()
})
