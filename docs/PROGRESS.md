# Development checkpoint

**M7 authorised and in progress on `feature/m7-reading-listening`, based on `54ff5a9`. M7 is not complete.** Reading, grouped local grading, dictionary lookup, original listening text fallback, private annotation anchors/drafts and `deutsch-5` recovery are implemented. The learner adopted delivery in batches of milestones. This documentation change does not start a new coding batch; record the requested batch before resuming. Speaking is now guided independent practice plus manual completion, without speech processing or Whisper.

## M7 blocker and continuation

Sound saved the learner-approved German narrator and generated the original appointment recording. Local WAV and continuation downloads failed. No usable recording was installed or audited by ear. The Sound skill requires stopping file recovery after a failed save; do not silently regenerate or substitute a speech provider. Original result remains in this session's private Sound result storage. Do not put its task, voice identifiers or signed links in Git.

Playable audio, playback/seek verification and real listening acceptance remain open (M7-T03/T04/T06). The app explicitly offers original text fallback with assisted evidence; it never claims this establishes listening. Goethe's official A1 training is an external link only. Source decisions are in `content/activities/sources.json`. Install an authorised, reviewed original appointment WAV at `content/media/appointment.wav` before enabling real playback; preserve provenance and validate transcript alignment first.

M7 evidence: build passed; full Vitest 45 checks passed before one additional focused test (three literacy checks now pass); full Chrome suite 21 passed, followed by a focused M7 browser recheck after final rule changes. Standards/spec review identified pending-note draft loss, inline authored content, mock annotation leakage, source metadata and M5 linkage; these were corrected. Player controls and annotations still need the remaining M7 acceptance demonstrations before merge. Keep this branch separate from stable main.

M5/M6 remain complete through `ca246df`; their prior evidence follows.

## What works

- 30 authored Day 1 vocabulary entries: search, grammatical details, text flashcards, contextual recognition and article-aware written recall. Inline grammar lookup shows meaning and grammar only, supports inflections and keyboard dismissal.
- Stable short sets retain drafts, revealed answers and feedback through navigation, restart and transfer. Independent recognition and production remain separate. Repeated submissions do not add attempts.
- Vocabulary reviews use study-day offsets 1/3/7/14. Day 2 reviews Day 1 material. Late intervals collapse into one due item; an independent miss retries next study day. Calendar breaks and revisits impose no penalty.
- Mistakes show objective, frequency, original answer, correction and explanation. Original retries, prerequisite exercises and easier/harder authored sets are usable. The enumerated article error retains word-order credit without inferring a diagnosis.
- Cumulative proficiency: at least 12 independent attempts across multiple sets, at least 85% correct. Mastery: a later fresh independent 3/3 check. New grammar attempts record day/set; legacy dates stay unknown. Two fresh checks per supported objective; no fabricated unlimited content.
- Evidence-based vocabulary/refresher suggestions can be dismissed durably. Suggestions never change the five-hour plan. Timetable editing remains M10.

## Verification

Final verification passed on 24 December 2026:

- `npm run build` — TypeScript and production bundle.
- `npm test` — 43 checks across all six Vitest suites.
- `npm run e2e` — 20 Chrome journeys, including M1–M4 regressions, M5/M6, restart, keyboard lookup, both themes and every text scale.
- `git diff --check` — clean. Test discovery includes every new suite. No live provider calls or personal learner data used.

Storage preserves M2/M3/M4 snapshots and M5 vocabulary (`deutsch-3`); targeted practice exports as `deutsch-4`. Boundary checks cover restart, transfer, repeated restore, stale saves, invalid attempts and unknown legacy dates.

## Standards review

Three initial findings: pending-draft replacement, missed assistance during browsing and missing gender colours. Fixed; follow-up found no remaining violations. Dictionary, correction and feedback exposure now follow the same rule across surfaces and revisited study days.

## Spec review

Five initial findings: invalid targeted vocabulary retry, cross-surface assistance, missing section completion/old drafts, unreachable article proficiency and overly broad repeated-target evidence. Fixed and covered by regression checks. Follow-up found no remaining defects or scope creep.

Review totals: Standards 3 initial / 0 unresolved; Spec 5 initial / 0 unresolved. Highest initial issues were draft loss and a retry crash respectively.

## Learner demonstration

Run [Start-Deutsch.cmd](../Start-Deutsch.cmd). Open Vocabulary, choose Written recall, answer a short set, reveal one answer, check, then continue. Restart midway to verify recovery. Advance manually to Day 2 and choose Review Day 1 vocabulary. Open Mistakes and skill progress to inspect evidence and try easier/prerequisite practice. A fresh check appears after proficiency on a later study day.

Audio remains unavailable until M7. The local grader accepts prepared answers and explicit spelling variants; it cannot judge every valid alternative. The pilot exposes only Days 1 and 2; later intervals and failed-check retries are verified with synthetic study-day fixtures.

## Earlier delivery and remaining owner checks

M1 through `76ef2cf`, M2 through `069ef41`, M3 through `bc48d55`, M4 through `d6faded` and `50085c0`. Learner authorised each following milestone; M3 teaching review was not separately recorded.

M4 live model eligibility, allowance usage and repeated-request feasibility remain unverified. Follow the [M4 owner check](../specs/004-tutor/plan.md#owner-check-for-m4-t08) only if the learner chooses. Offline provider simulations cannot establish live access or spending controls. The separate [experiment](../poc/README.md) remains available.

Unrelated untracked `%SystemDrive%/` was present on resumption. Leave it out of commits and preserve it pending identification. Private `.local/` and learner databases remain untouched.

## Documentation provenance

Original documents remain in Git at `5a79eae`. Product scope lives in [PRD](PRD.md), delivery order in [ROADMAP](ROADMAP.md), implementation contracts in [architecture](ARCHITECTURE.md), ticket state in milestone checklists and agent partnership in [AGENTS.md](../AGENTS.md).
