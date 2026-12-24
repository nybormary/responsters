// Playground and the curl carousel (RSP-26). The learner sends a pretend form, copies the request from pretend Chrome
// DevTools as cURL (the copy is real: the clipboard), changes it in a pretend terminal and runs it against a pretend
// server. Every preset is played through to its goal; the server is pretend, so no request may leave the page.
// testomat.io: Playground @sandbox › curl carousel (RSP-26, RSP-176); the 11 preset tests share one case (@Tda927cf9).
import { test, expect, TAG, LANGS, resolveColor, type Texts } from '../fixtures';
import { DEVTOOLS } from '../../site/data/http/links.js';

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
  'Playground opens and its curl carousel card, with the carousel picture, leads to the carousel @T64bea497',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel, lang, texts: t, page }) => {
    await test.step(`open /${lang}/sandbox/`, async () => {
      await curlCarousel.openPlayground(lang);
    });
    await test.step('the curl carousel card: its picture is loaded, its link leads to the carousel', async () => {
      const teaser = page.getByTestId('sandbox-card-curl').locator('img');
      await teaser.scrollIntoViewIfNeeded();
      await expect.poll(() => teaser.evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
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
    `curl carousel ${code}: send the form, Copy as cURL (bash) to the clipboard, change the command, the server answers ${code} @Tda927cf9`,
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
  'curl carousel by keyboard only: Shift+F10 on the request, → into Copy, Enter on Copy as cURL (bash), focus in the terminal @Ta9236597',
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
  'curl carousel mistakes: no -i, another command, Copy URL and Copy as cURL (cmd) each get their own hint @T91fdd873',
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
    await test.step('the pointer leaves Copy for another item: the submenu closes and Copy says it is collapsed (Copilot C21)', async () => {
      await c.requests.first().click({ button: 'right' });
      await c.menuItem('copy').hover();
      await expect(c.menuItem('copy')).toHaveAttribute('aria-expanded', 'true');
      await c.menuItem('x').first().hover();
      await expect(c.submenu).toBeHidden();
      await expect(c.menuItem('copy')).toHaveAttribute('aria-expanded', 'false');
      await c.page.keyboard.press('Escape');
    });
    await test.step('Copy as cURL (cmd) says this terminal wants bash', async () => {
      await c.requests.first().click({ button: 'right' });
      await c.menuItem('copy').hover();
      await c.menuItem('cmd').click();
      await expect(c.taskText).toHaveText(cc.cmd);
    });
    await test.step('before any copy the locked terminal takes no focus (inert, Copilot C9)', async () => {
      await c.pasteButton.focus();
      await expect(c.pasteButton).not.toBeFocused();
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
  'curl carousel sends no request anywhere: no fetch or XHR, no other host, while every preset is played @Tad344144',
  { tag: [TAG.sandbox, TAG.privacy] },
  async ({ curlCarousel: c, network, page, lang, baseURL }) => {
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
    await test.step('no fetch or XHR at all, and no foreign host', async () => {
      expect(calls).toEqual([]);
      expect(network.hosts(), 'hosts requested').toContain(new URL(baseURL!).host);
      expect(network.foreignHosts(baseURL!), 'other hosts requested').toEqual([]);
    });
  },
);

test(
  'curl carousel pages exist in every language and name the same 11 presets @T9fbf920d',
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

// RSP-176, RSP-271: one "What to test" item on the card of every preset (and on 500) leads to the carousel; the tool
// link is curl, not Postman. [card, item index, preset]
const TRY_ON_CARDS: [keyof Texts['qa'], number, string][] = [
  [301, 0, '301'],
  [304, 0, '304'],
  [400, 0, '400'],
  [401, 0, '401'],
  [403, 2, '403'],
  [404, 1, '404'],
  [405, 0, '405'],
  [409, 0, '409'],
  [415, 0, '415'],
  [422, 0, '422'],
  [429, 0, '429'],
  [500, 1, '422'],
];

test(
  'Card pages: the "What to test" items the carousel practises end with "Try it" to their preset; the tools name curl, not Postman @T470af40e',
  { tag: [TAG.sandbox] },
  async ({ cardPage, curlCarousel, lang, texts: t }) => {
    for (const [code, item, preset] of TRY_ON_CARDS) {
      await test.step(`/${lang}/http/${code}/: one "Try it", on item ${item + 1}, opens the carousel on ${preset}`, async () => {
        await cardPage.open(lang, code);
        await expect(cardPage.tryLinks).toHaveCount(1);
        await expect(cardPage.tryLinks).toHaveText(t.ui.tryIt);
        await expect(cardPage.tryItem).toContainText(t.qa[code][item]);
        await expect(cardPage.tryLinks).toHaveAttribute('href', `/${lang}/sandbox/curl/?code=${preset}`);
        await expect(cardPage.toolLinks.filter({ hasText: /postman/i })).toHaveCount(0);
        await expect(cardPage.toolLinks.filter({ hasText: t.tools[1] })).toHaveAttribute(
          'href',
          'https://curl.se/docs/tutorial.html',
        );
        await cardPage.tryLinks.click();
        await expect(curlCarousel.preset(preset)).toHaveAttribute('aria-current', 'page');
      });
    }
    await test.step('a card without such an item has no "Try it"', async () => {
      await cardPage.open(lang, 418);
      await expect(cardPage.tryLinks).toHaveCount(0);
    });
  },
);

test(
  'curl carousel flags: the cheat sheet names each flag the carousel knows; -I, -v and -s -o /dev/null -w work in the terminal @T0db66f42',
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
  'curl carousel presets ride round: ‹ › lead to the previous and next preset, the counter says where you are @T7f2854ca',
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
  'curl carousel seats stand in a ring: the current one in the middle, seats on both sides, also on the first and last preset @Te98a03ba',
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
  'curl carousel head: text over the free width, the picture at the right edge (wide) or centred (phone); lead → note 24 px @T5214be95',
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
  'curl carousel links to the creature card of its code, under the task and again when the goal is reached @T0549ae5d',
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
  'curl carousel picture: loaded, described in words, on light paper in both themes @Tc9bf87cd',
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
  '"Now on a real site": a tab per browser (Chrome and Edge, Firefox, Safari), arrow keys switch, one panel at a time @Td1d62922',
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

// ── after Maryna's acceptance (2026-12-15): review 11-16, Copilot C1-C14 ─────────────────────────────────────────

/** Send the preset's form, copy its request as cURL (bash) and paste it: step 3, the terminal open. */
async function toTerminal(c: CurlCarousel, lang: string, code: string): Promise<string> {
  await c.open(lang, code);
  await c.send.click();
  await c.copyAsCurl();
  await c.pasteButton.click();
  return c.clipboard();
}
type CurlCarousel = Parameters<Parameters<typeof test>[2]>[0]['curlCarousel'];

test(
  'curl carousel: a seat change keeps the scroll, Back returns the seat, the language menu keeps the seat @T5cc20446',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, langMenu, page, lang }) => {
    const other = LANGS.find((l) => l !== lang)!;
    await test.step(`open ?code=400: the language links keep ?code=400 (Copilot C13)`, async () => {
      await c.open(lang, '400');
      await expect(langMenu.option(other)).toHaveAttribute('href', `/${other}/sandbox/curl/?code=400`);
    });
    await test.step('scrolled down, another seat: the page stays where it was (review 11)', async () => {
      await c.preset('404').scrollIntoViewIfNeeded();
      await page.evaluate(() => scrollBy(0, 40));
      const before = await page.evaluate(() => scrollY);
      await c.preset('404').click();
      await expect(page).toHaveURL(/\?code=404$/);
      await expect(c.preset('404')).toHaveAttribute('aria-current', 'page');
      expect(Math.abs((await page.evaluate(() => scrollY)) - before)).toBeLessThanOrEqual(2);
      await expect(langMenu.option(other)).toHaveAttribute('href', `/${other}/sandbox/curl/?code=404`);
    });
    await test.step('Back returns the previous seat', async () => {
      await page.goBack();
      await expect(page).toHaveURL(/\?code=400$/);
      await expect(c.preset('400')).toHaveAttribute('aria-current', 'page');
      await expect(langMenu.option(other)).toHaveAttribute('href', `/${other}/sandbox/curl/?code=400`);
    });
  },
);

test(
  'curl carousel 301: copying the new page keeps step 2 and points to the old link @Td66824f5',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, lang, texts: t }) => {
    const cc = t.sandbox.curl;
    await test.step(`open /${lang}/sandbox/curl/?code=301: the task says to copy the request with 301`, async () => {
      await c.open(lang, '301');
      await expect(c.taskText).toHaveText(cc.presets[301].now);
      await c.send.click();
      await expect(c.requests).toHaveCount(2);
    });
    await test.step('Copy as cURL (bash) on the new page (row 2): step 2 stays, with the hint (review 15)', async () => {
      await c.copyAsCurl(1);
      await expect(c.taskText).toHaveText(cc.newPage);
      await expect(c.step(2)).toHaveAttribute('aria-current', 'step');
      await c.pasteButton.focus();
      await expect(c.pasteButton).not.toBeFocused();
    });
    await test.step('Copy as cURL (bash) on the old link (row 1): step 3', async () => {
      await c.copyAsCurl(0);
      await expect(c.step(3)).toHaveAttribute('aria-current', 'step');
    });
  },
);

test(
  'curl carousel request menu by keyboard: Enter on ⋮ opens only the menu, ← → move along the pane tabs, an outside click leaves the focus @Ta6ff2f17',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, lang }) => {
    await test.step(`open ?code=404 and send`, async () => {
      await c.open(lang, '404');
      await c.send.click();
    });
    await test.step('Enter on ⋮ opens the menu, not the request pane (Copilot C10)', async () => {
      await c.requestMore.first().focus();
      await c.page.keyboard.press('Enter');
      await expect(c.menu).toBeVisible();
      await expect(c.pane).toBeHidden();
    });
    await test.step('a click outside closes the menu and does not pull the focus back to the row (Copilot C3)', async () => {
      await c.taskText.click();
      await expect(c.menu).toBeHidden();
      await expect(c.requests.first()).not.toBeFocused();
      await expect(c.requestMore.first()).not.toBeFocused();
    });
    await test.step('the pane tabs: → and ← move the selection and the focus (Copilot C2)', async () => {
      await c.requests.first().click();
      const tabs = c.page.getByTestId('sbx-pane-tab');
      const first = tabs.first();
      await first.focus();
      await c.page.keyboard.press('ArrowRight');
      await expect(tabs.nth(1)).toBeFocused();
      await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
      await c.page.keyboard.press('ArrowLeft');
      await expect(first).toBeFocused();
      await expect(first).toHaveAttribute('aria-selected', 'true');
    });
  },
);

test(
  'curl carousel copying: a refused clipboard says so for Copy URL; a quote and ! in the body are quoted for bash @Taeb1c433',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, page, lang, texts: t }) => {
    await test.step("a name with ' and !: Copy as cURL quotes it as $'…' and the command still runs (Copilot C1)", async () => {
      await c.open(lang, '415');
      await c.field('name').fill("O'Neil!");
      await c.send.click();
      await c.copyAsCurl();
      const copied = await c.clipboard();
      expect(copied).toContain("--data-raw $'");
      expect(copied).toContain("O\\'Neil!");
      await c.pasteButton.click();
      await c.runCommand(EDITS['415'](copied));
      await expect(c.statusLines.first()).toHaveText(/^HTTP\/1\.1 415 /);
    });
    await test.step('the clipboard refused: Copy URL says nothing was copied (Copilot C4)', async () => {
      await page.evaluate(() => {
        navigator.clipboard.writeText = () => Promise.reject(new Error('denied'));
      });
      await c.fold.click(); // step 3 folds the browser: unfold it to reach Network again
      await c.requests.first().click({ button: 'right' });
      await c.menuItem('copy').hover();
      await c.menuItem('url').click();
      await expect(c.taskText).toHaveText(t.sandbox.curl.urlFail);
    });
  },
);

