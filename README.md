# Mnemozoo

Learn HTTP status codes and git commands with original creatures, and practise testing in a safe playground. Also a portfolio project: a small product run with a full QA process, from Jira ticket to production.

**Live:** https://mnemozoo.com. The repository keeps the working name Responsters, which is also the name of the HTTP rubric (`/<lang>/http/`).

Every status code has its own creature, a pun name and a "move" that explains what the code means: Nowherret vanishes (404), Spamster spins its wheel too fast (429), Cachameleon holds up a photo of itself (304).

## What to look at

The backlog in Jira is private, so here is where the process shows in public:

- **The live site:** [mnemozoo.com](https://mnemozoo.com): the home page says what the zoo is; its zoo map leads to every part of the zoo (see [The site](#the-site)).
- **Pull requests:** each one carries its ticket key (Dependabot's monthly updates start with `deps` instead), and its checks show the Playwright run against the Netlify deploy preview.
- **Commit messages:** ticket key, then *Why* and *Checked* (`RSP-N: … / Why: … / Checked: …`).
- **[docs/testing.md](docs/testing.md):** how tests are run and reported, from a local check to a production run after a release.
- **[docs/glossary.md](docs/glossary.md):** one name per concept across code, tests, texts and test ids.
- **[.github/copilot-instructions.md](.github/copilot-instructions.md):** the rules the AI follows when it writes code and tests here.

**Who does what:** AI writes code under my review; I own test design, acceptance and release decisions.

## The site

- **Home page:** `/<lang>/`: what the zoo is, the zoo map with what is open, how it works, and who builds it.
- **Collection:** 23 creatures grouped by status class (1xx–5xx). Each card says what the code means, where you meet it, what to test, and which codes it's often confused with.
- **Practice:** four modes: picture → code, code → creature, Nerd (text only) and Hardcore (code only). Codes you miss come back more often; two correct answers in a row mark a code as known.
- **Traps:** drills for the pairs people mix up most:
  - 401/403, 301/302, 200/201/204;
  - 408/503, 408/504, 500/502, 502/504, 429/503;
  - 400/404, 400/415, 400/422, 404/405, 409/422.
- **Six languages:** Ukrainian, English, Polish, Danish, Lithuanian and Estonian. Every language has its own URLs (see [URLs](#urls)). On a link without a language, the site uses your saved choice, then the browser language, then English.
- **A page per creature:** `/<lang>/http/<code>/`, e.g. `/en/http/404/`, so one creature can be found in search and shared.
- **Git rubric:** git commands as cards, all in one grid sorted by process, alphabet or groups (`/<lang>/git/`; from 1 to 24 December 2026 an advent wall that opened one door a day), a page per command (`/<lang>/git/<command>/`).
- **Lab:** my own mnemonics and schemes, e.g. test geometry: test types drawn on one product circle; test algebra: test levels solved as unknowns A–D on one real bus trip.
- **Playground:** hands-on practice where mistakes are safe. First attraction: the curl carousel, copy a request from (emulated) Chrome DevTools as cURL, change it in the terminal and see which status the server answers. Copying is real; the browser, DevTools, terminal and server are emulated, no request leaves the page.
- **Guest exhibition:** mnemonics and heuristics by other authors (SPIES, SFDIPOT, SPIFFy so far), credited and linked, a page each, with a prompt we tried ourselves where there is one.
- **What's new:** release notes for visitors, newest first.

The site is plain HTML, CSS and JavaScript modules, no framework. A small build script copies them and writes the pages per language and creature.

## URLs

The language is always the first part of the path, then the rubric. URLs end with a slash.

| URL | What it is |
|---|---|
| `/<lang>/` | The home page: zoo map (`#map`), about (`#about`) |
| `/<lang>/http/` | The HTTP rubric: Collection, Practice, Traps (`#collection`, `#practice`, `#traps`) |
| `/<lang>/http/<code>/` | One creature, e.g. `/uk/http/401/` |
| `/<lang>/git/` | The git rubric: all git cards in a grid with sorting (during the advent, the advent wall) |
| `/<lang>/git/<command>/` | One git card, e.g. `/en/git/stash/` |
| `/<lang>/lab/` | The Lab: my own mnemonics and schemes; `/<lang>/lab/geometry/` (test geometry), `/<lang>/lab/geometry/circles/` (test types on one product circle); `/<lang>/lab/algebra/` (test algebra), `/<lang>/lab/algebra/bus/` (test levels on one real trip) |
| `/<lang>/sandbox/` | The Playground; `/<lang>/sandbox/curl/` (the curl carousel) |
| `/<lang>/guests/` | The guest exhibition: pebbles; `/<lang>/guests/<id>/` one mnemonic, e.g. `/en/guests/spies/` |
| `/<lang>/news/` | What's new |
| `/ua/…` | 301 to the same page under `/uk/` (the language button says "UA", so people type it) |
| `/`, `/http/`, `/http/<code>/`, and the same for every page above | No language: sends you to your language with the same hash. Use these in shared links and QR codes. |
| Any missing address | The 404 page in your language (status 404): the path's language, otherwise your saved or browser language |
| `/#collection`, `/#practice`, `/#traps` | Old links: land on the home page, which sends them on to `/<lang>/http/` with the same hash |

`<lang>` is one of `uk`, `en`, `pl`, `da`, `lt`, `et`. New sections follow the same pattern.

**How a link without a language is resolved:** a small chooser page at that path (written by the build) picks the language in the browser: the saved choice (localStorage, then the cookie `nf_lang`), then the whole browser language list, then English, and moves on to `/<lang>/…`. The same file on Netlify and locally; no server-side language redirect (RSP-183: Netlify's cache mixed up the cookie). A missing address without a language gets the English 404 page.

## How to use it

1. **Meet the creatures.** Open **Collection** and tap a card. You'll see what the code means, where you meet it, what to test and which codes it's confused with. Start with one class, for example 4xx.
2. **Practise.** Open **Practice**:
   - **Picture → code:** see a creature, pick its code.
   - **Code → creature:** see a code, pick its creature.
   - **Nerd mode:** text only, no pictures. Read what a code means, pick the code.
   - **Hardcore:** only the code. Pick its status name; a hint shows the creature.

   Codes you get wrong come back more often. After two correct answers in a row, a code gets a ✓ in the Collection.
3. **Check the traps.** Open **Traps** once the basics feel easy. Each trap is a pair of codes that people mix up, with a short rule and real-life scenarios to sort.
4. **Switch the language** with the language button at the top (🌐). The address changes to the new language, e.g. `/pl/http/`.

Your progress is saved in your browser only (localStorage). There's no account, so a different browser or device starts fresh. The language you pick is also saved in a cookie (`nf_lang`), so a link without a language opens in it. Your progress is never sent anywhere.

## Roadmap

- **A page per trap:** so an "X vs Y" trap can be found in search and shared.
- **Accessibility pass:** WCAG 2.2 AA checks for the whole site.
- **Visitor feedback:** ideas and bug reports through GitHub Issues.
- **Try it live:** a small API of our own on Netlify Functions that returns real status codes, so the curl carousel's commands can also be sent for real; covered by API tests.
- **More in the Lab and the Playground:** new rubrics and attractions; more guests in the exhibition.
- **Hand-drawn edition:** all creatures redrawn by a human illustrator.

## How it's built

- **Backlog:** Jira project RSP. Branches, commits and pull requests carry the ticket key, so every change links back to its ticket. The one exception is Dependabot's monthly updates: they start with `deps`.
- **Flow:** one branch per ticket (or per release) → pull request → CI runs the Playwright tests on the Netlify deploy preview and reports them to testomat.io → code review (an AI reviewer, Copilot on request) → fixes → manual check on the preview → merge.
- **Ticket status follows the stage:** In Progress while it's built; In Review once its code is in the pull request and review fixes run; In test when every review remark is closed and I test on the preview; Done only after the production run.
- **Release:** tickets that go to production together share a Jira version. Before the merge the version is checked for completeness, and the README and `docs/` are checked against what ships, in the same pull request. After the merge I publish production by hand (see below), run the production checks, write the release notes in Confluence and release the Jira version; a Jira automation then moves its tickets to Done. A release is finished only when the version is released and its release notes exist.
- **Docs:** the repository is the source of truth (README, `docs/`); Confluence pages mirror them for people.
- **Secrets:** tokens and keys live only in CI secrets (GitHub Actions) or the connector settings, never in files. Anything that was ever committed stays public in the history. `master` is protected: changes only through a pull request with green UI tests.
- **Daily updates:** a Slack channel gets an evening summary and a morning list of open questions, written by an AI helper.

### Deploys and Netlify credits

The site runs on Netlify's free plan (300 credits a month). When the credits run out, the site is paused until the next month.

- **Production deploys cost credits:** 15 per deploy. Auto publishing is locked: a merge to `master` builds the deploy, and I publish it to mnemozoo.com by hand once per release.
- **Deploy previews are free.** Open pull requests and test on the preview as often as needed.
- **Other changes don't deploy at all.** The `ignore` rule in `netlify.toml` skips the build.

**Rule:** check the credit balance before every merge to `master`, and aim for at most 10 production deploys a month. Batch several tickets into one release.

## Repository layout

```
site/              the site's sources; the build turns them into dist/, which Netlify publishes
  app.html         template of the HTTP rubric page; the build writes it as /<lang>/http/ per language
  css/             styles, split for editing; the build joins them into one page-<type>.css per page type: fonts (@font-face), base, site (header and footer), home, card (the card frame), collection, practice, traps, detail (card page)
  fonts/           web fonts, served from the site (no Google Fonts): one folder per font and package version, with its OFL.txt
  data/            shared data, the same in every language: codes, status and creature names, colours, trap answers, links
  i18n/            all texts, one file per language: uk, en, pl, da, lt, et; index.js lists the languages the site offers
  js/              logic, one file per part of the page
    app.js         entry point: clicks, keys, first render
    state.js       shared state (language, view, progress), loads the language file + t(), tx() and isKnown()
    lang.js        which language a page is in, the saved choice (localStorage + cookie nf_lang), following it after a redirect
    store.js       progress in localStorage (prefix "httpon.")
    util.js        small helpers
    card.js        the card in the collection: a link to its card page
    render.js      card markup, card links, site header and footer, shared with the page build
    site.js        script of the generated pages (home page): saves a language picked in the menu, sends old app links on
    modes.js       the Practice modes shown as cards (add a line per new mode)
    chrome.js · collection.js · practice.js · traps.js
    advent.js · git-cards.js · gitcard.js   the git advent wall, the sorted grid after it, and git card pages
    sandbox-curl.js  the curl carousel (Playground); curl-emu.js is its emulated curl and server
  data/http/       HTTP cards, classes, traps, links (incl. which carousel preset a card's "Try it" opens)
  data/git/        git cards and groups
  data/guests.js   the guest exhibition (guest-prompts.js: prompts we tried); data/news.js: What's new entries
  img/             creature art ({code}-art.jpg) and the old full card images ({code}.jpg); git/, guests/, sandbox/, brand/
  _headers         cache rules (images and icons: one week; fonts: one year), see docs/caching.md
scripts/
  build-pages.mjs    the build: copies site/ to dist/ and writes, for every language, the home page, the HTTP rubric page, a card page
                     per creature, the git wall and card pages, the Lab, Playground, guest exhibition and What's new pages and the
                     404 page; the chooser pages for links without a language, _redirects and sitemap.xml
  lab-circle.mjs     the Lab's product-circle pictures
  lab-bus.mjs        the Lab's bus article: the route screen, the bus stop and the level icons
  ci-alert.mjs       the Slack alert of a red CI run
  check-font-sizes.mjs  checks font sizes in the CSS
  check-glossary.mjs  checks that every term in docs/glossary.md has its own number
  check-locales.mjs  checks that every language file has the same keys as en.js
tests/             Playwright UI tests (TypeScript); never deployed
  targets.ts       site addresses: local, deploy preview, production
  fixtures/        test ids (locators.ts), group tags, site texts, screen sizes, starting state for each test
  ui/              specs, one file per area
docs/
  testing.md       how to run and report UI tests; the Confluence page mirrors it
  glossary.md      one name per concept: code, test id, texts in each language
  caching.md · card-schema.md · design-tokens.md   picture/font caching, the card data shape, colours and type
.github/
  workflows/ui-tests.yml   CI: Playwright tests on every pull request
  workflows/prod-smoke.yml production smoke, started by hand (Actions → Production smoke → Run workflow)
  copilot-instructions.md  rules for AI assistants, incl. how tests are written
CLAUDE.md          how we work with Claude Code (imports the rules above); .claude/settings.json: what it asks before doing
playwright.config.ts  test targets; screen sizes are in tests/fixtures/screens.ts
netlify.toml       publish folder and the rule that skips builds without site changes
```

**Run locally:** `npm run build`, then `npx serve dist` and open http://localhost:3000. The chooser page sends you to your language, e.g. `/en/`; the HTTP rubric is at `/en/http/`. Card pages are at `/<lang>/http/<code>/`. Always open `dist/`, not `site/`: `site/app.html` is only a template, and JavaScript modules don't load from `file://`.

**Adding a language:** copy `site/i18n/en.js` to `site/i18n/<code>.js` and translate the texts (keep the keys, `{…}` functions and `<b>` tags). Run `node scripts/check-locales.mjs` until it passes, then add the language to `LOCALES` in `site/i18n/index.js`. A text that is still missing shows in English, with a warning in the browser console.

## Tests

UI tests with Playwright + TypeScript in `tests/`. Test cases live in testomat.io; every test carries its case id (`@T…`). The rules for writing tests are in `.github/copilot-instructions.md`.

**Setup (once):** `npm install`, then `npx playwright install chromium` (downloads the browser).

Every test runs in a **random site language** and on a **random screen size**; the report shows both for each test, so a failure can be repeated with the same values.

```
npm test                         # local copy, before every commit that touches site/ or tests/
PR=12 npm run test:preview       # deploy preview of PR #12
npm run test:prod                # production, after a release
npm run test:prod:smoke          # production, @smoke only
```

**Code style:** `npm run format` (Prettier) and `npm run lint` (ESLint) before each commit; CI checks both on every PR.

The site addresses live in `tests/targets.ts`; when the site moves to another host, only that file changes.

**CI:** every pull request runs the tests by itself (GitHub Actions): against its deploy preview when it changes `site/`, reported to testomat.io; otherwise on its own files. The result is a check on the PR, the HTML report an artifact of the run. Details: [docs/testing.md, CI](docs/testing.md#ci).

**All variants** (one language or screen, repeat a failure, report a run to testomat.io, late checks), pitfalls and rules: **[docs/testing.md](docs/testing.md)**.

## Credits

Characters, card concepts and copy by Maryna Bortnyk. Status names per RFC 9110.

Fonts, all under the SIL Open Font License 1.1, served from the site (`site/fonts/`, licence next to each font), files from the [fontsource](https://fontsource.org) npm packages:
[Bitter](https://github.com/solmatas/BitterPro) (headings), [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next) by the Braille Institute (text), [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) (codes).
