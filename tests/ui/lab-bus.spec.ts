// Lab › Test algebra › "The bus that never was" (RSP-251): a journey planner's route screen and the bus stop, with
// four test levels marked as unknowns A–D. Each level has its own line style, so the picture reads without colour;
// the colour comes with the right answer, and the answer goes into one field under the questions. Without JavaScript
// that field is a <details> with all answers.
// testomat.io: Lab @lab › Test algebra: The bus that never was (RSP-251).
import type { Locator } from '@playwright/test';
import { test, expect, TAG, BUS_LEVELS, BUS_DEBUG, THEMES } from '../fixtures';

const LETTERS = BUS_LEVELS.map((l) => l.letter);

test(
  'The Lab leads to Test algebra and the bus page; four unknown levels A–D, each with its own line style, ink until solved; the ISTQB note links to the syllabus @Tc7d70f39',
  { tag: [TAG.lab] },
  async ({ page, busPage: bus, lang, texts: t }) => {
    await test.step('Lab → Algebra → the bus card → the bus page', async () => {
      await page.goto(`/${lang}/lab/`);
      await expect(bus.algebraLink).toHaveText(t.lab.algebra.short);
      await bus.algebraLink.click();
      await expect(page).toHaveURL(`/${lang}/lab/algebra/`);
      await bus.busCard.getByRole('link', { name: t.lab.bus.name }).click();
      await expect(page).toHaveURL(`/${lang}/lab/algebra/bus/`);
      await expect(bus.main).toBeVisible();
    });
    await test.step('both pictures carry a text alternative', async () => {
      await expect(bus.screen).toHaveAttribute('aria-label', t.lab.bus.art.screenAlt);
      await expect(bus.stop).toHaveAttribute('aria-label', t.lab.bus.art.stopAlt);
    });
    const looks = new Map<string, string>();
    for (const letter of LETTERS) {
      await test.step(`${letter}: marked in a picture, asked as «${t.lab.bus.question(letter)}», drawn in ink`, async () => {
        await expect(bus.mark(letter)).toHaveCount(1);
        await expect(bus.question(letter).getByRole('heading')).toHaveAccessibleName(t.lab.bus.question(letter));
        const look = await bus.markLook(letter);
        const ink = await bus.inkColor();
        expect(look.color, 'no colour before the answer').toBe(ink);
        looks.set(letter, `${look.dash} / ${look.width}`);
      });
    }
    await test.step('no two letters share a line style', async () => {
      expect(new Set(looks.values()).size, [...looks].join('; ')).toBe(LETTERS.length);
    });
    await test.step('the ISTQB note links to the official syllabus PDF, in a new tab, and says so', async () => {
      await expect(bus.istqbLink).toHaveAttribute('href', /^https:\/\/istqb\.org\/.+\.pdf$/);
      await expect(bus.istqbLink).toHaveAttribute('target', '_blank');
      await expect(bus.istqbLink).toHaveAttribute('rel', 'noopener');
      await expect(bus.istqbLink).toContainText(t.lab.bus.istqbLink);
      await expect(bus.istqbLink).toContainText(t.guests.newTab);
    });
  },
);

