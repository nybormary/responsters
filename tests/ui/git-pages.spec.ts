// Git card pages /<lang>/git/<id>/ (RSP-199). testomat.io folder "Git cards", suite "Git card pages (RSP-199)".
// Manual only: cc96d414 ("In git help" names the right list, section and manual).
// 2b281d82: step 1 (a card with texts, RSP-200 batch 1) and step 2 (a card without texts, while there are any).
import {
  test,
  expect,
  TAG,
  GIT_CARDS,
  GIT_EGG,
  GIT_ABOUT,
  gitHelpOf,
  LANGS,
  THEMES,
  buildOn,
  type GitCard,
} from '../fixtures';

const pick = <T>(list: T[]): T => list[Math.floor(Math.random() * list.length)];
/** The badge text as a visitor reads it: the no-break space after "git" counts as a space. */
const plain = (s: string | null) => (s ?? '').replace(/ /g, ' ').trim();

// ── aefc6e30 ────────────────────────────────────────────────────────────────────────────────────

test(
  'Every git card page opens in a random site language with its command, group and picture @Taefc6e30',
  { tag: [TAG.git] },
  async ({ gitCardPage, page, lang, texts }) => {
    const problems: string[] = [];
    // The analytics beacon loads only on mnemozoo.com and the tests block it on purpose (fixtures/analytics.ts), so on
    // production each page logs one "Failed to load resource: net::ERR_BLOCKED_BY_CLIENT" for it: not a site error.
    page.on('console', (m) => {
      if (m.type() === 'error' && !/cloudflareinsights/.test(m.location().url)) problems.push(`console: ${m.text()}`);
    });
    page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
    page.on('requestfailed', (r) => {
      if (!/cloudflareinsights/.test(r.url())) problems.push(`request failed: ${r.url()}`); // analytics is blocked on purpose
    });

    for (const g of GIT_CARDS) {
      await test.step(`${g.name}: page, command, group, picture`, async () => {
        const response = await gitCardPage.open(lang, g.id);
        expect(response.status()).toBe(200);
        await expect(gitCardPage.html).toHaveAttribute('lang', lang);
        await expect(page).toHaveTitle(new RegExp(`^${g.name.replace('.', '\\.')}(: .+)? · Mnemozoo$`));
        expect(plain(await gitCardPage.command.textContent())).toBe(g.name);
        await expect(gitCardPage.group).toHaveText(texts.git.groups[g.group as keyof typeof texts.git.groups]);
        // the picture URL carries the build's version (RSP-228): /img/git/init.svg?v=<7 hex of the commit>
        if (g.art) await expect(gitCardPage.art).toHaveAttribute('src', versioned(g.art));
        else {
          await expect(gitCardPage.art).toHaveAttribute('src', versioned(GIT_EGG.src));
          await expect(gitCardPage.art).toHaveAttribute('alt', GIT_EGG.alt);
        }
        await expect.poll(() => gitCardPage.artLoaded()).toBe(true);
      });
    }
    expect(problems, 'console errors and failed requests').toEqual([]);
  },
);

// ── b91ec8f5 ────────────────────────────────────────────────────────────────────────────────────

