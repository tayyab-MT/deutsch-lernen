import {test,expect} from 'vitest'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {openWorkspace} from '../src/server/storage.ts'
import {emptyWriting,submitWriting,parseWritingFeedback,validWriting} from '../src/shared/writing.ts'
import {emptySpeaking} from '../src/shared/speaking.ts'
import {emptyAssessments,beginAssessment,checkAssessment,bank,proposal,validAllocation,validAssessments,reserveFor,finishAssessment,assessmentEstimate,checkAssessmentRecord,previewAllocation} from '../src/shared/assessment.ts'
import {manifest,validManifest} from '../src/shared/curriculum.ts'
import {proficientOrder} from './fixtures.ts'
import {emptyVocabulary} from '../src/shared/vocabulary-study.ts'
import {emptyActivity} from '../src/shared/literacy.ts'
test('freeze writing revisions, reject unsafe spans, and preserve the working copy',()=>{
  const first=submitWriting({...emptyWriting,draft:'Grüße\nIch habe eine Termin.'},crypto.randomUUID(),1)
  expect(submitWriting(first,crypto.randomUUID(),1).submissions).toHaveLength(1)
  const second=submitWriting({...first,draft:'Ich habe einen Termin.'},crypto.randomUUID(),1)
  expect(second.submissions[0].text).toBe('Grüße\nIch habe eine Termin.')
  expect(validWriting(second)).toBe(true)
  const data=parseWritingFeedback(JSON.stringify({summary:'Check articles',issues:[{quote:'eine Termin',occurrence:1,kind:'language',explanation:'Masculine accusative',replacement:'einen Termin'},{quote:'Termin',occurrence:1,kind:'language',explanation:'Overlaps',replacement:'Termin'},{quote:'missing',occurrence:1,kind:'purpose',explanation:'Unanchored',replacement:''}],alternatives:['<b>plain text</b>'],vocabulary:['der Termin'],level:'A1, uncertain'}),first.submissions[0].text)
  expect(data.issues.map(i=>i.start)).toEqual([15,null,null])
  expect(()=>parseWritingFeedback('{"summary":null}',second.draft)).toThrow()
})
test('retain assessment paths across branching and require exact five-hour allocations',()=>{
  let state=beginAssessment(emptyAssessments,'diagnostic',1,'diagnostic')
  expect(validAssessments(state)).toBe(true)
  const a=state.records[0],set=bank.find(s=>s.id==='grammar-A1-probe')!
  const checked=checkAssessment({...a,drafts:Object.fromEntries(set.questions.map(q=>[q.id,q.answer]))},set.id)
  expect(checked.path).toContain('grammar-A2-probe')
  expect(checkAssessment(checked,set.id)).toEqual(checked)
  expect(checkAssessment({...a,drafts:Object.fromEntries(set.questions.map(q=>[q.id,q.answer]))},set.id,true).path).not.toContain('grammar-A2-probe')
  const scheduled=beginAssessment(state,'scheduled7',7,'scheduled')
  expect(beginAssessment(scheduled,'duplicate',7,'scheduled').records).toHaveLength(2)
  expect(beginAssessment(scheduled,'scheduled14',14,'scheduled').records).toHaveLength(3)
  for(const reserve of [0,45,75] as const){const p=proposal({day:1,last:null,sections:{}},reserve);expect(validAllocation(p)).toBe(true);expect(validAllocation({...p,minutes:{...p.minutes,grammar:-1}})).toBe(false)}
})
test('transfer all batch state, retain old snapshots and reject corrupt changes atomically',()=>{
  const root=mkdtempSync(join(tmpdir(),'batch-')),first=openWorkspace(join(root,'first.db')),copy=openWorkspace(join(root,'copy.db'))
  const previous=first.snapshot()
  const writing=submitWriting({...emptyWriting,draft:'Vielen Dank. Grüße!'},crypto.randomUUID(),1)
  const assessments=beginAssessment(emptyAssessments,'partial',1,'diagnostic')
  assessments.records[0].drafts['grammar-A1-p0']='bi'
  const next={...first.progress().study,...proficientOrder(),writing,speaking:{...emptySpeaking,completed:['introduction']},assessments,vocabulary:{...emptyVocabulary,set:'pending',selected:'stadt',direction:'production' as const,drafts:{stadt:'die Staedt'},introduced:{stadt:1},active:{ids:['stadt'],review:false,mode:'recall' as const},references:{stadt:{production:[1,2]}}},literacy:{reading:{...emptyActivity,current:'facts',pendingNote:{start:0,end:5,quote:'Hallo',text:'private unfinished note'},notes:[{id:'one',revision:1,block:'profile',start:0,end:5,quote:'Hallo',text:'private note'}]}},dismissed:['vocabulary-new-count']}
  first.saveStudy(next,0);copy.restore(first.snapshot(),0);copy.restore(first.snapshot(),1)
  expect(copy.progress().study).toEqual(next)
  expect(first.snapshot().format).toBe('deutsch-6')
  expect(()=>copy.saveStudy({...next,writing:{...writing,submissions:[{...writing.submissions[0],feedback:'model prose'}] as never}},2)).toThrow()
  expect(copy.progress().study).toEqual(next)
  copy.restore(previous,2);expect(copy.progress().study.writing).toBeUndefined()
  first.close();copy.close()
})

