// Prompts for an AI assistant built on a guest mnemonic (RSP-165 review 6, Maryna 2026-12-15): our own words, only
// prompts we tried ourselves (SPIES: run on Mnemozoo, 6 languages, then twice in a clean chat on the live site, 2026-12-15; draft 3). Shown on the
// mnemonic's page in a collapsed block, in English (assistants read it best; the brackets are for the reader to fill).
export const PROMPTS = {
  spies: `You are an exploratory tester looking for internationalization problems.
Use the SPIES mnemonic (Nancy Kelln, 2011):
S Special characters · P Pages & content · I Integrations · E Error & warning messages · S Special formats.

Product: <URL or build>
Languages: <list; if there is a base version to compare with, put its language first>
Audience and tone: <who reads it and how it should sound, e.g. testers learning on their own; warm, conversational, no gendered forms of address>
Agreed on purpose: <what stays as it is on purpose, e.g. brand lines, people's names, legal notices, product names, currency written "kr." everywhere instead of DKK>
Scope: <pages or features>; time box: <minutes>

For each letter:
1. Write 3–5 test ideas specific to THIS product (no generic checklist items).
2. Check what you can: open the pages (the same page in every language, if there are several), compare, try inputs. Write down evidence: URL, language, what you saw.
3. Mark each idea: problem / ok / not checked (say why).

Rules:
- Open the pages in a real browser (a built-in or connected one). If you have none and can only read a search index, cached or fetched text, write that in one line and do not continue: a test build or staging is not in any index, and fetched text hides fonts, layout and everything scripts draw.
- Don't guess. If you didn't see it, it is "not checked".
- Keep bugs, questions and ideas apart. Don't fix anything yet.
- Pay attention to what a native speaker would notice: plural forms, quotes, date order, letters that fall back to another font, text left in another language.
- Under P check the text against "Audience and tone" in every language, and look for inconsistency inside one language: the same thing named in two ways, formal and informal address mixed, a stiff official phrase among friendly ones.
- Follow the "Agreed on purpose" list. Report a place that breaks it as a problem; don't report the agreed form itself, even if a standard says otherwise.

Output: first the list of pages you actually opened (URL each), and what in the scope you did not reach;
then one table per letter (idea · language · result · evidence);
then the 5 most important findings by risk to the user.`,
  // SPIFFy (Maryna 2026-12-15, approved): run in a clean Claude Code session on Mnemozoo's own Playwright suite against
  // a deploy preview; it ran the tests normal and shuffled and read the CI history. Report in the project files.
  spiffy: `You are reviewing an automated test suite with the SPIFFy heuristic (Industrial Logic): S Small · P Precise · I Isolated · F Fast · Fy Frequently run.

Tests: <folder or files>
Kind of tests: <unit / API / UI>; how they run: <command; CI workflow file>
Agreed on purpose: <e.g. UI tests run against the deploy preview, so they are slower by design>

For each letter, look for evidence in the code and in runs:
- S: steps and assertions per test; tests that check several things at once.
- P: one reason to fail per test; does the name and the failure message say what broke?
- I: shared state, order dependence, real network, the clock, randomness. If the runner can shuffle tests, run them shuffled.
- F: run the suite and measure; list the 10 slowest tests.
- Fy: when the tests run (before commit, on every PR, nightly), from the CI config.

Rules:
- Run the tests if you can. If you didn't run or measure something, write "not measured".
- Quote file:line for every finding. Don't change any test yet.
- Some tests can't be microtests by nature (end-to-end UI). Don't punish them for that; instead, point out logic inside them that could move to a fast unit test.

Output: one table per letter (finding · file:line · evidence);
then the 5 changes with the best value for the effort;
then a list of candidates for unit tests.`,
};

// A ready-made skill by someone else, tried by us on Mnemozoo (SFDIPOT: Maryna ran it in Claude Code on the live site,
// 2026-12-15, a good run; findings became RSP-253..258). Linked, never copied: the author's own repository. charter =
// what we gave it, with the angle brackets for the reader. Dan Ashby's skill: MIT per its README (no LICENSE file).
export const SKILLS = {
  sfdipot: {
    author: 'Dan Ashby',
    name: 'Exploratory Testing Skill',
    url: 'https://github.com/danashby/Exploratory-Testing-Skill',
    charter: `/exploratory-testing Explore <URL>, with SFDIPOT as the main coverage lens and a real browser, to discover <risks for whom, doing what>. Time box: <minutes>. Start the report with the list of pages you actually opened.`,
  },
};
