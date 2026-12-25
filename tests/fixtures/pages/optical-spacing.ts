// Optical spacing on a git card page (RSP-220 AC5, Maryna 2026-11-28): the space the eye sees between a heading and its
// content and between sections. Measured in the browser from the page itself, the same in every language:
//   - from: a heading's or a text's baseline (its last line), or the bottom edge of a box (background or border);
//   - to:   the cap height of the next block's first line, or the top edge of a box in it.
// Inline pills inside running text count as text; the pill that starts an option line ("$ git add .") and the chips of
// "Often confused with" are boxes. Font metrics come from the browser's own canvas, so a font change shows up here.
//
// The breadcrumbs (RSP-234) are measured the same way: from the header (the logo, the menu, the language pill, whichever
// ends lowest) to the crumbs' caps, and from the crumbs' baseline to the next block.
import type { Page } from '@playwright/test';

type Kind = 'heading → content' | 'section → section' | 'header → breadcrumbs' | 'breadcrumbs → content';
export type Gap = { kind: Kind; from: string; to: string; gap: number };

/** Every heading → content and section → section gap on the open git card page, in CSS px (0.1 px). */
export async function opticalGaps(page: Page): Promise<Gap[]> {
  return measure(page, 'git');
}

/** The two gaps around the breadcrumbs on any open page: header → breadcrumbs, breadcrumbs → the next block. */
export async function crumbsGaps(page: Page): Promise<Gap[]> {
  return measure(page, 'crumbs');
}

async function measure(page: Page, what: 'git' | 'crumbs'): Promise<Gap[]> {
  return page.evaluate((what) => {
    const cv = document.createElement('canvas').getContext('2d') as CanvasRenderingContext2D;
    const metric = (el: Element) => {
      cv.font = getComputedStyle(el).font;
      const m = cv.measureText('H');
      return { cap: m.actualBoundingBoxAscent, desc: m.fontBoundingBoxDescent };
    };
    const isBox = (d: Element) => {
      const s = getComputedStyle(d);
      const x = d.getBoundingClientRect();
      if (x.width < 3 || x.height < 3) return false;
      if (d.matches('p code') && !d.matches('.g-opts li > p:first-child > code:first-child')) return false;
      return s.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(s.borderTopWidth) > 0;
    };
    const texts = (e: Element) => {
      const out: Text[] = [];
      const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const t = w.currentNode as Text;
        const pe = t.parentElement as Element;
        if (t.textContent?.trim() && pe.getClientRects().length && !pe.closest('.sr-only, .sr')) out.push(t);
      }
      return out;
    };
    const lines = (t: Text) => {
      const rg = document.createRange();
      rg.selectNodeContents(t);
      return [...rg.getClientRects()].filter((x) => x.width > 0);
    };
    const bottom = (e: Element) => {
      if (isBox(e)) return e.getBoundingClientRect().bottom;
      let y = -Infinity;
      const ts = texts(e);
      if (ts.length) {
        const t = ts[ts.length - 1];
        const ls = lines(t);
        y = ls[ls.length - 1].bottom - metric(t.parentElement as Element).desc;
      }
      for (const d of e.querySelectorAll('*')) if (isBox(d)) y = Math.max(y, d.getBoundingClientRect().bottom);
      return y;
    };
    const top = (e: Element) => {
      if (isBox(e)) return e.getBoundingClientRect().top;
      let y = Infinity;
      const ts = texts(e);
      if (ts.length) {
        const m = metric(ts[0].parentElement as Element);
        y = lines(ts[0])[0].bottom - m.desc - m.cap;
      }
      for (const d of e.querySelectorAll('*')) if (isBox(d)) y = Math.min(y, d.getBoundingClientRect().top);
      return y;
    };
    const name = (e: Element) =>
      e.tagName === 'H2'
        ? `«${e.textContent?.trim()}»`
        : `${e.tagName.toLowerCase()}${e.className ? '.' + String(e.className).split(' ')[0] : ''}`;
    const shown = (e: Element | null): e is Element => !!e && e.getClientRects().length > 0;
    const out: {
      kind: 'heading → content' | 'section → section' | 'header → breadcrumbs' | 'breadcrumbs → content';
      from: string;
      to: string;
      gap: number;
    }[] = [];
    const add = (kind: (typeof out)[number]['kind'], from: string, to: string, a: number, b: number) =>
      out.push({ kind, from, to, gap: Math.round((b - a) * 10) / 10 });

    if (what === 'crumbs') {
      const nav = document.querySelector('[data-testid="crumbs"]') as Element;
      // the header's own parts: its box also holds the language list, hidden until opened
      const header = [
        ...document.querySelectorAll('.site-header .site-logo, .site-header .site-nav, .site-header .langbtn'),
      ]
        .filter(shown)
        .map(bottom);
      add('header → breadcrumbs', 'header', 'breadcrumbs', Math.max(...header), top(nav));
      const next = nav.nextElementSibling as Element;
      add('breadcrumbs → content', 'breadcrumbs', name(next), bottom(nav), top(next));
      return out;
    }

    const q = (s: string) => document.querySelector(s) as Element;
    const main = q('.git-page .page-main');
    const side = q('.git-page .page-side');
    const docs = q('.git-page .g-docs');
    const card = q('.git-page .page-card');
    const docsHeading = docs.querySelector('h2') as Element;
    // inside the columns and the boxes: each block and the next one
    for (const e of document.querySelectorAll(
      '.git-page .page-main > *, .git-page .page-side > *, .git-page .g-docs > h2, .git-page .g-careful > h2',
    )) {
      const n = e.nextElementSibling;
      if (!shown(e) || !shown(n)) continue;
      add(e.tagName === 'H2' ? 'heading → content' : 'section → section', name(e), name(n), bottom(e), top(n));
    }
    if (side.getBoundingClientRect().top >= main.getBoundingClientRect().bottom - 1) {
      // one column: the side column follows the main one, «Документація» follows the side column
      const first = side.firstElementChild as Element;
      add(
        'section → section',
        'end of the main column',
        name(first),
        bottom(main.lastElementChild as Element),
        top(first),
      );
      add(
        'section → section',
        'end of the side column',
        name(docsHeading),
        bottom(side.lastElementChild as Element),
        top(docsHeading),
      );
    } else {
      // wide: the dashed line of the «Документація» strip under the tallest column, then its heading; a column ends
      // with its last visible block (after the advent the day row under the card is hidden, RSP-197)
      const line = docs.getBoundingClientRect().top;
      const end = Math.max(...[card, main, side].map((c) => bottom([...c.children].filter(shown).at(-1) as Element)));
      add('section → section', 'end of the tallest column', 'dashed line', end, line);
      add(
        'section → section',
        'dashed line',
        name(docsHeading),
        line + parseFloat(getComputedStyle(docs).borderTopWidth),
        top(docsHeading),
      );
    }
    return out;
  }, what);
}
