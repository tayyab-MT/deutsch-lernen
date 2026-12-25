# Writing-task grading criteria — current vs. Goethe-aligned

## Current state (in app)

Vocabulary recall answers are marked **Correct** / **Review** / **Assisted** / **Independent**. The `Recall` record stores only:

- `correct: boolean`
- `assisted: boolean`

There is no visible per-item reason for a "wrong" mark; explanations live in the details panel (`Previous answers`). Scoring is binary only.

## What Goethe uses for writing tasks

Goethe's official written assessment grades **task fulfilment, coherence, vocabulary range, and grammatical accuracy** on a 0–100 scale across four modules:

- Listening / Reading items are right-or-wrong against an answer key — exact word/phrase match matters; no fuzzy synonym matching.
- Writing items are scored per criterion (task completion, vocabulary quality, grammar), giving partial credit.
- Feedback is detailed examiner comments, not just "correct"/"incorrect".

## Gap

The app mirrors Goethe's exact-match strictness for recall but lacks the criteria-based scoring and detailed examiner-style feedback that Goethe uses for writing.

## Future milestone

A later milestone will add criteria-based writing scoring (task fulfilment, vocabulary range, grammar, coherence) with transparent per-item feedback. It is deliberately out of scope for M11.1.

## How to complete when you get to it

- Read [to-spec](skills/to-spec/SKILL.md) to turn the conversation into a spec.
- Use [docs/ROADMAP.md] row M11 → M11.1 as the template for adding a new milestone.
- Follow the plan in `specs/011.1-vocabulary-feedback/plan.md` as a model for the structure.

## Files referenced

- `specs/011.1-vocabulary-feedback/spec.md`
- `specs/011.1-vocabulary-feedback/plan.md`
- `specs/011.1-vocabulary-feedback/tasks.md`
- Root: `WRITING-CRITERIA.md` (this file)

---

*This file is a planning note only; no code changes have been made yet.*
