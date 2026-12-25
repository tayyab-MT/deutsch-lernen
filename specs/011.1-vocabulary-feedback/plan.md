# M11.1 · Vocabulary feedback · Technical plan

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../docs/ROADMAP.md)

## Content and UI

Reuse the existing vocabulary recall UI in `src/client/Vocabulary.tsx`. After a set is checked (`submitted`), each item already renders `Correct · <expected> · Assisted/Independent`. Extend that line area with the reason classification when the answer is not correct: show the learner's answer, the expected answer, and the difference (exact match, containment, or mismatch). For a disabled "Check vocabulary set" button, list the empty drafts.

## Study data

No state shape change. `Recall.correct` and `Recall.assisted` remain the only persisted grading signals. A new pure helper, e.g. `classifyRecall(entry, direction, answer)` in `src/shared/vocabulary-study.ts`, returns `'exact' | 'close' | 'wrong'`:

- `'exact'` when the normalized answer equals the normalized expected answer.
- `'close'` when one contains the other (e.g. "job application" contains "application") or shares a token.
- `'wrong'` otherwise.

`recallAnswer` keeps returning the same boolean from the `'exact'`/`'wrong'` branches; the helper is additive and never feeds persisted state.

## Verification

- Unit checks for the classifier: exact, close superset, close subset, unrelated.
- Existing tests must pass unchanged (state validation and storage prove no migration).
- One Playwright journey: start a recall set, submit a close answer, check set, verify the explanation line.

## Implementation map

- `src/shared/vocabulary-study.ts` — add `classifyRecall`.
- `src/client/Vocabulary.tsx` — render reason for incorrect items; hint empty drafts on the disabled check button; lookup button feedback (L5).
- `src/client/WordLookup.tsx` — lookup button visible result/next step (L5).

## Demonstration

Practise a recall set with one exact, one close, and one wrong answer. Verify the check shows the expected answer and reason for each, and that the disabled check button lists missing fields.
