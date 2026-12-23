import {test,expect} from 'vitest'
import {grade} from '../src/shared/grading.ts'

test('only the stated objective affects credit for article mistakes',()=>{
  const question={answer:'Ich habe einen Termin.',incidental:['Ich habe eine Termin.']}
  expect(grade(question,'Ich habe eine Termin.')).toEqual({correct:true,feedback:'incidental'})
  expect(grade({answer:question.answer},'Ich habe eine Termin.').correct).toBe(false)
  expect(grade(question,'Ich einen Termin habe.').correct).toBe(false)
})

test('ordinary spelling substitutions and sentence starts receive a correction without penalty',()=>{
  const question={answer:'Heute bin ich müde.',alternatives:['Ich bin heute müde.']}
  for(const a of ['heute bin ich muede','Ich bin heute müde!','  Heute   bin ich müde  '])
    expect(grade(question,a)).toEqual({correct:true,feedback:'form'})
  expect(grade({answer:'groß'},'gross').correct).toBe(true)
  expect(grade({answer:'schön'},'schoen').correct).toBe(true)
  expect(grade({answer:'spät'},'spaet').correct).toBe(true)
  expect(grade({answer:'Sie',strictCase:true},'sie').correct).toBe(false)
  expect(grade(question,'Heute ich bin müde.').correct).toBe(false)
})

import {checkSet,retry,emptyLesson,type Lesson} from '../src/shared/exercise.ts'
import {validStudy} from '../src/shared/study.ts'

test('retry only missed items, retain the first answer and separate hint use',()=>{
  const questions=[
    {id:'work',objective:'sein',answer:'bin'},
    {id:'time',objective:'haben',answer:'hast'}
  ]
  const start:Lesson={...emptyLesson,drafts:{work:'bin',time:'hat'},hints:['work']}
  const checked=checkSet(start,questions)
  expect(checkSet(checked,questions)).toEqual(checked)
  expect(checked.history.work[0]).toMatchObject({answer:'bin',assisted:true,correct:true})
  const again=retry({...checked,hints:['time']},['time'])
  expect(again.hints).toEqual([])
  expect(again.drafts).toEqual({time:''})
  const end=checkSet({...again,drafts:{time:'hast'}},questions)
  expect(end.history.work).toHaveLength(1)
  expect(end.history.time.map(a=>a.answer)).toEqual(['hat','hast'])
  expect(end.history.time[1].help).toBe('retry')
  expect(end.history.time[1].assisted).toBe(true)
  const study={day:1,last:'grammar',sections:{},lesson:end}
  expect(validStudy(study)).toBe(true)
  expect(validStudy({...study,lesson:{...end,history:{work:[null]}}})).toBe(false)
})

test('keep the exact correction, objective, help and content revision for each attempt',()=>{
  const question={id:'date',objective:'order',answer:'Ich habe einen Termin.',why:'Put habe second.',incidental:['Ich habe eine Termin.']}
  const graded=checkSet({...emptyLesson,drafts:{date:'Ich habe eine Termin.'},hints:['date']},[question])
  expect(graded.history.date[0]).toMatchObject({
    revision:1,objective:'order',help:'hint',correction:question.answer,explanation:question.why,
    feedback:'incidental',correct:true
  })
})

import sets from '../content/exercises/introductions.json'
import {readFileSync} from 'node:fs'

test('all lesson sections have unique questions, explanations and accepted keys',()=>{
  const text=readFileSync('content/grammar/introductions.md','utf8')
  const ids=new Set<string>()
  for(const set of sets){
    expect(text).toContain('## '+set.id)
    for(const q of set.questions){
      expect(ids.has(q.id)).toBe(false)
      ids.add(q.id)
      expect(grade(q,q.answer).correct).toBe(true)
      expect(q.why.length).toBeGreaterThan(0)
    }
  }
  expect(ids.size).toBe(30)
})

test('mixed practice retries preserve successful work and survive export',()=>{
  const qs=sets.find(set=>set.id==='interview')!.questions
  const drafts=Object.fromEntries(qs.map((q,i)=>[q.id,i<2?'wrong':q.answer]))
  const first=checkSet({...emptyLesson,drafts},qs)
  const next=retry(first,qs.map(q=>q.id))
  expect(Object.keys(next.drafts)).toEqual(qs.slice(0,2).map(q=>q.id))
  expect(next.history).toEqual(first.history)
  expect(validStudy(JSON.parse(JSON.stringify({day:1,last:'grammar',lesson:next,sections:{}})))).toBe(true)
})

test('word order ignores capitalisation inside the supplied chunks but still checks position',()=>{
  const question=sets.find(s=>s.id==='order')!.questions[1]
  expect(grade(question,'Heute bin Ich müde.')).toEqual({correct:true,feedback:'form'})
  expect(grade(question,'Heute ich bin müde.').correct).toBe(false)
  const pronoun=sets[0].questions.find(q=>q.id==='recruiter')!
  expect(grade(pronoun,'sie').correct).toBe(false)
})
