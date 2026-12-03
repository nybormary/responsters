// Breadcrumbs (RSP-234): the path from Home on every page below the home page. Found by role and name on purpose:
// a <nav> landmark named in the page language is what is checked. Selectors live here (Copilot review on PR #80).
import type { Page, Locator } from '@playwright/test';
import { TID } from '../locators';
import { crumbsGaps, type Gap } from './optical-spacing';

export class Breadcrumbs {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** The breadcrumbs landmark, by its name in the page language (site.crumbs). */
  nav(name: string): Locator {
    return this.page.getByRole('navigation', { name });
  }
  /** Any breadcrumbs on the page, whatever the language. */
  get any(): Locator {
    return this.page.getByTestId(TID.crumbs);
  }
  /** The levels of the path, Home first. */
  items(nav: Locator): Locator {
    return nav.getByRole('listitem');
  }
  /** The link of a level; none on the current page. */
  link(item: Locator): Locator {
    return item.getByRole('link');
  }
  /** The current page's mark on a level (aria-current="page"). */
  current(item: Locator): Locator {
    return item.locator('[aria-current="page"]');
  }
  /** Any aria-current on a level, whatever its value. */
  anyCurrent(item: Locator): Locator {
    return item.locator('[aria-current]');
  }
  /** The two gaps around the breadcrumbs as the eye sees them, after the site's fonts have arrived. */
  async gaps(): Promise<Gap[]> {
    await this.page.evaluate(() => document.fonts.ready);
    return crumbsGaps(this.page);
  }
}
