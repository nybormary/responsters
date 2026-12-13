// Playground and the curl carousel (RSP-26). The learner sends a pretend form, copies the request from pretend Chrome
// DevTools as cURL (the copy is real: the clipboard), changes it in a pretend terminal and runs it against a pretend
// server. Every preset is played through to its goal; the server is pretend, so no request may leave the page.
// testomat.io: Playground › curl carousel (RSP-26). The cases are not in testomat.io yet: the @T ids get added to the
// titles once they are (docs/testing.md, "No Tests Not Matched").
import { test, expect, TAG, LANGS, resolveColor, type Texts } from '../fixtures';

/** How each preset's task changes the copied command (what the task text asks the learner to do). */
const iAfterCurl = (c: string) => c.replace(/^curl /, 'curl -i ');
const EDITS: Record<string, (c: string) => string> = {
  301: (c) => c.replace(/^curl /, 'curl -iL '),
  304: (c) => c.replace(/^curl /, `curl -i -H 'if-none-match: "v7"' `),
  400: (c) => iAfterCurl(c).replace(/\}'/, "'"),
  401: (c) =>
    iAfterCurl(c)
      .split('\n')
      .filter((line) => !line.includes('authorization'))
      .join('\n'),
  403: (c) => iAfterCurl(c).replace('admin-91d2', 'anna-7f3c'),
  404: (c) => iAfterCurl(c).replace('/42', '/999999'),
  405: (c) => c.replace(/^curl /, 'curl -i -X DELETE '),
  409: (c) => iAfterCurl(c).replace('kit@zoo.example', 'anna@zoo.example'),
  415: (c) => iAfterCurl(c).replace('application/json', 'text/plain'),
  422: (c) => iAfterCurl(c).replace('418', '999'),
  429: iAfterCurl,
};
/** The status line(s) the terminal shows when the goal is reached. */
const GOAL_LINES: Record<string, RegExp[]> = {
  301: [/^HTTP\/1\.1 301 /, /^HTTP\/1\.1 200 /],
  429: [/^HTTP\/1\.1 429 /],
};
type Code = keyof Texts['sandbox']['curl']['presets'];
const CODES = Object.keys(EDITS) as `${Code}`[];

test(
  'Playground: its sign and the curl carousel card, which leads to the carousel',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel, lang, texts: t }) => {
    await test.step(`open /${lang}/sandbox/`, async () => {
      await curlCarousel.openPlayground(lang);
    });
    await test.step('the sign and the card come from the locale', async () => {
      await expect(curlCarousel.playgroundSign).toHaveText(t.sandbox.sign);
      await expect(curlCarousel.curlLink).toHaveText(t.sandbox.curl.name);
      await expect(curlCarousel.curlLink).toHaveAttribute('href', `/${lang}/sandbox/curl/`);
    });
    await test.step('without ?code= the carousel opens the 400 preset', async () => {
      await curlCarousel.curlLink.click();
      await expect(curlCarousel.preset('400')).toHaveAttribute('aria-current', 'page');
      await expect(curlCarousel.taskTitle).toHaveText(t.sandbox.curl.presets[400].title);
    });
  },
);

