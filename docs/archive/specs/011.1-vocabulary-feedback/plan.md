# M11.1 · Vocabulary feedback (grading alignment) · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

## Content and UI

Reuse the existing vocabulary recall UI in `src/client/Vocabulary.tsx`. After a set is checked (`submitted`), each item already renders `Correct · <expected> · Assisted/Independent`. Extend that line area with the reason classification when the answer is not correct: show the expected exact answer, the learner's answer, and a plain-language classification: "exact" match, "close" (one contains the other), or "not matching". Keep scoring binary — the classification never changes `correct`.

## Study data

No state shape change. `Recall.correct` and `Recall.assisted` remain the only persisted grading signals. A new pure helper `classifyRecall(entry, direction, answer)` in `src/shared/vocabulary-study.ts` returns `'exact' | 'close' | 'wrong'`:

- `'exact'` when normalized answer equals normalized expected answer.
- `'close'` when one contains the other or shares a token.
- `'wrong'` otherwise.

`recallAnswer` keeps returning the same boolean from the `'exact'`/`'wrong'` branches; the helper is additive and never feeds persisted state.

## Verification

- Unit checks for the classifier: exact, close superset, close subset, wrong.
- Existing vocabulary suites (lexicon, storage, browser) must still pass unchanged (no state migration).
- One Playwright journey: start a recall set, submit a close answer, check set, verify the explanation line.

## Implementation map

- `src/shared/vocabulary-study.ts` — add `classifyRecall`.
- `src/client/Vocabulary.tsx` — render reason (expected answer + explanation) for incorrect items.

## Demonstration

Practise a recall set with one exact, one close, and one wrong answer. Verify the check shows the expected answer and why it was marked incorrect.