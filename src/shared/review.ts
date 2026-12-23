export function dueDay(introduced:number,step:number){
  return step<4?introduced+[1,3,7,14][step]:null
}
export type Evidence={id:string,set:string,day:number|null,correct:boolean,assisted:boolean,fresh:boolean}
export function skillLevel(evidence:Evidence[]){
  const unique=[...new Map(evidence.map(e=>[e.id,e])).values()]
  if(!unique.length)return 'Not started'
  const independent=unique.filter(e=>!e.assisted)
  let proficientDay:number|null=null
  for(let i=11;i<independent.length;i++){
    const sample=independent.slice(0,i+1)
    if(new Set(sample.map(e=>e.set)).size>1&&sample.filter(e=>e.correct).length*100>=85*sample.length){
      proficientDay=sample.at(-1)!.day
      break
    }
  }
  if(independent.length<12||new Set(independent.map(e=>e.set)).size<2||
    independent.filter(e=>e.correct).length*100<85*independent.length)return 'Learning'
  if(proficientDay!==null){
    const later=independent.filter(e=>e.fresh&&e.day!==null&&e.day>proficientDay!)
    const latest=later.slice(-3)
    if(latest.length===3&&latest.every(e=>e.correct&&e.set===latest[0].set&&e.day===latest[0].day))return 'Mastered'
  }
  return 'Proficient'
}
