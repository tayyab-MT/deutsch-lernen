# Deutsch product requirements

**Purpose.** Help one A1 learner work toward Goethe B1 and use German at work and in everyday life. The learner needs time to practise without constant interruptions or losing progress during a break. The one-month goal carries no deadline or guarantee.

This document owns accepted product behaviour. See the [glossary](../GLOSSARY.md) for terms and [design system](design/design-system.md) for interaction rules. [GitHub Issues](agents/issue-tracker.md) tracks active work. The current scope is Day 1 refinement. Curriculum expansion requires a separate decision.

## P01 · Audience and scope

- Build for desktop web first. A phone app for learning on the go is a possible future expansion.
- Cover grammar, vocabulary, reading, listening, writing and speaking.
- Prioritise applications and interviews for software engineering and IT, including explaining academic projects and technical choices. Include office communication and practical part-time scenarios such as arranging shifts, clarifying instructions and helping customers. Integrate everyday German for housing, public services, healthcare, transport, banking, contracts, calls, correspondence and social situations.
- Build and test a complete Day 1 with the learner before expanding the curriculum. Include the dashboard, diagnostic, daily plan, all study sections, tutor, mistake tracking, reviews, progress recovery and basic statistics.

The [pilot theme](content/day-1.md) is *Sich vorstellen*. Introduce yourself, describe your education and software interests, read and hear introductions, write to a recruiter and practise an interview. Broader content types below describe course coverage over time. Do not generate the remaining course during the pilot.

## P02 · Study days and navigation

- Always start a study day with one flexible five-hour plan. Do not offer shorter plans or require five hours of attendance. Pause and resume the same plan across any number of sessions. Time away never changes progress, mastery, drafts or review scheduling. Only manual advancement moves the study day forward.
- Allow manual advancement with unfinished activities visible. Never track inactive days or create overdue work based on time away.
- Save the current exercise, unfinished answers and completion progress. Do not store lesson position or audio playback position.
- Open on the current study day with a prominent Resume button. Show progress for each independently accessible section. Keep statistics and the curriculum roadmap accessible separately.
- Explain proposed changes to how the five hours are divided among sections. Let the learner approve or modify them before applying them.
- Use light gamification with meaningful milestones and no streak penalties.
- All study sections remain independently accessible. Never require prior completion. Preserve progress indefinitely. The learner can explore outside the plan.

| Standard allocation | Revision | Grammar | Vocabulary | Reading | Listening | Writing | Speaking | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Minutes | 30 | 60 | 45 | 40 | 45 | 40 | 40 | 300 |

Diagnostics and scheduled assessments share the 300 minutes. Seek learner approval for the revised allocation. See P08.

## P03 · Exercises and feedback

- Use prepared questions and validated local templates for varied practice. Use the configured tutor for more complex personalisation. Gradually mix familiar skills and identify which objectives count toward the score.
- Choose set size by effort and usefulness of feedback. Group quick items to avoid stopping for corrections after every answer. Use smaller sets for demanding tasks, accept short remainders and keep longer writing or speaking tasks intact. Keep passages or audio available across sets. Follow the exam format in mock exams.
- Start with three short items when appropriate. Keep the interaction fast. Never require exactly three. Assess the stated objective. Briefly correct and separately track incidental mistakes. For example, “Ich habe eine Termin” earns word-order credit. Correct it to “Ich habe einen Termin”. An article exercise scores that same mistake against its objective.
- In ordinary practice, show corrections without penalties for ae/oe/ue/ss substitutions, lowercase sentence starts and minor punctuation errors. Grade exam simulations more strictly.
- Use stored answers and rules for predictable exercises. Accept known alternatives. Use the configured tutor for ambiguous answers, open translations, original writing and personalised feedback. Offer AI review of answers marked incorrect by rules.
- Organise mistakes by topic and frequency with corrections, explanations and targeted retries. Offer hints, explanations and easier or harder variants. Distinguish assisted and independent answers when assessing mastery.
- Support highlighting and personal notes. Omit explanation bookmarks and saved AI responses.