/** A picture URL with the build's version (RSP-228), e.g. /img/git/init.svg?v=f46b32c. */
const versioned = (src: string) => new RegExp(`^${src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\?v=[0-9a-f]{7}$`);
test.describe('Builds with a pinned date', () => {
  test.setTimeout(240_000); // six builds of the whole site (RSP-232 adds two)

  const opensBy = (g: GitCard, date: string) => date >= `2026-12-${String(g.day).padStart(2, '0')}`;

  test(
    'A git card page is hidden from search engines until its advent day @Tb91ec8f5',
    { tag: [TAG.git] },
    async ({}, testInfo) => {
      for (const date of ['2026-11-30', '2026-12-09', '2027-01-02']) {
        await test.step(`build on ${date}: open days indexed and in the sitemap, the rest noindex`, async () => {
          const build = await buildOn(date, testInfo.outputPath(`build-${date}`));
          const sitemap = await build.file('sitemap.xml');
          // The cards by name in the report (RSP-207): which are open on this date and which stay hidden.
          const names = (open: boolean) =>
            GIT_CARDS.filter((g) => opensBy(g, date) === open)
              .map((g) => g.id)
              .join(', ') || 'none';
          await test.step(`indexed, in the sitemap: ${names(true)}`, async () => {});
          await test.step(`noindex, not in the sitemap: ${names(false)}`, async () => {});
          await test.step(`checked in ${LANGS.join(', ')}`, async () => {});
          for (const lang of LANGS)
            for (const g of GIT_CARDS) {
              const url = `/${lang}/git/${g.id}/`;
              const html = await build.file(`${lang}/git/${g.id}/index.html`);
              const open = opensBy(g, date);
              expect(html.includes('<meta name="robots" content="noindex"'), `${url} noindex on ${date}`).toBe(!open);
              expect(sitemap.includes(`<loc>https://mnemozoo.com${url}</loc>`), `${url} in sitemap on ${date}`).toBe(
                open,
              );
              expect(html, `${url} canonical`).toContain(`<link rel="canonical" href="https://mnemozoo.com${url}"`);
              expect(html, `${url} hreflang`).toContain('hreflang="x-default"');
            }
          const openCount = GIT_CARDS.filter((g) => opensBy(g, date)).length;
          testInfo.annotations.push({
            type: 'open cards',
            description: `${date}: ${openCount} of ${GIT_CARDS.length}`,
          });
        });
      }

      // RSP-232: INDEX_UNTIL lets the index run ahead of the build date; the wall and home HTML stay as built.
      await test.step('build on 2026-11-30 with INDEX_UNTIL=2026-12-07: days 1–7 and the wall indexed, the rest noindex; doors and home unchanged', async () => {
        const [plainBuild, ahead] = await Promise.all([
          buildOn('2026-11-30', testInfo.outputPath('build-plain')),
          buildOn('2026-11-30', testInfo.outputPath('build-ahead'), '2026-12-01', '2026-12-07'),
        ]);
        const sitemap = await ahead.file('sitemap.xml');
        for (const lang of LANGS) {
          for (const g of GIT_CARDS) {
            const url = `/${lang}/git/${g.id}/`;
            const indexed = opensBy(g, '2026-12-07');
            const html = await ahead.file(`${lang}/git/${g.id}/index.html`);
            expect(html.includes('<meta name="robots" content="noindex"'), `${url} noindex`).toBe(!indexed);
            expect(sitemap.includes(`<loc>https://mnemozoo.com${url}</loc>`), `${url} in sitemap`).toBe(indexed);
          }
          const wall = await ahead.file(`${lang}/git/index.html`);
          expect(wall.includes('<meta name="robots" content="noindex"'), `/${lang}/git/ noindex`).toBe(false);
          expect(sitemap.includes(`<loc>https://mnemozoo.com/${lang}/git/</loc>`), `/${lang}/git/ in sitemap`).toBe(
            true,
          );
          // Only the robots line may differ: the doors (locked on 30 Nov) and the home Git enclosure stay as built.
          const noRobots = (s: string) => s.replace('\n    <meta name="robots" content="noindex" />', '');
          expect(noRobots(wall), `/${lang}/git/ doors as built on 2026-11-30`).toBe(
            noRobots(await plainBuild.file(`${lang}/git/index.html`)),
          );
          expect(await ahead.file(`${lang}/index.html`), `/${lang}/ as built on 2026-11-30`).toBe(
            await plainBuild.file(`${lang}/index.html`),
          );
        }
      });

      await test.step('an INDEX_UNTIL older than the build date is ignored: the build date decides', async () => {
        const behind = await buildOn('2026-12-09', testInfo.outputPath('build-behind'), '2026-12-01', '2026-12-01');
        const sitemap = await behind.file('sitemap.xml');
        for (const g of GIT_CARDS)
          expect(
            sitemap.includes(`<loc>https://mnemozoo.com/en/git/${g.id}/</loc>`),
            `/en/git/${g.id}/ in sitemap`,
          ).toBe(opensBy(g, '2026-12-09'));
      });

      await test.step('a date that is not YYYY-MM-DD stops the build', async () => {
        await expect(buildOn('not-a-date', testInfo.outputPath('build-bad'))).rejects.toThrow(
          /BUILD_DATE=not-a-date is not YYYY-MM-DD/,
        );
      });
    },
  );
});

