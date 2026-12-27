# M0 · Pilot scope · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

Reconstructed planning baseline. Original pilot scope recorded in `089a9a3`.

## Implementation decisions

Use the [architecture](../../../ARCHITECTURE.md) and [design system](../../../design/design-system.md). Build the local workspace, recovery and a grammar lesson first. Then integrate the tutor and learning areas before running the integrated day. Use the [roadmap](../../ROADMAP.md) as the story-to-milestone index. Personal data belongs outside Git.

## Testing decisions

Verify learner operations in Chrome and learning rules through public functions and disposable SQLite. Simulate provider and voice failures. Verify actual model access, speech quality and source permissions separately. See [verification](../../../VERIFICATION.md).

## Further notes

The original Day 1 spec preceded coding. Later milestone documents reconstruct earlier behaviour and specify remaining changes. Check [open decisions](../../PROGRESS.md) before relying on any planning assumption.

## Demonstration

Trace story 6 to M2, story 9 to M3, story 12 to M4 and the integrated acceptance journey to M11–M12.

## Evidence

Original work in `089a9a3`. Planning records at `5a79eae` precede this restructuring. The learner accepted the test approach by starting M1.
