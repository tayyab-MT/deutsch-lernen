# German learning app

These are accepted requirements and preferences. Implementation status and open questions live in [the project overview](project-overview.md). Shared terms are defined in [the glossary](../GLOSSARY.md).

## Cost constraint — applies to every feature

The learner will spend $0 beyond their existing ChatGPT Plus subscription. No paid APIs, purchased credits, new subscriptions, paid hosting or automatic paid fallback. If an included allowance runs out, keep independent practice available. Omit or defer any feature that cannot meet this constraint.

## Round 1 — Agreed direction

- Design for one learner, starting at A1 and aiming to pass Goethe B1 within one month. Include everyday and workplace German.
- Plan for five hours per study day. Guide the learner through a daily plan while allowing independent exploration.
- Cover grammar, vocabulary, reading, listening, writing and speaking.
- Adapt lessons and practice to mistakes, weaknesses and progress. Prioritise the current objective and address recurring mistakes gradually.
- Group short questions for feedback after each set. Three is a useful starting point. See Q88 for pacing.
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

## Round 6 — Architecture, tutoring and delivery

- Provide automatic AI assistance inside the app. A manual copy-and-paste workflow was rejected. If an AI feature cannot run within the existing allowance at zero extra cost, explain the limitation before changing scope.
- Prefer GPT-6.2 Sol with medium effort or Sol Instant if it is available and capable. Avoid the highest model. The test pins medium because a distinct Sol Instant identifier was never verified. No automatic substitution was approved.
- Test one small three-sentence correction with the learner's existing Plus plan. Require verification before treating this approach as viable. Conventional paid API billing is excluded.
- Use ChatGPT as the only AI tutor. When its allowance runs out, keep independent practice available without switching to a local language model.
- **Q54–56.** Run locally through a launcher and browser. Keep learning data in SQLite outside Git. Save after each interaction. Back up automatically on days studied and retain the latest 14 daily backups. Support manual backup, restore and full export/import between computers.
- **Q57.** Use stored answers and rules for predictable exercises. Accept known alternatives. Use ChatGPT for ambiguous answers, open translations, original writing and personalised feedback. Offer AI review of answers marked incorrect by rules.
- **Q58.** Send only relevant context such as the objective, lesson excerpt, question, answer, recent attempts and summarised weaknesses. Keep the full learning history local.
- **Q59–60.** Keep the app limit at 90% initially. Group feedback by question set where appropriate, offer expandable explanations and avoid unnecessary background requests. Track requests and available usage information during the pilot. Preserve answers awaiting feedback at quota limits.
- **Q61.** Test turn-based speaking with local speech recognition and synthesis. ChatGPT supplies conversation and feedback. Evaluate Whisper for transcription and verify quality, performance and cost.
- **Q62.** Prepare core lessons, exercises, assessments and resources in advance. Use ChatGPT for personalised explanations, targeted practice and feedback.
- **Q63.** Build and test a complete Day 1 with the learner before expanding the curriculum. Include the dashboard, diagnostic, daily plan, all study sections, tutor, mistake tracking, reviews, progress recovery and basic statistics.

## Round 7 — Assessment, mastery and pacing

- **Q64–67.** Include a pausable diagnostic in Day 1’s five hours. Allow about 45 minutes across grammar (10), vocabulary (8), reading (7), listening (7), writing (8) and speaking (5). Assess each area separately, starting at A1 and probing A2 and B1 as performance warrants. Allow skipping, starting at A1 and taking the diagnostic later. Use regular practice to refine estimates.
- **Q68–69.** Track each objective as Not started, Learning, Proficient or Mastered. Proficiency requires at least 85% correct across at least 12 independent attempts spanning multiple question sets. Record assisted answers separately and exclude them from both the score and minimum count. Confirm mastery through a successful later review.
- **Q70–71.** For familiar topics, recommend a refresher and later review while keeping the full lesson accessible. For repeated difficulties, explain the error, simplify examples and exercises, check prerequisites, offer a short remedial lesson and schedule targeted practice and reassessment. Never block advancement.
- **Q72.** Explain proposed changes to how the five hours are divided among sections. Let the learner approve or modify them before applying them.
- **Q73–74.** Always start a study day with one flexible five-hour plan. Do not offer shorter plans or require five hours of attendance. Pause and resume the same plan across any number of sessions. Time away never changes progress, mastery, drafts or review scheduling. Only manual advancement moves the study day forward.
- **Q75–76.** Every seven study days, include a recommended 60–90 minute assessment within the five hours. Cover recent and mastered material, recurring weaknesses, all six areas and Goethe-style tasks. Report results and recommend plan adjustments. Skipped assessments remain incomplete and available later without blocking progress.
- **Q77.** Show estimated B1 readiness separately for reading, listening, writing and speaking. Include practice performance, trends, mock exam results, strengths, gaps, priorities and confidence based on available evidence. Clearly label estimates as unofficial.