test(
  "curl carousel terminal: an empty run hides the result, what the emulator can't do sends you to your own terminal, -f prints error 22 (nothing with -fs) @T75e6722b",
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, lang, texts: t }) => {
    const cc = t.sandbox.curl;
    let copied = '';
    await test.step('open ?code=404 and get to the terminal', async () => {
      copied = await toTerminal(c, lang, '404');
    });
    await test.step('options a browser adds (--compressed, -b) are accepted (Copilot C8)', async () => {
      await c.runCommand(`${EDITS['404'](copied)} --compressed -b 'sid=1'`);
      await expect(c.statusLines.first()).toHaveText(/^HTTP\/1\.1 404 /);
      await expect(c.result).toBeVisible();
    });
    await test.step('an empty run hides the last result (Copilot C5)', async () => {
      await c.runCommand('');
      await expect(c.result).toBeHidden();
      await expect(c.output).toContainText(cc.errors.empty);
    });
    await test.step('outside the emulator: one answer, carry on in your own terminal (Copilot C8, C25, C26)', async () => {
      for (const cmd of [
        'curl --nonsense -i https://zoo.example/api/creatures',
        'curl --retry 3 https://zoo.example/api/creatures',
        'curl https://zoo.example/api/creatures -X',
        'curl -fi https://zoo.example/api/creatures/999999',
      ]) {
        await c.runCommand(cmd);
        await expect(c.error, cmd).toHaveText(cc.errors.emulator);
        await expect(c.statusLines).toHaveCount(0);
      }
    });
    await test.step('a backslash in "…" stays unless bash takes it (\\ \" $ `) (Copilot C27)', async () => {
      await c.runCommand('curl -v -H "X-Note: a\\b \\"q\\"" https://zoo.example/api/creatures');
      await expect(c.output).toContainText('x-note: a\\b "q"');
    });
    await test.step('-f on an error: no body, error 22; with -fs nothing at all (Copilot C11)', async () => {
      await c.runCommand('curl -f https://zoo.example/api/creatures/999999');
      await expect(c.error).toHaveText('curl: (22) The requested URL returned error: 404');
      await c.runCommand('curl -fs https://zoo.example/api/creatures/999999');
      await expect(c.error).toHaveText('');
      await expect(c.statusLines).toHaveCount(0);
    });
  },
);