for (const code of CODES) {
  test(
    `curl carousel ${code}: send the form, Copy as cURL (bash) to the clipboard, change the command, the server answers ${code}`,
    { tag: [TAG.sandbox] },
    async ({ curlCarousel: c, lang, texts: t }) => {
      const cc = t.sandbox.curl;
      let copied = '';
      await test.step(`open /${lang}/sandbox/curl/?code=${code}: step 1, the terminal locked`, async () => {
        await c.open(lang, code);
        await expect(c.preset(code)).toHaveAttribute('aria-current', 'page');
        await expect(c.step(1)).toHaveAttribute('aria-current', 'step');
        await expect(c.taskTitle).toHaveText(cc.presets[Number(code) as Code].title);
        await expect(c.requests).toHaveCount(0);
      });
      await test.step('step 1: the pretend page sends its request; Network lists it', async () => {
        await c.send.click();
        await expect(c.demoMessage).not.toBeEmpty();
        await expect(c.requests).toHaveCount(code === '301' ? 2 : 1);
        await expect(c.step(2)).toHaveAttribute('aria-current', 'step');
        await expect(c.taskTitle).toHaveText(cc.step2Title);
      });
      await test.step('the request pane shows the method and the address in Headers', async () => {
        await c.requests.first().click();
        await expect(c.paneTab('Headers')).toHaveAttribute('aria-selected', 'true');
        await expect(c.paneBody).toContainText('https://zoo.example/');
      });
      await test.step('step 2: Copy → Copy as cURL (bash) puts a curl command on the clipboard and folds the browser', async () => {
        await c.copyAsCurl();
        await expect(c.step(3)).toHaveAttribute('aria-current', 'step');
        await expect(c.browserWindow).toBeHidden();
        await expect(c.fold).toHaveAttribute('aria-expanded', 'false');
        await expect(c.command).toHaveValue('');
        copied = await c.clipboard();
        expect(copied).toMatch(/^curl 'https:\/\/zoo\.example\//);
      });
      await test.step('step 3: pasting with the keyboard brings the task for this preset', async () => {
        await c.pasteByKeyboard();
        await expect(c.command).toHaveValue(copied);
        await expect(c.taskText).toHaveText(cc.presets[Number(code) as Code].now);
      });
      await test.step('the copied command as it is: a correct request, no error status', async () => {
        await c.runCommand(iAfterCurl(copied));
        await expect(c.statusLines.last()).toHaveText(/^HTTP\/1\.1 [23]\d\d /);
        await expect(c.result).not.toHaveClass(/good/);
      });
      if (code === '429') {
        await test.step('429: the counter is per user; four more sign-ins pass, the sixth gets 429 with Retry-After', async () => {
          for (let i = 0; i < 4; i++) await c.runButton.click();
          await expect(c.statusLines.last()).not.toHaveText(/ 429 /);
          await c.runButton.click();
          await expect(c.output).toContainText(/^retry-after: \d+$/m);
        });
      } else {
        await test.step('changed as the task asks', async () => {
          await c.runCommand(EDITS[code](copied));
        });
      }
      await test.step(`the terminal shows ${code} and the result says the goal is reached`, async () => {
        const lines = GOAL_LINES[code] ?? [new RegExp(`^HTTP/1\\.1 ${code} `)];
        await expect(c.statusLines).toHaveText(lines);
        await expect(c.result).toContainText(cc.done(code === '301' ? '301 → 200' : code));
        await expect(c.result).toHaveClass(/good/);
      });
      if (code === '429') {
        await test.step('"60 seconds passed" moves the pretend clock: the next sign-in is no 429', async () => {
          await c.waitButton.click();
          await c.runButton.click();
          await expect(c.statusLines.last()).toHaveText(/^HTTP\/1\.1 200 /);
        });
      }
      await test.step('the fold button shows the browser again', async () => {
        await c.fold.click();
        await expect(c.browserWindow).toBeVisible();
        await expect(c.fold).toHaveAttribute('aria-expanded', 'true');
      });
    },
  );
}

test(
  'curl carousel by keyboard only: Shift+F10 on the request, → into Copy, Enter on Copy as cURL (bash), focus in the terminal',
  { tag: [TAG.sandbox, TAG.a11y] },
  async ({ curlCarousel: c, lang, page }) => {
    await test.step(`open /${lang}/sandbox/curl/?code=404 and send with Enter`, async () => {
      await c.open(lang, '404');
      await c.send.focus();
      await page.keyboard.press('Enter');
      await expect(c.requests).toHaveCount(1);
    });
    await test.step('Shift+F10 opens the menu with Copy focused; → opens Copy with Copy as cURL (bash) focused', async () => {
      await c.requests.first().focus();
      await page.keyboard.press('Shift+F10');
      await expect(c.menu).toBeVisible();
      await expect(c.menuItem('copy')).toBeFocused();
      await page.keyboard.press('ArrowRight');
      await expect(c.submenu).toBeVisible();
      await expect(c.menuItem('bash')).toBeFocused();
    });
    await test.step('← closes the submenu, Escape the menu, focus back on the request', async () => {
      await page.keyboard.press('ArrowLeft');
      await expect(c.submenu).toBeHidden();
      await expect(c.menuItem('copy')).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(c.menu).toBeHidden();
      await expect(c.requests.first()).toBeFocused();
    });
    await test.step('the whole copy with the keyboard lands focus in the terminal; Enter runs the command', async () => {
      await c.copyAsCurlByKeyboard();
      await expect(c.command).toBeFocused();
      await page.keyboard.press('ControlOrMeta+V');
      const copied = await c.clipboard();
      await expect(c.command).toHaveValue(copied);
      await c.command.fill(EDITS[404](copied));
      await c.command.focus();
      await page.keyboard.press('Enter');
      await expect(c.statusLines).toHaveText([/^HTTP\/1\.1 404 /]);
    });
    await test.step('↑ at the start of an empty terminal brings the last command back', async () => {
      const last = await c.command.inputValue();
      await c.command.fill('');
      await page.keyboard.press('ArrowUp');
      await expect(c.command).toHaveValue(last);
    });
  },
);

test(
  'curl carousel mistakes: no -i, another command, Copy URL and Copy as cURL (cmd) each get their own hint',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, lang, texts: t }) => {
    const cc = t.sandbox.curl;
    await test.step(`open /${lang}/sandbox/curl/?code=415 and send`, async () => {
      await c.open(lang, '415');
      await c.send.click();
    });
    await test.step('Copy URL copies only the address and says the terminal needs the whole request', async () => {
      await c.requests.first().click({ button: 'right' });
      await c.menuItem('copy').hover();
      await c.menuItem('url').click();
      await expect(c.taskText).toHaveText(cc.urlOnly);
      expect(await c.clipboard()).toBe('https://zoo.example/api/creatures');
    });
    await test.step('Copy as cURL (cmd) says this terminal wants bash', async () => {
      await c.requests.first().click({ button: 'right' });
      await c.menuItem('copy').hover();
      await c.menuItem('cmd').click();
      await expect(c.taskText).toHaveText(cc.cmd);
    });
    await test.step('Paste before any copy says to copy first', async () => {
      await c.pasteButton.click({ force: true });
      await expect(c.taskText).toHaveText(cc.noClip);
    });
    await test.step('without -i: the body only, and a hint to add -i', async () => {
      await c.copyAsCurl();
      await c.pasteButton.click();
      await c.runButton.click();
      await expect(c.statusLines).toHaveCount(0);
      await expect(c.output).toContainText(cc.noStatus);
      await expect(c.result).toHaveText(cc.blind);
    });
    await test.step('a command that is not curl: the shell says it is not found', async () => {
      await c.runCommand('crul -i https://zoo.example/api/creatures');
      await expect(c.error).toHaveText(cc.errors.command('crul'));
      await expect(c.result).toBeHidden();
    });
    await test.step('another host: curl cannot resolve it (nothing leaves the page)', async () => {
      await c.runCommand('curl -i https://example.com/');
      await expect(c.error).toHaveText('curl: (6) Could not resolve host: example.com');
    });
  },
);

