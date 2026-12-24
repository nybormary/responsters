// The advent by the visitor's own date (RSP-195, decided 2026-11-16): the build writes the wall and the home page's
// Git enclosure as they are on the build date (the fallback without JS); here they are repainted by today in the
// visitor's time zone, so a door or the enclosure opens on its day without a deploy. ADVENT_START reaches the page
// as data-date on every door and data-advent-start on the enclosure.
// Opened doors are remembered in this browser (RSP-196): localStorage "gitty.opened" = the card ids, not the day
// numbers, so a later change of the advent order keeps what a visitor opened. A remembered door opens again only
// once its day has come; without storage (private mode, blocked) the wall works and just forgets.
import { localToday } from './util.js';
import { storeFor } from './store.js';
import { RUBRICS } from '../data/rubrics.js';
import { adventOver, setUpCards } from './git-cards.js';

const store = storeFor(RUBRICS.git.store);
/** The card id of a door, from its card page address /<lang>/git/<id>/. */
const idOf = (door) => door.dataset.href.split('/').filter(Boolean).pop();

/** Paints one door for `today`: locked (its day hasn't come), or paper with a "today" / "missed" flag. */
function paint(door, today, flags) {
  if (door.classList.contains('open')) return;
  const date = door.dataset.date;
  const locked = date > today;
  door.classList.toggle('locked', locked);
  door.classList.toggle('paper', !locked);
  door.classList.toggle('today', date === today);
  door.classList.toggle('missed', date < today);
  if (locked) {
    door.removeAttribute('href');
    door.setAttribute('aria-disabled', 'true');
  } else {
    door.setAttribute('href', door.dataset.href);
    door.removeAttribute('aria-disabled');
  }
  // the name says what the paper shows (RSP-198): "Day 5, today, …" / "Day 3, forgot? …"
  const paper = date === today ? door.dataset.labelToday : door.dataset.labelMissed;
  door.setAttribute('aria-label', locked ? door.dataset.labelLocked : paper);
  const flag = door.querySelector('[data-testid="door-flag"]');
  if (flag) flag.textContent = date === today ? flags.today : date < today ? flags.missed : '';
}

/** First click on a paper door: the paper tears, the picture and the command show; the next click follows the link. */
function reveal(door, live) {
  door.classList.remove('paper', 'today', 'missed');
  door.classList.add('open');
  door.classList.toggle('danger', 'danger' in door.dataset);
  door.removeAttribute('aria-label'); // the name now comes from the door's text (RSP-198)
  if (live) live.textContent = door.dataset.labelRevealed;
}

/** Narrow screens, where CSS shows the big copy of today's door (the same breakpoint as css/advent.css). */
const PHONE = window.matchMedia('(max-width: 759px)');

/**
 * Phone (prototype AdventPhone, 2026-11-17): a big copy of today's door above the wall, shown by CSS on narrow
 * screens only. It is the same door: opening one opens the other. No copy before the advent or after its last day.
 * The copy also shows the hint "Open today's door", so its paper name says that too (RSP-198). Keyboard: where the
 * copy shows, its twin on the wall leaves the Tab order, so Tab doesn't stop twice at the same door (RSP-198).
 */
function todayCopy(wall, today) {
  const slot = document.querySelector('[data-testid="advent-today-slot"]');
  const door = [...wall.querySelectorAll('[data-testid="advent-door"]')].find((d) => d.dataset.date === today);
  if (!slot || !door) return;
  const copy = /** @type {HTMLElement} */ (door.cloneNode(true));
  copy.dataset.testid = 'advent-today';
  copy.classList.add('door-big');
  if (copy.classList.contains('paper')) copy.setAttribute('aria-label', copy.dataset.labelBig);
  slot.replaceChildren(copy);
  const once = () => (PHONE.matches ? door.setAttribute('tabindex', '-1') : door.removeAttribute('tabindex'));
  once();
  PHONE.addEventListener('change', once);
}

function setUpWall(wall) {
  const today = localToday();
  const flags = { today: wall.dataset.flagToday, missed: wall.dataset.flagMissed };
  const live = document.querySelector('[data-testid="advent-live"]');
  const opened = new Set(store.get('opened', []));
  for (const door of wall.querySelectorAll('[data-testid="advent-door"]')) {
    paint(door, today, flags);
    if (door.classList.contains('paper') && opened.has(idOf(door))) reveal(door, null); // no announcement on load
  }
  todayCopy(wall, today); // after the restore: the big copy shows today's door as it is
  const page = wall.closest('main') ?? document;
  page.addEventListener('click', (e) => {
    const door = e.target instanceof Element ? e.target.closest('.door') : null;
    if (!door || door.classList.contains('open')) return; // an open door is a plain link to its card page
    e.preventDefault();
    if (!door.classList.contains('paper')) return;
    // the door and its big copy on a phone open together; the reveal is announced once
    for (const twin of page.querySelectorAll(`.door[data-day="${door.dataset.day}"]`)) reveal(twin, null);
    if (live) live.textContent = door.dataset.labelRevealed;
    opened.add(idOf(door));
    store.set('opened', [...opened]);
  });
}

/** The home page's Git enclosure: from the advent start (visitor's date) the open enclosure from its <template>. */
function openEnclosure(li) {
  const template = li.querySelector('template');
  if (!template || localToday() < li.dataset.adventStart) return;
  li.classList.remove('enclosure-soon');
  li.replaceChildren(template.content.cloneNode(true));
}

/**
 * The day row under a git card (RSP-226): a neighbour opens on its day by the visitor's date, like the wall's doors;
 * a missed day is open. A locked neighbour is an <a> without href: not a link, not in the Tab order.
 */
function paintDays(row) {
  const today = localToday();
  // This card counts as opened once its day has come, however the visitor got here (the day row, a shared link,
  // the browser's back button), so its door on the wall shows the picture too (Maryna, 2026-11-27).
  if (row.dataset.date && row.dataset.date <= today) {
    const opened = new Set(store.get('opened', []));
    if (!opened.has(row.dataset.id)) store.set('opened', [...opened, row.dataset.id]);
  }
  for (const day of row.querySelectorAll('a[data-date]')) {
    const locked = day.dataset.date > today;
    day.classList.toggle('locked', locked);
    if (locked) day.removeAttribute('href');
    else day.setAttribute('href', day.dataset.href);
  }
}

/**
 * "Often confused with" on a git card page (RSP-237): a card whose day hasn't come by the visitor's date is a chip
 * without href (not a link, not in the Tab order), like the day row; from its day a link.
 */
function paintConf(box) {
  const today = localToday();
  for (const a of box.querySelectorAll('a[data-date]')) {
    if (a.dataset.date > today) a.removeAttribute('href');
    else a.setAttribute('href', a.dataset.href);
  }
}

const days = document.querySelector('[data-testid="git-days"]');
if (days) {
  paintDays(days);
  if (adventOver()) days.setAttribute('aria-label', days.dataset.labelAfter);
}
const conf = document.querySelector('[data-testid="git-conf"]');
if (conf) paintConf(conf);
const page = document.querySelector('[data-testid="advent-page"]');
if (page && adventOver()) setUpCards(page);
else if (page) setUpWall(page.querySelector('[data-testid="advent-wall"]'));
const enclosure = document.querySelector('[data-testid="enclosure-git"][data-advent-start]');
if (enclosure) openEnclosure(enclosure);
