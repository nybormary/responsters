// One more try on a deploy preview, always recorded, never for an assertion or an HTTP status:
//   - after a connection-level error (RSP-204), for fixtures only: a fetch, the opening of a helper page;
//   - when a page the test opens doesn't finish loading (RSP-296): page.goto of the test's own page.
import { errors, test, type Page, type Request } from '@playwright/test';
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

/** How long a page may load on a preview before the second try. Usually it takes under 1 s (RSP-296). */
const PAGE_LOAD_LIMIT = 12_000;

/**
 * On a preview, page.goto of this page gets PAGE_LOAD_LIMIT; when the page isn't loaded by then, it opens once more
 * (RSP-296: one file hung, "load" never came and the test ran out of its 30 s). An annotation and a line in the run log
 * name the files that didn't finish. The second time in a row the error names them and the test fails.
 * The test gets the lost time back, so a hang on its last page isn't a timeout either.
 * On other targets page.goto stays as it is: on production a page that hangs is a real signal.
 */
export function openOnceMoreOnHang(page: Page): void {
  if (!RETRY_CONNECTION) return;
  const loading = new Set<Request>();
  page.on('request', (r) => loading.add(r));
  page.on('requestfinished', (r) => loading.delete(r));
  page.on('requestfailed', (r) => loading.delete(r));

  const goto = page.goto.bind(page);
  page.goto = async (url, options) => {
    const open = async () => {
      try {
        return await goto(url, { timeout: PAGE_LOAD_LIMIT, ...options });
      } catch (e) {
        if (!(e instanceof errors.TimeoutError)) throw e;
        const files = [...loading].map((r) => new URL(r.url()).pathname);
        e.message = `${url} not loaded, still waiting for: ${files.join(', ') || 'no file'}\n${e.message}`;
        throw e;
      }
    };
    try {
      return await open();
    } catch (e) {
      if (!(e instanceof errors.TimeoutError)) throw e;
      const description = `${e.message.split('\n')[0]}; opened once more`;
      test.info().annotations.push({ type: 'page load retry (RSP-296)', description });
      console.warn(`page load retry (RSP-296) ${description}`);
      test.info().setTimeout(test.info().timeout + PAGE_LOAD_LIMIT);
      return open();
    }
  };
}
