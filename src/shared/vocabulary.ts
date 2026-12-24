import data from '../../content/vocabulary-day-1.json' with {type:'json'}
export const lexicon=data
const nonempty=(s:unknown):s is string=>typeof s==='string'&&s.trim().length>0
export function validLexicon(value:unknown):boolean {
  if(!Array.isArray(value)||!value.length) return false
  const ids=new Set<string>(),senses=new Set<string>()
  return value.every(e=>{
    if(!e||typeof e!=='object'||![e.id,e.word,e.sense,e.meaning,e.example,e.theme].every(s=>typeof s==='string'&&s.trim())||e.revision!==1||e.level!=='A1'||!['general','introductions','exam','work'].includes(e.category)||!['noun','verb','phrase','adverb'].includes(e.pos))return false
    if(!/^[a-z][a-z0-9-]{0,48}$/.test(e.id))return false
    const sense=e.word.normalize('NFC').trim().toLowerCase()+'/'+e.sense.trim().toLowerCase()
    if(ids.has(e.id)||senses.has(sense))return false
    ids.add(e.id);senses.add(sense)
    if(e.forms?.aliases!==undefined&&(!Array.isArray(e.forms.aliases)||!e.forms.aliases.every(nonempty)))return false
    if(e.pos==='noun')return ['der','die','das'].includes(e.forms?.article)&&e.word.startsWith(e.forms.article+' ')&&(e.forms.plural===null||nonempty(e.forms.plural))
    if(e.pos==='verb'||e.pos==='phrase')return Array.isArray(e.forms?.present)&&e.forms.present.length===6&&e.forms.present.every(nonempty)&&[e.forms.preterite,e.forms.participle].every(nonempty)&&['sein','haben'].includes(e.forms.auxiliary)&&Array.isArray(e.forms.governedCases)&&e.forms.governedCases.every(nonempty)
    return true
  })
}
if(!validLexicon(data))throw Error('Invalid vocabulary content')
export function lookupEntries(word:string,entries=lexicon){
  const normal=(s:string)=>s.normalize('NFC').trim().toLowerCase().replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').replaceAll('ß','ss')
  return entries.filter(e=>[e.id,e.word,e.word.replace(/^(der|die|das) /,''),...(e.forms?.aliases??[]),...(e.forms?.present??[])].some(s=>normal(s)===normal(word)))
}
