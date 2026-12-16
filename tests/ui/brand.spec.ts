// Brand in the browser (RSP-239): site icons and link previews in every page's head, the logo (Masik the guinea pig and
// the word in one colour; Masik's outline visible in both themes), and the home h1's second line in the mark colour:
// grass, fir green in December by the visitor's date.
// testomat.io: Home › Brand: logo, icons and link previews (RSP-239); the app's head in Language › Language URLs.
import { test, expect, TAG, ORIGIN, LANGS, textsFor, resolveColor, cssColor, contrastRatio } from '../fixtures';

const PAGE_TYPES = (lang: string) => [
  ['home', `/${lang}/`],
  ['HTTP rubric', `/${lang}/http/`],
  ['HTTP card', `/${lang}/http/502/`],
  ['advent wall', `/${lang}/git/`],
  ['git card', `/${lang}/git/init/`],
  ["What's new", `/${lang}/news/`],
  ['Lab', `/${lang}/lab/`],
  ['Playground', `/${lang}/sandbox/`], // RSP-26
  ['curl carousel', `/${lang}/sandbox/curl/`],
];

test(
  'Every page type links the site icons and has link preview tags from its own head @T07fb56c6',
  { tag: [TAG.home] },
  async ({ page, head, lang }) => {
    for (const [name, url] of PAGE_TYPES(lang)) {
      await test.step(`${name} ${url}`, async () => {
        await page.goto(url);
        // icons: the tab (ico, SVG, PNG 48/96 for search results) and the home screen
        await expect(head.iconIco).toHaveCount(1);
        await expect(head.iconSvg).toHaveCount(1);
        await expect(head.iconPng(48)).toHaveCount(1);
        await expect(head.iconPng(96)).toHaveCount(1);
        await expect(head.appleTouchIcon).toHaveCount(1);
        // previews: from the page's own title, description and canonical; one picture, absolute and versioned
        await expect(head.og('og:title')).toHaveAttribute('content', await page.title());
        await expect(head.og('og:url')).toHaveAttribute('content', (await head.canonical.getAttribute('href'))!);
        const description = await head.meta('description').getAttribute('content');
        if (description) await expect(head.og('og:description')).toHaveAttribute('content', description);
        await expect(head.og('og:image')).toHaveAttribute(
          'content',
          new RegExp(`^${ORIGIN}/img/brand/og\\.png\\?v=[0-9a-f]+$`),
        );
        await expect(head.meta('twitter:card')).toHaveAttribute('content', 'summary_large_image');
        // the rest of the preview: a website called Mnemozoo, and the picture's size and text (Copilot on PR #79)
        await expect(head.og('og:type')).toHaveAttribute('content', 'website');
        await expect(head.og('og:site_name')).toHaveAttribute('content', 'Mnemozoo');
        await expect(head.og('og:image:width')).toHaveAttribute('content', '1200');
        await expect(head.og('og:image:height')).toHaveAttribute('content', '630');
        await expect(head.og('og:image:alt')).toHaveAttribute('content', 'Mnemozoo');
        // the brand in the title is Mnemozoo; "Responsters" stays only the HTTP enclosure's name on the page
        // the site name: first on the home page ("Mnemozoo: …"), last everywhere else ("… · Mnemozoo")
        if (name === 'home')
          expect(await page.title(), 'the home title starts with the site name').toMatch(/^Mnemozoo: \S/);
        else expect(await page.title(), 'the title ends with the site name').toMatch(/\S · Mnemozoo$/);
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
      // iOS and some crawlers ask for /apple-touch-icon.png at the root without reading the <head>: same picture
      const [root, brand] = await Promise.all(
        ['/apple-touch-icon.png', '/img/brand/apple-touch-icon.png'].map(async (f) =>
          (await page.request.get(f)).body(),
        ),
      );
      expect(root.equals(brand), 'the root apple-touch-icon is the current one').toBe(true);
    });
  },
);

test(
  'The logo is the word Mnemozoo in one colour, the site accent, with Masik the guinea pig as the "o" of "memo" @Ta081951e',
  { tag: [TAG.home] },
  async ({ homePage, site, page, lang }) => {
    await homePage.open(lang);
    await expect(site.logo).toHaveAccessibleName('Mnemozoo');
    await expect(site.logo).toHaveText('Mnemozoo');
    const accent = await resolveColor(page, '--accent');
    expect(new Set(await site.logoTextColours()), 'every part of the word has the accent colour').toEqual(
      new Set([accent]),
    );
    // Masik in place of the "o" of "memo": decoration (the hidden "o" keeps the name), drawn, not a blank box
    await expect(site.logoMark).toHaveAttribute('aria-hidden', 'true');
    const [m, w] = await Promise.all([site.logoMark.boundingBox(), site.logoWord.boundingBox()]);
    expect(m!.width, 'Masik is visible').toBeGreaterThan(14);
    expect(m!.x, 'Masik stands inside the word, after "Mnem"').toBeGreaterThan(w!.x + w!.width / 4);
    expect(m!.x + m!.width, 'Masik stands inside the word, before "zoo"').toBeLessThan(w!.x + (w!.width * 3) / 4);
  },
);

for (const [scheme, id] of [
  ['light', 'Tb2cca716'],
  ['dark', 'Tcde2561e'],
] as const)
  test(
    `Masik's outline stands out against the ${scheme} page @${id}`,
    { tag: [TAG.home] },
    async ({ homePage, site, page, lang }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await homePage.open(lang);
      const [line, bg] = await Promise.all([resolveColor(page, '--masik-line'), resolveColor(page, '--bg')]);
      await expect(site.logoMarkOutline, 'the outline takes --masik-line').toHaveCSS('stroke', line);
      // WCAG contrast of the outline against the page: a non-text graphic needs 3:1
      expect(contrastRatio(line, bg), `outline ${line} on ${bg}`).toBeGreaterThanOrEqual(3);
    },
  );

for (const [when, date, token, id] of [
  ['in November', '2026-11-20T12:00:00', '#247b49', 'T791046cb'],
  ['in December', '2026-12-10T12:00:00', '#1f4a2c', 'Tda3fcecb'],
] as const)
  test(
    `Home h1: the second sentence on its own line in the mark colour (grass; fir in December), ${when} @${id}`,
    { tag: [TAG.home] },
    async ({ homePage, page, lang, texts }) => {
      await page.emulateMedia({ colorScheme: 'light' });
      await page.clock.setFixedTime(new Date(date));
      await homePage.open(lang);
      await expect(homePage.h1Line2).toHaveText(texts.home.h1Line2);
      await expect(homePage.h1).toContainText(texts.home.h1);
      await expect(homePage.h1Line2).toHaveCSS('display', 'block');
      await expect(homePage.h1Line2).toHaveCSS('color', await cssColor(page, token));
    },
  );

test(
  "The app's head follows a language change: title, description, address and link preview in the new language @T9f58d294",
  { tag: [TAG.language] },
  async ({ app, langMenu, head, lang }) => {
    await app.open();
    const other = LANGS.find((l) => l !== lang)!;
    await langMenu.pick(other);
    const t = await textsFor(other);
    await expect(app.page).toHaveTitle(t.ui.appTitle);
    await expect(head.og('og:title')).toHaveAttribute('content', t.ui.appTitle);
    await expect(head.og('og:description')).toHaveAttribute('content', t.ui.tag);
    await expect(head.og('og:url')).toHaveAttribute('content', `${ORIGIN}/${other}/http/`);
    await expect(head.canonical).toHaveAttribute('href', `${ORIGIN}/${other}/http/`);
  },
);
