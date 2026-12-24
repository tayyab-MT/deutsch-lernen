# Development checkpoint

**M5 and M6 implemented on `feature/m5-vocabulary`; final verification and review in progress.** Base: `a152b1a`. Both milestones authorised together. Stop after M6 for learner feedback; M7 is not authorised.

## What works

- 30 authored Day 1 vocabulary entries: search, grammatical details, text flashcards, contextual recognition and article-aware written recall. Inline grammar lookup shows meaning and grammar only, supports inflections and keyboard dismissal.
- Stable short sets retain drafts, revealed answers and feedback through navigation, restart and transfer. Independent recognition and production remain separate. Repeated submissions do not add attempts.
- Vocabulary reviews use study-day offsets 1/3/7/14. Day 2 reviews Day 1 material. Late intervals collapse into one due item; an independent miss retries next study day. Calendar breaks and revisits impose no penalty.
- Mistakes show objective, frequency, original answer, correction and explanation. Original retries, prerequisite exercises and easier/harder authored sets are usable. The enumerated article error retains word-order credit without inferring a diagnosis.
- Cumulative proficiency: at least 12 independent attempts across multiple sets, at least 85% correct. Mastery: a later fresh independent 3/3 check. New grammar attempts record day/set; legacy dates stay unknown. Two fresh checks per supported objective; no fabricated unlimited content.
- Evidence-based vocabulary/refresher suggestions can be dismissed durably. Suggestions never change the five-hour plan. Timetable editing remains M10.

## Verification

Build passed. 36 full-suite Vitest checks plus newly focused review checks passed. Full Chrome journeys and independent spec/standards review are running. Replace this paragraph with final evidence before delivery. No live provider calls or personal learner data used.

Storage preserves M2/M3/M4 snapshots and M5 vocabulary (`deutsch-3`); targeted practice exports as `deutsch-4`. Boundary checks cover restart, transfer, repeated restore, stale saves, invalid attempts and unknown legacy dates.

## Learner demonstration

Run [Start-Deutsch.cmd](../Start-Deutsch.cmd). Open Vocabulary, choose Written recall, answer a short set, reveal one answer, check, then continue. Restart midway to verify recovery. Advance manually to Day 2 and choose Review Day 1 vocabulary. Open Mistakes and skill progress to inspect evidence and try easier/prerequisite practice. A fresh check appears after proficiency on a later study day.

Audio remains unavailable until M7. The local grader accepts prepared answers and explicit spelling variants; it cannot judge every valid alternative. The pilot exposes only Days 1 and 2; later intervals and failed-check retries are verified with synthetic study-day fixtures.

## Earlier delivery and remaining owner checks

M1 through `76ef2cf`, M2 through `069ef41`, M3 through `bc48d55`, M4 through `d6faded` and `50085c0`. Learner authorised each following milestone; M3 teaching review was not separately recorded.

M4 live model eligibility, allowance usage and repeated-request feasibility remain unverified. Follow the [M4 owner check](../specs/004-tutor/plan.md#owner-check-for-m4-t08) only if the learner chooses. Offline provider simulations cannot establish live access or spending controls. The separate [experiment](../poc/README.md) remains available.

Unrelated untracked `%SystemDrive%/` was present on resumption. Leave it out of commits and preserve it pending identification. Private `.local/` and learner databases remain untouched.

## Documentation provenance

Original documents remain in Git at `5a79eae`. Product scope lives in [PRD](PRD.md), delivery order in [ROADMAP](ROADMAP.md), implementation contracts in [architecture](ARCHITECTURE.md), ticket state in milestone checklists and agent partnership in [AGENTS.md](../AGENTS.md).
