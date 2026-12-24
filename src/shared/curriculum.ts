import manifest from '../../content/activities/day-1-manifest.json' with {type:'json'}
import grammar from '../../content/exercises/introductions.json' with {type:'json'}
import {lexicon,validLexicon} from './vocabulary.ts'
import {activities} from './literacy.ts'
import {prompt} from './writing.ts'
import {tasks} from './speaking.ts'
import {practiceSets} from './skills.ts'
import sources from '../../content/activities/sources.json' with {type:'json'}
export {manifest}
export function validManifest(value:unknown){
  const v=value as typeof manifest
  if(!v||v.id!=='day-1'||v.revision!==1||!Array.isArray(v.sections)||v.sections.length!==7)return false
  const refs:Record<string,string>={revision:'greetings-easier',grammar:'introductions',vocabulary:'vocabulary-day-1',reading:activities.reading.id,listening:activities.listening.id,writing:prompt.id,speaking:'independent-speaking'}
  return new Set(v.sections.map(s=>s.id)).size===7&&v.sections.every(s=>s&&refs[s.id]===s.activity&&Number.isSafeInteger(s.minutes)&&s.minutes>0)&&v.sections.reduce((sum,s)=>sum+s.minutes,0)===300&&validLexicon(lexicon)&&grammar.length>0&&tasks.length>0&&practiceSets.some(s=>s.id==='greetings-easier')&&sources.some(s=>s.id==='appointment')
}
if(!validManifest(manifest))throw new Error('Invalid Day 1 curriculum')
