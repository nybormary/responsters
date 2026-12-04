// The "What's new" page /<lang>/news/ (RSP-145): one entry per release, newest first; each has items (a kind chip and
// the text, RSP-238: plus a "reported by a visitor" label) and ends with the "Spotted a bug?" mail line (RSP-230).
import type { Page, Locator } from '@playwright/test';
import { TID } from '../locators';
import { cssColor, resolveColor } from './styles';

/** How a label looks: its colour (rgb), whether it is the page's muted colour, and anything that would make it a chip. */
export type LabelLook = { color: string; muted: boolean; italic: boolean; border: string; background: string };

export class NewsPage {
  readonly page: Page;
  readonly root: Locator;

  constructor(page: Page) {
    this.page = page;
    this.root = page.getByTestId(TID.newsPage);
  }

  async open(lang: string): Promise<void> {
    await this.page.goto(`/${lang}/news/`);
  }

  /** every entry on the page */
  get entries(): Locator {
    return this.root.locator(`[data-testid^="${TID.newsEntry('')}"]`);
  }
  entry(id: string): Locator {
    return this.root.getByTestId(TID.newsEntry(id));
  }
  /** the entry's last element (the "Spotted a bug?" paragraph when the order is right) */
  lastInEntry(id: string): Locator {
    return this.entry(id).locator('div > :last-child');
  }
  bug(id: string): Locator {
    return this.entry(id).getByTestId(TID.newsBug(id));
  }
  items(id: string): Locator {
    return this.entry(id).getByTestId(TID.newsItem);
  }
  item(id: string, i: number): Locator {
    return this.items(id).nth(i);
  }
  kind(id: string, i: number): Locator {
    return this.item(id, i).getByTestId(TID.newsKind);
  }
  /** every "reported by a visitor" label on the page */
  get reported(): Locator {
    return this.root.getByTestId(TID.newsReported);
  }
  reportedOn(id: string, i: number): Locator {
    return this.item(id, i).getByTestId(TID.newsReported);
  }

  /** Colour, slant and chip-making properties of a label, with its colour compared to the theme's --muted. */
  async labelLook(label: Locator): Promise<LabelLook> {
    const muted = await resolveColor(this.page, '--muted');
    const look = await label.evaluate((e) => {
      const s = getComputedStyle(e);
      return { color: s.color, italic: s.fontStyle === 'italic', border: s.borderStyle, background: s.backgroundColor };
    });
    return { ...look, muted: look.color === muted };
  }
  /** a fully transparent colour, as the browser computes it */
  transparent(): Promise<string> {
    return cssColor(this.page, 'transparent');
  }
}
