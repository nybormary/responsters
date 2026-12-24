// The git page after the advent (RSP-197): from 1 January, by the visitor's date, every card stands open in an even
// grid. The build writes the cards by process; three buttons sort them. The cards themselves are moved, so the HTML
// order (Tab, screen readers) is always the order on the screen. The choice is remembered in this browser
// (localStorage "gitty.sort"); without storage the page works and starts by process.
import { storeFor } from './store.js';
import { RUBRICS } from '../data/rubrics.js';

const SORTS = ['process', 'alphabet', 'groups'];
const store = storeFor(RUBRICS.git.store);

/** True from 1 January by the visitor's date: the page's inline script has set it before the first paint. */
export const adventOver = () => document.documentElement.dataset.advent === 'over';

export function setUpCards(page) {
  document.title = document.title.replace(/^.*(?= · )/, page.dataset.titleAfter);
  const buttons = [...page.querySelectorAll('[data-testid="git-sort"] button')];
  const grid = page.querySelector('[data-testid="git-grid"]');
  const blocks = [...page.querySelectorAll('[data-testid="git-group-block"]')];
  const cards = [...grid.children];

  const show = (sort) => {
    const grouped = sort === 'groups';
    const key = sort === 'alphabet' ? 'alphabet' : 'process'; // inside a group: by process
    cards.sort((a, b) => a.dataset[key] - b.dataset[key]);
    for (const block of blocks) {
      block.hidden = !grouped;
      if (grouped) block.querySelector('ul').append(...cards.filter((c) => c.dataset.group === block.dataset.group));
    }
    if (!grouped) grid.append(...cards);
    grid.hidden = grouped;
    page.dataset.sort = sort; // the legend hides by groups: the headings say the same (advent.css)
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.sort === sort));
  };

  const saved = store.get('sort', SORTS[0]);
  show(SORTS.includes(saved) ? saved : SORTS[0]);
  for (const b of buttons)
    b.addEventListener('click', () => {
      show(b.dataset.sort);
      store.set('sort', b.dataset.sort);
    });
}