test(
  'curl carousel sends no request anywhere: no fetch or XHR, no other host, while every preset is played',
  { tag: [TAG.sandbox, TAG.privacy] },
  async ({ curlCarousel: c, network, page, lang }) => {
    const calls: string[] = [];
    page.on('request', (r) => {
      if (['fetch', 'xhr', 'websocket', 'eventsource'].includes(r.resourceType())) calls.push(r.url());
    });
    for (const code of CODES) {
      await test.step(`${code}: send, copy, run`, async () => {
        await c.open(lang, code);
        await c.send.click();
        await c.copyAsCurl();
        await c.pasteButton.click();
        await c.runCommand(EDITS[code](await c.clipboard()));
        await expect(c.statusLines.first()).toBeVisible();
      });
    }
    await test.step('no fetch or XHR at all, and only our own host', async () => {
      expect(calls).toEqual([]);
      expect(network.hosts()).toEqual([new URL(page.url()).host]);
    });
  },
);

test(
  'curl carousel pages exist in every language and name the same 11 presets',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, page }) => {
    for (const lang of LANGS) {
      await test.step(`/${lang}/sandbox/curl/`, async () => {
        await page.goto(`/${lang}/sandbox/curl/`);
        for (const code of CODES) await expect(c.preset(code)).toHaveAttribute('href', `?code=${code}`);
      });
    }
  },
);

