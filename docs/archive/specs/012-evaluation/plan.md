# M12 · Learner evaluation · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Planned.** Implementation requires an explicit milestone start. See the [current checkpoint](../../PROGRESS.md).

## Evaluation session

1. Confirm backup and recovery using synthetic data first. Offer a real session without asking for the learner’s database or private answers. Suggested time is 300 minutes, never a timer. Allow breaks, skip and resume.
2. Ask the learner to find Resume, try a hint, challenge a correction, inspect a word, replay audio, revise a message and rehearse an interview. Observe where help was needed. Invite examples of feedback that interrupted learning or felt unfair. Seek permission before recording any observation containing personal information.
3. Ask the owner to check usage before and after ordinary use if available. Track coarse request counts and failures. Never force quota exhaustion or infer zero cost from a rounded percentage. Use a simulated failure for deliberate outage tests.
4. Sort findings by data safety, blocking learning and optional polish. For each accepted change, link the original acceptance criterion, expected and actual behaviour, reproduction with synthetic input, fix revision and retest. Use the existing milestone checklist for scoped follow-ups. Larger product changes require a separate decision.
5. Give a concise recommendation. Record the learner’s actual decision in [progress](../../PROGRESS.md). Leave unavailable evidence unknown. A pending decision is a valid stopping point.

## Result format

Use one compact table when evidence exists. Columns — milestone and criterion, scenario, observed outcome, severity, owner decision, retest and remaining risk. Include no screenshots of private sessions, raw interviews, OAuth details or copied transcripts. Distinguish autonomous tests, owner observation and inference.

## Demonstration

Show one before-and-after issue with its test and learner observation, or report that none were agreed. Review the pilot against the PRD and stop for an explicit next-step decision.