// ── 756d2279 ────────────────────────────────────────────────────────────────────────────────────

test(
  "A random dangerous git command's card shows the danger mark, a random other card doesn't @T756d2279",
  { tag: [TAG.git] },
  async ({ gitCardPage, lang, texts }) => {
    const danger = pick(GIT_CARDS.filter((g) => g.danger));
    const calm = pick(GIT_CARDS.filter((g) => !g.danger));
    const cards = texts.git.cards as Record<string, { careful?: string[] }>;

    await test.step(`${danger.name}: brick-red frame and one "!" with its label`, async () => {
      await gitCardPage.open(lang, danger.id);
      await expect(gitCardPage.card).toHaveClass(/\bdanger\b/);
      await expect(gitCardPage.dangerMark).toHaveCount(1);
      await expect(gitCardPage.dangerMark).toHaveAccessibleName(texts.git.ui.danger);
      await expect(gitCardPage.careful).toHaveCount(cards[danger.id]?.careful?.length ? 1 : 0);
    });

    // a calm card can still have "Careful" for a dangerous option (stash drop, switch --discard-changes; RSP-200 AC5)
    await test.step(`${calm.name}: no danger frame, no "!"; "Careful" only if it has careful texts`, async () => {
      await gitCardPage.open(lang, calm.id);
      await expect(gitCardPage.card).not.toHaveClass(/\bdanger\b/);
      await expect(gitCardPage.dangerMark).toHaveCount(0);
      await expect(gitCardPage.careful).toHaveCount(cards[calm.id]?.careful?.length ? 1 : 0);
    });
  },
);

// ── 2b281d82 ────────────────────────────────────────────────────────────────────────────────────

