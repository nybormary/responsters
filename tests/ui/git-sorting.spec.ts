// The git page after the advent (RSP-197): from 1 January, by the visitor's date, all cards are open in an even grid
// with three ways to sort. testomat.io folder "Git cards", suite "Git cards after the advent (RSP-197)". The browser
// clock is set from the page's own date (openAfterAdvent), so the tests hold on any build and any day of the year.
// Manual on purpose (Maryna, 2026-12-24): the switch on 1 January (33f8e052) and the home page texts (9a2c4030).
import {
  test,
  expect,
  TAG,
  THEMES,
  GIT_CARDS,
  GIT_GROUPS,
  GIT_SORTS,
  buildOn,
  type GitCard,
  type GitCards,
} from '../fixtures';

// The expected orders come from the card data, not from the page.
const dayOf = (g: GitCard) => g.day ?? Infinity; // a card added after the season follows the advent days
const BY_PROCESS = [...GIT_CARDS].sort((a, b) => dayOf(a) - dayOf(b));
const word = (g: GitCard) => g.name.replace(/^git /, '').replace(/^\./, '');
const BY_ALPHABET = [...GIT_CARDS].sort((a, b) => word(a).localeCompare(word(b), 'en'));
const BY_GROUPS = GIT_GROUPS.flatMap((k) => BY_PROCESS.filter((g) => g.group === k));
const ids = (list: GitCard[]) => list.map((g) => g.id);
const ORDER = { process: ids(BY_PROCESS), alphabet: ids(BY_ALPHABET), groups: ids(BY_GROUPS) };

const expectSorted = async (gitCards: GitCards, sort: (typeof GIT_SORTS)[number]) => {
  for (const s of GIT_SORTS)
    await expect(gitCards.sortButton(s), `button ${s}`).toHaveAttribute('aria-pressed', String(s === sort));
  expect(await gitCards.ids(), `HTML order ${sort}`).toEqual(ORDER[sort]);
  expect(await gitCards.idsOnScreen(), `order on the screen ${sort}`).toEqual(ORDER[sort]);
};

test(
  'The git cards are sorted by process, by alphabet and by groups, with the keyboard too @T83ce0abf',
  { tag: [TAG.git] },
  async ({ gitCards, lang, texts, page }) => {
    const after = texts.git.after;
    await gitCards.openAfterAdvent(lang);

    await test.step('the buttons have a group name and their texts', async () => {
      await expect(gitCards.sorting).toHaveAccessibleName(after.sort.label);
      for (const s of GIT_SORTS) await expect(gitCards.sortButton(s)).toHaveAccessibleName(after.sort[s]);
    });

    await test.step('Enter on "by alphabet": by the command name, .gitignore under "g"; focus stays on the button', async () => {
      await gitCards.sortButton('alphabet').focus();
      await page.keyboard.press('Enter');
      await expectSorted(gitCards, 'alphabet');
      await expect(gitCards.sortButton('alphabet')).toBeFocused();
      const order = await gitCards.ids();
      expect(order.indexOf('gitignore')).toBe(order.indexOf('fetch') + 1);
      await expect(gitCards.legend).toBeVisible();
    });

    await test.step('Space on "by groups": five headings with a plain explanation, each over its own cards', async () => {
      await page.keyboard.press('Tab');
      await page.keyboard.press('Space');
      await expectSorted(gitCards, 'groups');
      await expect(gitCards.headings).toHaveText(GIT_GROUPS.map((k) => `${texts.git.groups[k]}: ${after.groups[k]}`));
      for (const [i, k] of GIT_GROUPS.entries())
        expect(await gitCards.ids(gitCards.blocks.nth(i)), k).toEqual(ids(BY_PROCESS.filter((g) => g.group === k)));
      await expect(gitCards.legend, 'the headings say the same').toBeHidden();
    });

    await test.step('Tab goes through the cards in the order on the screen', async () => {
      const stops: (string | null)[] = [];
      for (let i = 0; i < GIT_CARDS.length; i++) {
        await page.keyboard.press('Tab');
        stops.push(await gitCards.focusedId());
      }
      expect(stops).toEqual(ORDER.groups);
    });

    await test.step('back to "by process": one grid again', async () => {
      await gitCards.sortButton('process').click();
      await expectSorted(gitCards, 'process');
      await expect(gitCards.blocks).toHaveCount(0);
    });
  },
);