test('complete a weak diagnostic with explicit missing evidence; do not recharge or score replayed questions',()=>{
  let state=beginAssessment(emptyAssessments,'diag',1,'diagnostic'),a=state.records[0]
  for(const setId of [...a.path]){const set=bank.find(s=>s.id===setId)!;a=checkAssessment({...a,drafts:{...a.drafts,...Object.fromEntries(set.questions.map(q=>[q.id,'wrong']))}},setId)}
  expect(finishAssessment(a).complete).toBe(false)
  a=finishAssessment({...a,unavailable:['listening','writing'],speakingComplete:true})
  expect(a.complete).toBe(true)
  expect(assessmentEstimate(a,'speaking')).toMatchObject({level:null,total:0,status:'Unassessed independent practice'})
  expect(assessmentEstimate(a,'listening').status).toBe('Unavailable')
  expect(reserveFor(state,a,1)).toBe(0)
  expect(reserveFor(state,state.records[0],7)).toBe(0)
  expect(reserveFor({...state,allocation:{...proposal({day:1,last:null,sections:{}},45),assessmentId:'diag'}},state.records[0],1)).toBe(0)
  state={...state,records:[a]}
  const optional=beginAssessment(state,'retake',2,'optional').records[1]
  const set=bank.find(s=>s.id==='grammar-A1-probe')!
  const replay=checkAssessment({...optional,drafts:Object.fromEntries(set.questions.map(q=>[q.id,q.answer]))},set.id)
  expect(Object.values(replay.answers).every(x=>x.assisted)).toBe(true)
  expect(replay.path).not.toContain('grammar-A2-probe')
  expect(beginAssessment(state,'six',6,'scheduled')).toBe(state)
})

test('manifest rejects broken activity references and time totals; confirmation items are distinct',()=>{
  expect(validManifest(manifest)).toBe(true)
  expect(validManifest({...manifest,sections:manifest.sections.map((s,i)=>i===0?{...s,activity:'missing'}:s)})).toBe(false)
  expect(validManifest({...manifest,sections:manifest.sections.map((s,i)=>i===0?{...s,minutes:31}:s)})).toBe(false)
  for(const confirm of bank.filter(s=>s.kind==='confirm')){
    const probe=bank.find(s=>s.area===confirm.area&&s.level===confirm.level&&s.kind==='probe')!
    for(const q of confirm.questions)expect(probe.questions.some(p=>p.prompt===q.prompt)).toBe(false)
  }
})

test('preserve repeat allocation confirmation and exclude exposure from concurrently started assessments',()=>{
  let state=beginAssessment(emptyAssessments,'diag',1,'diagnostic')
  const study={day:1,last:null,sections:{}}
  const accepted=previewAllocation(study,state,state.records[0])
  state={...state,allocation:accepted}
  expect(previewAllocation(study,state,state.records[0])).toEqual(accepted)
  state=beginAssessment(state,'optional',1,'optional')
  const set=bank.find(s=>s.id==='grammar-A1-probe')!
  state={...state,records:state.records.map(r=>({...r,drafts:Object.fromEntries(set.questions.map(q=>[q.id,q.answer]))}))}
  state=checkAssessmentRecord(state,'diag',set.id)
  state=checkAssessmentRecord(state,'optional',set.id)
  expect(Object.values(state.records[1].answers).every(a=>a.assisted)).toBe(true)
  expect(state.records[1].path).not.toContain('grammar-A2-probe')
})