## Round 8 — Curriculum and content

- **Q78–80.** Start with a flexible 30-study-day roadmap. Use days 1–7 for A1 foundations, 8–17 for A2, 18–26 for B1 and 27–30 for exam preparation and revision as an initial estimate. Adjust or extend based on diagnostic results and progress. Connect each day’s activities through a practical theme while respecting grammar prerequisites. Keep the grammar library independently accessible.
- **Q81–83.** Use collapsible lessons with objectives, relevance, prerequisites, plain-English explanations, tables, translated examples and common mistakes. Follow short explanations with guided practice, then combine skills in independent practice and real situations. Finish with a mastery check and summary. Link grammatical terms to a searchable reference.
- **Q84–86.** Start with about 30 distinct items per study day, roughly 10 high-frequency, 10 thematic, 5 exam-related and 5 professional. Include phrases, collocations and sentence patterns within the count. Adjust for prior knowledge and retention. Provide searchable A1–B1 vocabulary and independent practice. Track exposure, recognition, independent production, review needs and mastery across the course.
- **Q87–89.** Use prepared questions and validated local templates for varied practice. Use ChatGPT for more complex personalisation. Gradually mix familiar skills and identify which objectives count toward the score.
- **Q88 pacing.** Choose set size by effort and usefulness of feedback. Group quick items to avoid stopping for corrections after every answer. Use smaller sets for demanding tasks, accept short remainders and keep longer writing or speaking tasks intact. Keep passages or audio available across sets. Follow the exam format in mock exams.
- **Q90.** Consult official Goethe objectives and reputable learning materials. Create original content, validate answers and alternatives, check ambiguity and progression, and review generated material before permanent inclusion.
- **Q91–92.** Prioritise applications and interviews for software engineering and IT, including explaining academic projects and technical choices. Include office communication and practical part-time scenarios such as arranging shifts, clarifying instructions and helping customers. Integrate everyday German for housing, public services, healthcare, transport, banking, contracts, calls, correspondence and social situations.

## Round 9 — Interface and visual design

- **Q93.** Use Inter throughout with a 14/16/22 px type scale. Use white and off-white surfaces, near-black text, muted blue accents, thin neutral borders and 4 px corners. Reserve additional colour for meaning, including gender and corrections. Avoid gradients, decorative icons, illustrations, shadows, excessive cards, whitespace and motivational banners.
- **Q94–95.** Put navigation on the left, learning in the centre and the contextual tutor on the right, closed by default. Both sidebars collapse and resize. Open on the current study day with a prominent Resume button, section times, progress and manual day controls. Keep detailed analytics separate.
- **Q96.** Autosave inline drafts. Support Tab and Enter where appropriate. Submit once per set and show each original answer with its correction and expandable explanation below. Allow individual or grouped retries without disruptive pop-ups or navigation.
- **Q97.** Centre scrollable grammar lessons. Give vocabulary a searchable table and practice mode. Pair reading passages with questions and writing editors with feedback. Place audio controls above listening questions. Show speaking transcripts and recording controls. Keep revision focused, exams distraction-free and progress reports to tables and simple charts.
- **Q98–99.** Use Deutsch as the working name without a logo. Support light and dark themes, global text scaling, accessible contrast, keyboard shortcuts and focus mode. Remember interface preferences. Omit sound effects and celebratory animations. Validate the design in the first working interface.

## Round 10 — Technical plan and delivery

- **Q100–102.** Build a single modular application with React, TypeScript, Vite, CSS Modules and variables, Node.js, SQLite through Drizzle, and npm. Use Vitest and Playwright. Separate UI, learning logic, storage and integrations. Use native browser audio and evaluate local Whisper. Preserve the existing plan integration until its replacement is verified.
- Keep Markdown lessons and structured JSON curriculum, exercises, answer keys and vocabulary in Git. Keep personal notes, highlights, settings, progress, mistakes and mastery in private SQLite storage.
- **Q103–107.** Follow the [local roadmap](roadmap.md) and [development partnership](../AGENTS.md). Use the project skills for specification, testing, implementation and review as appropriate. Start with introductions, education and career interests. Treat the five-hour Day 1 as the first pilot.
