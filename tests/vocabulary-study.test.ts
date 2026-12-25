import {test,expect} from 'vitest'
import {lexicon} from '../src/shared/vocabulary.ts'
import {classifyRecall} from '../src/shared/vocabulary-study.ts'

const findEntry = (id: string): typeof lexicon[number] => lexicon.find(e => e.id === id)!

test('exact production: answer equals German word', () => {
  const e = findEntry('sein')
  expect(classifyRecall(e, 'production', 'sein')).toBe('exact')
})

test('exact production: answer equals an alias', () => {
  const e = findEntry('beruf')
  expect(classifyRecall(e, 'production', 'berufe')).toBe('exact')
})

test('close superset: answer contains candidate meaning', () => {
  const e = findEntry('sein')
  expect(classifyRecall(e, 'recognition', 'to be taught')).toBe('close')
})

test('close subset: candidate contains answer', () => {
  const e = findEntry('sein')
  expect(classifyRecall(e, 'recognition', 'be')).toBe('close')
})

test('wrong: nothing matches', () => {
  const e = findEntry('sein')
  expect(classifyRecall(e, 'recognition', 'apple')).toBe('wrong')
})
