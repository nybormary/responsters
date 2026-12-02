// Breadcrumbs (RSP-234, Maryna chose variant A without a frame on 2026-12-02): one path from Home on every page
// below the home page, links on every level but the last, the last one marked as the current page. The app's crumbs
// follow a language change without a reload. The eye sees 24px from the header to the crumbs and from the crumbs to
// the page (AC5, measured as in RSP-220).
// testomat.io cases: to be created after Maryna's words; the tests run without an id until then.
import { test, expect, TAG, crumbsGaps, textsFor, LANGS, type Lang, type Texts } from '../fixtures';

type Level = { name: string | RegExp; href?: string };

/** Every page type below the home page, with the path its breadcrumbs show after «Home». */
const PATHS = (lang: Lang, t: Texts): [string, string, Level[]][] => [
  ['HTTP rubric (the app)', `/${lang}/http/`, [{ name: t.home.httpName }]],
  [
    'HTTP card',
    `/${lang}/http/502/`,
    [{ name: t.home.httpName, href: `/${lang}/http/#collection` }, { name: /^502 \S/ }],
  ],
  ['advent wall', `/${lang}/git/`, [{ name: t.site.git }]],
  ['git card', `/${lang}/git/init/`, [{ name: t.site.git, href: `/${lang}/git/` }, { name: /\S/ }]],
  ["What's new", `/${lang}/news/`, [{ name: t.news.h1 }]],
  ['Lab', `/${lang}/lab/`, [{ name: t.lab.name }]],
  [
    'Lab › Geometry',
    `/${lang}/lab/geometry/`,
    [{ name: t.lab.name, href: `/${lang}/lab/` }, { name: t.lab.geometry.name }],
  ],
  [
    'Lab › Geometry › In circles',
    `/${lang}/lab/geometry/circles/`,
    [
      { name: t.lab.name, href: `/${lang}/lab/` },
      { name: t.lab.geometry.name, href: `/${lang}/lab/geometry/` },
      { name: t.lab.circles.crumb },
    ],
  ],
];

/** The eye's 24px (RSP-220 AC5) and the rounding of line boxes and font metrics; a wrong margin is off by 4px or more. */
const EYE = 24;
const SLACK = 1.5;

test(
  'Every page below the home page shows its path from Home, links on every level but the current page',
  { tag: [TAG.navigation] },
  async ({ page, lang, texts: t }) => {
    for (const [name, url, path] of PATHS(lang, t)) {
      await test.step(`${name} ${url}`, async () => {
        await page.goto(url);
        const nav = page.getByRole('navigation', { name: t.site.crumbs });
        await expect(nav).toHaveCount(1);
        const items = nav.getByRole('listitem');
        const levels: Level[] = [{ name: t.site.home, href: `/${lang}/` }, ...path];
        await expect(items).toHaveCount(levels.length);
        for (const [i, level] of levels.entries()) {
          const item = items.nth(i);
          await expect(item).toHaveText(level.name);
          if (level.href) {
            await expect(item.getByRole('link')).toHaveAttribute('href', level.href);
            await expect(item.locator('[aria-current]')).toHaveCount(0);
          } else {
            // the current page: plain text, not a link to itself
            await expect(item.getByRole('link')).toHaveCount(0);
            await expect(item.locator('[aria-current="page"]')).toHaveCount(1);
          }
        }
      });
    }
    await test.step('the home page has no breadcrumbs', async () => {
      await page.goto(`/${lang}/`);
      await expect(page.getByTestId('crumbs')).toHaveCount(0);
    });
  },
);

test(
  "The app's breadcrumbs switch language with the rest of the page",
  { tag: [TAG.navigation, TAG.language] },
  async ({ app, langMenu, lang }) => {
    await app.open();
    const other = LANGS.find((l) => l !== lang)!;
    await langMenu.pick(other);
    const t = await textsFor(other);
    const nav = app.page.getByRole('navigation', { name: t.site.crumbs });
    await expect(nav.getByRole('listitem')).toHaveText([t.site.home, t.home.httpName]);
    await expect(nav.getByRole('link', { name: t.site.home })).toHaveAttribute('href', `/${other}/`);
  },
);

test(
  'The eye sees 24px from the header to the breadcrumbs and from the breadcrumbs to the page',
  { tag: [TAG.navigation] },
  async ({ page, lang, texts: t }) => {
    const off: string[] = [];
    for (const [name, url] of PATHS(lang, t)) {
      await test.step(`${name} ${url}`, async () => {
        await page.goto(url);
        await page.evaluate(() => document.fonts.ready);
        for (const x of await crumbsGaps(page))
          if (Math.abs(x.gap - EYE) > SLACK) off.push(`${url}: ${x.from} → ${x.to}: ${x.gap}px`);
      });
    }
    expect(off, `gaps that are not ${EYE} ± ${SLACK}px by the eye`).toEqual([]);
  },
);