/** Texts mark commands with backticks; the page shows them as <code>, so the visible text has no backticks. */
// what the visitor sees: no backticks; a manual-section link [word](#key) shows as "word ↗" (RSP-242)
const visible = (s: string) => s.replace(/`/g, '').replace(/\[([^\]]+)\]\(#[\w-]+\)/g, '$1 ↗');

type CardTexts = {
  title: string;
  line: string;
  move: string;
  hint: string;
  does: { text: string; meta: string };
  tip?: string;
  opts?: { cmd: string; text: string; meta: string }[];
  file?: { line: string; text: string; meta: string }[];
  careful?: string[];
};

test(
  'A git card page shows only the sections that have texts: a random card with texts and a random card without @T2b281d82',
  { tag: [TAG.git] },
  async ({ gitCardPage, gitCards, adventWall, lang, texts }) => {
    // A card can have its picture's text (art) before its other texts (init, RSP-191): "with texts" means a title.
    const cards = texts.git.cards as unknown as Record<string, (Partial<CardTexts> & { art?: string }) | undefined>;

    // «Документація» (RSP-221; "Read more" until then), in this order (review of 2026-11-22): the terminal command
    // `git help <id>`, the command's line from git help in English without its name (`Create an empty Git repository…`),
    // "Section in `git help`: <section>" and the manual on git-scm.com: Ukrainian where git-scm.com has it, otherwise
    // English (2026-11-20).
    const expectReadMore = async (id: string) => {
      const g = GIT_CARDS.find((x) => x.id === id)!;
      const h = gitHelpOf(g);
      await expect(gitCardPage.helpTitle, 'documentation: section label').toHaveText(
        visible(texts.git.ui.help(`\`git help${h.list ? ' ' + h.list : ''}\``)),
      );
      await expect(gitCardPage.helpSection, 'documentation: section, English').toHaveText(h.section);
      await expect(gitCardPage.helpMore, 'documentation: git help').toHaveText(`$ git help ${id}`);
      await expect(gitCardPage.helpName, 'documentation: the git help line, English').toHaveText(GIT_ABOUT[id]);
      if (lang !== 'en') await expect(gitCardPage.helpName).toHaveAttribute('lang', 'en');
      const items = gitCardPage.links.getByRole('listitem');
      await expect(items.nth(0), 'documentation, 1st: git help <id>').toContainText(`$ git help ${id}`);
      await expect(items.nth(1), 'documentation, 2nd: the git help line').toHaveText(GIT_ABOUT[id]);
      await expect(items.nth(2), 'documentation, 3rd: section in git help').toContainText(h.section);
      await expect(items.nth(3), 'documentation, 4th: git-scm.com').toContainText(texts.git.ui.manual);
      const page = id === 'gitignore' ? 'gitignore' : `git-${id}`;
      const manual = gitCardPage.manual.getByRole('link', { name: texts.git.ui.manual });
      await expect(manual, 'documentation: git-scm.com').toHaveAttribute(
        'href',
        `https://git-scm.com/docs/${page}${lang === 'uk' ? '/uk' : ''}`,
      );
    };
    const g = pick(GIT_CARDS.filter((x) => cards[x.id]?.title));
    const t = cards[g.id] as CardTexts;
    await test.step(`${g.name} (with texts): card texts, What it does, tip, Options, Often confused with`, async () => {
      // After the advent every card is open, so "Often confused with" links to every card that has a page
      // (RSP-237: before a card's day its chip has no link); without a fixed clock the result would depend on today.
      await gitCards.openAfterAdvent(lang);
      await gitCardPage.open(lang, g.id);
      await expect(gitCardPage.title).toHaveText(t.title);
      await expect(gitCardPage.caption).toHaveText(t.line);
      await expect(gitCardPage.move).toHaveText(t.move);
      await expect(gitCardPage.hint).toHaveText(t.hint);
      await expect(gitCardPage.does).toContainText(visible(t.does.text));
      await expect(gitCardPage.metaOf(gitCardPage.does)).toHaveText(visible(t.does.meta));
      // outside links (not git's documentation, e.g. GitHub Docs on fork for clone) end the tip (RSP-221)
      const outside = (g.links ?? []).map((l) => ` ${l.label[lang] ?? l.label.en} ↗`).join('');
      if (t.tip) await expect(gitCardPage.tip).toHaveText(`${texts.git.ui.tip}. ${visible(t.tip)}${outside}`);
      // "Careful" on every card with careful texts, danger mark or not (RSP-200 AC5, 2026-11-21)
      const careful = t.careful ?? [];
      await expect(gitCardPage.careful).toHaveCount(careful.length ? 1 : 0);
      for (const p of careful) await expect(gitCardPage.careful, `careful: ${p}`).toContainText(visible(p));
      // .gitignore is a file: its patterns are lines of the file under its name, its option is a command (variant B)
      const file = t.file ?? [];
      await expect(gitCardPage.fileLines).toHaveCount(file.length);
      if (file.length) await expect(gitCardPage.file.locator('figcaption')).toHaveText(g.name);
      for (const [i, l] of file.entries()) {
        const item = gitCardPage.fileLines.nth(i);
        await expect(item.locator('code').first(), `file line ${l.line}`).toHaveText(l.line);
        await expect(item, `file line ${l.line}: text`).toContainText(visible(l.text));
        await expect(gitCardPage.metaOf(item), `file line ${l.line}: metaphor`).toHaveText(visible(l.meta));
      }
      const opts = t.opts ?? [];
      await expect(gitCardPage.options).toHaveCount(opts.length);
      for (const [i, o] of opts.entries()) {
        const item = gitCardPage.options.nth(i);
        await expect(item, `option ${o.cmd}`).toContainText(o.cmd);
        await expect(item, `option ${o.cmd}: text`).toContainText(visible(o.text));
        await expect(gitCardPage.metaOf(item), `option ${o.cmd}: metaphor`).toHaveText(visible(o.meta));
      }
      for (const name of g.conf ?? []) {
        const own = GIT_CARDS.find((x) => x.name === name);
        const chip = gitCardPage.confused.getByText(name, { exact: true });
        await expect(chip, `often confused with: ${name}`).toBeVisible();
        if (own)
          await expect(gitCardPage.confused.getByRole('link', { name })).toHaveAttribute(
            'href',
            `/${lang}/git/${own.id}/`,
          );
        else await expect(gitCardPage.confused.getByRole('link', { name })).toHaveCount(0);
      }
      for (const l of g.links ?? []) {
        const a = gitCardPage.tip.getByRole('link', { name: new RegExp(l.label[lang] ?? l.label.en) });
        await expect(a, `tip link: ${l.u}`).toHaveAttribute('href', l.u);
      }
      // «Документація» holds git's own documentation only: no outside link there (RSP-221 AC3)
      await expect(gitCardPage.links.getByRole('listitem')).toHaveCount(4);
      await expectReadMore(g.id);
      await expect(gitCardPage.root).not.toContainText('undefined');
    });

    // RSP-237 (found on production 2026-12-01): a card in "Often confused with" whose advent day hasn't come is a chip
    // without a link (by the visitor's date, like the day row); on its day it becomes a link.
    // The last day is left out: the advent ends on it, there is no wall to set the clock on (RSP-197).
    const lastDay = Math.max(...GIT_CARDS.map((x) => x.day ?? 0));
    const pairs = GIT_CARDS.flatMap((x) =>
      (x.conf ?? []).flatMap((name) => {
        const other = GIT_CARDS.find((y) => y.name === name && y.day && y.day > 1 && y.day < lastDay);
        return other ? [{ card: x, other }] : [];
      }),
    );
    const { card, other } = pick(pairs);
    await test.step(`${card.name}: "${other.name}" is a chip without a link on day ${other.day! - 1}, a link on day ${other.day}`, async () => {
      await adventWall.openOnDay(lang, other.day! - 1);
      await gitCardPage.open(lang, card.id);
      await expect(gitCardPage.confused.getByText(other.name, { exact: true })).toBeVisible();
      await expect(gitCardPage.confused.getByRole('link', { name: other.name })).toHaveCount(0);
      await adventWall.openOnDay(lang, other.day!);
      await gitCardPage.open(lang, card.id);
      await expect(gitCardPage.confused.getByRole('link', { name: other.name })).toHaveAttribute(
        'href',
        `/${lang}/git/${other.id}/`,
      );
    });

    const bare = GIT_CARDS.filter((x) => !cards[x.id]?.title && !x.conf);
    if (bare.length === 0) return; // RSP-200: once every card has texts, step 2 has nothing to check
    const b = pick(bare);
    await test.step(`${b.name} (no texts yet): no empty sections, the card and "In git help" only`, async () => {
      await gitCardPage.open(lang, b.id);
      await expect(gitCardPage.command).toBeVisible();
      await expect(gitCardPage.mainHeadings).toHaveCount(0);
      await expect(gitCardPage.careful).toHaveCount(0);
      await expect(gitCardPage.confused).toHaveCount(0);
      await expect(gitCardPage.tip).toHaveCount(0);
      // only the «Документація» items every card has: "Section in git help: <section>", `$ git help <id>`, its git
      // help line, git-scm.com
      await expect(gitCardPage.links.getByRole('listitem')).toHaveCount(4);
      await expectReadMore(b.id);
      await expect(gitCardPage.helpSection).toBeVisible();
      await expect(gitCardPage.root).not.toContainText('undefined');
    });
  },
);

