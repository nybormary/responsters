// "The bus that never was" (RSP-251): /<lang>/lab/algebra/bus/. The reader solves the unknown test levels A–D.
// Without JavaScript the answers are one <details> under the questions. Here the buttons (built hidden by the page)
// take over: a wrong pick is struck through and said aloud, the right one colours the letter's marks in the picture
// and adds its answer to the answer field (A–D order, only the solved ones). The button under the field shows all
// answers, then hides them again: the quiz starts over (Maryna, 2026-12-17). Once all four are solved, the folded
// breakdown under the quiz opens. Texts come from the page (#bus-texts),
// so no language file loads.
import './site.js';

const T = JSON.parse(document.getElementById('bus-texts')?.textContent || '{}');
const fmt = (s, name) => s.replace('{0}', name);

const questions = [...document.querySelectorAll('.bus-q')];
const key = document.querySelector('.bus-key');
const all = document.querySelector('.bus-all');
const entry = (q) => key.querySelector(`.bus-answer[data-letter="${q.dataset.letter}"]`);
const mark = (q) => document.querySelector(`.bus-mark[data-letter="${q.dataset.letter}"]`);
const solved = (q) => 'solved' in q.dataset;

/** Label the field's button by what it does next. */
function labelAll() {
  if (all) all.textContent = questions.every(solved) ? T.hideAll : T.showAll;
}

/** Once every level is solved, the breakdown opens: first play, then read (Maryna, 2026-12-17). */
const more = document.querySelector('.bus-more');

/** Solve one question: its right button, its answer in the field, its letter's colour. */
function solve(q, quiet = false) {
  const level = q.dataset.level;
  for (const b of q.querySelectorAll('.bus-opt')) {
    if (b.dataset.level === level) b.dataset.state = 'right';
    else b.disabled = true;
  }
  q.dataset.solved = '';
  entry(q).hidden = false;
  key.hidden = false;
  mark(q)?.classList.add('on');
  if (more && questions.every(solved)) more.open = true;
  if (!quiet)
    q.querySelector('.bus-status').textContent = fmt(T.right, q.querySelector('[data-state="right"]').dataset.name);
  labelAll();
}

/** Back to the start: no picks, no answers, ink only, the breakdown folded (it opened with the answers; Maryna,
 * 2026-12-18: the button that unfolds it folds it back). */
function reset() {
  for (const q of questions) {
    delete q.dataset.solved;
    for (const b of q.querySelectorAll('.bus-opt')) {
      b.disabled = false;
      delete b.dataset.state;
    }
    q.querySelector('.bus-status').textContent = '';
    entry(q).hidden = true;
    mark(q)?.classList.remove('on');
  }
  key.hidden = true;
  if (more) more.open = false;
  labelAll();
}

if (key) {
  key.open = true;
  key.querySelector('summary').hidden = true;
  key.hidden = true;
  for (const q of questions) {
    q.querySelector('.bus-opts').hidden = false;
    entry(q).hidden = true;
    for (const b of q.querySelectorAll('.bus-opt')) {
      b.addEventListener('click', () => {
        if (solved(q)) return;
        if (b.dataset.level === q.dataset.level) return solve(q);
        b.dataset.state = 'wrong';
        q.querySelector('.bus-status').textContent = fmt(T.wrong, b.dataset.name);
      });
    }
  }
  if (all) {
    all.hidden = false;
    all.addEventListener('click', () => {
      if (questions.every(solved)) return reset();
      for (const q of questions) if (!solved(q)) solve(q, true);
    });
  }
}
