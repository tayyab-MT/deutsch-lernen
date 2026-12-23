import {test,expect} from 'vitest'
import {dueDay,skillLevel} from '../src/shared/review.ts'
test('review offsets depend only on introduction and completed intervals',()=>{
  expect([0,1,2,3].map(step=>dueDay(1,step))).toEqual([2,4,8,15])
  expect(dueDay(1,4)).toBe(null)
})
test('proficiency needs independent evidence across sets and a later fresh check',()=>{
  expect(skillLevel([])).toBe('Not started')
  const rows=Array.from({length:12},(_,i)=>({id:String(i),set:String(i%2),day:1,correct:i!==0,assisted:false,fresh:false}))
  expect(skillLevel(rows)).toBe('Proficient')
  expect(skillLevel(rows.slice(1))).toBe('Learning')
  expect(skillLevel(rows.map(r=>({...r,set:'same'})))).toBe('Learning')
  expect(skillLevel(rows.map((r,i)=>({...r,correct:i>1})))).toBe('Learning')
  expect(skillLevel([...rows,...Array.from({length:3},(_,i)=>({id:'later'+i,set:'later',day:2,correct:true,assisted:false,fresh:true}))])).toBe('Mastered')
})
