type Key={objective?:string,answer:string,alternatives?:string[],incidental?:string[],strictCase?:boolean}

function normal(text:string,strictCase=false){
  const words=text.normalize('NFC').trim().replace(/[.!?,]+$/u,'').trim()
    .replace(/\s+/gu,' ').replaceAll('ä','ae').replaceAll('ö','oe')
    .replaceAll('ü','ue').replaceAll('ß','ss')
  return strictCase ? words : words.replace(/^[A-ZÄÖÜ]/,letter=>letter.toLowerCase())
}

export function grade(question:Key,input:string){
  const accepted=[question.answer,...question.alternatives??[]]
  const comparable=(value:string)=>normal(question.objective==='order'?value.toLowerCase():value,question.strictCase)
  const submitted=comparable(input)
  const matches=(value:string)=>comparable(value)===submitted
  if(accepted.includes(input)) return {correct:true,feedback:'exact'} as const
  if(accepted.some(matches)) return {correct:true,feedback:'form'} as const
  if(question.incidental?.some(matches)) return {correct:true,feedback:'incidental'} as const
  return {correct:false,feedback:'miss'} as const
}
