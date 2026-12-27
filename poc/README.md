# Deutsch Practice

This standalone experiment asks for one correction of three German sentences. See [setup](../README.md) for the Day 1 application.

## Live access limitations

**The sign-in screen is historical.** The [test server](server.mjs) still expects a ChatGPT redirect. The [provider adapter](plan.mjs) now uses OpenRouter and returns no sign-in URL. The old sign-in procedure cannot verify access. The [workspace session](../src/server/session.ts) reads the [local key](../README.md#optional-openrouter-tutor) on Connect. The first explicit tutor request exercises access. Neither screen verifies spending controls.

Leave sign-in and spending confirmation to the owner. Stop if $0 access to the [configured model and effort](../src/shared/config.ts) cannot be confirmed. Never use a metered key, purchased credits, automatic upgrades, retries or substitute models. Keep independent practice available. Keep credentials server-side and exclude private links, tokens and account details from reports and screenshots.

For an authorised live review, the expected feedback corrects the first sentence to “Heute bin ich müde”, corrects “eine Termin” to “einen Termin” and accepts “Morgen arbeite ich im Büro”. The owner should review quality and usage separately. Offline results cannot establish either.

## Offline verification

In a disposable copy containing `poc/` and `src/shared/config.ts`, run `node --test poc/test.mjs poc/auth.test.mjs poc/local.test.mjs`. Use disposable data, no real credentials and simulated providers. Some tests still assume the former sign-in protocol. Report failures separately from the [application checks](../docs/VERIFICATION.md).
