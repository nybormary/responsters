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
