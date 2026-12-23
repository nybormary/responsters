// Lab › Test algebra › "The bus that never was" /<lang>/lab/algebra/bus/ (RSP-251): a route screen and a bus stop with
// four test levels marked as unknowns A–D, one question per letter, one answer field under them. Without JavaScript the
// field is a <details> with all answers; with it, level buttons check a pick, colour the letter's marks in the picture
// and add the answer to the field.
import type { Page, Locator } from '@playwright/test';
import { TID } from '../locators';
import { BUS_LEVELS, BUS_DEBUG } from '../../../scripts/lab-bus.mjs';

export { BUS_LEVELS, BUS_DEBUG };

/** How a letter's marks are drawn: the dash pattern and width of its first mark, and its stroke colour. */
export type MarkLook = { dash: string; width: string; color: string };

export class LabBusPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open(lang: string): Promise<void> {
    await this.page.goto(`/${lang}/lab/algebra/bus/`);
  }

  get main(): Locator {
    return this.page.getByTestId(TID.busPage);
  }
  get screen(): Locator {
    return this.page.getByTestId(TID.busScreen);
  }
  get stop(): Locator {
    return this.page.getByTestId(TID.busStop);
  }
  mark(letter: string): Locator {
    return this.page.getByTestId(TID.busMark(letter));
  }
  question(letter: string): Locator {
    return this.page.getByTestId(TID.busQuestion(letter));
  }
  options(letter: string): Locator {
    return this.page.getByTestId(TID.busOptions(letter));
  }
  /** A level button of a question (its name gains ✓ / ✗ once picked, so it is found by its level). */
  option(letter: string, level: string): Locator {
    return this.options(letter)
      .getByTestId(TID.busOption)
      .and(this.page.locator(`[data-level="${level}"]`));
  }
  status(letter: string): Locator {
    return this.page.getByTestId(TID.busStatus(letter));
  }
  answer(letter: string): Locator {
    return this.page.getByTestId(TID.busAnswer(letter));
  }
  /** The one answer field under the questions. */
  get key(): Locator {
    return this.page.getByTestId(TID.busKey);
  }
  /** The folded breakdown under the quiz (a <details>). */
  get more(): Locator {
    return this.page.getByTestId(TID.busMore);
  }
  /** Whether the breakdown is open. */
  async moreOpen(): Promise<boolean> {
    return this.more.evaluate((d) => (d as HTMLDetailsElement).open);
  }
  /** The level icon inside an element (each level has its own drawing). */
  icon(within: Locator): Locator {
    return within.locator('svg.bus-icon');
  }
  get lead(): Locator {
    return this.page.getByTestId(TID.busLead);
  }
  get title(): Locator {
    return this.main.getByRole('heading', { level: 1 });
  }
  /** The blocks under the breadcrumbs that share one left and one right edge (review 24); the answer field and the
   * table are checked where they show. */
  get edgeBlocks(): Record<string, Locator> {
    return {
      lead: this.lead,
      pictures: this.page.getByTestId(TID.busPictures),
      questions: this.page.getByTestId(TID.busQuestionList),
      breakdown: this.more,
      moral: this.page.getByTestId(TID.busMoral),
      debug: this.debug,
      bonus: this.bonus,
      serious: this.serious,
      note: this.page.getByTestId(TID.busNote),
    };
  }
  get bonus(): Locator {
    return this.page.getByTestId(TID.busBonus);
  }
  /** One level's line in the philologists' bonus. */
  bonusLine(level: string): Locator {
    return this.bonus.locator(`li[data-level="${level}"]`);
  }
  get istqbLink(): Locator {
    return this.page.getByTestId(TID.busIstqbLink);
  }
  get decideTable(): Locator {
    return this.page.getByTestId(TID.busDecideTable);
  }
  /** A level's cell in the decide table's first row ("What I want to check"). */
  checkCell(level: string): Locator {
    return this.decideTable.locator(`td[data-level="${level}"][data-r="0"]`);
  }
  /** The underlined keyword(s) inside a cell. */
  keywords(within: Locator): Locator {
    return within.locator('u.bus-kw');
  }
  get showAll(): Locator {
    return this.page.getByTestId(TID.busShowAll);
  }
  /** Round 1's link to round 2 (RSP-274). */
  get next(): Locator {
    return this.page.getByTestId(TID.busNext);
  }
  /** Round 2 "Shall we debug?": its cards use question(id), options(id), status(id), answer(id) like round 1. */
  get debug(): Locator {
    return this.page.getByTestId(TID.busDebug);
  }
  get debugKey(): Locator {
    return this.page.getByTestId(TID.busDebugKey);
  }
  get debugShowAll(): Locator {
    return this.page.getByTestId(TID.busDebugShowAll);
  }
  /** The folded "And now, a bit more seriously" (a <details>). */
  get serious(): Locator {
    return this.page.getByTestId(TID.busSerious);
  }
  get algebraLink(): Locator {
    return this.page.getByTestId(TID.labLinkAlgebra);
  }
  get busCard(): Locator {
    return this.page.getByTestId(TID.labCardBus);
  }

  /** The look of a letter's first mark, as the browser draws it. */
  async markLook(letter: string): Promise<MarkLook> {
    return this.mark(letter)
      .locator(':scope > :first-child')
      .evaluate((el) => {
        const s = getComputedStyle(el);
        return { dash: s.strokeDasharray, width: s.strokeWidth, color: s.stroke };
      });
  }
  /** A button's struck-through look and its marker text (✓ / ✗ from ::before). */
  async optionLook(button: Locator): Promise<{ line: string; marker: string }> {
    return button.evaluate((b) => ({
      line: getComputedStyle(b).textDecorationLine,
      marker: getComputedStyle(b, '::before').content,
    }));
  }
  /** The ink colour of the page (--ink), as the browser writes a stroke colour. */
  async inkColor(): Promise<string> {
    return this.page.evaluate((screen) => {
      const probe = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      probe.style.stroke = 'var(--ink)';
      document.querySelector(`[data-testid="${screen}"]`)!.append(probe);
      const c = getComputedStyle(probe).stroke;
      probe.remove();
      return c;
    }, TID.busScreen);
  }
  /** The site's smallest text size (--fs-min), in px. */
  async minFontSize(): Promise<number> {
    return this.page.evaluate(() =>
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs-min')),
    );
  }
  /** The smallest drawn size of the text in a picture, in CSS pixels (its font size times the picture's scale). */
  async smallestText(svg: Locator): Promise<number> {
    return svg.evaluate((el) => {
      const s = el as SVGSVGElement;
      const scale = s.getBoundingClientRect().width / s.viewBox.baseVal.width;
      return Math.min(...[...s.querySelectorAll('text')].map((t) => parseFloat(getComputedStyle(t).fontSize) * scale));
    });
  }
}
