// One more try after a connection-level error on a deploy preview (RSP-204). For fixtures only (a fetch, the opening of
// a helper page), never for an assertion or an HTTP status.
import { test } from '@playwright/test';
import { resolveTarget } from '../targets';

/**
 * Node's names (route.fetch) and Chrome's (page.goto). ETIMEDOUT was added after PR #55 (job 134079285751): the preview
 * stopped answering on /data/http/classes.js; Chrome's names after PR #86 (job 158897204074); Playwright's own timeout
 * of a request after the same PR (job 158901656849): the preview left one unanswered until the test ran out of time.
 */
const CONNECTION_ERROR =
  /ECONNRESET|ECONNREFUSED|ECONNABORTED|ETIMEDOUT|socket hang up|route\.fetch: .*(Timeout|timed out)|net::ERR_CONNECTION_(RESET|REFUSED|ABORTED|CLOSED|TIMED_OUT)/;

/**
 * Only deploy previews get that try: the link between the GitHub runner and a Netlify preview is the known weak spot.
 * On production a connection error is a real signal (visitors can't reach the site either), so it fails at once.
 */
const RETRY_CONNECTION = resolveTarget(process.env).name === 'preview';

/**
 * Runs `action` for `path`; on a preview, after a connection-level error runs it once more and records it, so a reset is
 * handled visibly: an annotation in the report and a line in the run log. Any other error fails as before.
 */
export async function onceMoreOnReset<T>(path: string, action: () => Promise<T>): Promise<T> {
  try {
    return await action();
  } catch (e) {
    const message = (e instanceof Error ? e.message : String(e)).split('\n')[0];
    if (!RETRY_CONNECTION || !CONNECTION_ERROR.test(message)) throw e;
    const description = `${path}: ${message}; tried once more`;
    test.info().annotations.push({ type: 'connection retry (RSP-204)', description });
    console.warn(`connection retry (RSP-204) ${description}`);
    return action();
  }
}
