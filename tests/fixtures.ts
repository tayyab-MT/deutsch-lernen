import {checkSet,emptyLesson} from '../src/shared/exercise.ts'
import {practiceSets} from '../src/shared/skills.ts'
import sets from '../content/exercises/introductions.json' with {type:'json'}
import type {Study} from '../src/shared/study.ts'

export function proficientOrder():Study{
  let lesson={...emptyLesson},practice={...emptyLesson}
  for(const set of sets){
    const questions=set.questions.filter(q=>q.objective==='order')
    lesson=checkSet({...lesson,drafts:Object.fromEntries(questions.map(q=>[q.id,q.answer]))},questions,{day:1,set:set.id,fresh:false})
  }
  for(const set of practiceSets.filter(s=>s.objective==='order'&&s.kind!=='check'))
    practice=checkSet({...practice,current:set.id,drafts:Object.fromEntries(set.questions.map(q=>[q.id,q.answer]))},set.questions,{day:1,set:set.id,fresh:false})
  return {day:1,last:null,sections:{},lesson,practice}
}
