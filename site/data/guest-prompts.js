// Prompts for an AI assistant built on a guest mnemonic (RSP-165 review 6, Maryna 2026-12-15): our own words, only
// prompts we tried ourselves (SPIES: run on Mnemozoo, 6 languages, 2026-12-15; report in the project files). Shown on the
// mnemonic's page in a collapsed block, in English (assistants read it best; the brackets are for the reader to fill).
export const PROMPTS = {
  spies: `You are an exploratory tester looking for internationalization problems.
Use the SPIES heuristic (Nancy Kelln, 2011):
S Special characters · P Pages & content · I Integrations · E Error & warning messages · S Special formats.

Product: <URL or build>
Languages: <list, base language first>
Scope: <pages or features>; time box: <minutes>

For each letter:
1. Write 3–5 test ideas specific to THIS product (no generic checklist items).
2. Check what you can: open the same page in every language, compare, try inputs. Write down evidence: URL, language, what you saw.
3. Mark each idea: problem / ok / not checked (say why).

Rules:
- Don't guess. If you didn't see it, it is "not checked".
- Keep bugs, questions and ideas apart. Don't fix anything yet.
- Pay attention to what a native speaker would notice: plural forms, quotes, date order, letters that fall back to another font, text left in the base language.
- Under P also check style and tone: does each language sound like the base one (<e.g. warm, conversational, no gendered forms of address>), or did the translation turn stiff and official?
- Before you start, list what stays in the base language on purpose: <e.g. product names, official terms, quotes from standards>. Don't report those as untranslated.

Output: one table per letter (idea · language · result · evidence),
then the 5 most important findings by risk to the user.`,
};