// RSP-176: four "What to test" items on card pages lead to their preset; the tool link is curl, not Postman.
// The same languages as POSTMAN_PENDING in scripts/check-locales.mjs: their texts still name Postman until Maryna
// approves uk/en and they are translated. Empty it together with POSTMAN_PENDING, before the release.
const POSTMAN_WAITS: string[] = ['pl', 'da', 'lt', 'et'];
const TRY_ON_CARDS: [number, string][] = [
  [400, '400'],
  [405, '405'],
  [415, '415'],
  [500, '422'],
];

test(
  'Card pages: the "What to test" items the carousel practises end with "Try it" to their preset; the tools name curl, not Postman',
  { tag: [TAG.sandbox] },
  async ({ cardPage, curlCarousel, lang, texts: t }) => {
    for (const [code, preset] of TRY_ON_CARDS) {
      await test.step(`/${lang}/http/${code}/: one "Try it" → ?code=${preset}`, async () => {
        await cardPage.open(lang, code);
        await expect(cardPage.tryLinks).toHaveCount(1);
        await expect(cardPage.tryLinks).toHaveText(t.ui.tryIt);
        await expect(cardPage.tryLinks).toHaveAttribute('href', `/${lang}/sandbox/curl/?code=${preset}`);
        if (POSTMAN_WAITS.includes(lang)) return; // the tool label waits for translation (RSP-176)
        await expect(cardPage.toolLinks.filter({ hasText: /postman/i })).toHaveCount(0);
        await expect(cardPage.toolLinks.filter({ hasText: t.tools[2] })).toHaveAttribute(
          'href',
          'https://curl.se/docs/tutorial.html',
        );
      });
    }
    await test.step('a card without such an item has no "Try it"', async () => {
      await cardPage.open(lang, 418);
      await expect(cardPage.tryLinks).toHaveCount(0);
    });
    await test.step('"Try it" opens the carousel with that preset', async () => {
      await cardPage.open(lang, 500);
      await cardPage.tryLinks.click();
      await expect(curlCarousel.preset('422')).toHaveAttribute('aria-current', 'page');
    });
  },
);

test(
  'curl carousel flags: the cheat sheet names each flag the carousel knows; -I, -v and -s -o /dev/null -w work in the terminal',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, lang, texts: t }) => {
    const f = t.sandbox.curl.flags;
    await test.step(`open /${lang}/sandbox/curl/?code=404: the cheat sheet lists ${f.items.length} flags with their texts`, async () => {
      await c.open(lang, '404');
      await expect(c.flags).toHaveCount(f.items.length);
      for (const [i, text] of f.items.entries()) await expect(c.flagText(i)).toHaveText(text);
      await expect(c.flags.first()).toHaveText('curl -i');
    });
    await test.step('copy the request to the terminal', async () => {
      await c.send.click();
      await c.copyAsCurl();
      await c.pasteButton.click();
    });
    const url = 'https://zoo.example/api/creatures/999999';
    await test.step('-I: the status and headers, no body', async () => {
      await c.runCommand(`curl -I ${url}`);
      await expect(c.statusLines).toHaveText([/^HTTP\/1\.1 404 /]);
      await expect(c.output).not.toContainText('No such creature');
    });
    await test.step('-v: the request that went out (> GET …) and the answer (< HTTP/1.1 404)', async () => {
      await c.runCommand(`curl -v ${url}`);
      await expect(c.output).toContainText('> GET /api/creatures/999999 HTTP/1.1');
      await expect(c.statusLines).toHaveText([/^< HTTP\/1\.1 404 /]);
      await expect(c.result).toHaveClass(/good/);
    });
    await test.step(`-s -o /dev/null -w '%{http_code}\\n': only the code`, async () => {
      await c.runCommand(`curl -s -o /dev/null -w '%{http_code}\\n' ${url}`);
      await expect(c.writeOut).toHaveText('404');
      await expect(c.statusLines).toHaveCount(0);
      await expect(c.output).not.toContainText('No such creature');
      await expect(c.result).toHaveClass(/good/);
    });
  },
);