test(
  "Solving a level: a wrong pick is struck through and said aloud, the right one adds its answer to the one answer field and colours the letter's marks; Show all answers solves the rest, then hides them, folds the breakdown and starts over @T644f1654",
  { tag: [TAG.lab] },
  async ({ page, busPage: bus, lang, texts: t }) => {
    const b = t.lab.bus;
    await bus.open(lang);
    const [first, ...rest] = BUS_LEVELS;
    const wrongLevel = (Object.keys(b.levels) as (keyof typeof b.levels)[]).find((k) => k !== first.level)!;
    const wrong = bus.option(first.letter, wrongLevel);
    const right = bus.option(first.letter, first.level);
    await test.step(`${first.letter}: a wrong pick (${b.levels[wrongLevel]}) by keyboard`, async () => {
      await wrong.focus();
      await page.keyboard.press('Enter');
      expect(await bus.optionLook(wrong)).toEqual({ line: 'line-through', marker: '"✗ "' });
      await expect(bus.status(first.letter)).toHaveText(b.wrong(b.levels[wrongLevel]));
      await expect(bus.status(first.letter)).toHaveAttribute('aria-live', 'polite');
      await expect(bus.key, 'no answer field before an answer').toBeHidden();
      expect((await bus.markLook(first.letter)).color).toBe(await bus.inkColor());
    });
    await test.step(`${first.letter}: the right pick (${b.levels[first.level as keyof typeof b.levels]})`, async () => {
      await right.focus();
      await page.keyboard.press('Enter');
      expect((await bus.optionLook(right)).marker).toBe('"✓ "');
      await expect(bus.status(first.letter)).toHaveText(b.right(b.levels[first.level as keyof typeof b.levels]));
      await expect(bus.key.getByTestId(/^bus-answer-/).filter({ visible: true }), 'only the solved answer').toHaveCount(
        1,
      );
      await expect(bus.answer(first.letter)).toBeVisible();
      await expect(bus.answer(first.letter)).toContainText(b.why[first.letter as keyof typeof b.why]);
      await expect(bus.key.locator('summary')).toBeHidden();
      expect((await bus.markLook(first.letter)).color, 'the letter takes its level colour').not.toBe(
        await bus.inkColor(),
      );
    });
    await test.step('the breakdown stays folded while a level is unsolved', async () => {
      expect(await bus.moreOpen()).toBe(false);
      await expect(bus.more.getByTestId('bus-decide-table')).toBeHidden();
    });
    await test.step('Show all answers solves the rest: all four answers in the field, in A–D order', async () => {
      await expect(bus.showAll).toHaveText(b.showAll);
      await bus.showAll.click();
      for (const { letter } of rest) {
        await expect(bus.answer(letter)).toBeVisible();
        expect((await bus.markLook(letter)).color, letter).not.toBe(await bus.inkColor());
      }
      const order = await bus.key
        .getByTestId(/^bus-answer-/)
        .evaluateAll((els) => els.map((e) => e.getAttribute('data-letter')));
      expect(order).toEqual(LETTERS);
      await expect(bus.showAll).toHaveText(b.hideAll);
    });
    await test.step('with every level solved the breakdown opens: the four levels and the table', async () => {
      expect(await bus.moreOpen()).toBe(true);
      await expect(bus.decideTable).toBeVisible();
    });
    await test.step('Hide the answers: the quiz starts over and the breakdown folds back', async () => {
      await bus.showAll.click();
      await expect(bus.key).toBeHidden();
      expect(await bus.moreOpen(), 'the breakdown folds with the answers').toBe(false);
      await expect(bus.showAll).toHaveText(b.showAll);
      await expect(bus.showAll).toBeFocused();
      for (const { letter, level } of BUS_LEVELS) {
        expect((await bus.markLook(letter)).color, `${letter}: ink again`).toBe(await bus.inkColor());
        await expect(bus.status(letter)).toHaveText('');
        await expect(bus.option(letter, level)).toBeEnabled();
        await expect(bus.option(letter, wrongLevel)).toBeEnabled();
        expect((await bus.optionLook(bus.option(letter, level))).marker, `${letter}: no ✓ left`).toBe('none');
      }
      await expect(bus.option(first.letter, wrongLevel), 'the old wrong pick is cleared').not.toHaveAttribute(
        'data-state',
        /./,
      );
    });
  },
);

