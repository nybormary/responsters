// Language: browser language, language menu (mouse and keyboard).
// testomat.io folder "Language", suite "Language menu and locales". Tickets: RSP-97, RSP-109.
import { test, expect, TAG, LANGS, textsFor, langName, type Lang, type App, type SiteChrome } from '../fixtures';
import { buildOn } from '../fixtures/build';

// These tests check how the language is chosen, so no random language is saved before they start.
test.use({ randomLang: false });

/** The page is shown in `lang`: the URL path /<lang>/http/ (RSP-138), <html lang> and the tab names from that language's file. */
async function expectLanguage(app: App, lang: Lang) {
  const tabs = (await textsFor(lang)).ui.tabs;
  await expect(app.page).toHaveURL(new RegExp(`/${lang}/http/`));
  await expect(app.html).toHaveAttribute('lang', lang);
  await expect(app.tab('collection')).toHaveText(tabs[0]);
  await expect(app.tab('practice')).toHaveText(tabs[1]);
  await expect(app.tab('traps')).toHaveText(tabs[2]);
}

// ── c727f8eb: Browser language picks the site language (RSP-97; RSP-216: as a hint, no redirect) ────────────────
// The language-less /http/ is the English app; the hint offers the visitor's language and leads to /<lang>/http/.
// One test per browser language, so each runs in its own fresh context with nothing saved.
const BROWSER_CASES: { locale: string; expected: Lang }[] = [
  { locale: 'pl-PL', expected: 'pl' },
  { locale: 'da-DK', expected: 'da' },
  { locale: 'et-EE', expected: 'et' },
  { locale: 'lt-LT', expected: 'lt' },
  { locale: 'uk-UA', expected: 'uk' },
  { locale: 'ru-RU', expected: 'en' }, // unsupported → no hint (English), never Ukrainian
];

/** /http/ opens the English app at its own address, and the hint offers `lang` (none for English); its button leads there. */
async function expectHintTo(app: App, site: SiteChrome, lang: Lang) {
  await app.openLanguageless('practice');
  await expect(app.html).toHaveAttribute('lang', 'en');
  await site.expectLangHint(lang, '/http/#practice');
  if (lang === 'en') return;
  await site.langHintOpen.click();
  await expectLanguage(app, lang);
}

for (const { locale, expected } of BROWSER_CASES) {
  test.describe(`browser language ${locale}`, () => {
    test.use({ locale });

    test(
      `Browser language picks the site language: ${locale} → ${expected} @Tc727f8eb`,
      { tag: [TAG.language] },
      async ({ app, site }) => {
        await expectHintTo(app, site, expected);
      },
    );
  });
}

test.describe('browser language vs. saved choice', () => {
  test.use({ locale: 'pl-PL', seed: { lang: 'da' } });

  test(
    'Browser language picks the site language: a language picked in the menu wins @Tc727f8eb',
    { tag: [TAG.language] },
    async ({ app, site }) => {
      await expectHintTo(app, site, 'da');
    },
  );
});

// ── feda8226: Language menu: 6 languages, pick switches and is kept after reload (RSP-109) ──────

test(
  'Language menu lists every language in its own language, current one checked @Tfeda8226',
  { tag: [TAG.language] },
  async ({ app, langMenu }) => {
    await app.open();
    await langMenu.open();

    await expect(langMenu.list).toBeVisible();
    await expect(langMenu.options).toHaveText(LANGS.map(langName));
    await expect(langMenu.checked).toHaveCount(1);
    await expect(langMenu.checked).toHaveText(langName('en')); // the config pins the browser to en-US
  },
);

test(
  'Language menu: picking a language switches the page and is kept after reload @Tfeda8226',
  { tag: [TAG.language, TAG.smoke] },
  async ({ app, langMenu, page }) => {
    await app.open();

    for (const lang of LANGS) {
      await test.step(`pick ${langName(lang)} (${lang})`, async () => {
        await langMenu.pick(lang);
        await expect(langMenu.list).toBeHidden();
        await expectLanguage(app, lang);
        await expect(langMenu.button).toBeFocused();
      });
    }

    await test.step('pick Polski and reload', async () => {
      await langMenu.pick('pl');
      await expectLanguage(app, 'pl');
      await page.reload();
      await expectLanguage(app, 'pl');
    });
  },
);

// The click outside: fb783e1f checks it in the app and on generated pages (RSP-207 removed the copy here).
// ── 641973be: Language menu with the keyboard (RSP-109) ─────────────────────────────────────────

test('Language menu with the keyboard @T641973be', { tag: [TAG.language] }, async ({ app, langMenu, page }) => {
  const first = LANGS[0];
  const last = LANGS[LANGS.length - 1];
  const current: Lang = 'en'; // the config pins the browser to en-US
  const next = LANGS[(LANGS.indexOf(current) + 1) % LANGS.length];

  await app.open();

  await test.step('Enter on the button opens the menu with focus on the current language', async () => {
    await langMenu.button.focus();
    await page.keyboard.press('Enter');
    await expect(langMenu.list).toBeVisible();
    await expect(langMenu.option(current)).toBeFocused();
  });

  await test.step('↓ / ↑ move and wrap around', async () => {
    await page.keyboard.press('ArrowDown');
    await expect(langMenu.option(next)).toBeFocused();
    await page.keyboard.press('ArrowUp');
    await expect(langMenu.option(current)).toBeFocused();
    await page.keyboard.press('Home');
    await page.keyboard.press('ArrowUp'); // from the first one, ↑ wraps to the last
    await expect(langMenu.option(last)).toBeFocused();
    await page.keyboard.press('ArrowDown'); // and ↓ wraps back to the first
    await expect(langMenu.option(first)).toBeFocused();
  });

  await test.step('Home / End jump to the first / last language', async () => {
    await page.keyboard.press('End');
    await expect(langMenu.option(last)).toBeFocused();
    await page.keyboard.press('Home');
    await expect(langMenu.option(first)).toBeFocused();
  });

  await test.step('Enter picks a language, closes the menu and returns focus to the button', async () => {
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    await expect(langMenu.list).toBeHidden();
    await expectLanguage(app, last);
    await expect(langMenu.button).toBeFocused();
  });

  await test.step('Escape closes the menu and returns focus to the button', async () => {
    await page.keyboard.press('Enter');
    await expect(langMenu.option(last)).toBeFocused(); // opens on the language just picked
    await page.keyboard.press('Escape');
    await expect(langMenu.list).toBeHidden();
    await expect(langMenu.button).toBeFocused();
  });

  await test.step('↓ on the button also opens the menu; Tab closes it', async () => {
    await page.keyboard.press('ArrowDown');
    await expect(langMenu.list).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(langMenu.list).toBeHidden();
  });
});