// ── review 2026-12-13 (Maryna): presets as a carousel with a counter, the creature card, the art, browser tabs,
// spacing (7: seats in a ring, the head as one rectangle, lead → note 24) ──

test(
  'curl carousel presets ride round: ‹ › lead to the previous and next preset, the counter says where you are',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, lang, texts: t, page }) => {
    const n = CODES.length;
    await test.step(`/${lang}/sandbox/curl/?code=409: counter ${CODES.indexOf('409') + 1} / ${n}`, async () => {
      await c.open(lang, '409');
      await expect(c.presetCount).toHaveText(t.sandbox.curl.count(CODES.indexOf('409') + 1, n));
      await expect(c.prevPreset).toHaveAttribute('href', '?code=405');
      await expect(c.nextPreset).toHaveAttribute('href', '?code=415');
      await expect(c.prevPreset).toHaveAccessibleName(t.sandbox.curl.prevPreset);
    });
    await test.step('the current seat is in view, in the middle of the row', async () => {
      // inside the row's visible part, not cut off at its edges (the page may need scrolling on a phone)
      const inside = await c.preset('409').evaluate((a) => {
        const seat = a.getBoundingClientRect();
        const row = a.closest('ul')!.getBoundingClientRect();
        return seat.left >= row.left && seat.right <= row.right;
      });
      expect(inside).toBe(true);
    });
    await test.step('it goes round: after the last preset comes the first, before the first the last', async () => {
      await c.open(lang, CODES[n - 1]);
      await expect(c.nextPreset).toHaveAttribute('href', `?code=${CODES[0]}`);
      await c.nextPreset.click();
      await expect(c.preset(CODES[0])).toHaveAttribute('aria-current', 'page');
      await expect(c.prevPreset).toHaveAttribute('href', `?code=${CODES[n - 1]}`);
    });
    await test.step('← → move the focus along the seats', async () => {
      await c.preset(CODES[0]).focus();
      await page.keyboard.press('ArrowRight');
      await expect(c.preset(CODES[1])).toBeFocused();
      await page.keyboard.press('ArrowLeft');
      await page.keyboard.press('ArrowLeft');
      await expect(c.preset(CODES[n - 1])).toBeFocused();
    });
  },
);

test(
  'curl carousel seats stand in a ring: the current one in the middle, seats on both sides, also on the first and last preset',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, lang }) => {
    for (const code of [CODES[0], '400', CODES[CODES.length - 1]]) {
      await test.step(`/${lang}/sandbox/curl/?code=${code}: centred, no empty end on either side`, async () => {
        await c.open(lang, code);
        const at = await c.preset(code).evaluate((a) => {
          const row = a.closest('ul')!;
          const r = row.getBoundingClientRect();
          const seat = a.getBoundingClientRect();
          const seats = [...row.querySelectorAll('a')].map((s) => s.getBoundingClientRect());
          return {
            offCentre: Math.abs(seat.left + seat.width / 2 - (r.left + r.width / 2)),
            // seats reach past both visible edges of the row (the edge itself may fall in a gap between two seats)
            leftEdge: Math.min(...seats.map((s) => s.left)) <= r.left,
            rightEdge: Math.max(...seats.map((s) => s.right)) >= r.right,
          };
        });
        expect(at.offCentre, 'the current seat in the middle of the row').toBeLessThanOrEqual(2);
        expect(at.leftEdge, 'a seat at the left edge of the row').toBe(true);
        expect(at.rightEdge, 'a seat at the right edge of the row').toBe(true);
      });
    }
  },
);

