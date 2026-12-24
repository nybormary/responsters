// Known problems that make a test fail or unreliable on a target, each with its ticket (like a11y-exceptions.ts).
// Such a test is skipped there with the ticket key in the reason, never re-run until green; remove the entry in the PR
// that fixes the ticket. The pattern: an entry here ({ skip, reason }) and test.skip(skip, reason) in the test. When a
// fixture is concerned: an option that turns the skip on (test.use({ … })) and testInfo.skip(skip, reason) in it.
// Examples in git history: the first, RSP-283 (CAROUSEL_BEACON); the second, RSP-183 (LANG_REDIRECT, langRedirect).
//
// No known issues right now.
export {};
