// Brand in the browser (RSP-239): site icons and link previews in every page's head, the logo (Masik the guinea pig and
// the word in one colour; Masik's outline visible in both themes), and the home h1's second line in the mark colour:
// grass, fir green in December by the visitor's date.
// testomat.io cases: to be created after Maryna's words; the tests run without an id until then.
import { test, expect, TAG, ORIGIN, LANGS, textsFor, resolveColor } from '../fixtures';

const PAGE_TYPES = (lang: string) => [
  ['home', `/${lang}/`],
  ['HTTP rubric', `/${lang}/http/`],
  ['HTTP card', `/${lang}/http/502/`],
  ['advent wall', `/${lang}/git/`],
  ['git card', `/${lang}/git/init/`],
  ["What's new", `/${lang}/news/`],
  ['Lab', `/${lang}/lab/`],
];

test(
  'Every page type links the site icons and has link preview tags from its own head',
  { tag: [TAG.home] },
  async ({ page, lang }) => {
    for (const [name, url] of PAGE_TYPES(lang)) {
      await test.step(`${name} ${url}`, async () => {
        await page.goto(url);
        const head = page.locator('head');
        // icons: the tab (ico, SVG, PNG 48/96 for search results) and the home screen
        await expect(head.locator('link[rel="icon"][href="/favicon.ico"]')).toHaveCount(1);
        await expect(
          head.locator('link[rel="icon"][type="image/svg+xml"][href^="/img/brand/favicon.svg?v="]'),
        ).toHaveCount(1);
        await expect(head.locator('link[rel="icon"][sizes="48x48"][href^="/img/brand/favicon-48.png?v="]')).toHaveCount(
          1,
        );
        await expect(head.locator('link[rel="icon"][sizes="96x96"][href^="/img/brand/favicon-96.png?v="]')).toHaveCount(
          1,
        );
        await expect(
          head.locator('link[rel="apple-touch-icon"][href^="/img/brand/apple-touch-icon.png?v="]'),
        ).toHaveCount(1);
        // previews: from the page's own title, description and canonical; one picture, absolute and versioned
        const meta = (p: string) => head.locator(`meta[property="${p}"]`);
        await expect(meta('og:title')).toHaveAttribute('content', await page.title());
        await expect(meta('og:url')).toHaveAttribute(
          'content',
          (await head.locator('link[rel="canonical"]').getAttribute('href'))!,
        );
        const description = await head.locator('meta[name="description"]').getAttribute('content');
        if (description) await expect(meta('og:description')).toHaveAttribute('content', description);
        await expect(meta('og:image')).toHaveAttribute(
          'content',
          new RegExp(`^${ORIGIN}/img/brand/og\\.png\\?v=[0-9a-f]+$`),
        );
        await expect(head.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
        // the rest of the preview: a website called Mnemozoo, and the picture's size and text (Copilot on PR #79)
        await expect(meta('og:type')).toHaveAttribute('content', 'website');
        await expect(meta('og:site_name')).toHaveAttribute('content', 'Mnemozoo');
        await expect(meta('og:image:width')).toHaveAttribute('content', '1200');
        await expect(meta('og:image:height')).toHaveAttribute('content', '630');
        await expect(meta('og:image:alt')).toHaveAttribute('content', 'Mnemozoo');
        // the brand in the title is Mnemozoo; "Responsters" stays only the HTTP enclosure's name on the page
        expect(await page.title(), 'the title ends with the site name').toMatch(/ · Mnemozoo$|^Mnemozoo/);
        expect(await page.title(), 'no old brand in the title').not.toContain('Responsters');
      });
    }
    await test.step('the icon and preview files are served', async () => {
      for (const f of [
        '/favicon.ico',
        '/img/brand/favicon.svg',
        '/img/brand/favicon-48.png',
        '/img/brand/favicon-96.png',
        '/img/brand/apple-touch-icon.png',
        '/img/brand/og.png',
      ])
        expect((await page.request.get(f)).status(), f).toBe(200);
    });
  },
);

test(
  'The logo is the word Mnemozoo in one colour, the site accent, with Masik the guinea pig as the "o" of "memo"',
  { tag: [TAG.home] },
  async ({ homePage, page, lang }) => {
    await homePage.open(lang);
    const logo = page.getByTestId('site-logo');
    await expect(logo).toHaveAccessibleName('Mnemozoo');
    await expect(logo).toHaveText('Mnemozoo');
    const accent = await resolveColor(page, '--accent');
    const colours = await logo.evaluate((a) =>
      [a, ...a.querySelectorAll(':not(svg, svg *)')].map((e) => getComputedStyle(e).color),
    );
    expect(new Set(colours), 'every part of the word has the accent colour').toEqual(new Set([accent]));
    // Masik in place of the "o" of "memo": decoration (the hidden "o" keeps the name), drawn, not a blank box
    const mark = logo.getByTestId('logo-mark');
    await expect(mark).toHaveAttribute('aria-hidden', 'true');
    const [m, w] = await Promise.all([mark.boundingBox(), logo.locator('.logo-word').boundingBox()]);
    expect(m!.width, 'Masik is visible').toBeGreaterThan(14);
    expect(m!.x, 'Masik stands inside the word, after "Mnem"').toBeGreaterThan(w!.x + w!.width / 4);
    expect(m!.x + m!.width, 'Masik stands inside the word, before "zoo"').toBeLessThan(w!.x + (w!.width * 3) / 4);
  },
);

for (const scheme of ['light', 'dark'] as const)
  test(
    `Masik's outline stands out against the ${scheme} page`,
    { tag: [TAG.home] },
    async ({ homePage, page, lang }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await homePage.open(lang);
      const [line, bg] = await Promise.all([resolveColor(page, '--masik-line'), resolveColor(page, '--bg')]);
      const outline = await page
        .getByTestId('logo-mark')
        .evaluate((s) => getComputedStyle(s.querySelector('use[stroke]')!).stroke);
      expect(outline, 'the outline takes --masik-line').toBe(line);
      // WCAG contrast of the outline against the page: a non-text graphic needs 3:1
      const ratio = await page.evaluate(
        ([a, b]) => {
          const lum = (c: string) => {
            const [r, g, bl] = c
              .match(/\d+/g)!
              .slice(0, 3)
              .map((v) => {
                const x = Number(v) / 255;
                return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
              });
            return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
          };
          const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
          return (hi + 0.05) / (lo + 0.05);
        },
        [line, bg],
      );
      expect(ratio, `outline ${line} on ${bg}`).toBeGreaterThanOrEqual(3);
    },
  );

for (const [when, date, token] of [
  ['in November', '2026-11-20T12:00:00', '#247b49'],
  ['in December', '2026-12-10T12:00:00', '#1f4a2c'],
] as const)
  test(
    `Home h1: the second sentence on its own line in the mark colour (grass; fir in December), ${when}`,
    { tag: [TAG.home] },
    async ({ homePage, page, lang, texts }) => {
      await page.emulateMedia({ colorScheme: 'light' });
      await page.clock.setFixedTime(new Date(date));
      await homePage.open(lang);
      const line2 = page.getByTestId('home-h1-2');
      await expect(line2).toHaveText(texts.home.h1Line2);
      await expect(homePage.h1).toContainText(texts.home.h1);
      await expect(line2).toHaveCSS('display', 'block');
      const want = await page.evaluate((hex) => {
        const i = document.createElement('i');
        i.style.color = hex;
        document.body.append(i);
        const c = getComputedStyle(i).color;
        i.remove();
        return c;
      }, token);
      await expect(line2).toHaveCSS('color', want);
    },
  );

test(
  "The app's head follows a language change: title, description, address and link preview in the new language",
  { tag: [TAG.language] },
  async ({ app, langMenu, lang }) => {
    await app.open();
    const other = LANGS.find((l) => l !== lang)!;
    await langMenu.pick(other);
    const t = await textsFor(other);
    const page = app.page;
    const meta = (p: string) => page.locator(`head meta[property="${p}"]`);
    await expect(page).toHaveTitle(t.ui.appTitle);
    await expect(meta('og:title')).toHaveAttribute('content', t.ui.appTitle);
    await expect(meta('og:description')).toHaveAttribute('content', t.ui.tag);
    await expect(meta('og:url')).toHaveAttribute('content', `${ORIGIN}/${other}/http/`);
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', `${ORIGIN}/${other}/http/`);
  },
);