// ── 8f2e5f9c ────────────────────────────────────────────────────────────────────────────────────
// RSP-169 AC7 (WCAG 2.5.3 Label in Name): the name is the button text, "<Language>: <what you see>", so speech
// input ("click UA") finds it. No aria-label replaces the text.

test(
  'Language button: its name says what it does and contains the visible text, on phones and desktops @T8f2e5f9c',
  { tag: [TAG.language] },
  async ({ app, cardPage, homePage, langMenu, lang, texts, page }) => {
    const pages: [string, () => Promise<unknown>][] = [
      ['app', () => app.open()],
      ['card page', () => cardPage.open(lang, 418)],
      ['home page', () => homePage.open(lang)],
    ];
    for (const width of [1280, 375]) {
      for (const [name, open] of pages) {
        await test.step(`${name} at ${width} px`, async () => {
          await page.setViewportSize({ width, height: 800 });
          await open();
          const visible = await langMenu.visibleText();
          if (width === 1280) expect(visible).toBe(langName(lang));
          else expect(visible).toMatch(/^[A-Z]{2}$/);
          await expect(langMenu.button).toHaveAccessibleName(`${texts.ui.lang}: ${visible}`);
          await expect(langMenu.button).not.toHaveAttribute('aria-label');
        });
      }
    }
  },
);

// ── fb783e1f ────────────────────────────────────────────────────────────────────────────────────
// RSP-181: the menu closes on a click outside it and on Escape, on every page (the app's JS menu and the <details>
// menu of the generated pages). A click inside keeps it open; a click on a link outside still opens the link.

test(
  'Language menu closes on a click outside it and on Escape, in the app and on generated pages @Tfb783e1f',
  { tag: [TAG.language] },
  async ({ app, cardPage, homePage, notFoundPage, langMenu, site, lang, page }) => {
    const pages: [string, () => Promise<unknown>][] = [
      ['app', () => app.open()],
      ['card page', () => cardPage.open(lang, 404)],
      ['home page', () => homePage.open(lang)],
      ['404 page', () => notFoundPage.open(`/${lang}/no-such-page`)],
    ];
    for (const [name, open] of pages) {
      await test.step(`${name}: click outside closes`, async () => {
        await open();
        await langMenu.open();
        await expect(langMenu.list).toBeVisible();
        await langMenu.clickOutside();
        await expect(langMenu.list).toBeHidden();
      });
      await test.step(`${name}: Escape closes the menu opened with the mouse`, async () => {
        await langMenu.open();
        await expect(langMenu.list).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(langMenu.list).toBeHidden();
      });
      await test.step(`${name}: Escape with the focus on a language closes and puts the focus back on the button`, async () => {
        await langMenu.openWithKeyboardFocusInside();
        await expect(langMenu.list).toBeVisible();
        await expect(langMenu.button).not.toBeFocused();
        await page.keyboard.press('Escape');
        await expect(langMenu.list).toBeHidden();
        await expect(langMenu.button).toBeFocused();
      });
      await test.step(`${name}: a click inside the menu keeps it open`, async () => {
        await langMenu.open();
        await langMenu.clickInsideEdge();
        await expect(langMenu.list).toBeVisible();
      });
      await test.step(`${name}: a link outside still opens and the menu is gone`, async () => {
        await site.mapLink.click();
        await expect(page).toHaveURL(new RegExp(`/${lang}/#map$`));
        await expect(langMenu.list).toBeHidden();
      });
    }
  },
);

// RSP-256: the language button says "UA", but the pages live under /uk/. The redirect is a Netlify rule: a local run
// (npx serve) doesn't read _redirects, so there only the built rule is checked; a deployed site must also answer with it.
test(
  '/ua/ addresses lead to the same page under /uk/',
  { tag: [TAG.language] },
  async ({ request, baseURL }, testInfo) => {
    await test.step('the build writes the rule before the 404 rules', async () => {
      const rules = await (await buildOn('2026-12-23', testInfo.outputPath('build'))).file('_redirects');
      expect(rules).toMatch(/^\/ua\/\* +\/uk\/:splat +301!$/m);
      expect(rules.indexOf('/ua/*'), 'first match wins on Netlify').toBeLessThan(rules.indexOf('404.html'));
    });
    if (new URL(baseURL!).hostname === 'localhost') return;
    for (const rest of ['', 'http/404/'])
      await test.step(`/ua/${rest} answers 301 to /uk/${rest}`, async () => {
        const response = await request.get(`/ua/${rest}`, { maxRedirects: 0 });
        expect(response.status()).toBe(301);
        expect(new URL(response.headers().location, baseURL).pathname).toBe(`/uk/${rest}`);
      });
  },
);
