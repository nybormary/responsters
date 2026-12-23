// Known problems that make a test fail or unreliable on a target, each with its ticket (like a11y-exceptions.ts).
// Such a test is skipped there with the ticket key in the reason, never re-run until green; remove the entry in the PR
// that fixes the ticket. The pattern: an entry here ({ skip, reason }) and test.skip(skip, reason) in the test. When a
// fixture is concerned: an option that turns the skip on (test.use({ … })) and testInfo.skip(skip, reason) in it.
// Example of the second in git history: RSP-183 (LANG_REDIRECT, langRedirect), fixed 2026-11-11.
import { PRODUCTION_HOST } from './pages/analytics-beacon';

/** The curl carousel request test allows only our own host, but mnemozoo.com also asks for the analytics beacon. */
export const CAROUSEL_BEACON = {
  skip: (baseURL?: string) => !!baseURL && new URL(baseURL).hostname === PRODUCTION_HOST,
  reason: 'RSP-283: the test does not expect the Cloudflare beacon, which exists only on production',
};
