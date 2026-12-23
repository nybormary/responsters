// Locale check (RSP-85): every file in site/i18n/ must have the same keys as en.js, the same number of items
// in lists (test cases, trap situations), functions that take the same arguments, and no empty texts.
// It also checks that en.js covers every card, class, trap and tool in site/data/http/, and that the git data
// in site/data/git/ is consistent (RSP-117).
// Run from the repo root: node scripts/check-locales.mjs   (exit code 1 on any problem; a candidate for CI)
import { readdirSync, readFileSync } from 'fs';
import { fileURLToPath, pathToFileURL } from 'url';
import { dirname, join } from 'path';

const SITE = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const load = async (p) => await import(pathToFileURL(join(SITE, p)).href);
const en = (await load('i18n/en.js')).default;
const { LOCALES } = await load('i18n/index.js');
const { D } = await load('data/http/cards.js');
const { PAIRS } = await load('data/http/traps.js');
const { TOOLS, TRY } = await load('data/http/links.js');
const { GIT, WALL, TILT } = await load('data/git/cards.js');
const { GROUPS } = await load('data/git/groups.js');
const { NEWS, KINDS } = await load('data/news.js');

const problems = [];
// Git cards whose pl/da/lt/et texts wait for Maryna's review of uk/en (RSP-200, decided 2026-11-27): until she
// approves uk/en locally, those languages show English (i18n/fill.js), and a gap under git.cards.<id> here is a
// warning, not a problem. The list must be EMPTY before the Git launch release (RSP-146): translate, then delete the id.
// Empty since 2026-11-27: the RSP-200 and RSP-226 texts are translated (pl for Maryna's reading; da/lt/et drafts until a
// native review). Add an id here only while its translations wait for Maryna's approval of uk/en.
const PENDING = new Set([]);
const pending = [];
// new interface texts that wait the same way (RSP-226: the day row under a git card)
const PENDING_UI = []; // RSP-251: lab.algebra and lab.bus translated 2026-12-18 after Maryna approved uk/en
const isPending = (path) => {
  if (PENDING_UI.some((p) => path === p || path.startsWith(p + '.'))) return true;
  const m = /^git\.cards\.([^.[]+)/.exec(path);
  return !!m && PENDING.has(m[1]);
};
function compare(base, loc, path, lang) {
  if (loc === undefined && isPending(path)) {
    pending.push(`${lang}: ${path}`);
    return;
  }
  if (loc === undefined) {
    problems.push(`${lang}: missing ${path}`);
    return;
  }
  if (typeof base === 'function') {
    if (typeof loc !== 'function') problems.push(`${lang}: ${path} must be a function`);
    else if (loc.length !== base.length)
      problems.push(`${lang}: ${path} takes ${loc.length} arguments, en takes ${base.length}`);
    return;
  }
  if (Array.isArray(base)) {
    if (!Array.isArray(loc)) {
      problems.push(`${lang}: ${path} must be a list`);
      return;
    }
    if (loc.length !== base.length) problems.push(`${lang}: ${path} has ${loc.length} items, en has ${base.length}`);
    base.forEach((b, i) => compare(b, loc[i], `${path}[${i}]`, lang));
    return;
  }
  if (base && typeof base === 'object') {
    for (const k of Object.keys(base)) compare(base[k], loc[k], path ? `${path}.${k}` : k, lang);
    for (const k of Object.keys(loc))
      if (!(k in base)) problems.push(`${lang}: extra key ${path ? path + '.' : ''}${k} (not in en)`);
    return;
  }
  if (typeof loc !== 'string' || !loc.trim()) problems.push(`${lang}: ${path} is empty`);
}

// en covers the shared data
for (const d of D) if (!en.cards[d.c]) problems.push(`en: no cards.${d.c}`);
for (const n of [1, 2, 3, 4, 5]) if (!en.classes[n]) problems.push(`en: no classes.${n}`);
for (const p of PAIRS) {
  const k = p.codes.join('-'),
    tr = en.traps[k];
  if (!tr) problems.push(`en: no traps.${k}`);
  else if (tr.s.length !== p.s.length)
    problems.push(`en: traps.${k}.s has ${tr.s.length} situations, data/http/traps.js has ${p.s.length} answers`);
}
if (en.tools.length !== TOOLS.length)
  problems.push(`en: tools has ${en.tools.length} labels, data/http/links.js has ${TOOLS.length} tools`);

// git data (RSP-117): advent days 1, 2, … once each with no gaps (cards added after the season have no day, 2026-11-17),
// the wall hangs every advent day once, known groups, unique ids, never two danger marks in a row (RSP-146)
const days = GIT.filter((g) => g.day)
  .map((g) => g.day)
  .sort((a, b) => a - b);
if (days.join() !== Array.from({ length: days.length }, (_, i) => i + 1).join())
  problems.push(`data/git/cards.js: advent days must be 1, 2, … once each (got ${days.join(', ')})`);
if ([...WALL].sort((a, b) => a - b).join() !== days.join() || TILT.length !== WALL.length)
  problems.push('data/git/cards.js: WALL must hang every advent day once, with one TILT per door');
if (new Set(GIT.map((g) => g.id)).size !== GIT.length) problems.push('data/git/cards.js: ids must be unique');
for (const g of GIT) if (!GROUPS[g.group]) problems.push(`data/git/cards.js: ${g.id} has unknown group ${g.group}`);
const dangerDays = new Set(GIT.filter((g) => g.danger).map((g) => g.day));
for (const d of dangerDays)
  if (dangerDays.has(d + 1)) problems.push(`data/git/cards.js: danger marks on days ${d} and ${d + 1} in a row`);

// "What's new" (RSP-145): en has texts for every entry, one item per kind, kinds known, dates month or day
for (const e of NEWS) {
  const t = en.news.entries[e.id];
  if (!t) problems.push(`en: no news.entries.${e.id}`);
  else if (t.items.length !== e.kinds.length)
    problems.push(
      `en: news.entries.${e.id}.items has ${t.items.length} items, data/news.js has ${e.kinds.length} kinds`,
    );
  for (const k of e.kinds) if (!KINDS.includes(k)) problems.push(`data/news.js: ${e.id} has unknown kind ${k}`);
  // "reported by a visitor" (RSP-238): item indexes, each pointing at an item of the entry
  for (const i of e.reported ?? [])
    if (!Number.isInteger(i) || i < 0 || i >= e.kinds.length)
      problems.push(`data/news.js: ${e.id} reported ${i} is not an item (0–${e.kinds.length - 1})`);
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(e.date))
    problems.push(`data/news.js: ${e.id} date ${e.date} is not YYYY-MM or YYYY-MM-DD`);
}
for (const id of Object.keys(en.news.entries))
  if (!NEWS.some((e) => e.id === id)) problems.push(`en: news.entries.${id} has no entry in data/news.js`);

