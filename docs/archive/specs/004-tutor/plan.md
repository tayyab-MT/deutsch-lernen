# M4 · Contextual tutor · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**M4.** Live verification belongs to the account owner. See the [current checkpoint](../../PROGRESS.md).

## Starting points

Read [ADR 0002](../../../adr/0002-openrouter-integration.md), [experiment](../../../../poc/README.md), [adapter](../../../../poc/plan.mjs), [provider tests](../../../../poc/test.mjs), [sign-in tests](../../../../poc/auth.test.mjs) and [local HTTP tests](../../../../poc/local.test.mjs). Recheck [local integration](https://developers.openai.com/siwc/token-sharing-open-source/), [models and inference](https://developers.openai.com/siwc/token-sharing-open-source/models-and-inference) and [usage controls](https://help.openai.com/en/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites) before live use.

The experiment runs its own server, sends a fixed sample and permits one check per sign-in. Keep it runnable. Reuse its tested protocol behaviour behind a typed server adapter. Do not start a second listener inside Deutsch or reuse the sample prompt for learner data.

## Proposed local contract

| Operation | Inputs and outputs | Rule |
| --- | --- | --- |
| GET /tutor/status | Connection, eligibility, guard state and safe counters | No tokens, identifiers or outbound requests |
| POST /tutor/connect and GET /auth/callback | Browser redirect and one-use return to clean workspace | Same-origin initiation, state, PKCE, nonce, issuer, key, audience, expiry, consent and installation checks. Preserve form Origin and private redirect policy. |
| POST /tutor/confirm | Owner assertion for this session | Display Usage link, configured limit recommendation and inability to verify billing. Reset on disconnect or expiry. |
| POST /tutor/ask | Request ID, intent, exercise and attempt reference, learner question | One busy operation per session. Return request ID, target reference and plain-text answer or a typed failure. |
| POST /tutor/disconnect | No provider secret from browser | Invalidate outstanding requests, clear memory and return disconnected. |

Use [the existing server](../../../../src/server/app.ts) for session and origin controls. A page using native sign-in forms must keep the Origin on local posts. Cover this in a real browser because the current server defaults to no-referrer. Do not weaken the origin check. Keep the provider token and pending sign-in state server-side in memory. Keep installation metadata private, separate from the learner snapshot. Never change sign-in settings for the owner. Preserve the active section across consent using an in-memory panel with a separate sign-in window or a one-use local return marker. Flush drafts before redirect.

## Request lifecycle

1. Add a Tutor component at the [workspace panel](../../../../src/client/main.tsx) and an explicit action on [submitted grammar answers](../../../../src/client/Grammar.tsx). Send a submitted answer reference or a typed question. Build an allowlist from the selected objective, exercise text, answer and short relevant context. Treat learner text as data. Exclude notes, unrelated drafts, credentials and full history.
2. Persist pending work before sending. Store only task intent, learner-authored text or attempt reference, stable submission ID and state. Follow [state compatibility rules](../../../ARCHITECTURE.md). On restart an interrupted request becomes awaiting learner action. No queue drains on reconnect. Allow dismissing a pending request without deleting the exercise answer.
3. Check the exact catalog entry and request the effort defined in [shared configuration](../../../../src/shared/config.ts). Keep provider storage disabled as in the experiment. No caller-supplied model or endpoint. Require completed status, nonempty output and validated model identity under the experiment’s rules. Render plain text. Reject unknown, incomplete or malformed results.
4. Related requests may share a signed-in session only when permitted. Assign a fresh ID to an intentional new request, reject duplicate IDs and do not replay uncertain submissions. Abort or discard on disconnect, edit, restore or changed identity. Keep explanations in memory. M6 consumes local evidence only unless a future decision defines adjudication.
5. Map denial, sign-in required, unconfirmed spending, missing model, busy, quota, network and invalid response to distinct safe messages. No raw provider errors. On quota show the learner’s pending item and independent path. A transient failure never becomes an incorrect answer.

## Proposed module boundaries

- Client — keep the shell in [main](../../../../src/client/main.tsx), move panel behaviour into a dedicated Tutor component and pass a typed active-question reference from Grammar. Keep question entry accessible with keyboard-only navigation. Display connection, busy, pending and error states separately.
- Shared — define a closed set of request intents, result categories and pending-item shapes. Version the new durable fields and test older exports against [study validation](../../../../src/shared/study.ts).
- Server — attach tutor routes at [app](../../../../src/server/app.ts) behind the existing guards. Use a single session owner and an injectable provider transport. Keep provider code out of the browser bundle. Persist pending work through the existing study version protocol, never in two independent stores.
- Tests — extend local HTTP denial cases, add mocked provider outcomes and a browser test for panel interaction, queued work and disconnect. Include the new files in the actual test commands.

## Tests

Inject a fake provider into a disposable launched app. Verify headers, sign-in redirects without logging their values, minimal request bodies, cancellation, one outbound call per intentional submission and zero on guard failures. Simulate a delayed reply, edit and restore, then deliver it. Assert no stale UI change. Test both a fresh workspace and an M3 export.

## Demonstration

Use a synthetic missed answer. Ask why, review the correction, simulate a quota limit and finish another set independently. Reopen to show a pending answer and no new provider call. Demonstrate disconnect. Record simulated and live evidence separately.

## Owner check for M4-T08

1. Run [Start-Deutsch.cmd](../../../../Start-Deutsch.cmd). In Grammar, try a deliberately wrong first answer and finish the set. Select **Review with tutor** beside the missed attempt.
2. Select **Connect OpenRouter**. Authorise OpenRouter access in the new tab and return to Deutsch. This installation is separate from the experiment. Check the correct app in [Usage](https://chatgpt.com/settings/usage). Disable app credit use and automatic purchases. Set the app limit to the percentage shown in Tutor. Stop if you cannot verify the credit block.
3. Confirm in Deutsch. This checks the catalog. Only when ready, select **Send review** once. Check whether the explanation addresses that answer and the local mark stays unchanged. Check Usage again. A rounded 0% cannot establish exact consumption. Do not retry an uncertain submission automatically.
4. **Disconnect OpenRouter** ends this app session and clears feedback. It leaves local learning data, the installation record and your browser login intact. Report only the outcome, explanation quality and any usage change. Omit private links and account details.
