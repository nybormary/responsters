// Accessibility: landmarks and alt text (automated part; manual checks follow KAZOO).
// testomat.io folder "Accessibility", suites "Landmarks and alt text (RSP-138)", "axe checks (RSP-162)" and
// "Screen readers in Practice and Traps (RSP-19, RSP-21, RSP-22)".
import {
  test,
  expect,
  TAG,
  VIEWS,
  THEMES,
  type MarkerLook,
  uppercaseElements,
  lookOf,
  markOf,
  boxes,
  controlBorderContrasts,
  type Mark,
  focusRingsByTab,
  TID,
} from '../fixtures';
import { PAIRS } from '../../site/data/http/traps.js';
import { MODES } from '../../site/js/modes.js';

// ── d6f8bf2f ────────────────────────────────────────────────────────────────────────────────────

test('App has one main landmark with the tabs and the views @Td6f8bf2f', { tag: [TAG.a11y] }, async ({ app }) => {
  await test.step('open the app', async () => {
    await app.open();
  });

  await test.step('exactly one main, with the three tabs and the three views inside', async () => {
    await expect(app.main).toHaveCount(1);
    for (const v of VIEWS) {
      await expect(app.tabInMain(v)).toHaveCount(1);
      await expect(app.viewInMain(v)).toHaveCount(1);
    }
  });

  // <header> and <footer> are banner and contentinfo only outside <main>: so one of each means both are outside it.
  await test.step('one banner and one contentinfo, outside main', async () => {
    await expect(app.banner).toHaveCount(1);
    await expect(app.contentinfo).toHaveCount(1);
  });
});

// ── 012f5a01 ────────────────────────────────────────────────────────────────────────────────────

const CODES = [102, 404, 504] as const;

test(
  'Card page art has alt text in the page language @T012f5a01',
  { tag: [TAG.a11y] },
  async ({ app, cardPage, lang, texts }) => {
    for (const code of CODES) {
      await test.step(`card page ${code}: alt is the picture description in ${lang}`, async () => {
        await cardPage.open(lang, code);
        await expect(cardPage.art).toHaveCount(1);
        await expect(cardPage.art).toHaveAttribute('alt', texts.cards[code].art);
      });
    }

    await test.step('Collection grid: the same pictures have an empty alt', async () => {
      await app.open();
      for (const code of CODES) await expect(app.collectionArt(code)).toHaveAttribute('alt', '');
    });
  },
);

// ── 89fcd537 ────────────────────────────────────────────────────────────────────────────────────
// testomat.io suite "Site landmarks (RSP-155)": the site header and footer on the app and the card pages.

test(
  'App and card pages have one banner, one main and one contentinfo @T89fcd537',
  { tag: [TAG.a11y] },
  async ({ app, cardPage, site, lang, texts }) => {
    await test.step('app: one of each; the enclosure header is inside main', async () => {
      await app.open();
      await expect(site.banners).toHaveCount(1);
      await expect(site.mains).toHaveCount(1);
      await expect(site.contentinfos).toHaveCount(1);
      await expect(site.nav).toHaveAccessibleName(texts.site.nav);
      await expect(site.enclosureHeaderInMain).toHaveCount(1);
    });

    await test.step(`card page /${lang}/http/404/: one of each`, async () => {
      await cardPage.open(lang, 404);
      await expect(site.banners).toHaveCount(1);
      await expect(site.mains).toHaveCount(1);
      await expect(site.contentinfos).toHaveCount(1);
      await expect(site.nav).toHaveAccessibleName(texts.site.nav);
    });
  },
);

// ── 280eb3bd ────────────────────────────────────────────────────────────────────────────────────
// testomat.io suite "axe checks (RSP-162)". Exceptions with their tickets: fixtures/a11y-exceptions.ts.

test(
  'App passes axe on every view and open panel, light and dark theme @T280eb3bd',
  { tag: [TAG.a11y, TAG.smoke] },
  async ({ app, langMenu, axe }) => {
    for (const theme of THEMES) {
      await test.step(`${theme}: Collection`, async () => {
        await axe.theme(theme);
        await app.open('collection');
        await app.ready();
        await axe.expectNoViolations(`${theme}, Collection`);
      });
      await test.step(`${theme}: "How to use" open`, async () => {
        await app.openHowto();
        await axe.expectNoViolations(`${theme}, How to use`);
      });
      await test.step(`${theme}: Practice with the feedback after an answer`, async () => {
        await app.tab('practice').click();
        await app.answerPractice();
        await axe.expectNoViolations(`${theme}, Practice feedback`);
      });
      await test.step(`${theme}: Traps`, async () => {
        await app.tab('traps').click();
        await expect(app.view('traps')).toBeVisible();
        await axe.expectNoViolations(`${theme}, Traps`);
      });
      await test.step(`${theme}: language menu open`, async () => {
        await langMenu.open();
        await expect(langMenu.list).toBeVisible();
        await axe.expectNoViolations(`${theme}, language menu`);
      });
    }
  },
);