test(
  'Every level has its own icon beside its colour: on its button, in the answer field, in the table head and in the bonus for philologists (its lines on one edge); in the heads the same distance from the text; answer letters sit on their first line @T371811b2',
  { tag: [TAG.lab, TAG.a11y] },
  async ({ busPage: bus, lang }) => {
    await bus.open(lang);
    const drawings = new Map<string, string>();
    for (const { letter, level } of BUS_LEVELS) {
      await test.step(`${level}: the same icon on every button, in the answer and in the table`, async () => {
        const icon = bus.icon(bus.option(letter, level));
        await expect(icon).toHaveCount(1);
        await expect(icon).toHaveAttribute('aria-hidden', 'true');
        const drawing = await icon.innerHTML();
        drawings.set(level, drawing);
        for (const other of BUS_LEVELS)
          expect(await bus.icon(bus.option(other.letter, level)).innerHTML(), `${other.letter} ${level}`).toBe(drawing);
        expect(await bus.icon(bus.answer(letter)).innerHTML(), 'answer').toBe(drawing);
        expect(
          await bus.icon(bus.decideTable.locator(`thead th[data-level="${level}"]`)).innerHTML(),
          'table head',
        ).toBe(drawing);
        expect(await bus.icon(bus.bonusLine(level)).innerHTML(), 'bonus').toBe(drawing);
      });
    }
    await test.step('no two levels share an icon', async () => {
      expect(new Set(drawings.values()).size).toBe(BUS_LEVELS.length);
    });
    await test.step('the four bonus lines start their text on one edge', async () => {
      const starts = await Promise.all(
        BUS_LEVELS.map(async ({ level }) =>
          Math.round((await bus.bonusLine(level).locator('strong').boundingBox())!.x),
        ),
      );
      expect(Math.max(...starts) - Math.min(...starts), `starts ${starts.join(', ')}`).toBeLessThanOrEqual(1);
    });
    await test.step('the table heads and the level headings keep the same 12px from the drawn icon to the text', async () => {
      await bus.more.locator('summary').click();
      // From the drawing itself (its shapes), not the icon's box: a box with empty air on one side looks like a
      // wider gap (Maryna, 2026-12-18: 5, 5, 9 and 12px before).
      const gaps = await bus.page.evaluate(() =>
        [...document.querySelectorAll('.bus-table thead th, .bus-level-head')].map((el) => {
          const shapes = [...el.querySelectorAll('svg.bus-icon > *')].map((s) => s.getBoundingClientRect().right);
          const text = document.createRange();
          text.selectNodeContents(el.lastChild!);
          return Math.round(text.getClientRects()[0].left - Math.max(...shapes)); // the first line: a long heading wraps
        }),
      );
      for (const gap of gaps) expect(gap, `gaps ${gaps.join(', ')}`).toBeGreaterThanOrEqual(11);
      for (const gap of gaps) expect(gap, `gaps ${gaps.join(', ')}`).toBeLessThanOrEqual(14);
      expect(Math.max(...gaps) - Math.min(...gaps), `gaps ${gaps.join(', ')}`).toBeLessThanOrEqual(1);
    });
    await test.step("in the answer field each letter's circle sits on the middle of its text's first line", async () => {
      await bus.showAll.click();
      for (const { letter } of BUS_LEVELS) {
        const answer = bus.answer(letter);
        const circle = (await answer.locator('.bus-badge').boundingBox())!;
        const name = (await answer.locator('strong').boundingBox())!;
        const off = circle.y + circle.height / 2 - (name.y + name.height / 2);
        expect(Math.abs(off), `${letter}: ${off.toFixed(1)}px off the first line`).toBeLessThanOrEqual(1.5);
      }
    });
  },
);

test(
  'RSP-274: once round 1 is solved, its answer field links to round 2 "Shall we debug?", which plays by the same rules (struck wrong pick, answer field in card order, Show all / Hide); the decide table has the Real / Stage set row; "And now, a bit more seriously" waits folded with its six parts',
  { tag: [TAG.lab] },
  async ({ page, busPage: bus, lang, texts: t }) => {
    const b = t.lab.bus;
    type Level = keyof typeof b.levels;
    await bus.open(lang);
    await test.step('round 1 solved: the link to round 2 shows', async () => {
      await expect(bus.next).toBeHidden();
      await bus.showAll.click();
      await expect(bus.next).toBeVisible();
      await expect(bus.next.locator('a')).toHaveText(b.debugNext);
      await expect(bus.next.locator('a')).toHaveAttribute('href', '#bus-debug');
      await bus.next.locator('a').click();
      await expect(page).toHaveURL(/#bus-debug$/);
      await bus.showAll.click();
      await expect(bus.next, 'Hide the answers starts round 1 over, link included').toBeHidden();
    });
    const [first] = BUS_DEBUG;
    const wrongLevel = (Object.keys(b.levels) as Level[]).find((k) => k !== first.level)!;
    await test.step(`round 2, ${first.id}: a wrong pick, then the right one`, async () => {
      await expect(bus.debug.getByRole('heading', { level: 2 })).toHaveText(b.debugTitle);
      await expect(bus.debugKey).toBeHidden();
      const wrong = bus.option(first.id, wrongLevel);
      await wrong.click();
      expect(await bus.optionLook(wrong)).toEqual({ line: 'line-through', marker: '"✗ "' });
      await expect(bus.status(first.id)).toHaveText(b.wrong(b.levels[wrongLevel]));
      await bus.option(first.id, first.level).click();
      await expect(bus.status(first.id)).toHaveText(b.right(b.levels[first.level as Level]));
      await expect(bus.answer(first.id)).toBeVisible();
      await expect(bus.answer(first.id)).toContainText(b.debug[first.id as keyof typeof b.debug][2]);
      await expect(bus.debugKey.getByTestId(/^bus-answer-/).filter({ visible: true })).toHaveCount(1);
    });
    await test.step('round 2: Show all answers, then Hide them', async () => {
      await bus.debugShowAll.click();
      for (const { id } of BUS_DEBUG) await expect(bus.answer(id)).toBeVisible();
      await expect(bus.debugShowAll).toHaveText(b.hideAll);
      await bus.debugShowAll.click();
      await expect(bus.debugKey).toBeHidden();
      await expect(bus.debugShowAll).toHaveText(b.showAll);
      expect(await bus.moreOpen(), 'round 2 never opens the breakdown').toBe(false);
    });
    await test.step('the decide table: Real / Stage set, one cell per level', async () => {
      const row = bus.decideTable
        .locator('tbody tr')
        .filter({ has: page.locator('th', { hasText: b.decideRows.real }) });
      await expect(row.locator('td')).toHaveCount(4);
    });
    await test.step('And now, a bit more seriously: folded, six parts, the formula in italics', async () => {
      expect(await bus.serious.evaluate((d) => (d as HTMLDetailsElement).open)).toBe(false);
      await expect(bus.serious.locator('> summary')).toHaveText(b.seriousTitle);
      await bus.serious.locator('> summary').click();
      await expect(bus.serious.getByRole('heading', { level: 2 })).toHaveCount(b.serious.length);
      await expect(bus.serious.locator('em').first()).toBeVisible();
    });
  },
);

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test(
    'Without JavaScript all answers of the bus page are in one details under the questions; no level buttons @T45e2e64b',
    { tag: [TAG.lab] },
    async ({ busPage: bus, lang, texts: t }) => {
      await bus.open(lang);
      await expect(bus.key.locator('summary')).toHaveText(t.lab.bus.answers);
      await expect(bus.answer(BUS_LEVELS[0].letter), 'closed until opened').toBeHidden();
      await bus.key.locator('summary').click();
      for (const { letter, level } of BUS_LEVELS) {
        await test.step(letter, async () => {
          await expect(bus.options(letter)).toBeHidden();
          await expect(bus.answer(letter)).toBeVisible();
          await expect(bus.answer(letter)).toContainText(t.lab.bus.levels[level as keyof typeof t.lab.bus.levels]);
        });
      }
      await expect(bus.showAll).toBeHidden();
      await test.step('the breakdown is folded, under its own summary', async () => {
        expect(await bus.moreOpen()).toBe(false);
        await expect(bus.more.locator('> summary')).toHaveText(t.lab.bus.more);
      });
    },
  );
});

