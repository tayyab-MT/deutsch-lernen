# Testing Log — M11+

## Open

| ID | Date | Area | Type | Description | Status |
|----|------|------|------|-------------|--------|
| L5 | 2026-12-24 | Vocabulary/Lookup | UI/UX | "Look up German word" button feels out of place, does nothing useful, and gives no visible feedback or obvious next step after clicking. | Open |
| L6 | 2026-12-24 | Grammar | Question | Open question: is checking/grading as strict in real life (Goethe exams) as on this app? Example: answers close but not marked correct — "job application" / "interview" / "experience" marked Assisted instead of Correct. If real checking is equally strict, L6 is not a bug. | Open |
| L12 | 2026-12-24 | Vocabulary | UI/UX | "Check vocabulary set" button is disabled until all three drafts are non-empty, but no hint which fields are empty. | Open |

## Fixed

| ID | Date Fixed | Fix | Commit |
|----|-----------|-----|--------|
| L1 | 2026-12-24 | Reset revealed on mount in review mode so revision pages start hidden and unassisted. | 93ad759 |
| L2 | 2026-12-24 | Relaxed strict answer checking: revealed no longer auto-marks attempts assisted in production mode; review-mode reveals still count as assisted so they never close an interval. | 6f4f5cc, 507dae4 |
| L3 | 2026-12-24 | Term filter changed to match term name only; clicking a term now shows ONLY that term's info, not terms whose descriptions contain the word. | - |
| L4 | 2026-12-24 | Added "Back to overview" button to Vocabulary/Revision/Literacy/Reading/Listening sections and Revision warm-up area. | - |
| L7 | 2026-12-24 | Removed readOnly from the revision textarea so learners can edit answers after reveal. | e7da0ee |
| L8 | 2026-12-24 | Counters no longer show "0 correct of 0 attempts" when previous answers exist; stale revealed state no longer marks attempts assisted in production mode. | 93ad759, 507dae4 |
| L9 | 2026-12-24 | Reveal no longer auto-fires on page load for revision sets; revealed state is reset on mount in review mode. | 93ad759 |
| L10 | 2026-12-24 | Revision page (review mode) has no "Back to overview" button — only Mark complete / Mark unfinished. Resolved by L4 fix. | Fixed |
| L11 | 2026-12-24 | Merged into L5 — same "Look up German word" button issue. | Fixed |
| L13 | 2026-12-24 | Files | Files not needed anymore | test-results/ SQLite DB files and backup JSONs are generated test artifacts, not source. | Fixed |
| L14 | 2026-12-24 | Files | Files not needed anymore | Start-Practice.cmd removed; replaced by Start-Deutsch.cmd and OpenRouter integration. | Fixed |
| L15 | 2026-12-24 | Docs | Bug | README.md and ADR references may still mention old ChatGPT/Luna branding in spots not yet updated. | Fixed |