// ── 4354a333 ────────────────────────────────────────────────────────────────────────────────────
// Found on PR #55 (2026-11-17): dark text on dark chips in the dark theme. axe's color-contrast rule (WCAG AA) measures
// every visible text; the wall is checked on advent day 10 with one door opened, so paper doors with both flags, a
// locked door and an open door are all on screen.

test(
  'Every text on a random git card page and the advent wall has enough contrast in the light and the dark theme @T4354a333',
  { tag: [TAG.git] },
  async ({ gitCardPage, adventWall, axe, lang }) => {
    const g = pick(GIT_CARDS.filter((x) => x.conf?.length && x.day <= 10));
    for (const theme of THEMES) {
      await test.step(`${theme}: ${g.name} card page (chips, code pills, tip, Documentation)`, async () => {
        await axe.theme(theme);
        // The browser clock on advent day 10 first (it stays for the next pages): the card page marks its door opened
        // only once its day has come (RSP-226), so without it the result would depend on today's date.
        await adventWall.openOnDay(lang, 10);
        await gitCardPage.open(lang, g.id);
        await axe.expectNoViolations(`${theme}, git card page ${g.name}`);
      });
      // The card page just visited marks its door opened (RSP-226, 2026-11-27), and the wall remembers it (RSP-196):
      // door g.day is open on the wall without a click, in both themes.
      await test.step(`${theme}: the advent wall on day 10, door ${g.day} open (its card page was visited)`, async () => {
        await adventWall.openOnDay(lang, 10);
        await expect(adventWall.door(g.day)).toHaveClass(/\bopen\b/);
        await adventWall.settled(g.day);
        await axe.expectNoViolations(`${theme}, advent wall`);
      });
    }
  },
);