test(
  "Bus page pictures: the route screen and the stop sit side by side on a wide screen and stack on one left edge on a phone, the questions under them in four, two or one column; every block under the breadcrumbs shares one left and one right edge, the title stays 48px from 600px up, the lead puts the task on its own lines; the decide table has a column per level (a card per level under 960px) and each level's check question names one keyword, underlined in the level colour; no picture text is drawn below the site's smallest size @T29cc4af2",
  { tag: [TAG.lab] },
  async ({ page, busPage: bus, lang, texts: t }) => {
    await bus.open(lang);
    await page.evaluate(() => document.fonts.ready);
    const min = await bus.minFontSize();
    for (const [name, svg] of [
      ['route screen', bus.screen],
      ['stop', bus.stop],
    ] as const) {
      await test.step(`${name}: the smallest text is at least ${min}px`, async () => {
        expect(await bus.smallestText(svg)).toBeGreaterThanOrEqual(min - 0.5);
      });
    }
    await test.step('the stop sits beside the screen (wide) or under it on the same left edge, never askew', async () => {
      const a = (await bus.screen.boundingBox())!;
      const s = (await bus.stop.boundingBox())!;
      const where = `screen ${JSON.stringify(a)}, stop ${JSON.stringify(s)}`;
      const under = s.y >= a.y + a.height - 1;
      const beside = s.x >= a.x + a.width - 1;
      expect(under || beside, where).toBe(true);
      const width = page.viewportSize()!.width;
      if (width < 480) expect(under, `phone: the stop under the screen; ${where}`).toBe(true);
      if (width >= 1200) expect(beside, `wide: the stop beside the screen; ${where}`).toBe(true);
      if (under) expect(Math.abs(s.x - a.x), `stacked: one left edge; ${where}`).toBeLessThanOrEqual(1);
      else
        expect(
          Math.abs(s.y + s.height - (a.y + a.height)),
          `side by side: one ground line; ${where}`,
        ).toBeLessThanOrEqual(1);
    });
    await test.step('the questions stand in four columns on a wide screen, two by two on a medium one, one under another on a phone', async () => {
      const width = page.viewportSize()!.width;
      const perRow = width >= 960 ? 4 : width >= 600 ? 2 : 1;
      const tops = await Promise.all(LETTERS.map(async (l) => Math.round((await bus.question(l).boundingBox())!.y)));
      const rows = LETTERS.length / perRow;
      expect(new Set(tops).size, `tops ${tops.join(', ')}`).toBe(rows);
      const pic = (await bus.stop.boundingBox())!;
      const q = (await bus.question(LETTERS[0]).boundingBox())!;
      expect(q.y, 'the questions come under the pictures').toBeGreaterThanOrEqual(pic.y + pic.height);
    });
    await test.step('every block under the breadcrumbs keeps one left and one right edge, the text included', async () => {
      const edges = await Promise.all(
        Object.entries(bus.edgeBlocks).map(async ([name, block]) => {
          const b = (await block.boundingBox())!;
          return { name, left: Math.round(b.x), right: Math.round(b.x + b.width) };
        }),
      );
      const all = edges.map((e) => `${e.name} ${e.left}–${e.right}`).join(', ');
      for (const e of edges) {
        expect(Math.abs(e.left - edges[0].left), `${e.name}: left edge; ${all}`).toBeLessThanOrEqual(1);
        expect(Math.abs(e.right - edges[0].right), `${e.name}: right edge; ${all}`).toBeLessThanOrEqual(1);
      }
    });
    await test.step('the title keeps 48px from 600px up and 34px on a phone, the lead puts the task on its own lines', async () => {
      const size = await bus.title.evaluate((h) => parseFloat(getComputedStyle(h).fontSize));
      expect(size).toBe(page.viewportSize()!.width >= 600 ? 48 : 34);
      const lines = t.lab.bus.lead.split('\n');
      expect(lines, 'the story, the unknowns, the task').toHaveLength(3);
      expect((await bus.lead.innerText()).split('\n')).toEqual(lines);
    });
    await test.step('the decide table has a column per level; under 960px each level is a card of its own cells', async () => {
      await bus.more.locator('summary').click();
      const levels = ['unit', 'integration', 'system', 'acceptance'] as const;
      const heads = bus.decideTable.getByRole('columnheader');
      await expect(heads).toHaveText(levels.map((l) => t.lab.bus.levels[l]));
      const width = page.viewportSize()!.width;
      const box = async (l: Locator) => (await l.boundingBox())!;
      for (const [c, level] of levels.entries()) {
        const head = await box(heads.nth(c));
        const cells = bus.decideTable.locator(`td[data-level="${level}"]`);
        await expect(cells).toHaveCount(Object.keys(t.lab.bus.decideRows).length);
        const first = await box(cells.first());
        const last = await box(cells.last());
        if (width < 960) {
          expect(first.y, `${level}: its cells come under its head`).toBeGreaterThanOrEqual(head.y + head.height - 1);
          if (c < levels.length - 1) {
            const next = await box(heads.nth(c + 1));
            expect(next.y, `${level}: the next level starts after its last cell`).toBeGreaterThanOrEqual(
              last.y + last.height - 1,
            );
          }
        } else {
          expect(Math.abs(first.x - head.x), `${level}: its cells stand in its column`).toBeLessThanOrEqual(1);
        }
      }
    });
    await test.step('each level\'s "what I want to check" has one keyword, underlined in the level colour, and no raw markup', async () => {
      const levels = ['unit', 'integration', 'system', 'acceptance'] as const;
      for (const level of levels) {
        const cell = bus.checkCell(level);
        const kw = bus.keywords(cell);
        await expect(kw, `${level}: one keyword`).toHaveCount(1);
        await expect(kw).not.toBeEmpty();
        await expect(cell).not.toContainText('*');
        const [line, colour] = await kw.evaluate((el) => {
          const s = getComputedStyle(el);
          return [s.textDecorationLine, s.textDecorationColor];
        });
        expect(line, `${level}: the keyword is underlined`).toContain('underline');
        const head = bus.decideTable.locator(`thead th[data-level="${level}"]`);
        expect(colour, `${level}: underline in the level colour`).toBe(
          await head.evaluate((el) => getComputedStyle(el).color),
        );
      }
    });
  },
);

test(
  'Bus page passes axe in light and dark theme, before and after all answers are shown @Tce38970b',
  { tag: [TAG.lab, TAG.a11y] },
  async ({ busPage: bus, axe, lang }) => {
    for (const theme of THEMES) {
      await test.step(`${theme}: before the answers`, async () => {
        await axe.theme(theme);
        await bus.open(lang);
        await axe.expectNoViolations(`${theme}, bus page`);
      });
      await test.step(`${theme}: a wrong pick, then all answers shown`, async () => {
        await bus.option('A', 'unit').click();
        await bus.showAll.click();
        await axe.expectNoViolations(`${theme}, bus page solved`);
      });
    }
  },
);
