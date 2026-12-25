# Writing-task grading criteria — current vs. Goethe-aligned

## Current state (in app)

The vocabulary recall UI marks each answer as **Correct** / **Review** / **Assisted** / **Independent**. The `Recall` record stores only:
- `correct: boolean`
- `assisted: boolean`

There is no visible per-item reason for a "wrong" mark; the explanation lives in the details panel (`Previous answers`). The check button's disabled state indicates missing drafts but does not tell which fields are empty.

## What Goethe uses for writing tasks

Goethe's official assessment of written exams grades **task fulfilment, coherence, vocabulary range, and grammatical accuracy** on a 0–100 scale across four modules. For the *writing* section specifically:

- Each item is right-or-wrong against an answer key.
- Points awarded depend on task completion, vocabulary quality, grammar, etc.
- No fuzzy synonym matching; exact word/phrase match matters.
- Feedback is detailed examiner comments, not just "correct"/"incorrect".

## What this milestone (M11.1) will add

A separate, future milestone (not part of M11.1) will implement **criteria-based writing scoring** (tracked in its own spec, e.g. `WRITING-GOETHE-ALIGNMENT.md`). This is deliberately out of scope for M11.1 so we keep binary recall feedback here.

For now, M11.1 focuses on improving the **vocabulary recall feedback loop**:
1. Add a pure helper `classifyRecall(entry, direction, answer)` → `'exact' | 'close' | 'wrong'`.
2. Render expected answer + why close/unmatched for incorrect items.
3. Keep `correct`/`assisted` unchanged (binary).
4. Fix lookup button visibility (L5), disabled-check-button hints (L12), and the look-up flow.

## How to complete when you get to it

- Read [to-spec](skills/to-spec/SKILL.md) for turning conversation into a spec.
- Use [docs/ROADMAP.md] row M11 → M11.1.
- Follow the plan in `specs/011.1-vocabulary-feedback/plan.md`.

## Files created by this milestone

- `specs/011.1-vocabulary-feedback/spec.md`
- `specs/011.1-vocabulary-feedback/plan.md`
- `specs/011.1-vocabulary-feedback/tasks.md`
- Root: `WRITING-CRITERIA.md` (this file)

---

*This file is a planning note only; no code changes have been made yet.*
