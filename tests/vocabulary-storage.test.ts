import { test, expect } from 'vitest'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { openWorkspace } from '../src/server/storage.ts'
import { emptyVocabulary, submitRecall, dueEntries, type VocabularyState } from '../src/shared/vocabulary-study.ts'
import {skillSummary,dueSkillCheck} from '../src/shared/skills.ts'
import {checkSet} from '../src/shared/exercise.ts'
import {proficientOrder} from './fixtures.ts'
import {validStudy,type Study} from '../src/shared/study.ts'
test('preserve vocabulary drafts, separate recall evidence and due state across transfer', () => {
  const root = mkdtempSync(join(tmpdir(), 'lexicon-'))
  const store = openWorkspace(join(root, 'first.db'))
  const initial = { ...emptyVocabulary, selected: 'beruf', direction: 'production' as const, drafts: { beruf: 'der Beruf' } }
  const next = submitRecall(initial, ['beruf'], 1, 'set-1')
  expect(next.attempts).toMatchObject([{ correct: true, assisted: false, direction: 'production' }])
  expect(submitRecall(next, ['beruf'], 1, 'set-1').attempts).toHaveLength(1)
  expect(dueEntries(next, 1)).toHaveLength(0)
  expect(dueEntries(next, 2).map(e => e.id)).toEqual(['beruf'])
  const { study, version } = store.progress()
  store.saveStudy({ ...study, vocabulary: next }, version)
  const second = openWorkspace(join(root, 'second.db'))
  second.restore(store.snapshot(), 0)
  expect(second.progress().study.vocabulary).toEqual(next)
  store.close(); second.close()
})
test('require the noun article and schedule an independent review miss for the next study day', () => {
  const initial = { ...emptyVocabulary, selected: 'beruf', direction: 'production' as const, drafts: { beruf: 'Beruf' } }
  const next = submitRecall(initial, ['beruf'], 1, 'set-alias')
  expect(next.attempts[0]).toMatchObject({ correct: false, assisted: false, direction: 'production' })

  const miss = { ...emptyVocabulary, selected: 'beruf', direction: 'production' as const, drafts: { beruf: 'wrong' }, introduced: { beruf: 1 } }
  const reviewed = submitRecall(miss, ['beruf'], 2, 'set-review', true)
  expect(reviewed.attempts[0]).toMatchObject({ correct: false, assisted: false, day: 2 })
  expect(reviewed.retryDue?.beruf).toBe(3)
  expect(dueEntries(reviewed, 2).map(e => e.id)).not.toContain('beruf')
  expect(dueEntries(reviewed, 3).map(e => e.id)).toContain('beruf')
})
test('repeating a known prompt is retention evidence, not a fresh mastery item', () => {
  const initial = { ...emptyVocabulary, selected: 'beruf', direction: 'production' as const, drafts: { beruf: 'der Beruf' }, introduced: { beruf: 1 } }
  const next = submitRecall(initial, ['beruf'], 2, 'fresh-check', true)
  expect(next.attempts[0]).toMatchObject({ correct: true, assisted: false, fresh: false, review: true })
})

test('a late successful review closes elapsed intervals without replaying a backlog', () => {
  const state = {...emptyVocabulary, direction: 'production' as const, drafts: {beruf: 'der Beruf'}, introduced: {beruf: 1}}
  const checked = submitRecall(state, ['beruf'], 15, 'late', true)
  expect(checked.reviewed.beruf).toBe(4)
  expect(dueEntries(checked, 15)).toHaveLength(0)
  expect(dueEntries(checked, 2)).toHaveLength(0)
})

test('complete the four study-day intervals once; reveals never close an interval',()=>{
  let state:VocabularyState={...emptyVocabulary,direction:'production',drafts:{beruf:'der Beruf'},introduced:{beruf:1}}
  const revealed=submitRecall({...state,revealed:['beruf']},['beruf'],2,'hinted-review',true)
  expect(revealed.reviewed.beruf).toBeUndefined()
  expect(dueEntries(revealed,2).map(e=>e.id)).toEqual(['beruf'])
  for(const [index,day] of [2,4,8,15].entries()){
    state=submitRecall(state,['beruf'],day,'review-'+day,true)
    expect(state.reviewed.beruf).toBe(index+1)
    expect(dueEntries(state,day)).toHaveLength(0)
    expect(submitRecall(state,['beruf'],day,'review-'+day,true).attempts).toEqual(state.attempts)
  }
  expect(dueEntries(state,1)).toHaveLength(0)
  expect(dueEntries(state,100)).toHaveLength(0)
})

