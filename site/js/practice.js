// Practice view: pick a code (missed codes come back more often), build the options, show the round and score the answer.
import { D, BY } from '../data/http/cards.js';
import { CONF } from '../data/http/traps.js';
import { store } from './store.js';
import { state, t, tx } from './state.js';
import { $, cls, art, esc, shuffle } from './util.js';
import { clsSym } from '../data/http/classes.js';

// Weighted random pick; never the same code twice in a row.
function pick() {
  const pool = D.filter((d) => d.c !== state.last);
  const ws = pool.map((d) => state.weight[d.c] || 1),
    sum = ws.reduce((a, b) => a + b, 0);
  let r = Math.random() * sum;
  for (let i = 0; i < pool.length; i++) {
    r -= ws[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}
// Three wrong options: trap partners first, then the same class, then any other class; shuffled.
function distractors(d) {
  const conf = (CONF[d.c] || []).map((c) => BY[c]);
  const same = D.filter((x) => cls(x.c) === cls(d.c) && x.c !== d.c && !conf.includes(x));
  const other = D.filter((x) => cls(x.c) !== cls(d.c) && !conf.includes(x));
  return shuffle([...shuffle(conf), ...shuffle(same), ...shuffle(other)].slice(0, 3).concat(d));
}
// Distractors also follow RSP-101 for Hardcore: trap partners first (3 at random if more), then the same class, then any class.
export function newRound() {
  state.cur = pick();
  state.last = state.cur.c;
  state.cur.opts = distractors(state.cur);
  state.cur.done = false;
  state.cur.hinted = false;
  renderPractice();
}
// "Next" (RSP-108): new round, then bring the new question into view and move focus to it.
// On phones the answer sits under the options, so the page is scrolled down when "Next" is pressed.
// Scrolls only if the question isn't fully visible; no smooth scrolling with reduced motion.
export function nextRound() {
  newRound();
  const p = $('prompt'),
    r = p.getBoundingClientRect();
  if (r.top < 0 || r.bottom > innerHeight) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    p.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  }
  p.focus({ preventScroll: true });
}
// RSP-22: after a mode switch the focus stays on the mode button, so a polite live region says the new question.
export function announceQuestion() {
  $('practice-status').textContent = $('prompt').getAttribute('aria-label');
}
// Easter egg (Maryna 2026-12-15, after the SFDIPOT run found it): picture files are named by code (img/429-art.jpg), so
// DevTools give the answer away. We keep it and say so in two places (not the Console): Elements (a comment beside the
// quiz picture) and Network (an X-Psst header on pictures, site/_headers).
// An HTML comment, for whoever opens the picture in Elements; "--" would end the comment early.
const peekComment = () => `<!-- ${esc(t().peek).replace(/--/g, '-')} -->`;
export function renderPractice() {
  if (!state.cur) return newRound();
  $('score').textContent = t().score(state.stats.r, state.stats.t, state.stats.s);
  $('practice-status').textContent = ''; // RSP-22: the announced question is over once the round is redrawn
  const d = state.cur;
  $('stage').dataset.mode = state.mode;
  const p = $('prompt');
  const L = tx().cards[d.c],
    nerd = state.mode === 'nerd',
    hard = state.mode === 'hard';
  // Nerd mode (RSP-100): plain HTTP, no pictures and no creature names. The question is the meaning, the answer is code + status.
  // RSP-124: picture modes show the class symbol on the art, because the art's background colour hints the class
  // to people who see colour; the symbol gives the same hint without colour.
  // RSP-19: the picture has the card's scene description as alt, the same scene a sighted player sees.
  p.innerHTML =
    state.mode === 'art'
      ? `<div class="q">${t().qArt}</div><span class="artwrap">${peekComment()}<img class="art" src="${art(d.c)}" alt="${esc(L.art)}"><i class="pr-sym" data-testid="group-symbol">${clsSym(cls(d.c))}</i></span>`
      : nerd
        ? `<div class="q">${t().qArt}</div><p class="nerdq">${L.mean}</p>`
        : // Hardcore (RSP-101): the bare code; the creature name only on request, and not after the answer (the reveal has it).
          hard
          ? `<div class="q">${t().qHard}</div><div class="bigcode">${d.c}</div>${d.done ? '' : `<button class="hintbtn" id="hint" aria-expanded="${!!d.hinted}" aria-controls="hint-out">${t().hint}</button>`}<p class="hint-out" id="hint-out" aria-live="polite">${d.hinted && !d.done ? t().hintIs(d.n) : ''}</p>`
          : `<div class="q">${t().qCode}</div><div class="bigcode">${d.c}</div><div class="bigstatus">${d.s}</div>`;
  // Focus target for "Next" and a Tab stop between the modes and the answers (RSP-22): a group named after the question,
  // so screen readers read it when focused, also right after the page opens, when no mode switch has announced it.
  p.tabIndex = 0;
  p.setAttribute('role', 'group');
  p.setAttribute(
    'aria-label',
    state.mode === 'art'
      ? `${t().qArt} ${L.art}` // RSP-19: the picture, said in words
      : nerd
        ? `${t().qArt} ${L.mean}`
        : hard
          ? `${t().qHard} ${d.c}`
          : `${t().qCode} ${d.c} ${d.s}`,
  );
  // Code → creature: the picture is the clue, so the option's name is the creature's name, then the scene in words (RSP-19).
  $('opts').innerHTML = d.opts
    .map((o) => {
      const st = d.done ? (o.c === d.c ? 'right' : o.c === d.pick ? 'wrong' : '') : '';
      if (hard)
        return `<button class="opt hardopt ${st}" data-ans="${o.c}" data-testid="answer-${o.c}" ${d.done ? 'disabled' : ''}><b>${o.s}</b></button>`; // status names only, always in English
      return state.mode !== 'code'
        ? `<button class="opt ${st}" data-ans="${o.c}" data-testid="answer-${o.c}" ${d.done ? 'disabled' : ''}><b>${o.c}</b><span>${o.s}</span></button>`
        : `<button class="opt imgopt ${st}" data-ans="${o.c}" data-testid="answer-${o.c}" ${d.done ? 'disabled' : ''} aria-label="${esc(`${o.n}. ${tx().cards[o.c].art}`)}"><span class="artwrap"><img src="${art(o.c)}" alt=""><i class="pr-sym" data-testid="group-symbol">${clsSym(cls(o.c))}</i></span><span class="nm">${o.n}</span></button>`;
    })
    .join('');
  $('result').innerHTML = d.done
    ? `<div class="reveal" data-testid="feedback"><div class="txt">
     <p class="verdict ${d.pick === d.c ? 'ok' : 'no'}">${d.pick === d.c ? t().ok : t().no}</p>
     ${nerd ? `<p><b>${d.c} ${d.s}</b></p><p>${L.mean}</p><p class="ex">${L.when}</p>` : `<p><b>${d.c} ${d.s}</b> · ${d.n}</p><p>${L.mean}</p>`}
     ${hard && d.hinted && d.pick === d.c ? `<p class="ex">${t().hintUsed}</p>` : ''}
     <button class="next" id="next">${t().next} →</button></div></div>`
    : '';
}
// Hint (RSP-101): shows the creature name without redrawing, so focus stays on the button.
export function showHint() {
  const d = state.cur;
  if (!d || d.done || d.hinted) return;
  d.hinted = true;
  $('hint').setAttribute('aria-expanded', true);
  $('hint-out').textContent = t().hintIs(d.n);
}
export function answer(c) {
  if (state.cur.done) return;
  state.cur.done = true;
  state.cur.pick = c;
  state.stats.t++;
  // A right answer after the hint counts in the score but leaves the code's weight and ✓ streak as they were.
  if (c === state.cur.c && state.cur.hinted) {
    state.stats.r++;
    state.stats.s++;
  } else if (c === state.cur.c) {
    state.stats.r++;
    state.stats.s++;
    state.weight[state.cur.c] = Math.max(1, (state.weight[state.cur.c] || 1) - 1);
    state.streakBy[state.cur.c] = (state.streakBy[state.cur.c] || 0) + 1;
  } else {
    state.stats.s = 0;
    state.weight[state.cur.c] = (state.weight[state.cur.c] || 1) + 2;
    state.streakBy[state.cur.c] = 0;
  }
  store.set('weight', state.weight);
  store.set('streak', state.streakBy);
  renderPractice();
  const n = $('next');
  if (n) n.focus();
}
