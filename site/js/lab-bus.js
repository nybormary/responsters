// "The bus that never was" (RSP-251): /<lang>/lab/algebra/bus/. The reader solves the unknown test levels A–D, then
// round 2 "Shall we debug?" (RSP-274) with the same rules (Maryna, 2026-12-18). Without JavaScript the answers of a
// round are one <details> under its questions. Here the buttons (built hidden by the page) take over: a wrong pick is
// struck through and said aloud, the right one colours the card (and in round 1 the letter's marks in the picture)
// and adds its answer to the round's answer field (card order, only the solved ones). The button under the field
// shows all answers, then hides them again: the round starts over (Maryna, 2026-12-17). Once all four of round 1 are
// solved, the folded breakdown under the quiz opens and the field links to round 2. Texts come from the page
// (#bus-texts), so no language file loads.
import './site.js';

const T = JSON.parse(document.getElementById('bus-texts')?.textContent || '{}');
const fmt = (s, name) => s.replace('{0}', name);

/** One round: its cards, its answer field and its Show all button, inside `root`. */
function round(root) {
  const questions = [...root.querySelectorAll('.bus-q')];
  const key = root.querySelector('.bus-key');
  const all = root.querySelector('.bus-all');
  const next = root.querySelector('.bus-next');
  // Round 1 opens the breakdown once solved: first play, then read (Maryna, 2026-12-17).
  const more = root.dataset.more ? document.querySelector(`[data-testid="${root.dataset.more}"]`) : null;
  if (!key) return;
  const entry = (q) => key.querySelector(`.bus-answer[data-letter="${q.dataset.letter}"]`);
  const mark = (q) => root.querySelector(`.bus-mark[data-letter="${q.dataset.letter}"]`);
  const solved = (q) => 'solved' in q.dataset;
  const done = () => questions.every(solved);

  /** Label the field's button by what it does next; the link to round 2 shows once the round is solved. */
  function update() {
    if (all) all.textContent = done() ? T.hideAll : T.showAll;
    if (next) next.hidden = !done();
  }

  /** Solve one question: its right button, its answer in the field, its colour. */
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
    if (more && done()) more.open = true;
    if (!quiet)
      q.querySelector('.bus-status').textContent = fmt(T.right, q.querySelector('[data-state="right"]').dataset.name);
    update();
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
    update();
  }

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
      if (done()) return reset();
      for (const q of questions) if (!solved(q)) solve(q, true);
    });
  }
  update();
}

for (const root of document.querySelectorAll('.bus-round')) round(root);
