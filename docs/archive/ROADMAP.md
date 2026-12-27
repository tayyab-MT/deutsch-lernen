# Day 1 delivery roadmap

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](README.md) for context and current tracking.

The learner tries one integrated study day before further curriculum production. Follow dependencies within learner-authorised batches; deliver several milestones together without intermediate approval pauses. Inputs describe technical dependencies. The [checkpoint](PROGRESS.md) controls where work resumes. See the [product requirements](../PRD.md) for course scope.

| Milestone specification | Inputs | [Pilot stories](specs/000-pilot/spec.md) | Demonstration | Work |
| --- | --- | --- | --- | --- |
| [M0 · Pilot scope](specs/000-pilot/spec.md) | None | 1–21 | Review the pilot scope, task sequence and proposed tests with the learner. | [Plan](specs/000-pilot/plan.md) · [Tasks](specs/000-pilot/tasks.md) |
| [M1 · Workspace foundation](specs/001-foundation/spec.md) | M0 | 1, 2 | Launch locally on Windows, initialise private SQLite storage and open a keyboard-accessible layout. Toggle themes, resize panels and reopen to verify preferences. | [Plan](specs/001-foundation/plan.md) · [Tasks](specs/001-foundation/tasks.md) |
| [M2 · Study days and recovery](specs/002-study-days/spec.md) | M1 | 6, 21 | Open Day 1, save a sample draft, restart and resume. Verify manual advancement, backup, export and restore without losing unfinished work. | [Plan](specs/002-study-days/plan.md) · [Tasks](specs/002-study-days/tasks.md) |
| [M3 · Grammar and exercise engine](specs/003-grammar/spec.md) | M2 | 7–11 | Complete a lesson on introductions, submit a mixed set and retry mistakes. Confirm the original answers remain visible. | [Plan](specs/003-grammar/plan.md) · [Tasks](specs/003-grammar/tasks.md) |
| [M4 · Contextual tutor](specs/004-tutor/spec.md) | M1–M3 | 12, 13 | Connect the plan integration, ask about a lesson and request a correction. Simulate exhaustion and continue independently. | [Plan](specs/004-tutor/plan.md) · [Tasks](specs/004-tutor/tasks.md) |
| [M5 · Vocabulary and review](specs/005-vocabulary/spec.md) | M2–M3 | 14, 15, 19 | Look up a word, practise recall and verify review intervals by advancing study days. | [Plan](specs/005-vocabulary/plan.md) · [Tasks](specs/005-vocabulary/tasks.md) |
| [M6 · Mistakes and adaptation](specs/006-adaptation/spec.md) | M3–M5 | 4, 9–11, 19, 20 | Compare assisted and independent answers, inspect a recurring mistake and verify mastery changes only with evidence. | [Plan](specs/006-adaptation/plan.md) · [Tasks](specs/006-adaptation/tasks.md) |
| [M7 · Reading and listening](specs/007-reading-listening/spec.md) | M3, M5 | 15, 16 | Read a profile and hear an introduction. Answer grouped questions, replay audio and open the transcript. Verify source permissions. | [Plan](specs/007-reading-listening/plan.md) · [Tasks](specs/007-reading-listening/tasks.md) |
| [M8 · Writing](specs/008-writing/spec.md) | M3–M4, M6 | 10, 13, 17 | Draft an introduction, reopen it, inspect corrections and retry without losing the original. | [Plan](specs/008-writing/plan.md) · [Tasks](specs/008-writing/tasks.md) |
| [M9 · Speaking](specs/009-speaking/spec.md) | M2 | 13, 18 | Read what/how to practise, speak independently, mark complete, restart and undo completion. No recording or automated assessment. | [Plan](specs/009-speaking/plan.md) · [Tasks](specs/009-speaking/tasks.md) |
| [M10 · Diagnostic and assessment](specs/010-assessment/spec.md) | M5–M9 | 3–5, 20 | Pause, resume or skip the diagnostic. Simulate a seventh study day and verify optional assessment and readiness estimates. | [Plan](specs/010-assessment/plan.md) · [Tasks](specs/010-assessment/tasks.md) |
| [M11 · Integrated Day 1](specs/011-integrated-day/spec.md) | M1–M10 | 1–21 | Complete the five-hour plan across sessions. Verify recovery, offline practice, quota behaviour and progress reports together. | [Plan](specs/011-integrated-day/plan.md) · [Tasks](specs/011-integrated-day/tasks.md) |
| [M11.1 · Vocabulary feedback (grading alignment)](specs/011.1-vocabulary-feedback/spec.md) | M5, M11 | 14, 19 | Adjust vocabulary recall grading to align with Goethe exam grading conventions (exact matches, clear feedback). | [Plan](specs/011.1-vocabulary-feedback/plan.md) · [Tasks](specs/011.1-vocabulary-feedback/tasks.md) |
| [M12 · Learner evaluation](specs/012-evaluation/spec.md) | M11.1 | 1–21 | Gather feedback on pacing, teaching quality, accessibility and allowance usage. Retest agreed fixes before expanding the course. | [Plan](specs/012-evaluation/plan.md) · [Tasks](specs/012-evaluation/tasks.md) |

## How to read the files

- **Spec** defines the learner outcome, acceptance criteria and exclusions. Story numbers refer to the 21 pilot stories. P numbers refer to PRD sections. Acceptance labels are local to the milestone.
- **Plan** identifies interfaces, persistence, risks and tests. M0 records scope. M1–M3 reconstruct delivered work. Later plans describe proposed implementations. Check actual files at the start of each milestone.
- **Tasks** are sequential, testable work units. Each task gives its acceptance label and a pass condition. A check mark records verified work, never learner approval. Use one integrated delivery per batch; isolate blocked parts and continue independent milestones.
- **Progress** records the current pause, decision queue and handoff. Git retains past checkpoints. Revise this roadmap only if sequence, scope or dependencies change.

Use the [Day 1 material brief](../content/day-1.md) for shared examples across sections. M5 can exercise vocabulary with local fixtures before M7 supplies listening assets. M6 scheduling and M10 week boundaries use simulated study days. M11 integrates only Day 1. M12 decides whether to expand beyond it.