// ── 7f9907fe ────────────────────────────────────────────────────────────────────────────────────

test(
  'Card page, home page, "What\'s new" and 404 page pass axe, light and dark theme @T7f9907fe',
  { tag: [TAG.a11y] },
  async ({ page, cardPage, homePage, notFoundPage, axe, lang }) => {
    for (const theme of THEMES) {
      await test.step(`${theme}: card page`, async () => {
        await axe.theme(theme);
        await cardPage.open(lang, 404);
        await axe.expectNoViolations(`${theme}, card page`);
      });
      await test.step(`${theme}: home page`, async () => {
        await homePage.open(lang);
        await axe.expectNoViolations(`${theme}, home page`);
      });
      await test.step(`${theme}: "What's new" page (RSP-145)`, async () => {
        await page.goto(`/${lang}/news/`);
        await axe.expectNoViolations(`${theme}, What's new`);
      });
      await test.step(`${theme}: 404 page`, async () => {
        await notFoundPage.open(`/${lang}/no-such-page`);
        await axe.expectNoViolations(`${theme}, 404 page`);
      });
    }
  },
);

// ── 5cd29001 ────────────────────────────────────────────────────────────────────────────────────
// RSP-172: both lists of path steps keep list semantics; the step number (marker) and the step art are decoration.
// A marker text in the accessibility tree would show as a line "- text: 1".
const MARKER_TEXT = /^\s*- text: "?[123]"?$/m;

test(
  'Path steps on the home page and in the app\'s "How to use" are read once, without the decoration @T5cd29001',
  { tag: [TAG.a11y] },
  async ({ homePage, app, lang }) => {
    let homeMarker: MarkerLook | undefined;

    await test.step('home "How it works": a list of 3 items; markers and step art aria-hidden, pictures alt=""', async () => {
      await homePage.open(lang);
      const steps = homePage.steps;
      await expect(steps.root).toHaveRole('list');
      await expect(steps.root).toHaveAttribute('role', 'list'); // Chromium keeps <ol> a list anyway; Safari needs it
      await expect(steps.items).toHaveCount(3);
      for (const i of [0, 1, 2]) {
        await expect(steps.marker(i)).toHaveAttribute('aria-hidden', 'true');
        await expect(steps.art(i)).toHaveAttribute('aria-hidden', 'true');
      }
      for (const i of [0, 1]) await expect(steps.pictures(i)).toHaveAttribute('alt', '');
      homeMarker = await steps.markerLook(0);
    });

    await test.step('home: the accessibility tree has no step numbers, chips, arrow or "≠"', async () => {
      const tree = await homePage.steps.root.ariaSnapshot();
      expect(tree).not.toMatch(MARKER_TEXT);
      expect(tree).not.toMatch(/304 ✓|≠|→|img/);
    });

    await test.step('app "How to use": the same component, a list of 3 items, markers aria-hidden', async () => {
      await app.open();
      await app.openHowto();
      const steps = app.howtoSteps;
      await expect(steps.root).toHaveRole('list');
      await expect(steps.root).toHaveAttribute('role', 'list');
      await expect(steps.items).toHaveCount(3);
      for (const i of [0, 1, 2]) await expect(steps.marker(i)).toHaveAttribute('aria-hidden', 'true');
      expect(await steps.root.ariaSnapshot()).not.toMatch(MARKER_TEXT);
      expect(await steps.markerLook(0)).toEqual(homeMarker);
    });
  },
);

// ── 9aa6d08e ────────────────────────────────────────────────────────────────────────────────────
// RSP-170 AC2, AC3: no element is shown in capitals by CSS, except the English status name on a creature card
// (.cf-name, part of the card design). The card page section labels are normal h2 headings.

