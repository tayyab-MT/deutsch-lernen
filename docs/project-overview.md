# German learning app

## Goal

Help one A1 learner prepare for Goethe B1 and use German at work and in everyday life. The learner aims for roughly one month at five hours per study day and controls when each day advances.

The desktop web app should adapt practice to recurring mistakes, group short questions for efficient feedback and provide automatic tutoring within the existing ChatGPT Plus allowance. Extra spending must stay at $0.

See [product decisions](product-decisions.md) for agreed behaviour and the [glossary](../GLOSSARY.md) for shared terms.

## Current status and next step

M3 is ready for learner feedback. Run [Start-Deutsch.cmd](../Start-Deutsch.cmd) for the workspace preview. Day 1 supports drafts, manual completion, navigation and backups. Grammar includes six scored sets. The other sections remain previews. The [three-sentence tutoring test](../poc/README.md) remains separate. All nine offline tests passed. The learner reported successful sign-in and one live correction using `gpt-6.2-sol` at medium effort. The tutor corrected both errors and accepted the correct sentence.

The learner set the app limit to 90% and saw 0% of that limit used after grading. The display does not establish exact consumption, credit spend or how much allowance a full study day will need.

## Decisions still needed

Rounds 1–10 are settled. Follow the [roadmap](roadmap.md) and [Day 1 specification](day-1-spec.md) for the local Deutsch pilot.

- **Pilot design.** Review M3 before integrating the tutor in M4. Test local speech recognition and synthesis.
- **Assessment.** Define the timing and passing criteria for delayed mastery checks and review scheduling when the learner manually jumps between study days.
- **Content.** Check listening material for level, transcripts and reuse rights.

## Suggested first acceptance checks

- Pause two hours into Day 1 with a half-finished set. Return a week later. Resume the same plan, exercise and drafts with unchanged progress, mastery and review schedule.
- Advance manually. Unfinished work stays visible and review intervals follow study days.
- Give “Ich habe eine Termin” credit for word order. Correct it to “Ich habe einen Termin” and count the error when testing articles.
- Keep a hinted answer distinct from an independent attempt in the mastery record.
- Complete several quick items without a correction screen between answers. Check that a long writing task stays intact.
- Simulate an exhausted AI allowance. Preserve drafts and allow independent practice without charges or automatic model switches.