// every locale file (listed or not) matches en
const files = readdirSync(join(SITE, 'i18n')).filter((f) => /^[a-z]{2}\.js$/.test(f));
for (const f of files) {
  const lang = f.slice(0, 2);
  if (lang === 'en') continue;
  compare(en, (await load('i18n/' + f)).default, '', lang);
}
for (const l of Object.keys(LOCALES))
  if (!files.includes(l + '.js')) problems.push(`index.js lists ${l}, but i18n/${l}.js doesn't exist`);

// RSP-26: the carousel's cheat sheet has one text per flag the emulator knows (js/curl-emu.js FLAGS)
const { FLAGS, PRESETS } = await load('js/curl-emu.js');
if (en.sandbox.curl.flags.items.length !== FLAGS.length)
  problems.push(
    `en: sandbox.curl.flags.items has ${en.sandbox.curl.flags.items.length} texts, js/curl-emu.js FLAGS has ${FLAGS.length}`,
  );

// RSP-271: every preset of the carousel has a "Try it" link on its own card, and every "Try it" (data/http/links.js TRY)
// sits on an existing "What to test" item and opens an existing preset
for (const code of Object.keys(PRESETS))
  if (TRY[code]?.[1] !== code)
    problems.push(`data/http/links.js: TRY has no "Try it" from card ${code} to its preset in js/curl-emu.js PRESETS`);
for (const [code, [item, preset]] of Object.entries(TRY)) {
  if (!Object.hasOwn(PRESETS, preset))
    problems.push(`data/http/links.js: TRY ${code} opens preset ${preset}, js/curl-emu.js PRESETS has no such preset`);
  if (!en.qa[code]?.[item]) problems.push(`data/http/links.js: TRY ${code} is on item ${item}, en.qa.${code} has none`);
}

// RSP-176: no Postman on the site (its desktop app installed agent instructions without asking, 2026-11). Every file in
// site/ is searched. Locale files whose four rewritten "What to test" items and tool label wait for Maryna's approval of
// uk/en are a warning until translated; then take the language out of POSTMAN_PENDING (empty before the release).
const POSTMAN_PENDING = new Set([]);
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? walk(join(dir, e.name))
      : /\.(js|mjs|html|css|json|md|txt)$/.test(e.name)
        ? [join(dir, e.name)]
        : [],
  );
const postmanWaits = [];
for (const file of walk(SITE)) {
  if (!/postman/i.test(readFileSync(file, 'utf8'))) continue;
  const rel = file.slice(SITE.length + 1);
  const m = /^i18n\/([a-z]{2})\.js$/.exec(rel);
  if (m && POSTMAN_PENDING.has(m[1])) postmanWaits.push(rel);
  else problems.push(`${rel}: mentions Postman (RSP-176: use curl / Copy as cURL)`);
}
if (postmanWaits.length)
  console.warn(`⚠ Postman still in ${postmanWaits.join(', ')}: waits for translation (RSP-176, POSTMAN_PENDING)`);

if (pending.length)
  console.warn(
    `⚠ ${pending.length} text(s) wait for translation (RSP-200, RSP-226; English for now; empty PENDING and PENDING_UI before the Git launch): ${[...PENDING, ...PENDING_UI].join(', ')}`,
  );
if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`✓ ${files.length} locale file(s) match en.js: ${files.join(', ')}`);
