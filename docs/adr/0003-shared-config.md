# Shared public configuration

Accepted. A tutor model change previously required coordinated changes across the provider, labels and instructions.

Both Node launchers and the browser import [one TypeScript module](../../src/shared/config.ts). It derives labels and validates settings on import. The server checks the account catalog separately. The usage percentage is advice. Only the owner can apply it in OpenRouter.

The browser can read every value. Keep credentials, account identifiers and installation records outside this module. Keep database paths, backup format IDs and launcher filenames stable across display name changes.

Restart both affected processes after editing. Review independent request and UI expectations when intentionally changing the approved defaults. Those checks should catch accidental changes even when all consumers agree.

## Current application

Shared configuration now supplies a usage link without a percentage. Connection status cannot verify spending controls. Only the owner can confirm them.
