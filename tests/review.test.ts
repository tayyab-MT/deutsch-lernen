import { test, expect } from 'vitest'
import { dueDay, skillLevel } from '../src/shared/review.ts'
import { adaptiveRecommendation, targetedVariants } from '../src/shared/skills.ts'
import {skillSummary,skillEvidence} from '../src/shared/skills.ts'
import {checkSet,emptyLesson} from '../src/shared/exercise.ts'
import sets from '../content/exercises/introductions.json'
import {proficientOrder} from './fixtures.ts'
import {dueSkillCheck,practiceSets,checkPractice,checkVocabulary,referenceWords,referenceEntries} from '../src/shared/skills.ts'
import {grade} from '../src/shared/grading.ts'
import {emptyVocabulary} from '../src/shared/vocabulary-study.ts'
import type {Study} from '../src/shared/study.ts'
test('review offsets depend only on introduction and completed intervals', () => {
  expect([0, 1, 2, 3].map(step => dueDay(1, step))).toEqual([2, 4, 8, 15])
  expect(dueDay(1, 4)).toBe(null)
})
test('proficiency needs independent evidence across sets and a later fresh check', () => {
  expect(skillLevel([])).toBe('Not started')
  const rows = Array.from({ length: 12 }, (_, i) => ({ id: String(i), set: String(i % 2), day: 1, correct: i !== 0, assisted: false, fresh: false }))
  expect(skillLevel(rows)).toBe('Proficient')
  expect(skillLevel(rows.slice(1))).toBe('Learning')
  expect(skillLevel(rows.map(r => ({ ...r, set: 'same' })))).toBe('Learning')
  expect(skillLevel(rows.map((r, i) => ({ ...r, correct: i > 1 })))).toBe('Learning')
  expect(skillLevel([...rows, ...Array.from({ length: 3 }, (_, i) => ({ id: 'later' + i, set: 'later', day: 2, correct: true, assisted: false, fresh: true }))])).toBe('Mastered')
})

test('apply exact independent percentage boundaries across 10/12, 11/12 and 17/20', () => {
  const evidence = (count: number, total: number, sets = true) => Array.from({ length: total }, (_, i) => ({ id: String(i), set: sets && i % 2 ? 'b' : 'a', day: 1, correct: i < count, assisted: false, fresh: false }))
  expect(skillLevel(evidence(10, 12))).toBe('Learning')
  expect(skillLevel(evidence(11, 12))).toBe('Proficient')
  expect(skillLevel(evidence(17, 20))).toBe('Proficient')
  expect(skillLevel(evidence(17, 20).map((r, i) => i === 0 ? { ...r, assisted: true } : r))).toBe('Learning')
  expect(skillLevel(evidence(12, 12).map(r => ({ ...r, day: null })))).toBe('Proficient')
})

test('a later failed or hinted retention check cannot retain an earlier Mastered result', () => {
  const rows=Array.from({length:12},(_,i)=>({id:String(i),set:String(i%2),day:1,correct:true,assisted:false,fresh:false}))
  const check=(day:number,assisted=false)=>Array.from({length:3},(_,i)=>({id:`check-${day}-${i}`,set:`check-${day}`,day,correct:true,assisted:assisted&&i===0,fresh:true}))
  expect(skillLevel([...rows,...check(2),...check(3,true)])).toBe('Proficient')
  expect(skillLevel([...rows,...check(2),...check(3).map((r,i)=>({...r,correct:i!==0}))])).toBe('Proficient')
  expect(skillLevel([...rows,...check(1)])).toBe('Proficient')
})

test('dated grammar evidence credits word order and keeps the enumerated article pattern separate', () => {
  const q=sets.find(s=>s.id==='order')!.questions[0]
  const lesson=checkSet({...emptyLesson,drafts:{date:'Ich habe eine Termin.'}},[q],{day:1,set:'order',fresh:false})
  const study={day:1 as const,last:null,sections:{},lesson}
  expect(skillSummary(study).find(s=>s.objective==='order')).toMatchObject({objective:'order',attempts:1,correct:1})
  expect(skillEvidence(study)[0]).toMatchObject({incidental:true,evidence:{day:1,set:'order'}})
  expect(skillEvidence(JSON.parse(JSON.stringify(study)))).toEqual(skillEvidence(study))
  expect(grade({objective:'articles',answer:q.answer},'Ich habe eine Termin.').correct).toBe(false)
})

test('a hinted or missed fresh check stays Proficient and never reissues on the same study day',()=>{
  const proficient={...proficientOrder(),day:2 as const}
  const check=dueSkillCheck(proficient,'order')!
  const drafts=Object.fromEntries(check.questions.map(q=>[q.id,q.answer]))
  for(const practice of [
    checkSet({...proficient.practice!,current:check.id,drafts,hints:[check.questions[0].id]},check.questions,{day:2,set:check.id,fresh:true}),
    checkSet({...proficient.practice!,current:check.id,drafts:{...drafts,[check.questions[0].id]:'wrong'}},check.questions,{day:2,set:check.id,fresh:true})
  ]){
    const checked={...proficient,practice}
    expect(skillSummary(checked).find(s=>s.objective==='order')?.level).toBe('Proficient')
    expect(dueSkillCheck(checked,'order')).toBeNull()
  }
})

test('fresh practice content has unique identities, valid keys and three items per set',()=>{
  const ids=new Set<string>()
  for(const set of practiceSets){
    expect(set.questions).toHaveLength(3)
    for(const q of set.questions){
      expect(ids.has(q.id)).toBe(false);ids.add(q.id)
      expect(grade(q,q.answer).correct).toBe(true)
      expect(q.objective).toBe(set.objective)
      expect(q.prompt).not.toMatch(/[A-Za-z]\?[A-Za-z]/)
    }
  }
})

