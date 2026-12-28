// Traps view: confusable pairs with their rule and situation drills. Pair titles are h2 under the page h1 (RSP-21).
import { BY } from '../data/http/cards.js';
import { PAIRS } from '../data/http/traps.js';
import { tx } from './state.js';
import { $, shuffle } from './util.js';
import { renderCard } from './card.js';

// The situations of a trap come in a new order on every render (RSP-75): in PAIRS the codes alternate, which gave the
// answers away. `si` stays the index in PAIRS, so the text, the answer and the test id belong together in any order.
export function renderTraps() {
  $('pairs').innerHTML = PAIRS.map((p, pi) => {
    const T = tx().traps[p.codes.join('-')];
    return `<div class="pair"><h2>${T.title}</h2><p class="rule">${T.rule}</p>
    <div class="duo" style="--n:${p.codes.length}">${p.codes.map((c) => `<div class="cf-box">${renderCard(BY[c])}</div>`).join('')}</div>
    <div class="scen">${shuffle(p.s.keys())
      .map(
        (si) =>
          `<div class="sc" id="sc-${pi}-${si}" data-testid="situation-${pi}-${si}"><p>${T.s[si]}</p><div class="btns">${p.codes.map((c) => `<button data-sc="${pi}-${si}" data-v="${c}" data-testid="answer-${c}">${c}</button>`).join('')}</div></div>`,
      )
      .join('')}</div></div>`;
  }).join('');
}
export function scAnswer(key, v) {
  const [pi, si] = key.split('-').map(Number),
    ans = PAIRS[pi].s[si],
    box = $('sc-' + key);
  if (box.querySelector('.why')) return; // answered already
  // RSP-22: aria-disabled, not disabled, so the pressed button keeps the focus; the explanation is announced below
  box.querySelectorAll('button').forEach((b) => {
    const c = +b.dataset.v;
    b.setAttribute('aria-disabled', 'true');
    if (c !== v) b.tabIndex = -1; // Copilot C20: only the pressed button stays in the Tab order, the rest do nothing now
    if (c === ans) b.classList.add('right');
    else if (c === v) b.classList.add('wrong');
  });
  const why = document.createElement('div');
  why.className = 'why';
  why.textContent = `${v === ans ? '✓' : '✗'} ${ans} ${BY[ans].n}: ${tx().cards[ans].mean}`;
  box.appendChild(why);
  $('traps-status').textContent = why.textContent; // RSP-22: a polite live region says the verdict and the reason
}
