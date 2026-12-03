// The <head> of any page (RSP-239): site icons, link previews, title, description and the canonical address.
// Selectors live here, the expectations in the specs (Copilot review on PR #80).
import type { Page, Locator } from '@playwright/test';

export class PageHead {
  readonly page: Page;
  readonly root: Locator;

  constructor(page: Page) {
    this.page = page;
    this.root = page.locator('head');
  }

  /** <link rel="icon"> for the .ico (the browser's default address). */
  get iconIco(): Locator {
    return this.root.locator('link[rel="icon"][href="/favicon.ico"]');
  }
  /** <link rel="icon"> for the SVG, versioned like the pictures (?v=<commit>). */
  get iconSvg(): Locator {
    return this.root.locator('link[rel="icon"][type="image/svg+xml"][href^="/img/brand/favicon.svg?v="]');
  }
  /** <link rel="icon"> for a PNG of `size` px (48 and 96: square, a multiple of 48 for search results). */
  iconPng(size: 48 | 96): Locator {
    return this.root.locator(`link[rel="icon"][sizes="${size}x${size}"][href^="/img/brand/favicon-${size}.png?v="]`);
  }
  /** <link rel="apple-touch-icon">: the home-screen icon. */
  get appleTouchIcon(): Locator {
    return this.root.locator('link[rel="apple-touch-icon"][href^="/img/brand/apple-touch-icon.png?v="]');
  }
  /** <meta property="…"> of the link preview: og:title, og:image, … */
  og(property: string): Locator {
    return this.root.locator(`meta[property="${property}"]`);
  }
  /** <meta name="…">: description, twitter:card, … */
  meta(name: string): Locator {
    return this.root.locator(`meta[name="${name}"]`);
  }
  get canonical(): Locator {
    return this.root.locator('link[rel="canonical"]');
  }
}
