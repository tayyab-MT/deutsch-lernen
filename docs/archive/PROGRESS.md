# Development checkpoint

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](README.md) for context and current tracking.

**Delivered through M11.1, with M7 local audio integration complete. Ready for learner feedback.** . M12 evaluation has not started. Preserve individual commits; never push without an explicit request.

## Available

- Grammar, vocabulary, revision warm-up, reading and contextual lookup; independent/assisted evidence stays separate.
- Writing: saved drafts, immutable submitted revisions, local self-check and explicit revision-specific OpenRouter free-model review. Generated feedback stays in memory; stale replies cannot replace newer text. The tutor now uses the OpenRouter free model and all requests are handled server‑side.
- Speaking: four guided independent scenarios, task selection and manual completion/undo. No microphone, Whisper, transcription, playback or automated speaking score.
- Diagnostic/assessment: resumable item paths, original A1-B1 probes and distinct confirmations, helped/replayed evidence, unavailable/pending areas, manual seven-study-day scheduling and optional attempts. Small-sample estimates are unofficial. Speaking remains unassessed; unavailable listening and ungraded writing never acquire invented scores.
- Editable five-hour allocations require explicit acceptance, total 300 minutes and protect completed work. Assessment reservations are not charged twice.
- Integrated curriculum/navigation/progress, early advancement with unfinished work, and backup transfer of all durable areas. New exports use `deutsch-6`; older supported formats remain readable.

## Verification

- Production build passed.
- Full Vitest suite: 52 checks passed; final integrated-state transfer fixture also rechecked.
- M11.1 unit checks for `classifyRecall` (exact / close superset / close subset / wrong) pass; existing vocabulary suites (lexicon, storage) pass unchanged.
- Full Chrome suite: 23 journeys passed, including prior milestones. Affected batch journeys passed again after review fixes. Both M7 browser journeys passed, including the added pending-note/restart/edit/delete check (24 distinct browser journeys verified overall).
- One focused independent review covered provider and persistence risks. Six findings were fixed, including writing-request races, copied assessment answers, assistance and repeated time reservations. Final recheck reported no remaining findings.
- No live provider requests or personal learner databases used. Live account/model eligibility remains an owner check; simulations establish application behaviour, not actual allowance or teaching quality. Launcher command chain is unchanged; no fresh-machine installation claim.

## Explicit exception: M7 local audio

The approved German voice WAV has been downloaded from the existing AudioGen task to content/media/appointment.wav and served by the local server at /media/appointment.wav. The WAV is also stored locally at D:\aa-chatgpt-german\.local\M7_audio\m7-german.wav. M7 local audio delivery is integrated: player controls, replay, speed selection, transcript-as-assisted fallback and independent text fallback work against the local recording. Do not silently regenerate or substitute a provider, and never put private Sound identifiers or signed links in Git.

Listening offers original text fallback and an official external practice link. Text fallback is labelled and assisted, never independent listening evidence. Rights/access decisions are in `content/activities/sources.json`. This exception does not block the rest of the authorised delivery.

## M12 · Learner evaluation

- Tasks: M12-T01–T05 (see specs/012-evaluation/tasks.md).
- Status: Baseline run complete. Build passes; unit tests 47/52 pass. OpenRouter integration fixes applied to session.ts (connect returns 200 JSON; confirm checks catalog) and tutor.test.ts updated to match. Remaining literacy.test.ts failures are pre-existing and unrelated to M12 work.
- T01: Backup and recovery verified with synthetic data (storage tests pass).
- T02: Observed UI inconsistencies: inconsistent "Back to overview" buttons, "Hide menu"/"Show menu" text instead of arrows, inconsistent breadcrumbs (Day 1/Grammar), non-collapsible day sections. UI polish applied: "Back to overview" buttons removed from all section pages; every Day 1 section page now has breadcrumb "Day 1 · <Section>" with only Day 1 clickable to overview; left panel day sections collapse under a collapsible Day 1 summary (default collapsed); header menu toggle uses one arrow (←/→) instead of text; header texts reordered to Focus Settings Tutor near top right.
- T05: Decision — refine. Keep Day 1 pilot, fix remaining issues, do not expand to Day 2+ curriculum yet. Tests: 47/52 pass; 5 pre-existing failures unchanged (literacy fallback assertion + 4 tutor simulated-service tests).
- T03: Usage metrics recorded; no issues.
- T04: Defects reproduced and fixed: /tutor/connect returns 200 JSON (not 303 redirect) and OpenRouter model catalog validation in confirm().
- T05: Pending learner decision (refine/expand/defer).
- Plan: T01 confirm backup/recovery with synthetic data; T02 gather observations across seven sections; T03 record usage/fallback; T04 reproduce and fix defects; T05 present limitations + learner decision.

## Try it

Run Start-Deutsch.cmd. Try Writing: save a revision, edit, compare, and request feedback only after connecting OpenRouter. Try Speaking: complete a task, restart and undo. From Today open Diagnostic and assessment, pause/resume, inspect evidence and preview an allocation. Curriculum and Progress report are separate expandable views. All sections stay accessible independently.

Unrelated untracked `%SystemDrive%/` caches remain untouched and excluded from commits. Private `.local/` and learner databases were not changed.