## P04 · Curriculum and grammar

- Start with a flexible 30-study-day roadmap. Use days 1–7 for A1 foundations, 8–17 for A2, 18–26 for B1 and 27–30 for exam preparation and revision as an initial estimate. Adjust or extend based on diagnostic results and progress. Connect each day’s activities through a practical theme while respecting grammar prerequisites. Keep the grammar library independently accessible.
- Prepare core lessons, exercises, assessments and resources in advance. Use the configured tutor for personalised explanations, targeted practice and feedback.
- Teach grammar through simple English explanations, translated examples, common mistakes, guided practice, independent practice, real situations and a mastery check. Gradually introduce German explanations with English always available.
- Use collapsible lessons with objectives, relevance, prerequisites, plain-English explanations, tables, translated examples and common mistakes. Follow short explanations with guided practice, then combine skills in independent practice and real situations. Finish with a mastery check and summary. Link grammatical terms to a searchable reference.
- Provide a searchable A1–B1 grammar library. Explain terminology from scratch in plain English with English comparisons and German examples.
- Increase difficulty across gap fills, multiple choice, sentence rearrangement, translation in both directions, error correction, original sentences and sentence transformations.
- Consult official Goethe objectives and reputable learning materials. Create original content, validate answers and alternatives, check ambiguity and progression, and review generated material before permanent inclusion.

## P05 · Vocabulary and lookup

- Start with about 30 distinct items per study day, roughly 10 high-frequency, 10 thematic, 5 exam-related and 5 professional. Include phrases, collocations and sentence patterns within the count. Adjust for prior knowledge and retention. Provide searchable A1–B1 vocabulary and independent practice. Track exposure, recognition, independent production, review needs and mastery across the course.
- Vocabulary entries include the word, English meaning, word type and a German example. Omit pronunciation and example translations. Include articles and plurals for nouns, conjugations, past forms and relevant cases for verbs.
- Selecting a German word reveals only meaning and grammatical information. Omit pronunciation, examples and save-for-review controls from this lookup.
- Practise with flashcards, written recall, listening recognition and contextual exercises. Track receptive and productive vocabulary separately. Teach gender gradually through consistent colours, patterns and repeated use in context.
- Use active recall in context. Adjust the daily introduction count to retention, including words encountered outside scheduled study.

## P06 · Review and adaptation

- Schedule reviews after 1, 3, 7 and 14 study days, adjusted by performance.
- Track each objective as Not started, Learning, Proficient or Mastered. Proficiency requires at least 85% correct across at least 12 independent attempts spanning multiple question sets. Record assisted answers separately and exclude them from both the score and minimum count. The pilot uses cumulative independent evidence. Confirm mastery with three fresh independent answers correct out of three on a later study day. A failed or hinted check cannot earn mastery; offer another fresh check on a later study day. Legacy attempts without reliable dates cannot establish delayed retention.
- For familiar topics, recommend a refresher and later review while keeping the full lesson accessible. For repeated difficulties, explain the error, simplify examples and exercises, check prerequisites, offer a short remedial lesson and schedule targeted practice and reassessment. Never block advancement.
- Review vocabulary, grammar and previous mistakes. Neither a single mistake nor an assisted success proves a learner’s underlying knowledge. Practise weak areas without blocking new material.

## P07 · Reading, listening, writing and speaking

- Read progressively harder emails, ads, articles, workplace messages, dialogues and stories. Show the passage beside questions and support word lookup.
- Prioritise existing free German listening material from DW, Goethe-Institut and similar sources. Link to the official source where reuse is uncertain. Only supplement gaps with free audio.
- Offer replay, speed control, optional transcripts with word lookup and dictation where supported. Limit assistance in mock exams.
- Practise messages, formal emails, complaints, invitations, opinions, applications and essays. Aim for expandable feedback with highlighted errors, explanations, corrections, natural alternatives, vocabulary suggestions, estimated level and retries.
- Speaking provides scenarios, what to say and concrete practice steps for interviews, workplace conversations, appointments, shopping, calls and Goethe tasks. The learner speaks independently and marks practice complete; completion can be undone and survives restart/transfer.
- No speaking recording, transcription, playback, speech synthesis, automated evaluation, tutor conversation or corrective feedback. No Whisper/whisper.cpp dependency or microphone access. Completion records practice, never assessed proficiency.
- Reuse the study day's vocabulary and grammar across all four skills wherever feasible. Prioritise free materials over an exact audio match.