test(
  'curl carousel head: text over the free width, the picture at the right edge (wide) or centred (phone); lead → note 24 px',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, lang, page }) => {
    await c.open(lang, '400');
    await test.step('wide screen (1280): the picture right-aligned with the › arrow, beside the text', async () => {
      await page.setViewportSize({ width: 1280, height: 800 });
      const hero = (await c.hero.boundingBox())!;
      const next = (await c.nextPreset.boundingBox())!;
      const lead = (await c.lead.boundingBox())!;
      expect(Math.abs(hero.x + hero.width - (next.x + next.width)), 'right edges').toBeLessThanOrEqual(1);
      expect(lead.x + lead.width, 'the text ends before the picture').toBeLessThan(hero.x);
      expect(hero.x - (lead.x + lead.width), 'no hole between text and picture').toBeLessThanOrEqual(40);
    });
    await test.step('phone (390): the picture under the text, centred', async () => {
      await page.setViewportSize({ width: 390, height: 800 });
      const hero = (await c.hero.boundingBox())!;
      const note = (await c.note.boundingBox())!;
      expect(hero.y, 'under the note').toBeGreaterThan(note.y + note.height);
      expect(Math.abs(hero.x + hero.width / 2 - 195), 'centred').toBeLessThanOrEqual(2);
    });
    await test.step('the note keeps 24 px from the lead', async () => {
      const lead = (await c.lead.boundingBox())!;
      const note = (await c.note.boundingBox())!;
      expect(Math.round(note.y - (lead.y + lead.height))).toBe(24);
    });
  },
);

test(
  'curl carousel links to the creature card of its code, under the task and again when the goal is reached',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, lang }) => {
    await test.step(`/${lang}/sandbox/curl/?code=404: the link under the task`, async () => {
      await c.open(lang, '404');
      await expect(c.creatureLink).toHaveAttribute('href', `/${lang}/http/404/`);
      await expect(c.creatureLink).toContainText('404');
    });
    await test.step('the same link in the Done message', async () => {
      await c.send.click();
      await c.copyAsCurl();
      await c.pasteButton.click();
      await c.runCommand(EDITS[404](await c.clipboard()));
      await expect(c.result).toHaveClass(/good/);
      await expect(c.doneCreatureLink).toHaveAttribute('href', `/${lang}/http/404/`);
    });
    await test.step('the link opens the card', async () => {
      await c.doneCreatureLink.click();
      await expect(c.page).toHaveURL(new RegExp(`/${lang}/http/404/$`));
    });
  },
);

test(
  'curl carousel picture: loaded, described in words, on light paper in both themes',
  { tag: [TAG.sandbox, TAG.a11y] },
  async ({ curlCarousel: c, lang, texts: t, page }) => {
    await c.open(lang, '400');
    await expect(c.hero).toHaveAttribute('alt', t.sandbox.curl.art);
    expect(
      await c.hero.evaluate((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0),
    ).toBe(true);
    for (const theme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: theme });
      const paper = await resolveColor(page, '--card-paper');
      expect(await c.hero.evaluate((i) => getComputedStyle(i).backgroundColor), `${theme}: card paper`).toBe(paper);
    }
  },
);

test(
  '"Now on a real site": a tab per browser (Chrome and Edge, Firefox, Safari), arrow keys switch, one panel at a time',
  { tag: [TAG.sandbox, TAG.a11y] },
  async ({ curlCarousel: c, lang, texts: t, page }) => {
    const r = t.sandbox.curl.real;
    await c.open(lang, '400');
    await test.step('Chromium visitors start on Chrome and Edge', async () => {
      await expect(c.browserTab('chrome')).toHaveAttribute('aria-selected', 'true');
      await expect(c.browserPanel('chrome')).toBeVisible();
      await expect(c.browserPanel('firefox')).toBeHidden();
      await expect(c.browserPanel('chrome').locator('li')).toHaveText(r.browsers.chrome.steps);
    });
    await test.step('→ and End switch tabs and panels; a click too', async () => {
      await c.browserTab('chrome').focus();
      await page.keyboard.press('ArrowRight');
      await expect(c.browserTab('firefox')).toBeFocused();
      await expect(c.browserPanel('firefox')).toBeVisible();
      await expect(c.browserPanel('chrome')).toBeHidden();
      await page.keyboard.press('End');
      await expect(c.browserPanel('safari').locator('li')).toHaveText(r.browsers.safari.steps);
      await c.browserTab('chrome').click();
      await expect(c.browserPanel('chrome')).toBeVisible();
    });
  },
);

test(
  'Playground card shows the carousel picture; the plate is "fun experiments"',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, lang, texts: t, page }) => {
    await c.openPlayground(lang);
    await expect(c.playgroundSign).toHaveText(t.sandbox.sign);
    const teaser = page.getByTestId('sandbox-card-curl').locator('img');
    await teaser.scrollIntoViewIfNeeded();
    await expect.poll(() => teaser.evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  },
);
