import tasks from '../../content/speaking/day-1.json' with {type:'json'}
export {tasks}
export type Speaking={current:string,completed:string[]}
export const emptySpeaking:Speaking={current:tasks[0].id,completed:[]}
export function validSpeaking(s:Speaking){return !!s&&Object.keys(s).length===2&&tasks.some(t=>t.id===s.current)&&Array.isArray(s.completed)&&new Set(s.completed).size===s.completed.length&&s.completed.every(id=>tasks.some(t=>t.id===id))}