test(
  'No uppercase decorative labels on any page; card page section headings keep their levels @T9aa6d08e',
  { tag: [TAG.a11y] },
  async ({ app, homePage, cardPage, lang, texts, page }) => {
    const shouting: string[] = [];
    const collect = async (where: string) => {
      for (const e of await uppercaseElements(page)) {
        if (!/\bcf-name\b/.test(e.classes)) shouting.push(`${where}: <${e.tag} class="${e.classes}"> ${e.text}`);
      }
    };

    await test.step('home page', async () => {
      await homePage.open(lang);
      await collect('home');
    });
    await test.step('app: Collection with "How to use", Practice, Traps', async () => {
      await app.open('collection');
      await app.openHowto();
      await collect('collection');
      await app.open('practice');
      await collect('practice');
      await app.open('traps');
      await collect('traps');
    });
    await test.step('card page', async () => {
      await cardPage.open(lang, 404);
      await collect('card page');
    });

    await test.step('only the card status names are in capitals', async () => {
      expect(shouting).toEqual([]);
    });

    await test.step('card page: the section labels are h2 headings in normal case', async () => {
      const headings = cardPage.sectionHeadings;
      for (const label of [texts.ui.mean, texts.ui.when, texts.ui.qa, texts.ui.links]) {
        const h = headings.filter({ hasText: label });
        await expect(h, label).toHaveCount(1);
        expect((await lookOf(h)).textTransform, label).toBe('none');
      }
    });
  },
);

// ── fb7f85e7 ────────────────────────────────────────────────────────────────────────────────────
// RSP-169 AC8 (WCAG 1.4.1): right = thicker frame (ring), wrong = ✕ badge, not picked = plain. Read from the
// computed style, never from colour; the ✕ is decoration (empty alt text), so not in the accessibility tree.

test(
  'Right and wrong answers differ without colour in Practice and Traps @Tfb7f85e7',
  { tag: [TAG.a11y] },
  async ({ app, texts }) => {
    await test.step('Practice (picture → code): a wrong pick shows ✕ on it, the ring on the right one', async () => {
      await app.open('practice');
      const right = await app.rightCode();
      const codes = await app.answerCodes();
      const wrong = codes.find((c) => c !== right) as number;
      const before = await boxes(app.answers);
      await app.answer(wrong).click();
      await expect(app.feedback).toBeVisible();
      expect(await boxes(app.answers), 'no answer moves or changes size').toEqual(before);
      for (const c of codes) {
        const expected: Mark = c === right ? 'right' : c === wrong ? 'wrong' : 'plain';
        expect(await markOf(app.answer(c)), `answer ${c}`).toBe(expected);
      }
      expect(await app.answer(wrong).ariaSnapshot(), 'the ✕ is not read').not.toContain('✕');
      await expect(app.feedback).toContainText(texts.ui.no);
    });

    await test.step('Traps: one ring per situation; a wrong pick shows ✕; nothing moves', async () => {
      await app.open('traps');
      let wrongSeen = false;
      for (let pair = 0; pair < 3 && !wrongSeen; pair++) {
        const lines = await app.situationCount(pair);
        for (let line = 0; line < lines && !wrongSeen; line++) {
          const buttons = app.situationAnswers(pair, line);
          const before = await boxes(buttons);
          await buttons.first().click();
          expect(await boxes(buttons), `situation ${pair}-${line}: nothing moves`).toEqual(before);
          const marks: Mark[] = [];
          for (let i = 0; i < (await buttons.count()); i++) marks.push(await markOf(buttons.nth(i)));
          expect(
            marks.filter((m) => m === 'right'),
            `situation ${pair}-${line}: ${marks}`,
          ).toHaveLength(1);
          expect(['right', 'wrong'], `situation ${pair}-${line}: the picked code is marked`).toContain(marks[0]);
          expect(marks.slice(1).includes('wrong'), 'only the picked code can be wrong').toBe(false);
          if (marks[0] === 'wrong') {
            wrongSeen = true;
            expect(await buttons.first().ariaSnapshot(), 'the ✕ is not read').not.toContain('✕');
          }
        }
      }
      expect(wrongSeen, 'some situation had a wrong first pick').toBe(true);
    });
  },
);

// ── 2b75b29c ────────────────────────────────────────────────────────────────────────────────────
// RSP-169 AC2 (WCAG 1.4.11): every bordered control (button, link, summary) against the colour behind it, ≥ 3:1.
// Dividers are not controls, so --line on them doesn't count. axe doesn't check this.

