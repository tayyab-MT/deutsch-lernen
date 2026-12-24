# Testing Log — M11+

## Open

| ID | Date | Area | Type | Description | Status |
|----|------|------|------|-------------|--------|
| L1 | 2026-12-24 | Vocabulary | Bug | Revision pages show the English meaning in the input textarea as soon as the page loads and count it as "Assisted" without giving a chance to answer first. | Open |
| L2 | 2026-12-24 | Vocabulary | Bug | Answer checking is too strict: writing the correct answer (e.g. "the name" for "der Name") is not counted correct, and valid alternatives are rejected (e.g. "university studies" for "das Studium", "occupation" for "der Beruf"). | Open |
| L3 | 2026-12-24 | Grammar | Bug | Term elements with class `_term_...` do not show/hide contents in order; clicking the cross button shows info for all clickable words. | Open |
| L4 | 2026-12-24 | Navigation | Bug | Back to Overview button is missing on some section pages (only available on some). | Open |
| L5 | 2026-12-24 | Vocabulary/Lookup | Suggestion | "Look up German word" button feels out of place and appears to do nothing useful. | Open |
| L6 | 2026-12-24 | Grammar | Question | Open question: is this how checking is done in Goethe exams? | Open |
| L7 | 2026-12-24 | Vocabulary | Bug | Revision page textareas become readOnly after a reveal, so learners cannot edit an answer even before submitting. | Open |
| L8 | 2026-12-24 | Vocabulary | Bug | Revision counters show "0 correct of 0 attempts" even when previous answers exist in Previous answers. | Open |
| L9 | 2026-12-24 | Vocabulary | Bug | Reveal answer button fires immediately on page load for revision sets (overlaps with L1). | Open |
| L10 | 2026-12-24 | Vocabulary | UI/UX | Revision page (review mode) has no "Back to overview" button — only Mark complete / Mark unfinished. | Open |
| L11 | 2026-12-24 | Vocabulary/Lookup | UI/UX | "Look up German word" button has no visible feedback or obvious next step after clicking. | Open |
| L12 | 2026-12-24 | Vocabulary | UI/UX | "Check vocabulary set" button is disabled until all three drafts are non-empty, but no hint which fields are empty. | Open |
| L13 | 2026-12-24 | Files | Files not needed anymore | test-results/ SQLite DB files and backup JSONs are generated test artifacts, not source. | Open |
| L14 | 2026-12-24 | Files | Files not needed anymore | Start-Practice.cmd — unclear if still used; only Start-Deutsch.cmd is referenced in AGENTS.md. | Open |
| L15 | 2026-12-24 | Docs | Bug | README.md and ADR references may still mention old ChatGPT/Luna branding in spots not yet updated. | Open |

## Fixed

| ID | Date Fixed | Fix | Commit |
|----|-----------|-----|--------|
|  |  |  |  |
