// The guest exhibition (RSP-165): the site's shared script, and the cards turn over. Without JS both sides of a card
// show, one under the other, and there is no button. With JS the back hides and the button turns the card: a quick
// quarter turn, the sides swap, the quarter turn back (no motion with prefers-reduced-motion). The button stays in
// place and keeps the focus; its text says which side it shows next, and screen readers also hear the card's word.
import './site.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)');

for (const card of document.querySelectorAll('[data-testid="guest-card"]')) {
  const face = card.querySelector('.g-face');
  const back = card.querySelector('.g-back');
  const btn = card.querySelector('.g-turn');
  if (!(face instanceof HTMLElement) || !(back instanceof HTMLElement) || !(btn instanceof HTMLButtonElement)) continue;
  back.hidden = true;
  btn.hidden = false;
  card.classList.add('g-turnable');
  const show = (toBack) => {
    face.hidden = toBack;
    back.hidden = !toBack;
    btn.setAttribute('aria-expanded', String(toBack));
    const text = btn.querySelector('.g-turn-text');
    if (text) text.textContent = (toBack ? btn.dataset.back : btn.dataset.front) ?? '';
  };
  btn.addEventListener('click', () => {
    const toBack = back.hidden;
    if (reduce.matches) return show(toBack);
    card.classList.add('g-turning');
    setTimeout(() => {
      show(toBack);
      card.classList.remove('g-turning');
    }, 160);
  });
}