test(
  'Control borders have at least 3:1 contrast to the background, light and dark @T2b75b29c',
  { tag: [TAG.a11y] },
  async ({ app, cardPage, langMenu, lang, page }) => {
    for (const theme of ['light', 'dark'] as const) {
      await test.step(`${theme} theme`, async () => {
        await page.emulateMedia({ colorScheme: theme });
        const low: string[] = [];
        let checked = 0;
        const check = async (where: string, scope: typeof app.main) => {
          const list = await controlBorderContrasts(scope);
          checked += list.length;
          for (const r of list)
            if (r.ratio < 3) low.push(`${where}: ${r.control} ${r.ratio}:1 (${r.border} on ${r.background})`);
        };

        await app.open('collection');
        await app.openHowto();
        await check('collection + how to use', app.main);
        await langMenu.open();
        await check('header + language menu', app.banner);
        await langMenu.button.click();

        await app.open('practice');
        const right = await app.rightCode();
        const wrong = (await app.answerCodes()).find((c) => c !== right) as number;
        await app.answer(wrong).click();
        await check('practice, answered', app.main);

        await app.open('traps');
        await app.situationAnswers(0, 0).first().click();
        await check('traps, answered', app.main);

        await cardPage.open(lang, 418);
        await check('card page', app.main);
        await check('card page header', app.banner);

        expect(checked, 'controls with a border were found').toBeGreaterThan(10);
        expect(low, 'control borders below 3:1').toEqual([]);
      });
    }
  },
);

// ── b0d62868 ────────────────────────────────────────────────────────────────────────────────────
// RSP-169 AC5 (WCAG 2.4.7): Tab through every kind of page; each focused link, button and the language button
// (<summary> on generated pages) has a solid outline of at least 2 px that stands out at least 3:1 from behind.
// Found 2026-11-10: on generated pages links had only the browser's thin ring, the language button none visible.

test(
  'Every link and button shows a 3 px focus outline on every page, light and dark @Tb0d62868',
  { tag: [TAG.a11y] },
  async ({ app, homePage, cardPage, notFoundPage, lang, page }) => {
    const pages: [string, () => Promise<unknown>][] = [
      ['home', () => homePage.open(lang)],
      ['app', () => app.open('collection')],
      ['card page', () => cardPage.open(lang, 404)],
      ['404 page', () => notFoundPage.open(`/${lang}/no-such-page/`)],
    ];
    for (const theme of ['light', 'dark'] as const) {
      await test.step(`${theme} theme`, async () => {
        await page.emulateMedia({ colorScheme: theme });
        for (const [name, open] of pages) {
          await test.step(name, async () => {
            await open();
            const rings = await focusRingsByTab(page);
            expect(rings.length, `${name}: Tab reaches links and buttons`).toBeGreaterThan(5);
            const weak = rings
              .filter((r) => r.style === 'none' || r.style === 'auto' || r.width < 2 || r.ratio < 3)
              .map((r) => `${r.element}: ${r.style} ${r.width}px, ${r.ratio}:1`);
            expect(weak, `${name}: focus outlines that are missing, thin or low contrast`).toEqual([]);
          });
        }
      });
    }
  },
);

// ── 622725a9 ────────────────────────────────────────────────────────────────────────────────────
// testomat.io folder "Accessibility", suite "Screen readers in Practice and Traps (RSP-19, RSP-21, RSP-22)".

test(
  'Practice and Traps for screen readers: the picture has its scene as alt, Traps titles are h2, results are in live regions and the focus stays sensible @T622725a9',
  { tag: [TAG.a11y] },
  async ({ app, texts: t }) => {
    await test.step('Practice, picture → code: the picture says its scene, as on the card page (RSP-19)', async () => {
      await app.open('practice');
      const code = await app.rightCode();
      await expect(app.questionArt).toHaveAttribute('alt', t.cards[code as keyof typeof t.cards].art);
    });
    await test.step('an answer: the result is in a polite live region, the focus goes to "Next" (RSP-22)', async () => {
      await expect(app.practiceResult).toHaveAttribute('aria-live', 'polite');
      await app.answer(await app.rightCode()).click();
      await expect(app.feedback).toBeVisible();
      await expect(app.nextButton).toBeFocused();
    });
    await test.step('Traps: every pair title is an h2 right under the page h1, no h3 (RSP-21)', async () => {
      await app.open('traps');
      await expect(app.trapTitles).toHaveCount(PAIRS.length);
      await expect(app.trapH3s).toHaveCount(0);
    });
    await test.step('a situation answered: the reason is announced, the focus stays on the pressed button (RSP-22)', async () => {
      const pressed = app.situationAnswers(0, 0).first();
      await pressed.click();
      await expect(pressed).toBeFocused();
      await expect(pressed).toHaveAttribute('aria-disabled', 'true');
      // Copilot C20: the other answers do nothing now, so Tab skips them
      const others = app.situationAnswers(0, 0);
      for (let i = 1; i < (await others.count()); i++) await expect(others.nth(i)).toHaveAttribute('tabindex', '-1');
      await expect(pressed).not.toHaveAttribute('tabindex', '-1');
      await expect(app.trapsStatus).toHaveAttribute('role', 'status');
      await expect(app.trapsStatus).toContainText(t.cards[PAIRS[0].s[0] as keyof typeof t.cards].mean);
    });
  },
);

