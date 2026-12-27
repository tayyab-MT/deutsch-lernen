# M11 · Integrated Day 1 · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Implemented in the M8-M11 batch.** See [PROGRESS](../../PROGRESS.md) for verification and remaining capability limitations.

## Integration order

Start with the [material brief](../../../content/day-1.md). Assemble one versioned Day 1 manifest that references the authored activities by stable ID. At validation time catch missing IDs, broken prerequisite links, duplicate exercises, incompatible grading keys, invalid durations and missing media metadata. Preserve earlier lesson references. Mark future days as planned. Do not populate them with fabricated completion or scores.

Wire the dashboard to the same section state each feature owns. M10 supplies plan proposals, M6 supplies evidence, and M4 supplies shared availability. Reuse existing calculations. For a first visit with no previous material, Revision can use familiar greetings and a baseline recall exercise. Keep the vocabulary allocation distinct from words incidentally encountered. Show a meaningful milestone when all required work is submitted without implying mastery.

## Journeys

| Case | Expected observation |
| --- | --- |
| New profile, skip diagnostic | Standard 300-minute plan, no invented proficiency |
| Accept diagnostic allocation | Six inputs plus revision, 255 minutes of sections and 45 of diagnostic |
| One week away in a draft | Same day, answers, due state and assistance history |
| Old M2 or M3 export | New areas initialised, prior data still visible |
| Tutor unavailable after a submission | Pending answer available, another section works, no automatic resend |
| Listening audio available | Player controls and text fallback both supported |
| Independent speaking | Instructions work offline; manual completion survives restart and never implies proficiency |
| Learner moves to Day 2 early | Unfinished Day 1 items visible and reachable |

## Delivery

Test a clean Windows checkout using the documented launcher, a disposable workspace and local fixtures. Test cold restart, shutdown, data size, backup transfer and the user interface at the supported text scales. Use accelerated fixture journeys for automation. Reserve actual time spent, content quality and live consumption for M12. Update README capability claims after evidence. Keep the separate proof of concept until its replacement has been verified.

## Implementation map

- Day 1 integration — start with [workspace navigation](../../../../src/client/main.tsx) and [section routing](../../../../src/client/Plan.tsx). Suggested UI units — dashboard, curriculum navigation and progress. Prefer connecting existing features to adding a parallel store. Exercise the real launcher and all migration paths.
- In [shared rules](../../../../src/shared/) define day manifest and section status projection. Reuse existing identifiers. Follow the [state contract](../../../ARCHITECTURE.md) for anything persisted. Preserve prior previews and drafts on upgrade.
- Add focused rule checks and a Playwright journey in [tests](../../../../tests/). Include clean start, imported profile and quota interruption across multiple sections. Update test discovery and verify the checks appear.

## Demonstration

From a fresh profile complete a representative task in every section. Pause while writing, restore into another profile, finish and inspect progress. Repeat critical paths offline. Explicitly identify anything still simulated.

