// Public settings bundled into the browser. Keep credentials on the server.
export const config={
  app:{name:'Deutsch'},
  tutor:{model:'gpt-6-luna',reasoningEffort:'low'},
  usage:{recommendedLimit:90,url:'https://chatgpt.com/settings/usage'}
} as const

const {name}=config.app
const {model,reasoningEffort}=config.tutor
const {recommendedLimit,url}=config.usage
if(!/^[A-Za-z0-9][A-Za-z0-9 ._-]{0,59}$/.test(name)||name.trim()!==name)
  throw Error('Invalid app name in shared configuration')
if(!/^gpt-\d+(?:\.\d+)?(?:-[a-z0-9]+)*$/.test(model)||model.endsWith('-latest'))
  throw Error('Expected a pinned GPT model ID')
if(!['none','low','medium','high','xhigh','max'].includes(reasoningEffort))
  throw Error('Invalid reasoning effort')
if(!Number.isInteger(recommendedLimit)||recommendedLimit<1||recommendedLimit>=100||
    new URL(url).origin!=='https://chatgpt.com')
  throw Error('Invalid usage settings')

export const practiceName=name+' Practice'
export const modelName=model.replace(/^gpt/,'GPT').replace(/-([a-z])/g,(_,letter)=>' '+letter.toUpperCase())
export const tutorLabel=modelName+' · '+reasoningEffort+' effort'
