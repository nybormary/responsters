// Optical spacing on the git card pages (RSP-220 AC5, Maryna 2026-11-28; replaces RSP-221's box-to-box 4px / 18px).
// testomat.io folder "Git cards", suite "Git card pages (RSP-199)".
// How the gaps are measured: tests/fixtures/pages/optical-spacing.ts.
import { test, expect, TAG, GIT_CARDS, opticalGaps } from '../fixtures';

/** The space the eye sees, from a heading to its content and between sections (Maryna chose 24 / 24 on 2026-11-28). */
const EYE = 24;
/** Rounding of line boxes and font metrics; a wrong margin is off by 4px or more. */
const SLACK = 1.5;

// ── d4689547 ────────────────────────────────────────────────────────────────────────────────────────

test(
  'On every git card page the eye sees 24px from a heading to its content and between sections @Td4689547',
  { tag: [TAG.git] },
  async ({ gitCardPage, lang }) => {
    const off: string[] = [];
    for (const g of GIT_CARDS) {
      await test.step(`${g.name}: heading → content and section → section`, async () => {
        await gitCardPage.open(lang, g.id);
        // the site's own fonts only: a browser fallback ("monospace") has other line metrics on every system, so the
        // spacing would hold on Linux and break on macOS (production run 2026-11-29)
        const fallback = await gitCardPage.page.evaluate(() =>
          [...document.querySelectorAll('.git-page code')]
            .map((c) => getComputedStyle(c).fontFamily)
            .filter((f) => !f.startsWith('"JetBrains Mono"')),
        );
        expect(fallback, 'code without the site mono font').toEqual([]);
        const gaps = await opticalGaps(gitCardPage.page);
        expect(gaps.length, 'gaps measured on the page').toBeGreaterThanOrEqual(6);
        for (const x of gaps)
          if (Math.abs(x.gap - EYE) > SLACK) off.push(`${g.id} (${lang}): ${x.kind}, ${x.from} → ${x.to}: ${x.gap}px`);
      });
    }
    expect(off, `gaps that are not ${EYE} ± ${SLACK}px by the eye`).toEqual([]);
  },
);