// RSP-22 (reopened 2026-12-16): the switch itself was silent, the redrawn buttons lost the focus.
test(
  'Practice mode switched with the keyboard: the focus stays on the mode button and the new question is announced',
  { tag: [TAG.a11y] },
  async ({ app, page }) => {
    await test.step('open Practice: nothing to announce yet', async () => {
      await app.open('practice');
      await expect(app.practiceStatus).toHaveAttribute('role', 'status');
      await expect(app.practiceStatus).toHaveAttribute('aria-live', 'polite');
      await expect(app.practiceStatus).toBeEmpty();
    });
    // every mode once, the default one last: each step is a real switch
    for (const { id } of [...MODES.slice(1), MODES[0]]) {
      await test.step(`switch to "${id}": the button is pressed and focused, the status says the new question`, async () => {
        await app.mode(id).focus();
        await page.keyboard.press('Enter');
        await expect(app.mode(id)).toHaveAttribute('aria-pressed', 'true');
        await expect(app.view('practice').locator('[data-mode][aria-pressed="true"]')).toHaveCount(1);
        await expect(app.mode(id)).toBeFocused();
        const question = await app.question.getAttribute('aria-label');
        expect(question).toBeTruthy();
        await expect(app.practiceStatus).toHaveText(question as string);
      });
    }
    await test.step('an answer: the announced question is cleared, only the result is left to read', async () => {
      await app.answerPractice();
      await expect(app.practiceStatus).toBeEmpty();
    });
  },
);

// RSP-22 (Maryna, VoiceOver, 2026-12-23): Tab went from the modes straight to the answers, so the question was never read.
test(
  'Practice with the keyboard: Tab goes from the modes to the question, then to the first answer',
  { tag: [TAG.a11y] },
  async ({ app, page }) => {
    await app.open('practice');
    // the default mode first, as the page opens: nothing has announced the question yet
    for (const { id } of MODES) {
      await test.step(`mode "${id}": the question is the stop between the modes and the answers, named after itself`, async () => {
        if (id !== MODES[0].id) {
          await app.mode(id).focus();
          await page.keyboard.press('Enter');
          await expect(app.mode(id)).toHaveAttribute('aria-pressed', 'true');
        }
        await app.mode(MODES[MODES.length - 1].id).focus();
        await page.keyboard.press('Tab');
        await expect(app.question).toBeFocused();
        await expect(app.question).toHaveRole('group');
        await expect(app.question).toHaveAccessibleName(/\S/);
        if (id === 'art') {
          const alt = await app.question.locator('img').getAttribute('alt');
          expect(alt).toBeTruthy();
          expect(await app.question.getAttribute('aria-label')).toContain(alt as string);
        }
        if (id === 'hard') await page.keyboard.press('Tab'); // the hint button is inside the question
        await page.keyboard.press('Tab');
        await expect(app.view('practice').locator(TID.anyAnswer).first()).toBeFocused();
      });
    }
  },
);

// RSP-19 (Maryna, 2026-12-23): in "Code → creature" the pictures are the clue, a screen reader heard only the names.
test(
  'Code → creature: each answer is named after the creature and then its picture in words',
  { tag: [TAG.a11y] },
  async ({ app, texts: t }) => {
    await app.open('practice');
    await app.mode('code').click();
    const answers = app.view('practice').locator(TID.anyAnswer);
    await expect(answers).toHaveCount(4);
    for (const answer of await answers.all()) {
      const code = Number((await answer.getAttribute('data-ans')) ?? 0);
      const name = await answer.innerText();
      await test.step(`${code} ${name}`, async () => {
        await expect(answer).toHaveAccessibleName(`${name}. ${t.cards[code as keyof typeof t.cards].art}`);
      });
    }
  },
);
