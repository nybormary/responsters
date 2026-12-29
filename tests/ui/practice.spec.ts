// Practice: the group symbol on the pictures.
// testomat.io folder "Collection", suite "Class symbols (RSP-124)".
import { test, expect, TAG } from '../fixtures';

// ── f3113b0d ────────────────────────────────────────────────────────────────────────────────────
// RSP-142: in a top corner the symbol looked like a close button, so its corner is checked, not only that it is there.

const CORNER = 12; // px: the symbol sits this close to the picture's left and bottom edges, or closer

test('Practice picture modes show the class symbol on the art @Tf3113b0d', { tag: [TAG.practice] }, async ({ app }) => {
  const expectInCorner = async (part: ReturnType<typeof app.answer>, what: string) => {
    await expect(app.groupSymbols(part), `${what}: one symbol`).toBeVisible();
    const place = await app.groupSymbolPlace(part);
    for (const side of ['left', 'bottom'] as const) {
      expect(place[side], `${what}: inside the picture, ${side}`).toBeGreaterThanOrEqual(0);
      expect(place[side], `${what}: at the ${side} edge`).toBeLessThanOrEqual(CORNER);
    }
    expect(place.right, `${what}: not at the right edge`).toBeGreaterThan(CORNER);
    expect(place.top, `${what}: not at the top edge`).toBeGreaterThan(CORNER);
    return place;
  };

  await test.step('picture → code: the question picture has the symbol in its bottom-left corner', async () => {
    await app.open('practice');
    await expectInCorner(app.question, 'question');
    await expect(app.groupSymbols(app.view('practice')), 'the answers are codes, without symbols').toHaveCount(1);
  });
  await test.step('code → creature: every answer picture has it, clear of the creature name', async () => {
    await app.mode('code').click();
    await expect(app.groupSymbols(app.view('practice'))).toHaveCount(4);
    for (const code of await app.answerCodes()) {
      const { toName } = await expectInCorner(app.answer(code), `answer ${code}`);
      expect(toName, `answer ${code}: the symbol ends above the name`).toBeGreaterThan(0);
    }
  });
  for (const mode of ['nerd', 'hard']) {
    await test.step(`${mode}: no pictures, no symbols`, async () => {
      await app.mode(mode).click();
      await expect(app.mode(mode)).toHaveAttribute('aria-pressed', 'true');
      await expect(app.answers).toHaveCount(4);
      await expect(app.groupSymbols(app.view('practice'))).toHaveCount(0);
    });
  }
});
