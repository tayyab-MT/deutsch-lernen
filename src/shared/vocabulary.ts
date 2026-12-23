import data from '../../content/vocabulary-day-1.json' with {type:'json'}
export const lexicon=data
export function validLexicon(value:unknown):boolean {
  if(!Array.isArray(value)||!value.length) return false
  const ids=new Set<string>(),senses=new Set<string>()
  return value.every(e=>{
    if(!e||typeof e!=='object'||![e.id,e.word,e.sense,e.meaning,e.example,e.theme].every(s=>typeof s==='string'&&s.trim())||e.revision!==1||e.level!=='A1'||!['general','introductions','exam','work'].includes(e.category)||!['noun','verb','phrase','adverb'].includes(e.pos))return false
    const sense=e.word+'/'+e.sense
    if(ids.has(e.id)||senses.has(sense))return false
    ids.add(e.id);senses.add(sense)
    if(e.pos==='noun')return ['der','die','das'].includes(e.forms?.article)&&(e.forms.plural===null||typeof e.forms.plural==='string')
    if(e.pos==='verb'||e.pos==='phrase')return e.forms?.present?.length===6&&[e.forms.preterite,e.forms.participle,e.forms.auxiliary].every(s=>typeof s==='string'&&s.length)&&Array.isArray(e.forms.governedCases)
    return true
  })
}
if(!validLexicon(data))throw Error('Invalid vocabulary content')
