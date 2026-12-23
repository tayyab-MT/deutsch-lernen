# Verification and handoff

## Test boundaries

| Boundary | Demonstrates | Does not establish |
| --- | --- | --- |
| Vitest public operations, temporary SQLite, injected time | Scores, attempts, scheduling and atomic recovery across restarts | Browser behaviour or real provider access |
| Playwright with the built app, fresh profile and disposable data | Learner-visible journeys, keyboard interaction, navigation and session isolation | Teaching quality, live cost or device suitability |
| Simulated provider and audio adapters | Consent, failure states, no automatic retry or fallback | Live entitlement, redistribution permission or real speech quality |
| Learner demonstration | Whether a feature helps, including pacing and clarity | Universal exam readiness |

Use [storage tests](../tests/storage.test.ts), [grammar tests](../tests/grammar.test.ts) and [study journeys](../tests/study.spec.ts) as examples. Test externally observable behaviour. Keep real core rules and storage in integration tests. Replace network, clock and device boundaries where needed.

## Ticket loop

1. Record the base commit and check the working tree. Read one ticket, its acceptance criteria and plan. For new work, use a short-lived branch. Never stage someone else’s work.
2. Reproduce the expected failure through the specified boundary. Implement the smallest passing change. Recheck types and the focused test. Repeat in order. Never mark a task complete on compilation alone.
3. For each new test file check discovery. The current [npm scripts](../package.json) name Vitest files explicitly. Include new suites or change discovery to target only unit test files. Keep Playwright specs separate. Confirm the test output actually lists the new checks.
4. For durable changes test load of a pre-change snapshot, restart, repeated submission, stale version, export to a fresh database and rejection of invalid input. Keep fixtures synthetic. A failed operation must leave recoverable state.
5. Check off the task only when its proof passes. Record blocked evidence explicitly. Continue independent work within the authorised milestone.

## Milestone exit

Use PowerShell at the repo root, Node 26 and Chrome. Install locked dependencies with `npm ci` on a fresh checkout. Run these commands separately and check exit codes.

```powershell
npm run build
npm test
npm run e2e
git diff --check
git status --short
```

Build before Playwright because the server serves the built directory. Allow local loopback connections. Run provider-related checks with simulated services. For changes touching the experiment, copy the tracked proof-of-concept files and `src/shared/config.ts` to a disposable directory with the same layout. From that directory’s parent run `node --test poc/test.mjs poc/auth.test.mjs poc/local.test.mjs`. Its server writes registration metadata. Keep it away from personal data.

Review standards and spec coverage independently against the recorded base. Verify the milestone demo, keyboard path, both themes, failure paths and no accidental secrets or generated files. Fix and retest issues. Report what passed, what remains untested and what changed. Commit reviewed files locally in small steps and retain individual commits when merging. Never publish without explicit permission.

## Handoff format

Update [progress](PROGRESS.md) with the milestone, last checked task, revision, commands and results, known limits, decisions awaiting the learner and a short demonstration. Stop at the agreed checkpoint. A green test suite cannot substitute for owner-only verification. When a ticket depends on learner review, media rights, hardware or account access, complete the safe independent portion, leave the ticket open and record the precise missing evidence. Never claim a simulated test covers a live prerequisite.

## Prompt for a coding session

> Read AGENTS.md and docs/PROGRESS.md. Work only on the milestone I explicitly authorise. Read its spec, plan and tasks. Check the real tree, start with the first unchecked task, and use the verification guide. Keep updates brief, explain important trade-offs and commit locally. Preserve my data and existing history. Stop for my review at the milestone boundary. If a product decision is unresolved, use the documented safe work and flag the decision.
