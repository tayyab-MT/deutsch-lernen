# M5 · Vocabulary and review · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Implemented.** Verification and learner-review checkpoint: [PROGRESS](../../PROGRESS.md).

## Content and UI

Use the [30-item brief](../../../content/day-1.md). Prepare a versioned JSON list in the content directory. Each entry has stable ID, headword or phrase, part of speech, sense, English meaning, German example, theme, level, one allocation category and optional inflected forms. Nouns add article and plural or an explicit no-plural marker. Verbs add present forms, past forms, auxiliary and governed cases when relevant. Model phrases as entries, not single-word guesses. Seed examples include der Beruf / die Berufe, haben and sich vorstellen. Validate required fields, unique IDs, duplicates by sense and every exercise reference.

Replace the vocabulary preview in [Plan](../../../../src/client/Plan.tsx). Include a searchable table, entry detail, recall sets and revision view. Use a shared lookup surface in grammar and later reading. Match authored token spans to sense IDs first. Permit multiple meanings when ambiguous. Never guess a translation. Support keyboard lookup and Escape to return focus.

## Study data

Keep learner state keyed by entry ID and direction. Track exposure, typed drafts, stable attempt IDs, study day introduced, last evidence, next due day and review step. Store neither content copies nor audio position. Derive library badges from facts. Exposure alone does not count as recall. A flashcard reveal cannot credit unaided production.

Use a pure due-items selector taking an explicit study day. Standard example for introduction on Day 1 gives Days 2, 4, 8 and 15. Use [M6 policies](../006-adaptation/plan.md) for exceptions once confirmed. Use fixtures beyond Day 2. Integrate changes with [study validation and recovery](../../../ARCHITECTURE.md).

## Verification

Test an inflected noun, a separable verb, a phrase, ambiguous and missing words, one assisted reveal and repeated save of an attempt. Supply a fixture for listening recognition. When a real clip is absent, offer a text exercise and reserve the audio claim for M7.

## Implementation map

- Vocabulary and Revision — start with [workspace navigation](../../../../src/client/main.tsx) and [section routing](../../../../src/client/Plan.tsx). Suggested UI units — Vocabulary, Revision, WordLookup. Reuse the quiz flow for typed answers. Preserve the new vocabulary lookup and existing grammar-term search as distinct operations.
- In [shared rules](../../../../src/shared/) define lexicon entries, recall attempts, due selector. Reuse existing identifiers. Follow the [state contract](../../../ARCHITECTURE.md) for anything persisted. Preserve prior previews and drafts on upgrade.
- Add focused rule checks and a Playwright journey in [tests](../../../../tests/). Include noun lookup after an inflected token, assisted reveal, review on Day 2. Update test discovery and verify the checks appear.

## Demonstration

Practise a noun, reveal a phrase, write an answer, reopen and compare recognition with production. Manually advance and review the due item. Browse the original lesson without resetting its schedule.
