import {validWriting,type Writing} from './writing.ts'
import {validSpeaking,type Speaking} from './speaking.ts'
import {validAssessments,type Assessments} from './assessment.ts'
import { validLesson, type Lesson } from './exercise.ts'
import { validTutor, emptyTutor, type TutorData } from './tutor.ts'
import { validVocabulary, type VocabularyState } from './vocabulary-study.ts'
import practiceSets from '../../content/exercises/adaptation.json' with {type:'json'}
import {validActivity,type ActivityState} from './literacy.ts'
export const minutes = { revision: 30, grammar: 60, vocabulary: 45, reading: 40, listening: 45, writing: 40, speaking: 40 }
export type Section = keyof typeof minutes
export const ids = Object.keys(minutes) as Section[]
export type Entry = { draft: string, complete: boolean }
export type Study = { writing?: Writing, speaking?: Speaking, assessments?: Assessments, literacy?: Partial<Record<'reading'|'listening',ActivityState>>, practice?: Lesson, vocabulary?: VocabularyState, tutor?: TutorData, lesson?: Lesson, day: number, last: Section | null, sections: Partial<Record<Section, Entry>>, dismissed?: string[] }
export type Progress = { study: Study, version: number }
export const draftLimit = 2000

export function upgrade(study: Study) {
  const next={ ...study, tutor: study.tutor ?? { ...emptyTutor } }
  const vocabulary=next.vocabulary
  if(vocabulary&&!vocabulary.active){
    const ids=Object.keys(vocabulary.drafts).filter(id=>!vocabulary.attempts.some(a=>a.id===vocabulary.set+'/'+id+'/'+vocabulary.direction))
    if(ids.length>0&&ids.length<=3)next.vocabulary={...vocabulary,active:{ids,review:false,mode:'recall'}}
  }
  return next
}

export function validStudy(data: unknown): data is Study {
  if (!data || typeof data !== 'object') return false
  const p = data as Study
  if (Object.keys(p).length !== (p.lesson ? 4 : 3) + ('tutor' in p ? 1 : 0) + ('vocabulary' in p ? 1 : 0) + ('dismissed' in p ? 1 : 0) + ('practice' in p ? 1 : 0) + ('literacy' in p ? 1 : 0) + ('writing' in p ? 1 : 0) + ('speaking' in p ? 1 : 0) + ('assessments' in p ? 1 : 0) ||
    ('writing' in p && !validWriting(p.writing!)) || ('speaking' in p && !validSpeaking(p.speaking!)) || ('assessments' in p && !validAssessments(p.assessments!)) ||
    ('literacy' in p && (!p.literacy||typeof p.literacy!=='object'||Array.isArray(p.literacy)||!Object.entries(p.literacy).every(([id,s])=>(id==='reading'||id==='listening')&&validActivity(s,id)))) ||
    ('practice' in p && (!validLesson(p.practice) || !practiceSets.some(s=>s.id===p.practice!.current) || ![...Object.keys(p.practice!.history),...Object.keys(p.practice!.drafts),...p.practice!.hints].every(id=>practiceSets.some(s=>s.questions.some(q=>q.id===id))))) ||
    ('vocabulary' in p && !validVocabulary(p.vocabulary!)) ||
    ("lesson" in p && !validLesson(p.lesson)) || ('tutor' in p && !validTutor(p.tutor!, p.lesson, p.writing)) || (!Number.isSafeInteger(p.day)||p.day<1||p.day>10000) ||
    !p.sections || typeof p.sections !== 'object' || Array.isArray(p.sections) ||
    !(p.last === null || ids.includes(p.last)) ||
    ('dismissed' in p && (!Array.isArray(p.dismissed) || p.dismissed.length > 100 || !p.dismissed.every(id => typeof id === 'string' && /^[-a-z0-9]{1,80}$/.test(id)) || new Set(p.dismissed).size !== p.dismissed.length))) return false
  return Object.entries(p.sections).every(([key, v]) =>
    ids.includes(key as Section) && v && Object.keys(v).length === 2 &&
    typeof v.draft === 'string' && v.draft.length <= draftLimit && typeof v.complete === 'boolean')
}