// RSP-242 (Maryna, 2026-12-02): the status card names the short marks it needs (M, A, ??, U — a conflict to resolve)
// and links "etc." to the Output section of the git-status manual, where every mark is listed. The default run checks
// the address against anchors pinned here (read on git-scm.com 2026-12-03: uk «ВИВІД» = _вивід); that they still
// exist on git-scm.com is the opt-in @external test below, so a slow or changed outside site never turns CI red.
const OUTPUT_ANCHOR = { en: '_output', uk: '_вивід' } as const;

test(
  '"etc." in the git status -s option links to the Output section of the manual, in the page language where git-scm.com has it @Te6e02546',
  { tag: [TAG.git] },
  async ({ gitCardPage, adventWall, lang }) => {
    await adventWall.openOnDay(lang, 2); // the status card's day: its page is open
    await gitCardPage.open(lang, 'status');
    const link = gitCardPage.manualSectionLinks;
    await expect(link, 'one "etc." link, in the git status -s option').toHaveCount(1);
    await expect(gitCardPage.options.filter({ hasText: 'git status -s' }).getByRole('link')).toHaveCount(1);
    const href = (await link.getAttribute('href'))!;
    const manual = (await gitCardPage.manual.getByRole('link').getAttribute('href'))!;
    const [base, anchor] = href.split('#');
    expect(base, 'the same manual as «Документація»').toBe(manual);
    await expect(link).toHaveAttribute('target', '_blank');
    const own = manual.endsWith(`/${lang}`);
    if (own) await expect(link).not.toHaveAttribute('hreflang', /./);
    else await expect(link).toHaveAttribute('hreflang', 'en');
    const expected = own ? OUTPUT_ANCHOR[lang as keyof typeof OUTPUT_ANCHOR] : OUTPUT_ANCHOR.en;
    expect(decodeURIComponent(anchor), 'the Output section of this manual').toBe(expected);
  },
);

// Opt-in (`npm run test:external`, never in the default run or CI): the pinned anchors still exist in the manuals
// git-scm.com serves today. Run it when touching these links and before a release; a failure means git-scm.com
// renamed the section: update OUTPUT_ANCHOR and SECTION_ANCHORS in site/js/gitcard.js.
test(
  'The Output sections the "etc." links point to still exist on git-scm.com, in English and in Ukrainian @T53b8352b',
  { tag: [TAG.git, TAG.external] },
  async ({ page }) => {
    for (const [base, anchor] of [
      ['https://git-scm.com/docs/git-status', OUTPUT_ANCHOR.en],
      ['https://git-scm.com/docs/git-status/uk', OUTPUT_ANCHOR.uk],
    ]) {
      const target = await page.request.get(base);
      expect(target.status(), base).toBe(200);
      expect(await target.text(), `section #${anchor} on ${base}`).toContain(`id="${anchor}"`);
    }
  },
);
