# Deutsch development roadmap

[Day 1 specification](day-1-spec.md) · [Product decisions](product-decisions.md) · [Working agreement](../AGENTS.md)

**Development paused for documentation review.** M3 passed automated checks. Learner review is pending. Wait for the learner to resume development before starting M4.

Checked milestones indicate implementation and verification. Record demonstrations and remaining limitations below.

| Done | Milestone | Work and acceptance check |
| --- | --- | --- |
| [x] | M0 · Planning | Review the pilot scope, task sequence and proposed tests with the learner. |
| [x] | M1 · Foundation | Launch locally on Windows, initialise private SQLite storage and open a keyboard-accessible layout. Toggle themes, resize panels and reopen to verify preferences. |
| [x] | M2 · Study days | Open Day 1, save a sample draft, restart and resume. Verify manual advancement, backup, export and restore without losing unfinished work. |
| [x] | M3 · Grammar | Complete a lesson on introductions, submit a mixed set and retry mistakes. Confirm the original answers remain visible. |
| [ ] | M4 · Tutor | Connect the plan integration, ask about a lesson and request a correction. Simulate exhaustion and continue independently. |
| [ ] | M5 · Vocabulary | Look up a word, practise recall and verify review intervals by advancing study days. |
| [ ] | M6 · Adaptation | Compare assisted and independent answers, inspect a recurring mistake and verify mastery changes only with evidence. |
| [ ] | M7 · Reading and listening | Read a profile and hear an introduction. Answer grouped questions, replay audio and open the transcript. Verify source permissions. |
| [ ] | M8 · Writing | Draft an introduction, reopen it, inspect corrections and retry without losing the original. |
| [ ] | M9 · Speaking | Practise an interview introduction. Check transcription, playback and end feedback on the learner’s device. Verify independent prompts without microphone access. |
| [ ] | M10 · Assessment | Pause, resume or skip the diagnostic. Simulate a seventh study day and verify optional assessment and readiness estimates. |
| [ ] | M11 · Integrated Day 1 | Complete the five-hour plan across sessions. Verify recovery, offline practice, quota behaviour and progress reports together. |
| [ ] | M12 · Learner evaluation | Gather feedback on pacing, teaching quality, accessibility and allowance usage. Retest agreed fixes before expanding the course. |

## M1 demonstration

Open `Start-Deutsch.cmd`, change theme and text size in Settings, open Tutor and drag a divider or focus it with Tab and use arrow keys. Press Escape to leave Focus. Restart to confirm persistence. Verified Windows launch, SQLite, Chrome restart, immediate refresh and private access checks. The six section previews illustrate the layout only. Progress arrives in M2 and live tutoring in M4.

## M2 demonstration

Open Writing, enter a draft and wait for “Progress saved”. Restart and choose Resume learning. Advance manually with work unfinished, then use Previous day to return. Section completion is manual until graded exercises arrive. Day 2 is a boundary for the pilot, with no lessons yet.

Settings → Backups offers manual copies, JSON export/import and restore. A restore replaces current progress and preferences after confirmation and preserves a recovery copy. Local files reside under `%LOCALAPPDATA%\Deutsch`. Automatic copies retain the latest 14 dates with study changes. For device loss, keep private exports separately. Copies contain plaintext learner data.

## M3 demonstration

Choose Grammar. Look up a term, request a hint, submit a set and retry a mistake. Reopen with Resume learning to continue an unfinished set. The six sets contain 30 questions on pronouns, sein, haben and verb position, including an interview and final check.

The local grader uses prepared answer keys and known variants. Hints and retries after a revealed answer count as assisted. Completion means every set was submitted. It does not imply mastery. AI review of unexpected answers is planned for M4.
