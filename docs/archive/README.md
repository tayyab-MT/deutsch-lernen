# Day 1 pilot archive

**Decision at migration — refine Day 1.** Expansion to Day 2 or later requires a separate decision.

## Historical records

These documents preserve earlier instructions, decisions and test results. Use [GitHub Issues](../agents/issue-tracker.md) for current work.

- The [roadmap](ROADMAP.md) links to the specification, plan and checklist for each of the 14 [milestones](specs/).
- The [checkpoint](PROGRESS.md) records the handoff, including conflicting M12 decisions.
- The [testing log](TESTING-LOG.md) lists earlier fixes.

## Checklist audit

This audit covers the nine unchecked tasks in `specs/*/tasks.md` at revision `63a5044`. Paths and results refer to that snapshot. Git retains the original checklists and checkpoint. The migration pull request records the fresh baseline. Follow-up issues cover vocabulary feedback (#13), Day 1 learner feedback (#14) and the owner’s live tutor check (#15).

| Historical task | Disposition and evidence |
| --- | --- |
| M4-T08 | Partial. The tutor checklist reports simulated counters passed. Supervised live review, account eligibility and spending confirmation remain owner-only and unverified. |
| M11.1-T01 | Implemented. `src/shared/vocabulary-study.ts` defines `classifyRecall`. `tests/vocabulary-study.test.ts` covers exact, close in both directions and wrong. The checkpoint reports passes, but the default test script omits this file. |
| M11.1-T02 | Incomplete. In `src/client/Vocabulary.tsx` the unsubmitted branch can expose the expected answer before reveal. Submitted answers retain binary scoring but lack the requested explanation. |
| M11.1-T03 | Partial. The checkpoint reports lexicon and storage passes. It does not identify a browser rerun against the grading change. |
| M12-T01 | Partial. Synthetic backup and recovery were reported. No section-by-section record establishes what the learner completed, paused or skipped. |
| M12-T02 | Partial. Navigation observations led to changes in `e162476`. Feedback across all seven sections, including accessibility, audio quality and workplace relevance, remains undocumented. |
| M12-T03 | Partial. Earlier checklists describe simulated fallback. The checkpoint mentions usage without figures. Actual allowance, cost and device experience remain unknown. |
| M12-T04 | Partial. Tutor connection and catalog changes appear in `4682684`. A full reproduction and integrated retest record is missing. Removing tutor and literacy tests in `326f842` leaves their former assertions unverified. |
| M12-T05 | Decision recorded. Commit `e162476` records refine despite a conflicting pending line in the checkpoint. This settles scope while leaving the evaluation gaps above open. |

The Open table in `docs/TESTING-LOG.md` contained zero entries. No open defects were carried over from that log. Its fixed entries describe earlier behaviour, including overview buttons later removed during M12.
