// The git page /<lang>/git/ after the advent (RSP-197): from the last advent day by the visitor's date every card is open in an
// even grid, sorted by three buttons. The page carries the wall too (page object AdventWall); the date picks one.
import { expect, type Locator, type Page } from '@playwright/test';
import { TID } from '../locators';
import type { Lang } from '../texts';
import { GROUPS } from '../../../site/data/git/groups.js';

export const GIT_SORTS = ['process', 'alphabet', 'groups'] as const;
export type GitSort = (typeof GIT_SORTS)[number];
/** What the buttons show, the same in every language; the groups button shows the icons of the first three groups. */
export const GIT_SORT_SIGNS = { process: '1–2–3', alphabet: 'A–Z', groups: '' } as const;
/** The group keys in the order of `git help`. */
export const GIT_GROUPS = Object.keys(GROUPS) as (keyof typeof GROUPS)[];

export class GitCards {
  readonly page: Page;
  readonly root: Locator;

  constructor(page: Page) {
    this.page = page;
    this.root = page.getByTestId(TID.adventPage);
  }

  /**
   * Open the page with the browser clock at noon of the first day of the grid (the last advent day). That day comes from the
   * page: it follows the advent start of the build. The clock stays for the pages opened after it.
   */
  async openAfterAdvent(lang: Lang): Promise<void> {
    await this.page.goto(`/${lang}/git/`);
    const first = await this.root.getAttribute('data-after');
    if (!first) throw new Error('the git page has no data-after');
    await this.page.clock.setFixedTime(`${first}T12:00:00`);
    await this.page.reload();
    await expect(this.root).toBeVisible();
  }

  /** The group legend of the advent wall, in the page but hidden after the advent. */
  get legend(): Locator {
    return this.root.getByTestId(TID.adventLegend);
  }
  /** The group of sorting buttons and one button in it. */
  get sorting(): Locator {
    return this.root.getByTestId(TID.gitSort);
  }
  sortButton(sort: GitSort): Locator {
    return this.sorting.getByTestId(TID.gitSortButton(sort));
  }
  /** The groups whose icons the button shows, left to right. */
  async signGroups(sort: GitSort): Promise<string[]> {
    return this.sortButton(sort)
      .getByTestId(TID.groupIcon)
      .filter({ visible: true })
      .evaluateAll((els) => els.map((el) => (el as unknown as SVGElement).dataset.group ?? ''));
  }
  /** Whether the sign on the button is underlined (a line under text and icons alike). */
  async underlined(sort: GitSort): Promise<boolean> {
    return this.sortButton(sort).evaluate((b) => {
      const s = getComputedStyle(b.firstElementChild as Element);
      return s.borderBottomStyle === 'solid' && parseFloat(s.borderBottomWidth) >= 2;
    });
  }
  /** Everything below the buttons: the grid or the group blocks. */
  get cards(): Locator {
    return this.root.getByTestId(TID.gitCards);
  }
  /** The cards on the screen, in HTML order. */
  get items(): Locator {
    return this.cards.getByTestId(TID.gitGridCard).filter({ visible: true });
  }
  card(id: string): Locator {
    return this.items.and(this.page.locator(`[data-id="${id}"]`));
  }
  /** The group blocks on the screen (only when sorted by groups). */
  get blocks(): Locator {
    return this.cards.getByTestId(TID.gitGroupBlock).filter({ visible: true });
  }
  /** The headings of the group blocks, as a screen reader finds them. */
  get headings(): Locator {
    return this.cards.getByRole('heading', { level: 2 });
  }

  /** The card ids in `within`, in HTML order. */
  async ids(within: Locator = this.cards): Promise<string[]> {
    return within
      .getByTestId(TID.gitGridCard)
      .filter({ visible: true })
      .evaluateAll((as) => as.map((a) => (a as HTMLElement).dataset.id ?? ''));
  }

  /** The card ids as the eye reads them: row by row, left to right. */
  async idsOnScreen(): Promise<string[]> {
    return this.items.evaluateAll((as) =>
      as
        .map((a) => ({ id: (a as HTMLElement).dataset.id ?? '', box: a.getBoundingClientRect() }))
        .sort((a, b) => (Math.abs(a.box.top - b.box.top) > 5 ? a.box.top - b.box.top : a.box.left - b.box.left))
        .map((x) => x.id),
    );
  }

  /** The card id that has keyboard focus, or null. */
  async focusedId(): Promise<string | null> {
    return this.page.evaluate((id) => {
      const el = document.activeElement as HTMLElement | null;
      return el?.dataset.testid === id ? (el.dataset.id ?? null) : null;
    }, TID.gitGridCard);
  }

  /** The sorting this browser remembers (localStorage "gitty.sort"); null when nothing is saved. */
  async remembered(): Promise<string | null> {
    return this.page.evaluate(() => JSON.parse(localStorage.getItem('gitty.sort') ?? 'null') as string | null);
  }

  /** Enlarge every text on the page, like the text size setting of a phone. */
  async enlargeText(times: number): Promise<void> {
    await this.page.evaluate((k) => {
      const sizes = [...document.body.querySelectorAll<HTMLElement>('*')].map(
        (el) => [el, parseFloat(getComputedStyle(el).fontSize)] as const,
      );
      for (const [el, size] of sizes) el.style?.setProperty('font-size', `${size * k}px`, 'important');
    }, times);
  }

  /** Texts of the buttons, captions and headings that don't fit their box, and "page" if it scrolls sideways. */
  async cutTexts(): Promise<string[]> {
    return this.root.evaluate((root) => {
      const parts = root.querySelectorAll<HTMLElement>('.git-sort button, .git-grid-card-cap, .git-grid-card-cmd, h2');
      const cut = [...parts].filter((el) => el.offsetParent && el.scrollWidth > el.clientWidth + 1);
      const wide = document.documentElement.scrollWidth > document.documentElement.clientWidth;
      return [...cut.map((el) => el.textContent ?? ''), ...(wide ? ['page'] : [])];
    });
  }
}
