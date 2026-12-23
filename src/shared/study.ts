import {validLesson,type Lesson} from './exercise.ts'
import {validTutor,emptyTutor,type TutorData} from './tutor.ts'
import {validVocabulary,type VocabularyState} from './vocabulary-study.ts'
export const minutes={revision:30,grammar:60,vocabulary:45,reading:40,listening:45,writing:40,speaking:40}
export type Section=keyof typeof minutes
export const ids=Object.keys(minutes) as Section[]
export type Entry={draft:string,complete:boolean}
export type Study={vocabulary?:VocabularyState,tutor?:TutorData,lesson?:Lesson,day:1|2,last:Section|null,sections:Partial<Record<Section,Entry>>}
export type Progress={study:Study,version:number}
export const draftLimit=2000

export function upgrade(study:Study){
  return {...study,tutor:study.tutor??{...emptyTutor}}
}

export function validStudy(data:unknown):data is Study {
  if(!data || typeof data!=='object') return false
  const p=data as Study
  if(Object.keys(p).length!==(p.lesson?4:3)+('tutor' in p?1:0)+('vocabulary' in p?1:0) ||
    ('vocabulary' in p&&!validVocabulary(p.vocabulary!)) ||
    ("lesson" in p && !validLesson(p.lesson)) || ('tutor' in p && !validTutor(p.tutor!,p.lesson)) || ![1,2].includes(p.day) ||
    !p.sections || typeof p.sections!=='object' || Array.isArray(p.sections) ||
    !(p.last===null || ids.includes(p.last))) return false
  return Object.entries(p.sections).every(([key,v])=>
    ids.includes(key as Section) && v && Object.keys(v).length===2 &&
    typeof v.draft==='string' && v.draft.length<=draftLimit && typeof v.complete==='boolean')
}
