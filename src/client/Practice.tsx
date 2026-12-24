import {useEffect} from 'react'
import {done,editing,emptyLesson,retry,answerLimit,type Lesson} from '../shared/exercise.ts'
import {practiceSets,objectiveNames,checkPractice,referenceEntries} from '../shared/skills.ts'
import type {Study} from '../shared/study.ts'
import styles from './workspace.module.css'

export function Practice({study,change,back}:{study:Study,change:(s:Study)=>void,back:()=>void}){
  const lesson=study.practice!
  const set=practiceSets.find(s=>s.id===lesson.current)!
  const submitted=done(lesson,set)
  const next=practiceSets.find(s=>s.objective===set.objective&&s.kind!=='check'&&!done(lesson,s))
  useEffect(()=>{
    const ids=set.questions.flatMap(q=>'entry' in q&&lesson.history[q.id]?.length?[String(q.entry)]:[])
    const next=referenceEntries(study,ids)
    if(next!==study)change(next)
  },[study,set,lesson,change])
  function save(next:Lesson){change({...study,practice:next})}
  return <section aria-label="Targeted practice">
    <h2>{objectiveNames[set.objective]} · {set.kind==='check'?'Fresh retention check':set.kind+' practice'}</h2>
    <p>{set.instructions}</p>
    {set.kind==='check'&&<p>Mastery needs all three correct, independently, on a later study day. A hint makes this check ineligible. Repeating these items cannot earn fresh evidence.</p>}
    <form onSubmit={e=>{e.preventDefault();change(checkPractice(study,set))}}>
      {set.questions.map((q,i)=><div className={styles.practiceItem} key={q.id}>
        <label htmlFor={q.id}>{i+1}. {q.prompt}</label>
        {lesson.history[q.id]?.map((a,n)=><div key={n}><p lang="de">{a.answer} · {a.correct?'Correct':'Review'} · {a.assisted?'Assisted':'Independent'}</p><p>Expected: {a.correction}</p><details><summary>Why?</summary>{a.explanation}</details></div>)}
        {editing(lesson,q.id)&&<><textarea required id={q.id} maxLength={answerLimit} value={lesson.drafts[q.id]??''} onChange={e=>save({...lesson,drafts:{...lesson.drafts,[q.id]:e.target.value}})}/>
          {!lesson.hints.includes(q.id)?<button type="button" aria-label={'Practice hint '+(i+1)} onClick={()=>save({...lesson,hints:[...lesson.hints,q.id]})}>Hint · counts as assisted</button>:<p>{q.hint} · Assisted</p>}
        </>}
      </div>)}
      {!submitted&&<button className={styles.primary} disabled={set.questions.some(q=>editing(lesson,q.id)&&!lesson.drafts[q.id]?.trim())}>Check practice set</button>}
    </form>
    {submitted&&<><p role="status">Set checked. {set.questions.filter(q=>lesson.history[q.id]?.at(-1)?.correct).length} of 3 correct.</p>
      {set.questions.some(q=>!lesson.history[q.id]?.at(-1)?.correct)&&<button onClick={()=>save(retry(lesson,set.questions.map(q=>q.id)))}>Retry missed practice</button>}
    </>}
    {submitted&&next&&<button onClick={()=>save({...lesson,current:next.id})}>Next practice set</button>}
    <button onClick={back}>Back to skill progress</button>
  </section>
}

export function beginPractice(study:Study,id:string):Study{
  return {...study,practice:{...(study.practice??emptyLesson),current:id}}
}