test(
  'curl carousel awkward names: user constructor reaches 429, token constructor gets 401 @T3be0028a',
  { tag: [TAG.sandbox] },
  async ({ curlCarousel: c, lang }) => {
    await test.step('429: the user "constructor" has its own counter and gets 429 on the sixth try (Copilot C12)', async () => {
      await c.open(lang, '429');
      await c.field('user').fill('constructor');
      await c.send.click();
      await c.copyAsCurl();
      await c.pasteButton.click();
      const cmd = EDITS['429'](await c.clipboard());
      expect(cmd).toContain('"user":"constructor"');
      for (let i = 1; i <= 6; i++) await c.runCommand(cmd);
      await expect(c.statusLines.first()).toHaveText(/^HTTP\/1\.1 429 /);
    });
    await test.step('403: the token "constructor" is no token: 401 (Copilot C14)', async () => {
      const copied = await toTerminal(c, lang, '403');
      await c.runCommand(iAfterCurl(copied).replace('admin-91d2', 'constructor'));
      await expect(c.statusLines.first()).toHaveText(/^HTTP\/1\.1 401 /);
    });
  },
);

const BROWSER_UA = {
  firefox: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14.0; rv:133.0) Gecko/20100101 Firefox/133.0',
  safari:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Safari/605.1.15',
};
test(
  "Card pages: one DevTools link, for the visitor's browser (Chrome, Firefox, Safari) @Taa60b156",
  { tag: [TAG.sandbox] },
  async ({ cardPage, page, lang, texts: t }) => {
    const chromeLabel = t.tools[0];
    await test.step(`/${lang}/http/400/ in Chrome: the Chrome DevTools Network reference`, async () => {
      await cardPage.open(lang, 400);
      await expect(cardPage.devtoolsLink).toHaveCount(1);
      await expect(cardPage.devtoolsLink).toHaveAttribute('href', DEVTOOLS.chrome.u);
      await expect(cardPage.devtoolsLink).toContainText(chromeLabel);
    });
    // One override whose value each browser step changes: init scripts stay for later navigations and run in no set
    // order, so a second addInitScript would leave both user agents in place (Copilot C23).
    await page.addInitScript(() => {
      const ua = sessionStorage.getItem('test-ua');
      if (ua) Object.defineProperty(navigator, 'userAgent', { get: () => ua, configurable: true });
    });
    for (const b of ['firefox', 'safari'] as const) {
      await test.step(`in ${b}: its own Network documentation and name`, async () => {
        await page.evaluate((ua) => sessionStorage.setItem('test-ua', ua), BROWSER_UA[b]);
        await cardPage.open(lang, 400);
        await expect(cardPage.devtoolsLink).toHaveCount(1);
        await expect(cardPage.devtoolsLink).toHaveAttribute('href', DEVTOOLS[b].u);
        await expect(cardPage.devtoolsLink).toContainText(chromeLabel.replace(DEVTOOLS.chrome.name, DEVTOOLS[b].name));
      });
    }
  },
);
