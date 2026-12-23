import {test,expect} from 'vitest'
import {validLexicon,lexicon} from '../src/shared/vocabulary.ts'

test('reject invalid and duplicate senses before accepting the thirty authored entries',()=>{
  expect(validLexicon([{id:'broken'}])).toBe(false)
  expect(validLexicon([...lexicon,lexicon[0]])).toBe(false)
  expect(validLexicon(lexicon)).toBe(true)
  expect(lexicon).toHaveLength(30)
  expect(lexicon.filter(e=>e.category==='general')).toHaveLength(10)
  expect(lexicon.filter(e=>e.category==='introductions')).toHaveLength(10)
  expect(lexicon.filter(e=>e.category==='exam')).toHaveLength(5)
  expect(lexicon.filter(e=>e.category==='work')).toHaveLength(5)
})
