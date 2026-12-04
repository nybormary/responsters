// "What's new" page (RSP-145): the "Spotted a bug?" line under every entry (RSP-230).
// testomat.io folder "Navigation", suite "What's new (RSP-145)".
import { test, expect, TAG, ORIGIN, textsFor } from '../fixtures';
import { NEWS } from '../../site/data/news.js';

/** subject and body of a mailto: link */
const mailParts = (href: string | null) => {
  const [to, query = ''] = (href ?? '').split('?');
  const q = new URLSearchParams(query);
  return { to, subject: q.get('subject'), body: q.get('body') };
};

// ── 78d08399 ────────────────────────────────────────────────────────────────────────────────────

test(
  'Every entry on the What\'s new page ends with "Spotted a bug?", a mail naming the entry @T78d08399',
  { tag: [TAG.navigation] },
  async ({ page, lang }) => {
    const t = await textsFor(lang);
    await page.goto(`/${lang}/news/`);
    const entries = page.locator('[data-testid^="news-entry-"]');
    await expect(entries, 'one entry per release in site/data/news.js').toHaveCount(NEWS.length);
    for (const e of NEWS) {
      await test.step(`entry ${e.id}: the line is its last thing, the mail names it`, async () => {
        const entry = page.getByTestId(`news-entry-${e.id}`);
        const title = t.news.entries[e.id as keyof typeof t.news.entries].title;
        const link = entry.getByTestId(`news-bug-${e.id}`);
        await expect(link).toHaveText(new RegExp(`^${t.news.bug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
        await expect(link, 'screen readers hear that it is a mail').toHaveAccessibleName(
          `${t.news.bug} (${t.site.mail})`,
        );
        // the last thing in the entry, after the items
        await expect(entry.locator('div > :last-child')).toHaveClass('news-bug');
        const parts = mailParts(await link.getAttribute('href'));
        expect(parts.to).toBe('mailto:clapsy@mnemozoo.com');
        expect(parts.subject).toBe(t.news.bugSubject(title));
        expect(parts.subject).toContain(title);
        expect(parts.body).toBe(`${t.site.page}: ${ORIGIN}/${lang}/news/`);
      });
    }
  },
);

// RSP-238: an item a visitor reported carries the label news.reported after its text; the other items carry none.
// Which items: `reported` (item indexes) in site/data/news.js.
test(
  'Items a visitor reported carry the "Reported by a visitor" label in the page language, the other items none @Teb8d8f1f',
  { tag: [TAG.navigation] },
  async ({ page, lang }) => {
    const t = await textsFor(lang);
    await page.goto(`/${lang}/news/`);
    const marked = NEWS.flatMap((e) => (e as { reported?: number[] }).reported ?? []);
    expect(marked.length, 'at least one reported item in site/data/news.js').toBeGreaterThan(0);
    await expect(page.getByTestId('news-reported'), 'one label per reported item').toHaveCount(marked.length);
    for (const e of NEWS) {
      const reported = (e as { reported?: number[] }).reported ?? [];
      const items = page.getByTestId(`news-entry-${e.id}`).locator('.news-items > li');
      for (const [i] of e.kinds.entries()) {
        const label = items.nth(i).getByTestId('news-reported');
        if (reported.includes(i)) {
          await expect(label, `${e.id} item ${i}: the label`).toHaveText(t.news.reported);
          await expect(label, 'muted, not a chip').toBeVisible();
        } else await expect(label, `${e.id} item ${i}: no label`).toHaveCount(0);
      }
    }
  },
);
