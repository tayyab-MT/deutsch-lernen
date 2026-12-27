# M10 · Diagnostic and assessment · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Implemented in the M8-M11 batch.** See [PROGRESS](../../PROGRESS.md) for verification and remaining capability limitations.

## Assessment design

Use stable assessment, skill, level, item, response and rubric revision IDs. Persist the current step, drafts, help, completed and pending evidence and accepted allocation. Save the selected item path so resuming cannot redraw easier or harder items. Reuse M3 scoring, M5–M6 evidence, M7 media and M8–M9 task interfaces. Never use a diagnostic attempt as automatic proof of mastery.

[Assessment materials](../../../content/day-1.md) define the initial prompts. Suggested diagnostic budget in minutes — grammar 10, vocabulary 8, reading 7, listening 7, writing 8, speaking 5. Display guidance rather than a lockout. Keep tasks independent of model availability. A response without reliable grading remains unscored.

## Pilot policies used for this authorised implementation

- For short-answer skills start with three A1 items. Three independent successes probe the next band, two invite one same-band confirmation set and fewer flag a gap. Stop after B1, a second same-band set or a learner stop. Treat estimates from small samples as tentative. Author distinct parallel items. Open writing uses a short sample and rubric. Speaking is guided independent practice with manual completion; collect no recording or transcript and apply no rubric, level estimate or automated feedback. No automated promotion on self-rating alone.
- Keep an assessment incomplete until all six areas are attempted and submitted. Show pending grading separately from missing answers. Skip preserves an unfinished record. Retake creates a new record. One scheduled assessment per seventh study day, keyed to its day number. No automatic catch-up.
- Offer an editable preview with current and proposed minutes, affected objectives and reasons. Use [worked allocations](../../../content/day-1.md). If a late diagnostic would displace completed work, apply adjustments only to available minutes or explicitly defer to a later plan. Never erase elapsed work, force a longer session or charge minutes twice.
- Report item counts and the basis of estimates. Show a trend only with comparable observations. Show unavailable or limited evidence where applicable. Use [Goethe B1 practice material](https://www.goethe.de/en/spr/prf/ueb/pb1.html) as an exam-format reference. Do not copy restricted content or claim validated equivalence.

The authorised batch uses these as explicit pilot defaults, separately tested from UI. Estimates remain tentative, helped/repeated items cannot promote a level, and the learner must explicitly accept any allocation. Speaking is complete only as reported practice; listening can be recorded unavailable and writing pending expert grading.

## Verification

Exercise synthetic Days 6, 7, 8 and 14, a multi-week break, revisit, manual advancement despite missing work, interruptions after each skill, low evidence and a late provider result. Ensure time sums stay exact, including edits and repeated confirmation.

## Implementation map

- Assessment and readiness — start with [workspace navigation](../../../../src/client/main.tsx) and [section routing](../../../../src/client/Plan.tsx). Suggested UI units — Diagnostic, Assessment, Readiness. Mount entry and resume actions on the dashboard. Use M6 projections for evidence. Have one owner for accepted timings.
- In [shared rules](../../../../src/shared/) define item path, area evidence and proposed allocation. Reuse existing identifiers. Follow the [state contract](../../../ARCHITECTURE.md) for anything persisted. Preserve prior previews and drafts on upgrade.
- Add focused rule checks and a Playwright journey in [tests](../../../../tests/). Include skipped diagnostic, interrupted answer, time total and optional Day 7 review. Update test discovery and verify the checks appear.

## Demonstration

Pause during listening, restart, complete or skip independent speaking practice without generating an assessment and inspect the resulting uncertainty. Adjust a proposed plan, verify 300 minutes and decline a second revision. Simulate reaching Day 7 with fixtures.