test('incomplete sets leave all attempts untouched', () => {
  const state = {...emptyVocabulary, drafts: {sein: 'to be'}}
  expect(submitRecall(state, ['sein', 'haben'], 1, 'incomplete')).toEqual(state)
})

test('earn grammar proficiency and delayed mastery through authored sets, then transfer without recounting',()=>{
  const root=mkdtempSync(join(tmpdir(),'mastery-'))
  const store=openWorkspace(join(root,'first.db'))
  const proficient=proficientOrder()
  expect(skillSummary(proficient).find(s=>s.objective==='order')).toMatchObject({level:'Proficient',attempts:12,correct:12})
  expect(dueSkillCheck(proficient,'order')).toBeNull()
  const later={...proficient,day:2 as const}
  const check=dueSkillCheck(later,'order')!
  expect(check.id).toBe('order-check-1')
  const practice=checkSet({...later.practice!,current:check.id,drafts:Object.fromEntries(check.questions.map(q=>[q.id,q.answer]))},check.questions,{day:2,set:check.id,fresh:true})
  const mastered={...later,practice,dismissed:['vocabulary-new-count']}
  expect(validStudy(mastered)).toBe(true)
  expect(skillSummary(mastered).find(s=>s.objective==='order')).toMatchObject({level:'Mastered',attempts:15,correct:15})
  store.saveStudy(mastered,0)
  const copy=openWorkspace(join(root,'second.db'))
  copy.restore(store.snapshot(),0)
  copy.restore(store.snapshot(),1)
  expect(store.snapshot().format).toBe('deutsch-4')
  expect(skillSummary(copy.progress().study)).toEqual(skillSummary(mastered))
  expect(dueSkillCheck({...copy.progress().study,day:1},'order')).toBeNull()
  const before=copy.snapshot()
  expect(()=>copy.saveStudy({...mastered,practice:{...practice,history:{...practice.history,bad:[null]}}} as unknown as Study,2)).toThrow()
  expect(copy.snapshot()).toEqual(before)
  expect(()=>copy.saveStudy(mastered,1)).toThrow('Stale')
  store.close();copy.close()
})

test('a saved active set and review evidence survive a calendar break and a fresh profile',()=>{
  const root=mkdtempSync(join(tmpdir(),'recall-'))
  const file=join(root,'first.db')
  const store=openWorkspace(file,()=>new Date(2026,0,1))
  const vocabulary={...emptyVocabulary,set:'resume',selected:'stadt',direction:'production' as const,drafts:{stadt:'die Staedt'},revealed:['beruf'],introduced:{stadt:1,beruf:1},active:{ids:['stadt','beruf'],review:true,mode:'recall' as const}}
  store.saveStudy({...store.progress().study,vocabulary},0)
  store.close()
  const reopened=openWorkspace(file,()=>new Date(2026,11,24))
  expect(reopened.progress().study.day).toBe(1)
  expect(dueEntries(reopened.progress().study.vocabulary!,1)).toHaveLength(0)
  const second=openWorkspace(join(root,'other.db'))
  second.restore(reopened.snapshot(),0)
  expect(second.progress().study.vocabulary).toEqual(vocabulary)
  expect(dueEntries(second.progress().study.vocabulary!,2).map(e=>e.id)).toEqual(['stadt','beruf'])
  reopened.close();second.close()
})

test('recover a pre-active-set vocabulary draft without inventing review progress',()=>{
  const root=mkdtempSync(join(tmpdir(),'legacy-words-'))
  const store=openWorkspace(join(root,'first.db'))
  const vocabulary={...emptyVocabulary,set:'old',selected:'stadt',direction:'production' as const,drafts:{stadt:'die Staedt'}}
  const old={format:'deutsch-3',preferences:store.read(),study:{day:1,last:'vocabulary',sections:{},vocabulary}}
  store.restore(old,0)
  const restored=store.progress().study.vocabulary!
  expect(restored).toMatchObject({selected:'stadt',drafts:{stadt:'die Staedt'},active:{ids:['stadt'],review:false,mode:'recall'},reviewed:{}})
  const snapshot=store.snapshot()
  store.restore(snapshot,1)
  expect(store.progress().study.vocabulary).toEqual(restored)
  store.close()
})
