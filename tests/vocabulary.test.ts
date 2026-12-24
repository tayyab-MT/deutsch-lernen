import {test,expect} from 'vitest'
import {validLexicon,lexicon,lookupEntries} from '../src/shared/vocabulary.ts'
import {recallAnswer} from '../src/shared/vocabulary-study.ts'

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

test('lookup preserves ambiguity and inflections without guessing missing words',()=>{
  expect(lookupEntries('Berufe').map(e=>e.id)).toEqual(['beruf'])
  expect(lookupEntries('bin').map(e=>e.id)).toEqual(['sein'])
  expect(lookupEntries('stelle mich vor').map(e=>e.id)).toEqual(['sich-vorstellen'])
  expect(lookupEntries('unknown-word')).toEqual([])
  const noun=lexicon.find(e=>e.id==='beruf')!
  expect(lookupEntries('Beruf',[noun,{...noun,id:'alternative',sense:'calling',meaning:'calling'}])).toHaveLength(2)
  expect(recallAnswer(lexicon.find(e=>e.id==='stadt')!,'production','die Staedt')).toBe(false)
  expect(recallAnswer(lexicon.find(e=>e.id==='universitat')!,'production','die Universitaet')).toBe(true)
  expect(validLexicon([{...lexicon[0],forms:{...lexicon[0].forms,present:'broken'}}])).toBe(false)
})
