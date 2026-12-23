# German learning app

These are accepted requirements and preferences. Implementation status and open questions live in [the handoff](handoff.md). Shared terms are defined in [the glossary](../GLOSSARY.md).

## Cost constraint — applies to every feature

The learner will spend $0 beyond their existing ChatGPT Plus subscription. No paid APIs, purchased credits, new subscriptions, paid hosting or automatic paid fallback. If an included allowance runs out, keep independent practice available. Omit or defer any feature that cannot meet this constraint.

## Round 1 — Agreed direction

- Design for one learner, starting at A1 and aiming to pass Goethe B1 within one month. Include everyday and workplace German.
- Plan for five hours per study day. Guide the learner through a daily plan while allowing independent exploration.
- Cover grammar, vocabulary, reading, listening, writing and speaking.
- Adapt lessons and practice to mistakes, weaknesses and progress. Prioritise the current objective and address recurring mistakes gradually.
- Present exercise questions three at a time and give feedback after each set.
- Build for desktop web first. A phone app for learning on the go is a possible future expansion.

## Round 2 — Learning and pacing

- The learner controls the current study day. Preserve progress indefinitely across breaks. A date change never advances the course. The one-month goal has no automatic deadline.
- Start with a diagnostic to identify gaps and skip mastered material. Adapt the initial allocation of 300 minutes to weaknesses.
- Start with 30 minutes of revision, 60 of grammar, 45 of vocabulary, 40 of reading, 45 of listening, 40 of writing and 40 of speaking.
- Teach grammar through simple English explanations, translated examples, common mistakes, guided practice, independent practice, real situations and a mastery check. Gradually introduce German explanations with English always available.
- Introduce 30 new words per study day initially, through lists and context. Adapt the count to retention. Use active recall and spaced repetition for words, grammar and previous mistakes.
- Score the target skill separately from incidental mistakes. Briefly correct and track those mistakes. Aim for 85% mastery with a later recheck. Schedule extra practice without blocking progress.
- Combine a structured curriculum with personalised exercises, explanations and feedback. AI assistance must fit the cost constraint.
- Include level-appropriate Goethe-style tasks from Day 1, assessments every seven study days and full mock exams near the end. Allow optional assessments anytime.

## Round 3 — Navigation and study tools

- Open on the current study day with a prominent Resume button. Show progress for each independently accessible section. Keep statistics and the curriculum roadmap accessible separately.
- Save the current exercise, unfinished answers and completion progress. Do not store lesson position or audio playback position.
- Allow manual advancement with unfinished activities visible. Never track inactive days or create overdue work based on time away.
- Use scrollable lessons with collapsible sections and embedded exercises. A collapsible tutor panel should answer questions in context without leaving the lesson. Relevant context includes the lesson, answers, mistakes and learning history. Decide separately how much to send with each request.
- Selecting a German word reveals only meaning and grammatical information. Omit pronunciation, examples and save-for-review controls from this lookup.
- Support highlighting and personal notes. Omit explanation bookmarks and saved AI responses.
- Use light gamification with meaningful milestones and no streak penalties.

## Round 4 — Grammar, vocabulary and revision

- Schedule reviews after 1, 3, 7 and 14 study days, adjusted by performance.
- Provide a searchable A1–B1 grammar library. Explain terminology from scratch in plain English with English comparisons and German examples.
- Increase difficulty across gap fills, multiple choice, sentence rearrangement, translation in both directions, error correction, original sentences and sentence transformations.
- Vocabulary entries include the word, English meaning, word type and a German example. Omit pronunciation and example translations. Include articles and plurals for nouns, conjugations, past forms and relevant cases for verbs.
- Practise with flashcards, written recall, listening recognition and contextual exercises. Track receptive and productive vocabulary separately. Teach gender gradually through consistent colours, patterns and repeated use in context.
- In ordinary practice, show corrections without penalties for ae/oe/ue/ss substitutions, lowercase sentence starts and minor punctuation errors. Grade exam simulations more strictly.
- Organise mistakes by topic and frequency with corrections, explanations and targeted retries. Offer hints, explanations and easier or harder variants. Distinguish assisted and independent answers when assessing mastery.

## Round 5 — Reading, listening, writing and speaking

- Read progressively harder emails, ads, articles, workplace messages, dialogues and stories. Show the passage beside questions and support word lookup.
- Prioritise existing free German listening material from DW, Goethe-Institut and similar sources. Link to the official source where reuse is uncertain. Only supplement gaps with free audio.
- Offer replay, speed control, optional transcripts with word lookup and dictation where supported. Limit assistance in mock exams.
- Practise messages, formal emails, complaints, invitations, opinions, applications and essays. Aim for expandable feedback with highlighted errors, explanations, corrections, natural alternatives, vocabulary suggestions, estimated level and retries.
- Cover interviews, workplace conversations, appointments, shopping, calls and Goethe scenarios. Include independent prompts and, where feasible at no extra cost, recording, feedback and interactive voice practice. Give feedback after the learner finishes speaking or the conversation ends.
- Reuse the study day's vocabulary and grammar across all four skills wherever feasible. Prioritise free materials over an exact audio match.

## Round 6 — Confirmed constraints and proof-of-concept scope

- Provide automatic AI assistance inside the app. A manual copy-and-paste workflow was rejected. If an AI feature cannot run within the existing allowance at zero extra cost, explain the limitation before changing scope.
- Prefer GPT-6.2 Sol with medium effort or Sol Instant if it is available and capable. Avoid the highest model. The test pins medium because a distinct Sol Instant identifier was never verified. No automatic substitution was approved.
- Test one small three-sentence correction with the learner's existing Plus plan. Require verification before treating this approach as viable. Conventional paid API billing is excluded.
- The production stack, database, backups, content generation strategy, local AI fallback and first release scope remain proposals. The proof of concept does not settle them.
