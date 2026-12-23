// The Cloudflare Web Analytics beacon on a page (RSP-175): the loader the build puts in every page a visitor stays on,
// and the beacon tag it adds on mnemozoo.com. Requests to the beacon are always blocked in tests (../analytics.ts).
import {
  type APIResponse,
  type Browser,
  type BrowserContext,
  type Page,
  type Route,
  type ViewportSize,
} from '@playwright/test';
import { ANALYTICS_HOSTS, blockAnalytics } from '../analytics';
import { onceMoreOnReset } from '../connection-retry';

/** The production domain: the only host the loader adds the beacon on. */
export const PRODUCTION_HOST = 'mnemozoo.com';

/**
 * Resource types the beacon checks don't need on the mnemozoo.com copy of a page. They are not fetched, so far fewer
 * requests go through the Node proxy below and can meet a connection reset (RSP-204: 115 requests per test run → 55).
 */
const NOT_NEEDED = new Set(['image', 'font', 'stylesheet', 'media']);

/** How long one request may stay unanswered: two tries fit into the test's 30 s. */
const FETCH_TIMEOUT = 8_000;

/** Fetches `url` for a routed request; a connection-level error on a preview gets one more try (connection-retry.ts). */
const fetchOnceMore = (route: Route, url: string): Promise<APIResponse> =>
  onceMoreOnReset(new URL(url).pathname, () => route.fetch({ url, maxRedirects: 0, timeout: FETCH_TIMEOUT }));

/** A beacon tag the loader added: its script address and its data-cf-beacon settings. */
export type BeaconTag = { src: string; settings: string | null };

/** Requests of a page to the analytics hosts, each with its error ('' while not failed). */
export class BeaconRequests {
  readonly urls: string[] = [];
  readonly errors: string[] = [];

  constructor(page: Page) {
    const isBeacon = (url: string) => ANALYTICS_HOSTS.some((h) => new URL(url).host.endsWith(h));
    page.on('request', (r) => isBeacon(r.url()) && this.urls.push(r.url()));
    page.on('requestfailed', (r) => isBeacon(r.url()) && this.errors.push(r.failure()?.errorText ?? ''));
    page.on('requestfinished', (r) => isBeacon(r.url()) && this.errors.push('finished: reached the network'));
  }
}

export class AnalyticsBeacon {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** How many beacon loaders the page's HTML has (the build puts exactly one in a page a visitor stays on). */
  async loaders(): Promise<number> {
    return this.page.locator('script[data-analytics="cloudflare"]').count();
  }

  /** The beacon tags in the page (the loader adds one on mnemozoo.com only). */
  async beacons(): Promise<BeaconTag[]> {
    return this.page.$$eval('script[data-cf-beacon]', (tags) =>
      tags.map((t) => ({ src: (t as HTMLScriptElement).src, settings: t.getAttribute('data-cf-beacon') })),
    );
  }

  /** Cookie names of the page's browser context, without the site's own saved language (nf_lang, RSP-138). */
  static async foreignCookies(context: BrowserContext): Promise<string[]> {
    return (await context.cookies()).map((c) => c.name).filter((n) => n !== 'nf_lang');
  }

  /**
   * A fresh page where https://mnemozoo.com/… is answered with the same path from `baseURL`, so the loader sees
   * the production domain while production itself is never asked (on a production run `baseURL` is production).
   * Requests to the beacon are blocked, as on every test page; images, fonts and styles are not fetched (NOT_NEEDED),
   * and a connection reset gets one visible retry (fetchOnceMore). Close its context when done.
   */
  static async asProduction(
    browser: Browser,
    baseURL: string,
    viewport: ViewportSize | null,
  ): Promise<{ page: Page; beacon: AnalyticsBeacon; requests: BeaconRequests; context: BrowserContext }> {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    await blockAnalytics(page);
    const origin = new URL(baseURL).origin;
    await page.route(`https://${PRODUCTION_HOST}/**`, async (route) => {
      if (NOT_NEEDED.has(route.request().resourceType())) return route.abort('blockedbyclient');
      const u = new URL(route.request().url());
      await route.fulfill({ response: await fetchOnceMore(route, `${origin}${u.pathname}${u.search}`) });
    });
    return { page, beacon: new AnalyticsBeacon(page), requests: new BeaconRequests(page), context };
  }

  /**
   * Closes the mnemozoo.com copy from asProduction. Routes still in flight are dropped first, so a request the page
   * started late doesn't fail the test with "route.fetch: Test ended" (RSP-222).
   */
  static async closeProduction(prod: { page: Page; context: BrowserContext }): Promise<void> {
    await prod.page.unrouteAll({ behavior: 'ignoreErrors' });
    await prod.context.close();
  }
}
