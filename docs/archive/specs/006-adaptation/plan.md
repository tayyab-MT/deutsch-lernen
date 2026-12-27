# M6 · Mistakes and adaptation · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Implemented.** Verification and learner-review checkpoint: [PROGRESS](../../PROGRESS.md).

## Evidence and boundaries

Build a shared pure projection over [M3 attempts](../../../../src/shared/exercise.ts) and M5 vocabulary attempts. Give each observation a stable key, day of attempt, activity, set, objective, original answer, correction and assistance provenance. Derive only facts that exist. Legacy attempts without reliable day or set evidence retain their history. Do not invent dates or count them as a delayed check. Use question-to-set mapping for stable known content.

Derive counts by objective from unique attempts. Compare integers before rounding. 10/12 is below target, 11/12 qualifies across two or more sets, 17/20 qualifies exactly. Empty history is Not started. Exposure or assisted evidence alone can indicate Learning. Completion is separate. A later check must use fresh items.

## Pilot policies

The learner approved the proposed 85% / 12-attempt rule and later fresh 3/3 check. The implementation uses the following pilot rules. Time and vocabulary changes remain dismissible proposals; M10 owns approved timetable editing.

- Use cumulative independent attempts per objective in the pilot. Schedule a distinct check on or after the next study day after proficiency. Require three fresh independent answers correct out of three. A missed check leaves the skill Proficient if its overall score still qualifies. Offer another check on a later study day. A hint makes that item ineligible. Require new evidence after a failed retained-skill check.
- Keep one due entry per skill. Backtracking never reissues completed intervals. Advancing across multiple intervals surfaces one due review per item. Order older due items first and split into small sets. An incorrect independent review adds one next-study-day retry. No calendar backlog.
- After two independent misses on the same target across distinct sets, suggest a simpler example and prerequisite refresher. Below 85% independent productive recall after at least 12 attempts, suggest five fewer new items for the next study day. Recover toward 30 in increments of five on improved retention. Keep time and count suggestions dismissible.

Keep policy functions separate from React. Never apply proposed time or vocabulary-count changes automatically. Provide two authored fresh check sets per supported objective; after exhaustion explain that more fresh content is needed. The Day 1 pilot exposes only Days 1 and 2; later intervals and failed-check retries use synthetic study days in tests.

## Practice and visibility

Map an enumerated incidental variant to a tagged mistake, never parse a model response to assign a diagnosis. Keep unresolved local answers distinguishable from expert review. Use original authored variants and prerequisite links. Supply a testable suggestion object with evidence, reason and proposed change for M10. Rebuilding projections twice or restoring history must produce the same counts.

## Implementation map

- Mistakes and skill progress — start with [workspace navigation](../../../../src/client/main.tsx) and [section routing](../../../../src/client/Plan.tsx). Suggested UI units — Mistakes, SkillProgress. Keep mistake projections read-only until the learner selects a retry. Surface them through the workspace navigation.
- In [shared rules](../../../../src/shared/) define objective evidence, review state and suggested actions. Reuse existing identifiers. Follow the [state contract](../../../ARCHITECTURE.md) for anything persisted. Preserve prior previews and drafts on upgrade.
- Add focused rule checks and a Playwright journey in [tests](../../../../tests/). Include article versus word order, explained proficiency, dismissal without mutation. Update test discovery and verify the checks appear.

## Demonstration

Compare one assisted and one independent attempt. Show the same error assessed under two objectives. Demonstrate a 12-attempt boundary and later review with fixtures, then dismiss a recommendation without changing the learner’s plan.