test.describe('The chosen sorting of the git cards is remembered', () => {
  test(
    'The chosen sorting of the git cards is remembered after a reload; previous and next on a card page still follow the process @Te1b69ddd',
    { tag: [TAG.git] },
    async ({ gitCards, gitCardPage, lang, texts, page }) => {
      const after = texts.git.after;
      const sort = (['alphabet', 'groups'] as const)[Math.floor(Math.random() * 2)];
      await gitCards.openAfterAdvent(lang);
      await gitCards.sortButton(sort).click();
      expect(await gitCards.remembered()).toBe(sort);
      await page.reload();
      await expectSorted(gitCards, sort);

      const i = 1 + Math.floor(Math.random() * (BY_PROCESS.length - 2));
      const [prev, own, next] = BY_PROCESS.slice(i - 1, i + 2);
      await test.step(`${own.name}: previous ${prev.name}, next ${next.name}, without the word "day"`, async () => {
        await gitCards.card(own.id).click();
        await expect(gitCardPage.dayRow).toHaveAccessibleName(after.nav.label);
        for (const [link, g, text] of [
          [gitCardPage.dayPrev, prev, after.nav.prev],
          [gitCardPage.dayNext, next, after.nav.next],
        ] as const) {
          await expect(link).toHaveAttribute('href', `/${lang}/git/${g.id}/`);
          await expect(link).toHaveAccessibleName(new RegExp(`^${text} ${g.name.replace('.', '\\.')}\\b`));
        }
      });
      await test.step('the link back leads to the cards, still sorted the same way', async () => {
        // the bottom link is for phones; from 900px it is hidden and the breadcrumbs lead back (detail.css)
        const back = gitCardPage.root.getByRole('link', { name: after.back });
        if (page.viewportSize()!.width < 900) await back.click();
        else await gitCardPage.root.getByRole('link', { name: texts.site.git, exact: true }).click();
        await expectSorted(gitCards, sort);
      });
    },
  );

  test(
    'The chosen sorting of the git cards is remembered: with storage blocked the page starts by process and still sorts @Te1b69ddd',
    { tag: [TAG.git] },
    async ({ gitCards, lang, page }) => {
      const errors: Error[] = [];
      page.on('pageerror', (e) => errors.push(e));
      await page.addInitScript(() => {
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw new Error('localStorage blocked (test)');
          },
        });
      });
      await gitCards.openAfterAdvent(lang);
      await expectSorted(gitCards, 'process');
      await gitCards.sortButton('alphabet').click();
      await expectSorted(gitCards, 'alphabet');
      expect(errors.map((e) => e.message)).toEqual([]);
    },
  );
});

test.describe('The sorting buttons on a small phone', () => {
  test.use({ screenPreset: 'phone-375' });

  test(
    'The sorting buttons are all visible, at least 44px tall, the chosen one underlined; nothing is cut on a 360px phone with text at 130% and 150% @T3013f7ca',
    { tag: [TAG.git] },
    async ({ gitCards, lang, page }) => {
      for (const [width, zoom] of [
        [320, 1],
        [360, 1.3],
        [360, 1.5],
      ] as const)
        for (const sort of GIT_SORTS)
          await test.step(`${width}px, text ${zoom * 100}%, ${sort}`, async () => {
            await page.setViewportSize({ width, height: 800 });
            await gitCards.openAfterAdvent(lang);
            await gitCards.sortButton(sort).click();
            await gitCards.enlargeText(zoom);
            for (const s of GIT_SORTS) {
              const button = gitCards.sortButton(s);
              expect((await button.boundingBox())!.height, `height of ${s}`).toBeGreaterThanOrEqual(44);
              await expect(button).toHaveCSS('text-decoration-line', s === sort ? 'underline' : 'none');
            }
            expect(await gitCards.cutTexts()).toEqual([]);
          });
    },
  );
});

test(
  'The git cards after the advent have no accessibility violations in any sorting, light and dark @T8788e870',
  { tag: [TAG.git] },
  async ({ gitCards, axe, lang }) => {
    for (const theme of THEMES) {
      await axe.theme(theme);
      await gitCards.openAfterAdvent(lang);
      for (const sort of GIT_SORTS)
        await test.step(`${theme}, ${sort}`, async () => {
          await gitCards.sortButton(sort).click();
          await axe.expectNoViolations(`${theme}, git cards by ${sort}`);
        });
    }
  },
);

test.describe('The git page without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test.setTimeout(120_000); // a whole-site build

  test(
    'Without JavaScript a build made after the advent shows every git card as a link and no sorting buttons @T9c3ed74a',
    { tag: [TAG.git] },
    async ({ gitCards, lang, page }, testInfo) => {
      const build = await buildOn('2027-01-01', testInfo.outputPath('build'));
      await build.serve(page, `/${lang}/git/`);
      await page.goto(`/${lang}/git/`);
      expect(await gitCards.ids()).toEqual(ORDER.process);
      for (const g of GIT_CARDS) await expect(gitCards.card(g.id)).toHaveAttribute('href', `/${lang}/git/${g.id}/`);
      await expect(gitCards.sorting).toBeHidden();
    },
  );
});