## P08 · Assessments

- Include a pausable diagnostic in Day 1’s five hours. Allow about 45 minutes across grammar (10), vocabulary (8), reading (7), listening (7), writing (8) and speaking (5). Assess supported areas separately, starting at A1 and probing A2 and B1 as performance warrants. The speaking slot is guided independent practice with manual completion; infer no speaking score or level. Allow skipping, starting at A1 and taking the diagnostic later. Use regular practice to refine estimates.
- Include level-appropriate Goethe-style tasks from Day 1, assessments every seven study days and full mock exams near the end. Allow optional assessments anytime.
- Every seven study days, include a recommended 60–90 minute assessment within the five hours. Cover recent and mastered material, recurring weaknesses, assessed areas and Goethe-style tasks, with independent speaking rehearsal recorded only as practice completion. Report results and recommend plan adjustments. Skipped assessments remain incomplete and available later without blocking progress.
- Show estimated B1 readiness separately for assessed reading, listening and writing. Speaking shows independent practice completion and an explicit unassessed status, without a level or readiness estimate. Include practice performance, trends, mock exam results, strengths, gaps, priorities and confidence based on available evidence. Clearly label estimates as unofficial.

## P09 · Tutor and cost

The tutor accepts a local OpenRouter key and uses only `openrouter/free` on explicit requests. Connection indicates local configuration. Practice must cost $0. No paid APIs, purchased credits, new subscriptions, paid hosting or automatic paid fallback. If an included allowance runs out, keep independent practice available. Omit or defer any feature that cannot meet this constraint.

- Provide automatic AI assistance inside the app. A manual copy-and-paste workflow was rejected. If an AI feature cannot run within the existing allowance at zero extra cost, explain the limitation before changing scope.
- Use the configured tutor as the only AI tutor. When its allowance runs out, keep independent practice available without switching to a local language model.
- Use only the model and reasoning effort in [shared configuration](../src/shared/config.ts) for the pilot. If unavailable, keep independent practice available without switching models.
- Use scrollable lessons with collapsible sections and embedded exercises. A collapsible tutor panel should answer questions in context without leaving the lesson. Relevant context includes the lesson, answers, mistakes and learning history. Decide separately how much to send with each request.
- Send only relevant context such as the objective, lesson excerpt, question, answer, recent attempts and summarised weaknesses. Keep the full learning history local.
- Only the owner may confirm spending controls. Follow any usage recommendation in shared configuration. Group feedback by question set where appropriate, offer expandable explanations and avoid unnecessary background requests. Track requests and available usage information during the pilot. Preserve answers awaiting feedback at quota limits.
- The feasibility test covers one correction of three sentences. Model availability must be verified. The app cannot inspect the owner’s spending settings. See [ADR 0002](adr/0002-openrouter-integration.md).

## P10 · Storage and recovery

- Run locally through a launcher and browser. Keep learning data in SQLite outside Git. Save after each interaction. Back up automatically on days studied and retain the latest 14 daily backups. Support manual backup, restore and full export/import between computers.
- Save learner data outside the repository. Preserve drafts and attempts across restarts, upgrades and transfers. Record the original answer, objective, assistance, correction, result and content revision. Keep credentials and session details out of exports.

## Acceptance and change control

Follow the [workflow](WORKFLOW.md) and [verification guide](VERIFICATION.md) for approved changes. The pilot succeeds when the learner can complete and recover one integrated study day, get useful in-app feedback within the allowance, continue independently when unavailable, and evaluate the experience. Document missing evidence explicitly. Changes to agreed behaviour belong here first, then in the affected acceptance checks.
