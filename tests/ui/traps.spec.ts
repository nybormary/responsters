// Traps: the order of the situations.
// testomat.io folder "Traps", suite "Order of situations (RSP-75)".
import { test, expect, TAG, markOf } from '../fixtures';
import { PAIRS } from '../../site/data/http/traps.js';

/** The order in the data: 0, 1, 2… in every trap. */
const DATA_ORDER = PAIRS.map((p) => p.s.map((_, i) => i));

// ── 253a6417 ────────────────────────────────────────────────────────────────────────────────────
// The orders of all 13 traps are compared together: one trap may repeat its order by chance, all of them at once
// practically can't (less than one in 10^12).

test('Situations come in a new order on every visit to Traps @T253a6417', { tag: [TAG.traps] }, async ({ app }) => {
  const seen = [DATA_ORDER];
  const expectNewOrder = async () => {
    await expect(app.trapTitles).toHaveCount(PAIRS.length);
    const order = await app.situationOrder();
    expect(
      order.map((trap) => [...trap].sort((a, b) => a - b)),
      'every trap has all its situations, each once',
    ).toEqual(DATA_ORDER);
    for (const earlier of seen) expect(order, 'not the order in PAIRS or of an earlier visit').not.toEqual(earlier);
    seen.push(order);
  };

  await test.step('open Traps', async () => {
    await app.open('traps');
    await expectNewOrder();
  });
  await test.step('reload', async () => {
    await app.reload();
    await expectNewOrder();
  });
  await test.step('go to the Collection and back to Traps', async () => {
    await app.tab('collection').click();
    await expect(app.view('traps')).toBeHidden();
    await app.tab('traps').click();
    await expect(app.view('traps')).toBeVisible();
    await expectNewOrder();
  });
});

// ── e79d4a96 ────────────────────────────────────────────────────────────────────────────────────

test(
  'After the shuffle every situation keeps its own text and right answer @Te79d4a96',
  { tag: [TAG.traps] },
  async ({ app, texts }) => {
    await app.open('traps');
    const order = await app.situationOrder();
    expect(order).toHaveLength(PAIRS.length);

    for (const [pair, { codes, s: answers }] of PAIRS.entries()) {
      const key = codes.join('-') as keyof typeof texts.traps;
      await test.step(`${key}: the first code pressed in every situation, from top to bottom`, async () => {
        const marks = async (line: number) => {
          const buttons = await app.situationAnswers(pair, line).all();
          return Promise.all(buttons.map(markOf));
        };
        const marked = (line: number) =>
          codes.map((c) => (c === answers[line] ? 'right' : c === codes[0] ? 'wrong' : 'plain'));

        for (const line of order[pair]) {
          const situation = app.situation(pair, line);
          await expect(situation).toContainText(texts.traps[key].s[line]);
          expect(await marks(line), 'no marks before the answer').toEqual(codes.map(() => 'plain'));
          await app.situationAnswers(pair, line).first().click();
          expect(await marks(line), `right answer: ${answers[line]}`).toEqual(marked(line));
          await expect(situation).toContainText(texts.cards[answers[line] as keyof typeof texts.cards].mean);
        }
        for (const line of order[pair]) expect(await marks(line), 'the marks stay').toEqual(marked(line));
      });
    }
  },
);
