export function dueDay(introduced:number,step:number){
  return step>=0&&step<4?introduced+[1,3,7,14][step]:null
}
export type Evidence={id:string,set:string,day:number|null,correct:boolean,assisted:boolean,fresh:boolean}
export function uniqueEvidence(evidence:Evidence[]){
  return [...new Map(evidence.map(e=>[e.id,e])).values()].sort((a,b)=>(a.day??0)-(b.day??0))
}
export function proficiencyDay(evidence:Evidence[]){
  const independent=uniqueEvidence(evidence).filter(e=>!e.assisted)
  for(let i=11;i<independent.length;i++){
    const sample=independent.slice(0,i+1)
    if(new Set(sample.map(e=>e.set)).size>1&&sample.filter(e=>e.correct).length*100>=85*sample.length&&sample.at(-1)!.day!==null)return sample.at(-1)!.day
  }
  return null
}
export function skillLevel(evidence:Evidence[]){
  const unique=uniqueEvidence(evidence)
  if(!unique.length)return 'Not started'
  const independent=unique.filter(e=>!e.assisted)
  if(independent.length<12||new Set(independent.map(e=>e.set)).size<2||independent.filter(e=>e.correct).length*100<85*independent.length)return 'Learning'
  const day=proficiencyDay(unique)
  if(day!==null){
    const checks=new Map<string,Evidence[]>()
    for(const row of unique.filter(e=>e.fresh&&e.day!==null&&e.day>day)){
      const key=row.set+'/'+row.day
      checks.set(key,[...(checks.get(key)??[]),row])
    }
    const latest=[...checks.values()].at(-1)
    if(latest?.length===3&&latest.every(e=>e.correct&&!e.assisted))return 'Mastered'
  }
  return 'Proficient'
}
