import {useState} from 'react'
import type {Study} from '../shared/study.ts'
import {skillEvidence,skillSummary} from '../shared/skills.ts'
export function Skills({study}:{study:Study}){
  const [dismissed,dismiss]=useState(false)
  const summaries=skillSummary(study)
  const incidental=skillEvidence(study).filter(r=>r.incidental)
  return <article>
    <h1>Mistakes and skill progress</h1>
    <p>Proficient requires 12 independent attempts across multiple sets, with at least 85% correct. Mastered requires three fresh correct answers on a later study day. Assisted attempts do not enter the score.</p>
    {!summaries.length&&<p>No evidence yet. Start with Grammar or Vocabulary.</p>}
    {summaries.map(s=><section key={s.objective}><h2>{s.objective} · {s.level}</h2><p>{s.correct} correct of {s.attempts} independent attempts · {s.mistakes.length} mistakes</p>
      {s.mistakes.map(m=><details key={m.key}><summary>{m.answer}</summary><p>{m.correction}</p><p>{m.explanation}</p></details>)}
    </section>)}
    {incidental.length>0&&<section><h2>Article patterns · {incidental.length}</h2><p>These answers earned word-order credit. An article correction does not establish a gender or case diagnosis.</p>
      {incidental.map(m=><p key={m.key}>{m.answer} → {m.correction}</p>)}</section>}
    {!dismissed&&summaries.some(s=>s.mistakes.length>0)&&<section><h2>Suggested refresher</h2><p>Review the explanation beside a missed answer, then retry it in Grammar. The five-hour plan remains available.</p><button onClick={()=>dismiss(true)}>Dismiss suggestion</button></section>}
  </article>
}
