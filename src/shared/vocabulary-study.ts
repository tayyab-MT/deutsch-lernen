import { lexicon } from './vocabulary.ts'
import { dueDay } from './review.ts'
export type Recall = { id: string, entry: string, direction: 'recognition' | 'production', answer: string, correct: boolean, assisted: boolean, day: number, set: string, review?: boolean, fresh?: boolean }
export type RecallSet = { ids: string[], review: boolean, mode: 'recall' | 'context' | 'flashcards' }
export type VocabularyState = { set: string, selected: string, direction: 'recognition' | 'production', drafts: Record<string, string>, revealed: string[], attempts: Recall[], introduced: Record<string, number>, reviewed: Record<string, number>, retryDue?: Record<string, number>, active?: RecallSet }
export const emptyVocabulary: VocabularyState = { set: 'initial', selected: 'sein', direction: 'recognition', drafts: {}, revealed: [], attempts: [], introduced: {}, reviewed: {}, retryDue: {} }
const known = (id: string) => lexicon.some(e => e.id === id)
const natural = (n: unknown): n is number => Number.isSafeInteger(n) && Number(n) >= 1
const text = (s: unknown): s is string => typeof s === 'string' && s.length <= 2000
const record = (v: unknown) => v !== null && typeof v === 'object' && !Array.isArray(v)
export function validVocabulary(v: VocabularyState) {
  if (!v || Object.keys(v).some(k => !['set','selected','direction','drafts','revealed','attempts','introduced','reviewed','retryDue','active'].includes(k)) || !text(v.set) || !v.set || !known(v.selected) || !['recognition', 'production'].includes(v.direction) ||
    !record(v.drafts) || !record(v.introduced) || !record(v.reviewed) || (v.retryDue !== undefined && !record(v.retryDue)) || !Array.isArray(v.revealed) || !v.revealed.every(known) || !Array.isArray(v.attempts)) return false
  if (!Object.entries(v.drafts).every(([id, s]) => known(id) && text(s)) ||
    !Object.entries(v.introduced).every(([id, n]) => known(id) && natural(n)) ||
    !Object.entries(v.reviewed).every(([id, n]) => known(id) && Number.isInteger(n) && n >= 0 && n <= 4) ||
    (v.retryDue !== undefined && !Object.entries(v.retryDue).every(([id, n]) => known(id) && natural(n)))) return false
  if (v.active !== undefined && (!record(v.active) || Object.keys(v.active).length !== 3 || !Array.isArray(v.active.ids) || v.active.ids.length < 1 || v.active.ids.length > 3 || !v.active.ids.every(known) || new Set(v.active.ids).size !== v.active.ids.length || typeof v.active.review !== 'boolean' || !['recall','context','flashcards'].includes(v.active.mode))) return false
  const ids = new Set<string>()
  return v.attempts.every(a => {
    if (!a || Object.keys(a).some(k => !['id','entry','direction','answer','correct','assisted','day','set','review','fresh'].includes(k)) || !known(a.entry) || !text(a.id) || !a.id || ids.has(a.id) || !text(a.answer) || !text(a.set) || !a.set ||
      !natural(a.day) || !['recognition', 'production'].includes(a.direction) || typeof a.correct !== 'boolean' || typeof a.assisted !== 'boolean' ||
      (a.review !== undefined && typeof a.review !== 'boolean') || (a.fresh !== undefined && typeof a.fresh !== 'boolean')) return false
    ids.add(a.id); return true
  })
}
export function dueEntries(state: VocabularyState, day: number) {
  return lexicon.filter(e => {
    const retry = state.retryDue?.[e.id]
    if (retry !== undefined) return retry <= day
    const introduced = state.introduced[e.id]
    const due = introduced && dueDay(introduced, state.reviewed[e.id] ?? 0)
    return due !== null && due !== undefined && due <= day
  }).sort((a,b) => {
    const due = (id: string) => state.retryDue?.[id] ?? dueDay(state.introduced[id], state.reviewed[id] ?? 0) ?? Infinity
    return due(a.id) - due(b.id)
  })
}
export const normalize = (s: string) => s.trim().toLowerCase().normalize('NFC').replace(/\s+/gu,' ').replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue').replaceAll('ß', 'ss').replace(/[.!?]$/, '')
export function recallAnswer(entry: typeof lexicon[number], direction: 'recognition' | 'production', answer: string) {
  if (direction === 'recognition') return normalize(answer) === normalize(entry.meaning) || normalize(answer) === normalize(entry.sense)
  const candidates = entry.pos === 'noun' ? [entry.word] : [entry.word, ...(entry.forms?.aliases ?? [])]
  return candidates.some(candidate => normalize(answer) === normalize(candidate))
}
export function submitRecall(state: VocabularyState, ids: string[], day: number, set: string, review = false): VocabularyState {
  if (!ids.length || new Set(ids).size !== ids.length || ids.some(id => !known(id) || !state.drafts[id]?.trim())) return state
  const attempts = [...state.attempts], introduced = { ...state.introduced }, reviewed = { ...state.reviewed }, retryDue = { ...(state.retryDue ?? {}) }
  for (const entry of ids) {
    const e = lexicon.find(e => e.id === entry)
    if (!e || !state.drafts[entry]?.trim()) return state
    const id = set + '/' + entry + '/' + state.direction
    if (attempts.some(a => a.id === id)) continue
    const assisted = state.revealed.includes(entry) || attempts.some(a => a.entry === entry && a.direction === state.direction && a.day === day)
    const answer = state.drafts[entry]
    const correct = recallAnswer(e, state.direction, answer)
    attempts.push({ id, entry, direction: state.direction, answer, correct, assisted, day, set, review, fresh: false })
    introduced[entry] ??= day
    if (review && !assisted && correct && dueEntries(state, day).some(e => e.id === entry)) {
      delete retryDue[entry]
      reviewed[entry] = Math.max(reviewed[entry] ?? 0, [1,3,7,14].filter(offset => introduced[entry] + offset <= day).length)
    } else if (review && !assisted && !correct && dueEntries(state, day).some(e => e.id === entry)) {
      retryDue[entry] = day + 1
    }
  }
  return { ...state, attempts, introduced, reviewed, retryDue }
}
