import {test,expect} from 'vitest'
import {activities,emptyActivity,submitActivity,validActivity,anchorAttached,checkLiteracy} from '../src/shared/literacy.ts'
import {openWorkspace} from '../src/server/storage.ts'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

test('grade the original profile with alternatives and preserve grouped attempts',()=>{
  const activity=activities.reading
  const state={...emptyActivity,current:'facts',lesson:{...emptyActivity.lesson,drafts:{location:'in Koeln',studies:'Informatik',workplace:'in einem Café'}}}
  const checked=submitActivity(state,activity,'facts',1)
  expect(checked.lesson.history.location[0]).toMatchObject({correct:true,assisted:false})
  expect(checked.lesson.history.workplace[0].correct).toBe(true)
  expect(submitActivity(checked,activity,'facts',1)).toEqual(checked)
  expect(validActivity(checked,'reading')).toBe(true)
  const note={id:'note-1',revision:1,block:'profile',start:0,end:5,quote:'Hallo',text:'<script>private</script>'}
  expect(anchorAttached(note,activity)).toBe(true)
  expect(anchorAttached({...note,revision:2},activity)).toBe(false)
})

test('preserve pending annotations and connect fallback recognition to M5 without independent credit',()=>{
  const state={...emptyActivity,current:'recognition',textFallback:true,pendingNote:{start:0,end:5,quote:'Guten',text:'private draft'},lesson:{...emptyActivity.lesson,drafts:{'heard-interview':'job interview','heard-come':'to come'}}}
  expect(validActivity(state,'listening')).toBe(true)
  expect(validActivity({...state,pendingNote:null},'listening')).toBe(false)
  const study=checkLiteracy({day:1,last:null,sections:{},literacy:{listening:state}},'listening')
  expect(study.vocabulary?.attempts).toHaveLength(2)
  expect(study.vocabulary?.attempts.every(a=>a.assisted&&a.correct)).toBe(true)
  expect(checkLiteracy(study,'listening').vocabulary?.attempts).toHaveLength(2)
  expect(study.literacy?.listening?.pendingNote?.text).toBe('private draft')
})

test('fallback and transcript evidence are assisted and private annotations survive transfer',()=>{
  const state={...emptyActivity,current:'comprehension',textFallback:true,transcript:true,lesson:{...emptyActivity.lesson,drafts:{weekday:'Dienstag',clock:'10 Uhr',number:'12'}},notes:[{id:'one',revision:2,block:'old',start:0,end:4,quote:'lost',text:'<b>private note</b>'}]}
  const checked=submitActivity(state,activities.listening,'comprehension',1)
  expect(checked.lesson.history.weekday[0]).toMatchObject({correct:true,assisted:true,objective:'listening-text-fallback'})
  expect(validActivity(checked,'listening')).toBe(true)
  expect(validActivity({...checked,notes:[{...state.notes[0],revision:1}]},'listening')).toBe(false)
  const root=mkdtempSync(join(tmpdir(),'literacy-'))
  const store=openWorkspace(join(root,'first.db')),other=openWorkspace(join(root,'second.db'))
  store.saveStudy({...store.progress().study,literacy:{listening:checked}},0)
  other.restore(store.snapshot(),0);other.restore(store.snapshot(),1)
  expect(other.progress().study.literacy?.listening).toEqual(checked)
  expect(store.snapshot().format).toBe('deutsch-5')
  expect(()=>other.saveStudy({...other.progress().study,literacy:{listening:{...checked,current:'unknown'}}},2)).toThrow()
  expect(()=>other.saveStudy(other.progress().study,1)).toThrow('Stale')
  expect(other.progress().study.literacy?.listening?.notes[0].text).toBe('<b>private note</b>')
  store.close();other.close()
})
