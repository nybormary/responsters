// The day row under a git card (RSP-226): neighbouring days in the order by meaning, linked by the visitor's date, and
// a card page whose day has come opens its door on the wall. testomat.io folder "Git cards", suite "Git card pages
// (RSP-199)". The browser clock is set on the wall first (openOnDay); it stays for the card pages opened after it.
import { test, expect, TAG, GIT_CARDS, textsFor } from '../fixtures';
import { addDays, dayMonth } from '../../site/js/util.js';

const card = (day: number) => {
  const g = GIT_CARDS.find((x) => x.day === day);
  if (!g) throw new Error(`no git card on day ${day}`);
  return g;
};

// ── d9800541 ────────────────────────────────────────────────────────────────────────────────────

test(
  "The day row under a git card leads to the neighbouring days by the visitor's date, and a card whose day has come opens its door @Td9800541",
  { tag: [TAG.git] },
  async ({ gitCardPage, adventWall, page, lang }) => {
    const n = (await textsFor(lang)).git.ui.nav;
    const [d12, d13, d14] = [card(12), card(13), card(14)];

    await test.step('day 13: 12 is a link, 13 is this day, 14 is locked and says when it opens', async () => {
      const start = await adventWall.openOnDay(lang, 13).then(() => adventWall.start());
      await gitCardPage.open(lang, d13.id);
      await expect(gitCardPage.dayNow).toHaveText(new RegExp(`^${n.day(13)}13$`));
      await expect(gitCardPage.dayRow.getByRole('link'), 'this day is not a link').toHaveCount(1);
      await expect(gitCardPage.dayPrev).toHaveAttribute('href', `/${lang}/git/${d12.id}/`);
      await expect(page.getByRole('link', { name: `${n.prev} ${n.day(12)} ${d12.name}` })).toBeVisible();
      await expect(gitCardPage.dayNext).not.toHaveAttribute('href', /./);
      await expect(gitCardPage.dayNext).toHaveClass(/\blocked\b/);
      await expect(gitCardPage.dayNext.locator('.g-day-from')).toHaveText(
        `, ${n.from(dayMonth(lang, addDays(start, 13)))}`,
      );
    });

    await test.step('the previous day opens the day-12 card page in the same language', async () => {
      await gitCardPage.dayPrev.click();
      await expect(page).toHaveURL(new RegExp(`/${lang}/git/${d12.id}/$`));
      await expect(gitCardPage.dayNow).toHaveText(new RegExp(`${n.day(12)}12$`));
    });

    await test.step('day 20: the missed day 14 is a link from day 13', async () => {
      await adventWall.openOnDay(lang, 20);
      await gitCardPage.open(lang, d13.id);
      await expect(gitCardPage.dayNext).toHaveAttribute('href', `/${lang}/git/${d14.id}/`);
      await expect(gitCardPage.dayNext).not.toHaveClass(/\blocked\b/);
    });

    await test.step('day 1 has no previous, the last card in the order by meaning has no next', async () => {
      await gitCardPage.open(lang, card(1).id);
      await expect(gitCardPage.dayPrev).toHaveCount(0);
      await expect(gitCardPage.dayNext).toHaveCount(1);
      await gitCardPage.open(lang, card(25).id);
      await expect(gitCardPage.dayNext).toHaveCount(0);
      await expect(gitCardPage.dayPrev).toHaveCount(1);
    });

    await test.step('day 13 on a fresh wall: visiting card pages 13 and 14 opens door 13 only', async () => {
      await page.evaluate(() => localStorage.removeItem('gitty.opened'));
      await adventWall.openOnDay(lang, 13);
      await expect(adventWall.door(13)).not.toHaveClass(/\bopen\b/);
      await gitCardPage.open(lang, d13.id);
      await gitCardPage.open(lang, d14.id);
      await adventWall.open(lang);
      await expect(adventWall.door(13)).toHaveClass(/\bopen\b/);
      await expect(adventWall.door(14)).toHaveClass(/\blocked\b/);
      expect(await adventWall.remembered()).toEqual([d13.id]);
    });
  },
);
