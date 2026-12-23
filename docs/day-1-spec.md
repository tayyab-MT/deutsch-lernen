# Deutsch — Day 1 pilot

Local specification · M0 review · [Milestones and acceptance checks](roadmap.md)

## Problem Statement

The learner needs German for daily life and software interviews. One-at-a-time corrections interrupt practice, unrelated errors obscure the lesson and calendar deadlines make breaks costly. Tutoring must stay within the existing Plus allowance.

## Solution

Teach *Sich vorstellen* through a connected study day. The learner reads and hears introductions, practises pronouns, sein, haben and word order, then writes a message and introduces themselves to an interviewer. Save progress between sessions. Include the optional 45-minute diagnostic within the 300-minute plan, redistributing time with learner approval.

## User Stories

1. As a learner, I want to start locally so that I can study without managing servers.
2. As a learner, I want to adjust text and panels so that long sessions remain comfortable.
3. As a learner, I want to pause the diagnostic so that interruptions cost no work.
4. As a learner, I want to skip familiar material so that I can concentrate on gaps.
5. As a learner, I want a suggested plan I can edit so that I control my study time.
6. As a learner, I want to resume a draft after a week so that I can take breaks without penalties.
7. As a learner, I want English explanations and translated examples so that grammar terms are clear.
8. As a learner, I want grouped questions so that corrections do not interrupt every answer.
9. As a learner, I want feedback on the target skill so that unrelated errors do not distort my score.
10. As a learner, I want to retry selected mistakes so that I can compare attempts.
11. As a learner, I want hints recorded separately so that mastery reflects independent performance.
12. As a learner, I want to ask the tutor about my answer so that I can resolve ambiguity in context.
13. As a learner, I want saved pending answers so that I can keep studying when tutoring is unavailable.
14. As a learner, I want to recognise and produce professional vocabulary so that I can describe my education.
15. As a learner, I want to look up words beside a passage so that I can keep reading.
16. As a learner, I want replay and transcripts so that I can practise difficult introductions.
17. As a learner, I want to revise a written introduction so that I can improve it using feedback.
18. As a learner, I want to speak without interruptions so that I can rehearse interview responses.
19. As a learner, I want reviews tied to study days so that breaks create no backlog.
20. As a learner, I want to see the evidence behind readiness estimates so that I know what to practise.
21. As a learner, I want recoverable backups so that I can move computers without losing progress.

## Implementation Decisions

Use the [approved stack and behaviour](product-decisions.md). The browser displays lessons and submits actions to a loopback Node server. The server validates sessions, keeps credentials out of the browser and owns storage and tutor requests. Keep learning rules independent of React so that grading and scheduling can be exercised without rendering screens.

Give content stable identifiers and revisions so edits preserve earlier attempts. Keep draft saves separate from submitted attempts. Record the objective, help used, answer, feedback and content revision for each attempt. Save related changes together so a retry after interruption cannot double-count progress. Persist neither lesson scroll nor playback position.

Keep core content available locally. Send only relevant context on explicit tutoring or grading actions. Preserve unanswered feedback requests for learner-initiated retry. Never switch models or spend credits. Keep personal data and backups outside version control.

## Testing Decisions

Use two primary ways to verify behaviour.

- Run Playwright against the launched app with disposable learner data. Cover keyboard use, start, resume, submission, feedback, manual advancement, backup restoration and quota interruptions. Verify visible outcomes across restarts. Do not capture private links or credentials.
- Use Vitest for cases that would take many sessions to reproduce. Exercise scoring, alternative answers, scheduling, mastery thresholds and storage recovery through public operations. At 12 independent attempts, 10 correct falls short and 11 qualifies for proficiency. Hints do not alter the denominator. A later successful review is required for mastery.

Extend the proof of concept’s simulated provider and loopback tests. Check invalid sessions, cross-origin submissions, unavailable models, incomplete replies and quota failures. Automated tests must never consume the learner’s allowance. Verify real speech quality and live plan usage separately with the learner.

## Out of Scope

The remaining course, mobile clients, hosted sync, paid services, local tutoring models and official exam certification are outside the pilot.

## Further Notes

Resolve delayed review criteria before M6, media rights before M7 and speech feasibility before relying on M9. Record results against the roadmap. The existing live correction demonstrates one successful request only.
