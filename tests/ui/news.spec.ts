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
  async ({ newsPage, lang }) => {
    const t = await textsFor(lang);
    await newsPage.open(lang);
    await expect(newsPage.entries, 'one entry per release in site/data/news.js').toHaveCount(NEWS.length);
    for (const e of NEWS) {
      await test.step(`entry ${e.id}: the line is its last thing, the mail names it`, async () => {
        const title = t.news.entries[e.id as keyof typeof t.news.entries].title;
        const link = newsPage.bug(e.id);
        await expect(link).toHaveText(new RegExp(`^${t.news.bug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
        await expect(link, 'screen readers hear that it is a mail').toHaveAccessibleName(
          `${t.news.bug} (${t.site.mail})`,
        );
        // the last thing in the entry, after the items
        await expect(newsPage.lastInEntry(e.id)).toHaveClass('news-bug');
        const parts = mailParts(await link.getAttribute('href'));
        expect(parts.to).toBe('mailto:clapsy@mnemozoo.com');
        expect(parts.subject).toBe(t.news.bugSubject(title));
        expect(parts.subject).toContain(title);
        expect(parts.body).toBe(`${t.site.page}: ${ORIGIN}/${lang}/news/`);
      });
    }
  },
);

// RSP-238: an item a visitor reported carries the label news.reported after its text, a quiet word in the muted
// colour (not a chip: the kind stays the item's one chip); the other items carry none. Which items: `reported` (item
// indexes) in site/data/news.js.
test(
  'Items a visitor reported carry the "Reported by a visitor" label in the page language, the other items none @Teb8d8f1f',
  { tag: [TAG.navigation] },
  async ({ newsPage, lang }) => {
    const t = await textsFor(lang);
    await newsPage.open(lang);
    const reportedOf = (e: (typeof NEWS)[number]) => (e as { reported?: number[] }).reported ?? [];
    const marked = NEWS.flatMap(reportedOf);
    expect(marked.length, 'at least one reported item in site/data/news.js').toBeGreaterThan(0);
    await expect(newsPage.reported, 'one label per reported item').toHaveCount(marked.length);
    const transparent = await newsPage.transparent();
    for (const e of NEWS) {
      for (const [i] of e.kinds.entries()) {
        const label = newsPage.reportedOn(e.id, i);
        if (!reportedOf(e).includes(i)) {
          await expect(label, `${e.id} item ${i}: no label`).toHaveCount(0);
          continue;
        }
        await test.step(`${e.id} item ${i}: the label, muted, not a chip`, async () => {
          await expect(label).toHaveText(t.news.reported);
          await expect(label).toBeVisible();
          const look = await newsPage.labelLook(label);
          expect(look.muted, `the muted colour (--muted), got ${look.color}`).toBe(true);
          expect(look.italic, 'italic').toBe(true);
          expect(look.border, 'no frame').toBe('none');
          expect(look.background, 'no fill').toBe(transparent);
          const chip = await newsPage.labelLook(newsPage.kind(e.id, i));
          expect(chip.border, 'the kind chip keeps its frame').not.toBe('none');
        });
      }
    }
  },
);