test('provide authored targeted variants and a non-binding volume proposal', () => {
  expect(targetedVariants('order')).toMatchObject({ prerequisite: {id:'pronouns-easier'}, easier: {id:'order-easier'}, harder: {id:'order-harder'} })
  const attempts = Array.from({ length: 12 }, (_, i) => ({ id: 'a' + i, entry: 'beruf', direction: 'production' as const, answer: 'wrong', correct: false, assisted: false, day: 1, set: String(i % 2) }))
  const study = { day: 1 as const, last: null, sections: {}, vocabulary: { set: 'target', selected: 'beruf', direction: 'production' as const, drafts: {}, revealed: [], attempts, introduced: { beruf: 1 }, reviewed: {} } }
  expect(adaptiveRecommendation(study)?.proposal).toContain('five fewer')
})

test('recommend a refresher only after repeated independent misses across sets and propose recovery',()=>{
  const rows=Array.from({length:24},(_,i)=>({id:'a'+i,entry:'beruf',direction:'production' as const,answer:i<12?'wrong':'der Beruf',correct:i>=12,assisted:false,day:i<12?1:2,set:String(i)}))
  const study={day:1 as const,last:null,sections:{},vocabulary:{set:'current',selected:'beruf',direction:'production' as const,drafts:{},revealed:[],attempts:rows.slice(0,1),introduced:{beruf:1},reviewed:{}}}
  expect(adaptiveRecommendation(study)).toBeNull()
  const repeated={...study,vocabulary:{...study.vocabulary,attempts:rows.slice(0,2)}}
  expect(adaptiveRecommendation(repeated)?.id).toBe('mistake-refresher')
  expect(adaptiveRecommendation({...repeated,vocabulary:{...repeated.vocabulary,attempts:rows.slice(0,2).map(a=>({...a,assisted:true}))}})).toBeNull()
  expect(adaptiveRecommendation({...study,vocabulary:{...study.vocabulary,attempts:rows}})?.id).toBe('vocabulary-recovery')
  expect(study.sections).toEqual({})
})

test('share lexical assistance across vocabulary surfaces in both directions',()=>{
  const set=practiceSets.find(s=>s.id==='vocabulary-production-easier')!
  const practice={...emptyLesson,current:set.id,drafts:Object.fromEntries(set.questions.map(q=>[q.id,q.answer]))}
  const checked=checkPractice({day:1,last:null,sections:{},practice},set)
  const recall={...emptyVocabulary,set:'separate',direction:'production' as const,drafts:{frage:'die Frage'}}
  expect(checkVocabulary({...checked,vocabulary:recall},['frage']).vocabulary?.attempts[0].assisted).toBe(true)
  const first=checkVocabulary({day:1,last:null,sections:{},vocabulary:recall},['frage'])
  const second=checkPractice({...first,practice},set)
  expect(second.practice?.history['vocabulary-production-easier-2'][0]).toMatchObject({assisted:true,help:'reference'})
  expect(second.practice?.history['vocabulary-production-easier-1'][0].assisted).toBe(false)
  const later={...first,day:2 as const,vocabulary:{...recall,set:'later',attempts:first.vocabulary!.attempts}}
  expect(checkVocabulary(later,['frage']).vocabulary?.attempts.at(-1)?.assisted).toBe(false)
  const shown=referenceWords(later,['frage'],'production')
  expect(checkVocabulary(shown,['frage']).vocabulary?.attempts.at(-1)?.assisted).toBe(true)
})

test('different pronoun targets do not justify a repeated-target refresher',()=>{
  const first=sets[0].questions.find(q=>q.id==='self')!
  const formal=sets.find(s=>s.id==='interview')!.questions[0]
  const lesson=checkSet(checkSet({...emptyLesson,drafts:{self:'wrong'}},[first]),[formal])
  const checked=checkSet({...lesson,drafts:{formal:'wrong'}},[formal])
  expect(adaptiveRecommendation({day:1,last:null,sections:{},lesson:checked})).toBeNull()
})

test('articles have enough distinct regular practice and a later check to earn mastery',()=>{
  let study:Study={day:1,last:null,sections:{},practice:{...emptyLesson}}
  for(const set of practiceSets.filter(s=>s.objective==='articles'&&s.kind!=='check'))
    study=checkPractice({...study,practice:{...study.practice!,current:set.id,drafts:Object.fromEntries(set.questions.map(q=>[q.id,q.answer]))}},set)
  expect(skillSummary(study).find(s=>s.objective==='articles')).toMatchObject({level:'Proficient',attempts:12})
  const later={...study,day:2 as const}
  const check=dueSkillCheck(later,'articles')!
  const mastered=checkPractice({...later,practice:{...later.practice!,current:check.id,drafts:Object.fromEntries(check.questions.map(q=>[q.id,q.answer]))}},check)
  expect(skillSummary(mastered).find(s=>s.objective==='articles')?.level).toBe('Mastered')
})

test('bilingual references remain assisted after backtracking and repeated views are idempotent',()=>{
  const state:Study={day:2,last:null,sections:{},vocabulary:{...emptyVocabulary,set:'review',direction:'production',drafts:{stadt:'die Stadt'}}}
  const day2=referenceEntries(state,['stadt'])
  const back=referenceEntries({...day2,day:1},['stadt'])
  const returned={...back,day:2 as const}
  expect(referenceEntries(returned,['stadt'])).toBe(returned)
  expect(checkVocabulary(returned,['stadt']).vocabulary?.attempts[0].assisted).toBe(true)
  const recognized={...returned,vocabulary:{...returned.vocabulary!,direction:'recognition' as const,drafts:{stadt:'city'}}}
  expect(checkVocabulary(recognized,['stadt']).vocabulary?.attempts[0].assisted).toBe(true)
})
