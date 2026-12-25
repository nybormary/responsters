// Page build (RSP-90, URL scheme RSP-138, home page RSP-156): copies site/ to dist/ and writes, per language,
// the home page at /<lang>/, the app at /<lang>/http/, one static page per creature at /<lang>/http/<code>/ and one per
// git card at /<lang>/git/<id>/ (RSP-199), and the Lab at /<lang>/lab/, /<lang>/lab/geometry/,
// /<lang>/lab/geometry/circles/ (RSP-209, RSP-211), and the Playground at /<lang>/sandbox/ with the curl carousel at
// /<lang>/sandbox/curl/ (RSP-26). Language-less URLs (/, /http/, /http/<code>/, /git/<id>/) show the English
// page itself, with a hint to open the visitor's language (RSP-216): no redirect at all, so nothing flashes. The same
// file on Netlify and in a local run; no server-side language redirect (RSP-183).
// Netlify runs the build before every deploy (netlify.toml) and publishes dist/.
// Texts and data come from the same files the app uses (site/data, site/i18n, site/js/render.js),
// so a text changed for the app changes on the pages too.
//
// Run locally: npm run build, then npx serve dist (npm test does both by itself).
// dist/ is generated: never edit it, never commit it.
import { cp, rm, mkdir, writeFile, readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { D, BY } from '../site/data/http/cards.js';
import { CLS } from '../site/data/http/classes.js';
import { CONF, PAIRS } from '../site/data/http/traps.js';
import { TRY } from '../site/data/http/links.js';
import { NEWS } from '../site/data/news.js';
import { GUESTS } from '../site/data/guests.js';
import { PROMPTS, SKILLS } from '../site/data/guest-prompts.js';
import { GIT, EGG, WALL, TILT } from '../site/data/git/cards.js';
import { GROUPS } from '../site/data/git/groups.js';
import { gitCardBody, gitDocs, gitMain, gitSide, groupIcon, inline } from '../site/js/gitcard.js';
import { LOCALES, LANG_NAMES } from '../site/i18n/index.js';
import en from '../site/i18n/en.js';
import { fill } from '../site/i18n/fill.js';
import {
  cardBody,
  cardLinks,
  crumbs,
  esc,
  homeUrl,
  langMenu,
  siteHeader,
  siteFooter,
  APP_LANG_MENU,
} from '../site/js/render.js';
import { cls, art, addDays, dayMonth, contactHref } from '../site/js/util.js';
import { PANELS, circleSvg, circleDefs, SWATCH, LEGEND, TEASER } from './lab-circle.mjs';
import {
  BUS_LEVELS,
  busScreenSvg,
  busStopSvg,
  busLineSample,
  busLevelIcon,
  BUS_DEBUG,
  BUS_TEASER,
  ISTQB_SYLLABUS,
} from './lab-bus.mjs';
import { CODES as CURL_CODES, FLAGS as CURL_FLAGS } from '../site/js/curl-emu.js';

// The Git trademark line (git-scm.com/about/trademark, checked 2026-11-21): as the policy words it, in English on every
// page, under the logo credit in "About"; the intro above the advent wall marks the first prominent "Git™".
const TRADEMARK =
  'Git and the Git logo are either registered trademarks or trademarks of Software Freedom Conservancy, Inc., corporate home of the Git Project, in the United States and/or other countries.';
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = path.join(ROOT, 'site');
// BUILD_OUT=<folder> writes the build elsewhere (the noindex test builds several dates without touching dist/, RSP-199).
const DIST = process.env.BUILD_OUT ? path.resolve(process.env.BUILD_OUT) : path.join(ROOT, 'dist');
const ORIGIN = 'https://mnemozoo.com'; // canonical and hreflang links always name production
const LANGS = Object.keys(LOCALES);
// The app template (RSP-138): written per language, never served as is.
const APP = await readFile(path.join(SITE, 'app.html'), 'utf8');
// Font preloads (RSP-188): exactly the files the first screen shows BEFORE ANY SCRIPT RUNS, per page type and
// language, so the browser starts them with the HTML instead of finding them only in the CSS. Fonts that only the
// script's content uses (the app's collection) are left to the CSS: preloading them too made the CSS arrive later
// and First Contentful Paint worse (local Lighthouse, RSP-188 "Scope change").
// Measured 2026-11-12 in Chrome with JavaScript off (phone 390×844 and desktop 1280×800, all 23 card pages): text
// in the viewport, matched to @font-face by family, weight and unicode-range. A file is listed when the first screen
// uses it on either size and every page of that type downloads it (a preload the page never uses is wasted
// bandwidth and a console warning). Atkinson has no Cyrillic: Ukrainian body text uses the system font.
// tests/ui/preloads.spec.ts measures the same way: when a CSS or text change moves a font, it fails and names the
// files to add or remove here.
const FONT_DIRS = {
  atkinson: 'atkinson-hyperlegible-next-5.3.0',
  bitter: 'bitter-5.3.0',
  jetbrains: 'jetbrains-mono-5.3.0',
};
const FONT_NAMES = { atkinson: 'atkinson-hyperlegible-next', bitter: 'bitter', jetbrains: 'jetbrains-mono' };
/** fontFile('bitter latin-ext 800') → '/fonts/bitter-5.3.0/bitter-latin-ext-800-normal.woff2' */
const fontFile = (spec) => {
  const [family, subset, weight] = spec.split(' ');
  return `/fonts/${FONT_DIRS[family]}/${FONT_NAMES[family]}-${subset}-${weight}-normal.woff2`;
};
// Pages built as HTML (home, card, 404): body text 400 and 700, headings (Bitter 800 and 700), codes (JetBrains Mono).
const PAGE_FONTS = [
  'atkinson latin 400',
  'atkinson latin 700',
  'bitter latin 700',
  'bitter latin 800',
  'jetbrains latin 800',
];
// The app before its script: the site header and footer, and the rubric name "Responsters".
const APP_FONTS = ['atkinson latin 400', 'atkinson latin 700', 'bitter latin 800'];
const NEWS_FONTS = ['atkinson latin 400', 'atkinson latin 700', 'bitter latin 700', 'bitter latin 800'];
const CURL_FONTS = ['atkinson latin 400', 'atkinson latin 700', 'bitter latin 800']; // RSP-26
const ATKINSON_EXT = ['atkinson latin-ext 400', 'atkinson latin-ext 700']; // ą ę ł ś ž ė ų … in body text (pl, lt)
// a guest mnemonic's page in Ukrainian (RSP-165): Latin name in Bitter 800, Cyrillic sign in Bitter 700
const GUEST_UK = ['atkinson latin 400', 'atkinson latin 700', 'bitter latin 800', 'bitter cyrillic 700'];
const FIRST_SCREEN_FONTS = {
  home: {
    uk: [...PAGE_FONTS, 'bitter cyrillic 700', 'bitter cyrillic 800'],
    pl: [...PAGE_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 700', 'bitter latin-ext 800'], // RSP-239 hero: «Pozwól pamięci»
    lt: [...PAGE_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 700', 'bitter latin-ext 800'],
    et: [...PAGE_FONTS, 'atkinson latin-ext 400'],
  },
  app: {
    // RSP-234: the breadcrumbs' «Strona główna» is bold, so Atkinson latin-ext 700 too
    pl: [...APP_FONTS, ...ATKINSON_EXT],
    lt: [...APP_FONTS, ...ATKINSON_EXT],
  },
  creature: {
    uk: [...PAGE_FONTS, 'bitter cyrillic 800'],
    pl: [...PAGE_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 800'],
    lt: [...PAGE_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 800'],
  },
  // "What's new" (RSP-145): no codes (no JetBrains Mono); headings in Bitter 800 (h1) and 700 (entries). The newest
  // entry's title decides latin-ext: «Okruszki» has none, lt «Naršymo kelias» (RSP-238) has š, so lt also preloads
  // Bitter latin-ext 700. Re-check with the preload test in every language when a new entry goes on top.
  news: {
    uk: [...NEWS_FONTS, 'bitter cyrillic 700', 'bitter cyrillic 800'],
    // pl: the guests entry title «Ekspozycja gościnna» (Bitter 700) has an ś
    pl: [...NEWS_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 700'],
    lt: [...NEWS_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 700'],
    // et: the Bus & pebbles entry on top says «režiimi» (body text), and ž is in latin-ext
    et: [...NEWS_FONTS, 'atkinson latin-ext 400'],
  },
  // Lab pages (RSP-209, RSP-211): like "What's new", no codes; headings in Bitter 800 (h1, h2) and 700 (signs).
  lab: {
    uk: [...NEWS_FONTS, 'bitter cyrillic 700', 'bitter cyrillic 800'],
    pl: [...NEWS_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 800'],
    lt: [...NEWS_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 800'],
  },
  // "The bus that never was" (RSP-251): the Lab's look, no sign. The questions (Bitter 700) sit under the full-width
  // pictures since 2026-12-17, off the first screen. pl/lt: the lead's body text needs latin-ext 400 (ą ę ś, ė į š ų),
  // the bold Home level of the breadcrumbs 700 (RSP-234); pl's h1 «Autobus, którego nie było» has an ł (Bitter 800).
  // da/et: their letters are all in latin (checked with the preload test, 2026-12-18).
  'lab-bus': {
    uk: [...CURL_FONTS, 'bitter cyrillic 800'],
    pl: [...CURL_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 800'],
    lt: [...CURL_FONTS, ...ATKINSON_EXT],
  },
  // The Playground (RSP-26): the Lab's look; the carousel's terminal and DevTools come with the script. pl «Plac
  // zabaw» and «Zabawne eksperymenty» need no Bitter latin-ext; lt «Žaidimų aikštelė» (h1, 800) and «Smagūs
  // eksperimentai» (sign, 700) do.
  sandbox: {
    uk: [...NEWS_FONTS, 'bitter cyrillic 700', 'bitter cyrillic 800'],
    pl: [...NEWS_FONTS, ...ATKINSON_EXT],
    lt: [...NEWS_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 700', 'bitter latin-ext 800'],
  },
  // The curl carousel: no sign, so no Bitter 700 (its headings are 800).
  'sandbox-curl': {
    uk: [...CURL_FONTS, 'bitter cyrillic 800'],
    // the carousel's own texts (lead, note) need Atkinson latin-ext in both weights; lt «curl karuselė» (h1) Bitter too
    pl: [...CURL_FONTS, ...ATKINSON_EXT],
    lt: [...CURL_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 800'],
  },
  // The guest exhibition (RSP-165): the Lab's look; Bitter 800 (h1, card names), 700 (signs). pl «Ekspozycja
  // gościnna» (h1) and the lead need latin-ext; lt «Svečių ekspozicija» (h1) and «Mėgstamiausių radinių kolekcija»
  // (sign) too. da/et texts stay within Latin-1.
  guests: {
    uk: [...NEWS_FONTS, 'bitter cyrillic 700', 'bitter cyrillic 800'],
    pl: [...NEWS_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 800'],
    lt: [...NEWS_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 700', 'bitter latin-ext 800'],
  },
  // One mnemonic's page: its name (h1, Bitter 800) is Latin in every language; the sign (Bitter 700) is translated.
  guest: {
    uk: GUEST_UK,
    pl: [...NEWS_FONTS, 'atkinson latin-ext 700'],
    lt: [...NEWS_FONTS, 'atkinson latin-ext 700'],
  },
  // A mnemonic whose texts have letters beyond Latin-1 (SPIES: «ä, ł, ė», review 1) also needs Atkinson latin-ext 400.
  'guest-ext': {
    en: [...NEWS_FONTS, 'atkinson latin-ext 400'],
    uk: [...GUEST_UK, 'atkinson latin-ext 400'],
    pl: [...NEWS_FONTS, ...ATKINSON_EXT],
    da: [...NEWS_FONTS, 'atkinson latin-ext 400'],
    lt: [...NEWS_FONTS, ...ATKINSON_EXT],
    et: [...NEWS_FONTS, 'atkinson latin-ext 400'],
  },
  'not-found': {
    uk: [...PAGE_FONTS, 'bitter cyrillic 800'],
    pl: [...PAGE_FONTS, ...ATKINSON_EXT],
    lt: [...PAGE_FONTS, ...ATKINSON_EXT, 'bitter latin-ext 800'],
  },
};
// One card page needs more than its language's list: the Estonian 503 text has a š in the first screen's body text
// (wider screens only; the page loads the file on every screen).
const CARD_FONTS = { et: { 503: ['atkinson latin-ext 400'] } };
// The same for one guest mnemonic (RSP-165): the uk sign «Дослідницьке тестування» has a space, which Bitter takes
// from its latin file.
const GUEST_FONTS = { uk: { sfdipot: ['bitter latin 700'] } };
// Every page type × language not listed above uses its type's common set.
const firstScreenFonts = (type, lang, code) =>
  [
    ...(FIRST_SCREEN_FONTS[type][lang] ||
      {
        app: APP_FONTS,
        news: NEWS_FONTS,
        lab: NEWS_FONTS,
        'lab-bus': CURL_FONTS,
        sandbox: NEWS_FONTS,
        guests: NEWS_FONTS,
        guest: NEWS_FONTS,
        'sandbox-curl': CURL_FONTS,
      }[type] ||
      PAGE_FONTS),
    ...((type === 'creature' && CARD_FONTS[lang]?.[code]) || []),
    ...((type.startsWith('guest') && GUEST_FONTS[lang]?.[code]) || []),
  ].map(fontFile);

/**
 * Module preloads (RSP-188): every module the page's entry script imports, at any depth, so they all start with
 * the HTML instead of one import level at a time (app.js → chrome.js → render.js → data/http/links.js). Read from the
 * import statements, so a new import is preloaded without touching this file. The entry script itself is already
 * in the HTML (<script type="module" src>).
 */
async function moduleGraph(entry) {
  const found = new Set();
  const queue = [entry];
  while (queue.length) {
    const url = queue.shift();
    const source = await readFile(path.join(SITE, url), 'utf8');
    // Static imports only: `import x from '…'`, `import { a, b } from '…'` (may span lines), `import '…'`.
    for (const [, spec] of source.matchAll(/^import\s+(?:[\w*\s{},]+?\s+from\s+)?'([^']+)';/gm)) {
      const dep = new URL(spec, `https://site${url}`).pathname;
      if (found.has(dep)) continue;
      found.add(dep);
      queue.push(dep);
    }
  }
  return [...found].sort();
}
const MODULES = {
  app: await moduleGraph('/js/app.js'),
  site: await moduleGraph('/js/site.js'),
  '/js/sandbox-curl.js': await moduleGraph('/js/sandbox-curl.js'), // the curl carousel (RSP-26)
  '/js/lab-bus.js': await moduleGraph('/js/lab-bus.js'), // the bus page's levels A–D (RSP-251)
};

/**
 * The preload links of one page. The app also loads its language file (state.js imports it on start, after
 * all the modules above have run), so that one is preloaded too; the other pages load no language file.
 */
function preloads(type, lang, code, script = '/js/site.js') {
  const modules = type === 'app' ? [...new Set([...MODULES.app, `/i18n/${lang}.js`])] : MODULES[script] || MODULES.site;
  return firstScreenFonts(type, lang, code)
    .map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin />`)
    .concat(modules.map((m) => `<link rel="modulepreload" href="${m}" />`))
    .join('\n    ');
}

// One stylesheet per page type (RSP-160): the build joins the source files of site/css/, in this order, into
// dist/css/page-<type>.css, so a page waits for one CSS request instead of up to eight. The app's list is the
// styles block of the app template, so site/app.html stays readable on its own.
const STYLES = {
  app: [...APP.match(/<!-- styles [\s\S]*?<!-- \/styles -->/)[0].matchAll(/href="\/css\/([\w-]+)\.css"/g)].map(
    (m) => m[1],
  ),
  creature: ['fonts', 'base', 'site', 'card', 'detail'],
  home: ['fonts', 'base', 'site', 'home'],
  'not-found': ['fonts', 'base', 'site', 'card'],
  news: ['fonts', 'base', 'site', 'news'],
  lab: ['fonts', 'base', 'site', 'lab'],
  sandbox: ['fonts', 'base', 'site', 'lab', 'sandbox'],
  guests: ['fonts', 'base', 'site', 'lab', 'guests'],
  git: ['fonts', 'base', 'site', 'card', 'detail', 'git'],
  wall: ['fonts', 'base', 'site', 'advent'],
};
const styles = (type) => `<link rel="stylesheet" href="/css/page-${type}.css" />`;
// WebSite structured data on every home page (RSP-156 AC17): Google shows the site name "Mnemozoo" above the URL
// in search results. Titles end in "· Mnemozoo"; the rubric name "Responsters" lives only in the app's enclosure
// header (RSP-239, Maryna 2026-12-03).
const WEBSITE = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Mnemozoo',
  url: `${ORIGIN}/`,
});

// Cloudflare Web Analytics (RSP-175): cookieless visit counts. The domain is on Cloudflare DNS only, so Cloudflare
// can't add the beacon itself: every page a visitor stays on carries it here, once, right after the viewport meta.
// The token counts any page that sends it, whatever the host, so the beacon loads only on the production domain:
// deploy previews, local runs, tests and Lighthouse measurements stay out of the stats. A script added this way
// loads async, after the page: no effect on the first render. Chooser pages (they redirect at once) have none.
// UI tests also block the beacon's hosts (tests/fixtures/analytics.ts), in case a run targets production.
const ANALYTICS_HOST = 'mnemozoo.com';
const ANALYTICS_TOKEN = '0b35d40b48384f0eac7566c199b949a6'; // public: it is in every page's source anyway
/**
 * Site icons (RSP-239): the round amber bug for the browser tab (SVG, with PNG 48/96 for search results, which want a
 * square whose side is a multiple of 48 px), /favicon.ico (16 + 32) for browsers that ask for it at the root, and the
 * home-screen icon. Under /img/brand/ they get the build's ?v= like every picture (RSP-228), so a new icon is a new URL.
 */
const ICONS = [
  '<link rel="icon" href="/favicon.ico" sizes="32x32" />',
  '<link rel="icon" href="/img/brand/favicon.svg" type="image/svg+xml" />',
  '<link rel="icon" href="/img/brand/favicon-48.png" type="image/png" sizes="48x48" />',
  '<link rel="icon" href="/img/brand/favicon-96.png" type="image/png" sizes="96x96" />',
  '<link rel="apple-touch-icon" href="/img/brand/apple-touch-icon.png" />',
  // December colours (RSP-239 AC6) by the visitor's own date, before the first paint, like the advent's day logic.
  "<script>if (new Date().getMonth() === 11) document.documentElement.dataset.season = 'dec';</script>",
].join('\n    ');

/**
 * Link previews (RSP-239 AC4): messengers, LinkedIn and search engines read Open Graph and Twitter tags. Every page with
 * a canonical link gets them, from its own <title>, description and canonical URL; one picture for all pages and
 * languages (the bug, "Mnemozoo" and the home h1 in English), 1200×630, under /img/brand/ so it carries ?v=.
 */
const OG_IMAGE = `${ORIGIN}/img/brand/og.png`;
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
function shareTags(html) {
  const canonical = html.match(/<link rel="canonical" href="([^"]+)" \/>/);
  if (!canonical) return html;
  const unesc = (s) =>
    s
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
  const title = unesc(html.match(/<title>([^<]*)<\/title>/)?.[1] || 'Mnemozoo');
  const description = unesc(html.match(/<meta name="description" content="([^"]*)" \/>/)?.[1] || '');
  const tags = [
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Mnemozoo" />',
    `<meta property="og:title" content="${attr(title)}" />`,
    ...(description ? [`<meta property="og:description" content="${attr(description)}" />`] : []),
    `<meta property="og:url" content="${canonical[1]}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Mnemozoo" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ');
  return html.replace(canonical[0], `${canonical[0]}\n    ${tags}`);
}

const BEACON = `<script data-analytics="cloudflare">
      if (location.hostname === '${ANALYTICS_HOST}') {
        const beacon = document.createElement('script');
        beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
        beacon.dataset.cfBeacon = '{"token": "${ANALYTICS_TOKEN}"}';
        document.head.append(beacon);
      }
    </script>`;

/** Path of the app, e.g. appUrl('uk') → '/uk/http/'; appUrl(null) → '/http/', the language-less one. */
const appUrl = (lang) => (lang ? `/${lang}` : '') + '/http/';
/** Path of the home page; the language-less one is the site root: homeOrRoot('uk') → '/uk/', homeOrRoot(null) → '/'. */
const homeOrRoot = (lang) => (lang ? homeUrl(lang) : '/');
/** Path of the "What's new" page (RSP-145), e.g. newsUrl('uk') → '/uk/news/'; newsUrl(null) → '/news/'. */
const newsUrl = (lang) => (lang ? `/${lang}` : '') + '/news/';
/** Lab (RSP-209): labUrl('uk') → '/uk/lab/'; labUrl(null) → '/lab/'. */
const labUrl = (lang) => (lang ? `/${lang}` : '') + '/lab/';
/** The Geometry rubric of the Lab: labGeometryUrl('uk') → '/uk/lab/geometry/'. */
const labGeometryUrl = (lang) => `${labUrl(lang)}geometry/`;
/** "In circles" (RSP-211): labCirclesUrl('uk') → '/uk/lab/geometry/circles/'. */
const labCirclesUrl = (lang) => `${labGeometryUrl(lang)}circles/`;
/** The Algebra rubric of the Lab (RSP-251): labAlgebraUrl('uk') → '/uk/lab/algebra/'. */
const labAlgebraUrl = (lang) => `${labUrl(lang)}algebra/`;
/** "The bus that never was" (RSP-251): labBusUrl('uk') → '/uk/lab/algebra/bus/'. */
const labBusUrl = (lang) => `${labAlgebraUrl(lang)}bus/`;
/** Each Lab rubric's path in the order of the breadcrumbs: the Lab, the rubric, its page. */
const LAB_TRAILS = {
  geometry: [
    [labUrl, (t) => t.name],
    [labGeometryUrl, (t) => t.geometry.name],
    [labCirclesUrl, (t) => t.circles.crumb],
  ],
  algebra: [
    [labUrl, (t) => t.name],
    [labAlgebraUrl, (t) => t.algebra.name],
    [labBusUrl, (t) => t.bus.crumb],
  ],
};
/** Every Lab page (sitemap, language-less copies). */
const LAB_URLS = [labUrl, labGeometryUrl, labCirclesUrl, labAlgebraUrl, labBusUrl];
/** The Playground (RSP-26): sandboxUrl('uk') → '/uk/sandbox/'; the curl carousel → '/uk/sandbox/curl/'. */
const sandboxUrl = (lang) => (lang ? `/${lang}` : '') + '/sandbox/';
const sandboxCurlUrl = (lang) => `${sandboxUrl(lang)}curl/`;
const SANDBOX_URLS = [sandboxUrl, sandboxCurlUrl];
/** The guest exhibition (RSP-165): guestsUrl('uk') → '/uk/guests/'. */
const guestsUrl = (lang) => (lang ? `/${lang}` : '') + '/guests/';
/** One mnemonic of the guest exhibition: guestUrl('uk', 'spies') → '/uk/guests/spies/'. */
const guestUrl = (lang, id) => `${guestsUrl(lang)}${id}/`;
/** The guest exhibition's pages: the tiles, then one page per mnemonic. */
const GUEST_URLS = [guestsUrl, ...GUESTS.map((g) => (lang) => guestUrl(lang, g.id))];
/** Path of a creature page, e.g. creatureUrl('uk', 401) → '/uk/http/401/'. */
const creatureUrl = (lang, c) => `${appUrl(lang)}${c}/`;
/** Path of the git rubric (the advent wall, RSP-195), e.g. gitHome('uk') → '/uk/git/'. */
const gitHome = (lang) => (lang ? `/${lang}` : '') + '/git/';
/** Path of a git card page, e.g. gitUrl('uk', 'stash') → '/uk/git/stash/'; gitUrl(null, 'stash') → '/git/stash/'. */
const gitUrl = (lang, id) => `${gitHome(lang)}${id}/`;

// Git card pages are hidden from search until their advent day (RSP-199 AC3, AC4 decided 2026-11-15): the build
// compares each card's day with the build date (Copenhagen time). A day already reached → indexed and in the
// sitemap; a later day → noindex, not in the sitemap. BUILD_DATE=YYYY-MM-DD pins the date (tests, a rebuild of an old
// state).
// The advent start is a setting (RSP-196 comment 10499, decided 2026-11-16): ADVENT_START=YYYY-MM-DD is day 1, day N
// opens N−1 days later. Default 1 December 2026; Netlify deploy previews can have their own start (netlify.toml), so a
// season can be checked before it comes. The build only writes the state on its own date (the fallback
// without JS and what search engines see); in the browser the wall and the home page's Git enclosure decide by the
// visitor's own date (js/advent.js), so no deploy is needed on the day a door opens.
const BUILD_DATE =
  process.env.BUILD_DATE || new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Copenhagen' }).format(new Date());
const ADVENT_START = process.env.ADVENT_START || '2026-12-01';
// Indexing can run ahead of the build date (RSP-232, Maryna 2026-11-30): with one production publish a week,
// INDEX_UNTIL=YYYY-MM-DD lets search engines in to the wall and the card pages up to that day now. It changes only
// noindex and the sitemap; the doors, the day row and the home enclosure still follow BUILD_DATE. Default: BUILD_DATE.
// A value left behind in netlify.toml that is older than the build date is ignored (the build date wins), so a
// forgotten setting never hides open pages or stops a build.
const INDEX_UNTIL_SET = process.env.INDEX_UNTIL || BUILD_DATE;
for (const [name, value] of [
  ['BUILD_DATE', BUILD_DATE],
  ['ADVENT_START', ADVENT_START],
  ['INDEX_UNTIL', INDEX_UNTIL_SET],
])
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error(`build-pages: ${name}=${value} is not YYYY-MM-DD`);
// Footer copyright (RSP-139): the first year, and the build year once it's later: "© 2026", then "© 2026–2027". The year
// comes from BUILD_DATE (RSP-262), so a pinned build is the same whenever it runs, and it turns at Copenhagen's midnight.
const FIRST_YEAR = 2026;
const BUILD_YEAR = Number(BUILD_DATE.slice(0, 4));
const COPY = `© ${BUILD_YEAR > FIRST_YEAR ? `${FIRST_YEAR}–${BUILD_YEAR}` : FIRST_YEAR} Mnemozoo`;
const INDEX_UNTIL = INDEX_UNTIL_SET > BUILD_DATE ? INDEX_UNTIL_SET : BUILD_DATE;
if (INDEX_UNTIL_SET < BUILD_DATE)
  console.warn(
    `build-pages: INDEX_UNTIL=${INDEX_UNTIL_SET} is before BUILD_DATE=${BUILD_DATE}; indexing by the build date`,
  );
/** The advent days (25 since init joined on 2026-11-17); cards added after the season have no day. */
const ADVENT_DAYS = GIT.filter((g) => g.day).length;
/** The date a card opens: adventDay(1) is ADVENT_START; a card without a day opens the day after the advent. */
const adventDay = (day) => addDays(ADVENT_START, (day ?? ADVENT_DAYS + 1) - 1);
/** True when the advent has started on the build date (the wall is indexed, the home enclosure is open). */
const adventStarted = BUILD_DATE >= ADVENT_START;
/**
 * After the advent (RSP-197): from the last advent day, 25 December, by the visitor's date (Maryna, 2026-12-25), the
 * git page shows every card in an even grid instead of the wall, and the texts about the advent change on the git page,
 * the card pages and the home page. The pages carry both versions (inAfter, classes in-advent / after-advent in
 * base.css) and <html data-advent="over"> picks one: the build writes it on its own date (the fallback without JS), the
 * inline script corrects it by the visitor's date before the first paint, so nothing flashes.
 */
const AFTER_ADVENT = adventDay(ADVENT_DAYS);
const adventOver = BUILD_DATE >= AFTER_ADVENT;
const ADVENT_ATTR = adventOver ? ' data-advent="over"' : '';
// a date with a time and no zone is the visitor's local time
const ADVENT_SCRIPT = `<script>if (new Date() >= new Date('${AFTER_ADVENT}T00:00')) document.documentElement.dataset.advent = 'over'; else delete document.documentElement.dataset.advent;</script>`;
/** One text during the advent, another after it (ready HTML both). */
const inAfter = (during, after) => `<span class="in-advent">${during}</span><span class="after-advent">${after}</span>`;
/** The group colour for the page's --cls accent. */
const gitColourVar = (g) => GROUPS[g.group].c || 'var(--line)';
/** True when the card's advent day has been reached on the build date. */
const gitOpen = (g) => BUILD_DATE >= adventDay(g.day);
/** Indexing (RSP-232): the wall from the advent start, a card from its day — both counted up to INDEX_UNTIL. */
const wallIndexed = INDEX_UNTIL >= ADVENT_START;
const gitIndexed = (g) => INDEX_UNTIL >= adventDay(g.day);

/**
 * hreflang links of one page in every language. x-default names the language-less URL,
 * which sends each visitor to their own language.
 */
const alternates = (url) =>
  LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${ORIGIN}${url(l)}" />`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}${url(null)}" />`)
    .join('\n    ');

/** One creature page in one language. */
function creaturePage(lang, tx, d) {
  const c = d.c;
  const L = tx.cards[c];
  const ui = tx.ui;
  const title = `${c} ${d.s}: ${d.n}`;
  // Language menu: the same pill and list as in the app (RSP-109), built on <details> so it works without JS.
  const menu = langMenu(lang, (l) => creatureUrl(l, c), LANG_NAMES, ui.lang);
  // RSP-176: an item the curl carousel practises ends with a "Try it" link to its preset.
  const qa = (tx.qa[c] || [])
    .map((x, i) => {
      const t = TRY[c]?.[0] === i ? TRY[c][1] : null;
      const go = t
        ? ` <a class="qa-try" href="${sandboxCurlUrl(lang)}?code=${t}" aria-label="${esc(ui.tryItLabel(t))}" data-testid="qa-try">${esc(ui.tryIt)}</a>`
        : '';
      return `<li>${esc(x)}${go}</li>`;
    })
    .join('');
  const links = cardLinks(c, lang, tx.tools)
    .map((x) => {
      // the DevTools link carries the other browsers' docs; js/site.js shows the visitor's (review 12)
      const dt = x.devtools
        ? ` data-testid="devtools-link"${Object.entries(x.devtools)
            .map(([b, d]) => ` data-${b}-href="${d.u}" data-${b}-label="${esc(d.label)}"`)
            .join('')}`
        : '';
      return `<li><a href="${x.u}" target="_blank" rel="noopener"${dt}>${esc(x.label)} ↗</a></li>`;
    })
    .join('');
  const conf = (CONF[c] || []).map((x) => `<a href="${creatureUrl(lang, x)}">${x} ${BY[x].n}</a>`).join('');

  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    ${BEACON}
    <title>${esc(title)} · Mnemozoo</title>
    <meta name="description" content="${esc(`${title}. ${L.mean}`)}" />
    <link rel="canonical" href="${ORIGIN}${creatureUrl(lang, c)}" />
    ${alternates((l) => creatureUrl(l, c))}
    ${ICONS}
    ${styles('creature')}
    ${preloads('creature', lang, c)}
    <script type="module" src="/js/site.js"></script>
  </head>
  <body>
    <div class="wrap" id="top">
      ${siteHeader(lang, tx.site, menu)}
      <main class="page" data-testid="card-page">
        ${crumbs(lang, tx.site, [{ name: tx.home.httpName, href: `${appUrl(lang)}#collection` }, { name: `${c} ${d.s}` }])}
        <article class="sheet" style="--cls: ${CLS[cls(c)].c}">
          <div class="in page-grid">
            <h1 class="sr">${esc(title)}</h1>
            <div class="page-card"><div class="card cf-static">${cardBody(d, L.line, L.art)}</div></div>
            <div class="page-main">
              <h2>${esc(ui.mean)}</h2>
              <p>${esc(L.mean)}</p>
              <h2>${esc(ui.when)}</h2>
              <p>${esc(L.when)}</p>
              <h2>${esc(ui.qa)}</h2>
              <ul class="qa">${qa}</ul>
            </div>
            <aside class="page-side">
              <h2>${esc(ui.links)}</h2>
              <ul class="links">${links}</ul>${
                conf
                  ? `
              <h2>${esc(ui.conf)}</h2>
              <div class="mini">${conf}</div>`
                  : ''
              }
            </aside>
          </div>
          <div class="page-bottom">
            <a class="back" href="${appUrl(lang)}#collection">← ${esc(ui.back)}</a>
            <a class="back" href="#top">↑ ${esc(ui.top)}</a>
          </div>
        </article>
      </main>
      ${siteFooter(lang, tx.site, COPY, `${ORIGIN}${creatureUrl(lang, c)}`)}
    </div>
  </body>
</html>
`;
}

/**
 * The card order by meaning (RSP-226, RSP-197; Maryna 2026-11-27): the advent days in order (a learning path), then
 * cards added after the season in GIT order. The day row of a card page follows it during the advent, the card grid after it.
 */
const ORDER = [...GIT.filter((g) => g.day).sort((a, b) => a.day - b.day), ...GIT.filter((g) => !g.day)];

/**
 * The day row under the card, during the advent only (RSP-226, RSP-197; layout of 2026-11-28): previous day left, this day centred, next day right.
 * A neighbour is a 48px circle with its day number and an arrow, filled with the neighbour's group colour (Maryna:
 * round, no command, big enough for a finger); this day is a filled ink circle; a day that hasn't come is a dashed,
 * dimmed circle without an arrow and without a link. The words ("Previous: Day 12 git switch", "from 14 December")
 * are for screen readers only. The build writes the state on its own date (the fallback without JS); js/advent.js
 * repaints it by the visitor's date, like the wall, so a missed day is open.
 */
function gitDays(lang, tx, g) {
  const n = tx.git.ui.nav;
  const i = ORDER.indexOf(g);
  const side = (x, dir) => {
    if (!x) return `<span class="g-day g-day-${dir}" aria-hidden="true"></span>`;
    const date = adventDay(x.day);
    const open = BUILD_DATE >= date;
    const shown = x.day ? String(x.day) : esc(x.name.replace(/^git /, ''));
    const words = `${esc(n[dir])} ${x.day ? esc(n.day(x.day)) + ' ' : ''}${esc(x.name)}`;
    const arrow = `<span class="g-day-arrow" aria-hidden="true">${dir === 'prev' ? '←' : '→'}</span>`;
    const num = `<span class="g-day-num" aria-hidden="true">${shown}</span>`;
    return `<a class="g-day g-day-${dir}${open ? '' : ' locked'}"${open ? ` href="${gitUrl(lang, x.id)}"` : ''} style="--day-c: ${GROUPS[x.group].c}" data-testid="git-day-${dir}" data-date="${date}" data-href="${gitUrl(lang, x.id)}"><span class="sr-only">${words}</span><span class="g-day-from sr-only">, ${esc(n.from(dayMonth(lang, date)))}</span>${dir === 'prev' ? arrow + num : num + arrow}</a>`;
  };
  const own = g.day ? ` data-id="${g.id}" data-date="${adventDay(g.day)}"` : '';
  const now = g.day ? `<span class="sr-only">${esc(n.day(g.day))}</span><span aria-hidden="true">${g.day}</span>` : '';
  return `<nav class="g-days in-advent" aria-label="${esc(n.label)}" data-testid="git-days"${own}>${side(ORDER[i - 1], 'prev')} <span class="g-day-now" data-testid="git-day-now">${now}</span> ${side(ORDER[i + 1], 'next')}</nav>`;
}

/** One git card page in one language (RSP-199): the HTTP card page layout with the git card and its sections. */
function gitPage(lang, tx, g) {
  const ui = tx.git.ui;
  const t = tx.git.cards[g.id] || {};
  const title = t.title ? `${g.name}: ${t.title}` : g.name;
  const description = (t.does?.text || '').replace(/`/g, '');
  const menu = langMenu(lang, (l) => gitUrl(l, g.id), LANG_NAMES, tx.ui.lang);
  const back = `<a class="back" href="${gitHome(lang)}">← ${inAfter(esc(ui.back), esc(tx.git.after.back))}</a>`;

  return `<!doctype html>
<html lang="${lang}"${ADVENT_ATTR}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    ${BEACON}${gitIndexed(g) ? '' : '\n    <meta name="robots" content="noindex" />'}
    <title>${esc(title)} · Mnemozoo</title>${description ? `\n    <meta name="description" content="${esc(description)}" />` : ''}
    <link rel="canonical" href="${ORIGIN}${gitUrl(lang, g.id)}" />
    ${alternates((l) => gitUrl(l, g.id))}
    ${ICONS}
    ${ADVENT_SCRIPT}
    ${styles('git')}
    ${preloads('creature', lang)}
    <script type="module" src="/js/site.js"></script>
  </head>
  <body>
    <div class="wrap" id="top">
      ${siteHeader(lang, tx.site, menu)}
      <main class="page git-page" data-testid="git-card-page">
        ${crumbs(lang, tx.site, [{ name: tx.site.git, href: gitHome(lang) }, { name: g.name }])}
        <article class="sheet" style="--cls: ${gitColourVar(g)}">
          <div class="in page-grid">
            <h1 class="sr">${esc(title)}</h1>
            <div class="page-cols">
            <div class="page-card"><div class="card cf-static git${g.danger ? ' danger' : ''}" data-testid="git-card">${gitCardBody(g, tx)}</div>${gitDays(lang, tx, g)}</div>
            <div class="page-main">
              ${gitMain(g, tx, lang)}
            </div>
            <aside class="page-side">
              ${gitSide(
                g,
                tx,
                (id) => gitUrl(lang, id),
                lang,
                (x) => ({ date: adventDay(x.day), open: BUILD_DATE >= adventDay(x.day) }),
              )}
            </aside>
            </div>
            ${gitDocs(g, tx, lang)}
          </div>
          <div class="page-bottom">
            ${back}
            <a class="back" href="#top">↑ ${esc(tx.ui.top)}</a>
          </div>
        </article>
      </main>
      ${siteFooter(lang, tx.site, COPY, `${ORIGIN}${gitUrl(lang, g.id)}`)}
    </div>
  </body>
</html>
`;
}

// The padlock on a door that can't be opened yet (decoration: the door's label says it).
const LOCK = `<svg class="door-lock" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;

/** The command on an open door (RSP-208): "git " in its own span, hidden on phones; ".gitignore" stays whole. */
const doorCmd = (name) =>
  name.startsWith('git ') ? `<span class="door-git">git </span>${esc(name.slice(4))}` : esc(name);

/** The heading of a group after the advent: its household name and a plain explanation, "Attic: commits, branches and tags" (RSP-197). */
const groupName = (tx, k) =>
  `${esc(tx.git.groups[k])}<span class="group-plain">: ${esc(tx.git.after.groups[k])}</span>`;

/**
 * The legend above the wall (RSP-208, moved up by Maryna on review): each group's icon on its colour and its name, so the groups can be told apart
 * without colour. Order of git help, as in data/git/groups.js. During the advent only: the grid after it has the group
 * headings instead (RSP-197).
 */
const wallLegend = (tx) =>
  `<ul class="wall-legend in-advent" aria-label="${esc(tx.git.wall.legend)}" data-testid="advent-legend">${Object.entries(
    GROUPS,
  )
    .map(
      ([k, gr]) =>
        `<li data-testid="advent-legend-item"><span class="legend-chip" style="background: ${gr.c}">${groupIcon(k, 'legend-gi')}</span><span>${esc(tx.git.groups[k])}</span></li>`,
    )
    .join('')}</ul>`;

/**
 * One door of the advent wall (RSP-195). Three states: locked (its day hasn't come: no link, a padlock), paper (can
 * be opened: the number on paper), open (paper torn: picture, command, group colour; the danger frame and "!" only
 * now). The build writes the state on its own date; js/advent.js repaints by the visitor's date and handles the two
 * clicks (1st tears the paper, 2nd follows the link to the card page). Without JS a paper door is a plain link to
 * the card page. The labels for every state travel in data-* so the script needs no language file. role="link" keeps
 * the door a link for assistive tech while it has no href (locked): an <a> without href is a generic element, and
 * aria-label / aria-disabled are not allowed on it (RSP-198, axe aria-prohibited-attr).
 * A door's name holds its visible text in the same order (RSP-198, agreed 2026-11-19): the number comes before the
 * flag in the HTML (the flag sits in the corner by CSS), so "Day 5, today, open the door" contains "5 today". The
 * spaces between the spans matter: axe joins neighbouring spans without one ("5today"); flex items ignore them.
 * An open door has no aria-label: its name comes from its content, the visible number and command plus the words
 * around them as screen-reader text (the language's `open` template split at the number and the command), inside
 * the number's and the command's spans: between flex items a name gets extra spaces ("Day 9 : git restore ,"). On a
 * phone "git " is hidden for the eye only, so the name still says "git restore" while the door shows "restore"
 * (RSP-198, Maryna's choice 2a, 2026-11-19; with an aria-label axe found the name didn't match the visible text).
 * Its place on the wall: the HTML lists the doors by day (the Tab order), the scattered look comes from the grid
 * place of WALL position i, for 5 columns (wide) and 3 (phone): --c5 / --r5 and --c3 / --r3.
 */
function wallDoor(lang, tx, g, i) {
  const w = tx.git.wall;
  const date = adventDay(g.day);
  const when = dayMonth(lang, date);
  const locked = BUILD_DATE < date;
  const pic = g.art || EGG.src;
  const danger = g.danger ? `, ${tx.git.ui.danger}` : '';
  const labels = {
    locked: w.locked(g.day, when),
    today: w.paperToday(g.day),
    missed: w.paperMissed(g.day),
    big: w.bigToday(g.day),
    revealed: w.revealed(g.day, g.name + danger),
  };
  const paperLabel = date === BUILD_DATE ? labels.today : labels.missed;
  const [pre, rest] = w.open('\u0001', '\u0002').split('\u0001');
  const [mid, post] = rest.split('\u0002');
  const sr = (t) => (t ? `<span class="sr-only">${esc(t)}</span>` : '');
  const place = `--tilt: ${TILT[i]}deg; --c5: ${(i % 5) + 1}; --r5: ${Math.floor(i / 5) + 1}; --c3: ${(i % 3) + 1}; --r3: ${Math.floor(i / 3) + 1}`;
  const data = Object.entries(labels)
    .map(([k, v]) => `data-label-${k}="${esc(v)}"`)
    .join(' ');
  return `<li class="slot" style="${place}">
            <a class="door ${locked ? 'locked' : 'paper'}" role="link"${locked ? ' aria-disabled="true"' : ` href="${gitUrl(lang, g.id)}"`} aria-label="${esc(locked ? labels.locked : paperLabel)}" data-testid="advent-door" data-day="${g.day}" data-date="${date}" data-href="${gitUrl(lang, g.id)}"${g.danger ? ' data-danger=""' : ''} ${data}>
              <span class="door-paper" aria-hidden="true"><span class="door-num">${g.day}</span> <span class="door-flag" data-testid="door-flag"></span>${LOCK} <span class="door-hint">${esc(w.todayHint)}</span></span>
              <span class="door-inside"><span class="door-pic"><img src="${pic}" alt="" loading="lazy" width="640" height="573" /><span class="door-warn" aria-hidden="true">!</span></span> <span class="door-cap" style="background: ${gitColourVar(g)}"><span class="door-dn">${sr(pre)}${g.day}${sr(mid)}</span> ${groupIcon(g.group, 'door-gi')} <span class="door-cmd">${doorCmd(g.name)}${sr(post + danger)}</span></span></span>
            </a>
          </li>`;
}

/**
 * The three ways to sort the git cards after the advent (RSP-197); js/git-cards.js makes the buttons work. The buttons
 * show signs that are the same in every language: 1–2–3, A–Z and the icons of the first three groups.
 * The words are the accessible name and the tooltip. A name starts with the sign on the button, so that voice control
 * finds it by what is seen (WCAG 2.5.3).
 */
const gitSort = (t) => {
  const after = (sign, text) => `${sign}: ${text[0].toLowerCase()}${text.slice(1)}`;
  const chips = Object.entries(GROUPS)
    .slice(0, 3)
    .map(([k, gr]) => `<span class="git-sort-chip" style="background: ${gr.c}">${groupIcon(k, 'git-sort-gi')}</span>`);
  const button = (k, sign, name) =>
    `<button type="button" data-sort="${k}" aria-pressed="${k === 'process'}" aria-label="${esc(name)}" title="${esc(name)}" data-testid="git-sort-${k}"><span class="git-sort-sign">${sign}</span></button>`;
  return `<div class="git-sort after-advent" role="group" aria-label="${esc(t.label)}" data-testid="git-sort">${[
    button('process', '1–2–3', after('1–2–3', t.process)),
    button('alphabet', 'A–Z', after('A–Z', t.alphabet)),
    button('groups', chips.join(''), t.groups),
  ].join('')}</div>`;
};

/**
 * The git cards after the advent (RSP-197): one even grid by process (ORDER), all open, plain links, so it works without
 * JS. js/git-cards.js moves the same cards by data-process / data-alphabet or into the headed group blocks, which
 * wait here empty and hidden; the HTML order is always the order on the screen, so Tab follows it. By alphabet = by
 * the command without "git " and without a leading dot: ".gitignore" stands under "g".
 */
function gitCards(lang, tx) {
  const plain = (g) => g.name.replace(/^git /, '').replace(/^\./, '');
  const alphabet = [...ORDER].sort((a, b) => (plain(a) < plain(b) ? -1 : 1));
  const card = (g, i) => `<li data-process="${i}" data-alphabet="${alphabet.indexOf(g)}" data-group="${g.group}">
              <a class="git-grid-card${g.danger ? ' danger' : ''}" href="${gitUrl(lang, g.id)}" data-testid="git-grid-card" data-id="${g.id}">
                <span class="git-grid-card-pic"><img src="${g.art || EGG.src}" alt="" loading="lazy" width="640" height="573" />${g.danger ? '<span class="git-grid-card-warn" aria-hidden="true">!</span>' : ''}</span>
                <span class="git-grid-card-cap" style="background: ${gitColourVar(g)}"><span class="git-grid-card-cmd">${esc(g.name)}${g.danger ? `<span class="sr-only">, ${esc(tx.git.ui.danger)}</span>` : ''}</span>${groupIcon(g.group, 'git-grid-card-gi')}</span>
              </a>
            </li>`;
  const block = ([k, gr]) => `<section class="git-group" data-group="${k}" data-testid="git-group-block" hidden>
            <h2><span class="legend-chip" style="background: ${gr.c}">${groupIcon(k, 'legend-gi')}</span><span>${groupName(tx, k)}</span></h2>
            <ul class="git-grid" role="list"></ul>
          </section>`;
  return `<div class="git-cards after-advent" data-testid="git-cards">
          <ul class="git-grid" role="list" data-testid="git-grid">
            ${ORDER.map(card).join('\n            ')}
          </ul>
          ${Object.entries(GROUPS).map(block).join('\n          ')}
        </div>`;
}

/**
 * The advent wall /<lang>/git/ (RSP-195): a paper-covered door per advent day, scattered. Indexed from the advent start.
 * On a phone, js/advent.js also puts a big copy of today's door above the wall (.today-slot, prototype AdventPhone).
 */
function gitWallPage(lang, tx) {
  const w = tx.git.wall;
  const byDay = new Map(GIT.map((g) => [g.day, g]));
  // by day (the Tab order, RSP-198); each door takes its scattered place from its position in WALL
  const doors = [...byDay.keys()]
    .filter((day) => WALL.includes(day))
    .sort((a, b) => a - b)
    .map((day) => wallDoor(lang, tx, byDay.get(day), WALL.indexOf(day)))
    .join('\n          ');
  const after = tx.git.after;
  const leads = [w.lead(dayMonth(lang, ADVENT_START), ADVENT_DAYS), after.lead(GIT.length)];
  const [title, lead] = adventOver ? [after.title, leads[1]] : [w.title, leads[0]];
  const menu = langMenu(lang, gitHome, LANG_NAMES, tx.ui.lang);
  return `<!doctype html>
<html lang="${lang}"${ADVENT_ATTR}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    ${BEACON}${wallIndexed ? '' : '\n    <meta name="robots" content="noindex" />'}
    <title>${esc(title)} · Mnemozoo</title>
    <meta name="description" content="${esc(lead)}" />
    <link rel="canonical" href="${ORIGIN}${gitHome(lang)}" />
    ${alternates(gitHome)}
    ${ICONS}
    ${ADVENT_SCRIPT}
    ${styles('wall')}
    <noscript><style>.git-sort { display: none; }</style></noscript>
    ${preloads('home', lang)}
    <script type="module" src="/js/site.js"></script>
  </head>
  <body>
    <div class="wrap" id="top">
      ${siteHeader(lang, tx.site, menu)}
      <main class="advent-page" data-testid="advent-page" data-after="${AFTER_ADVENT}" data-title-after="${esc(after.title)}">
        ${crumbs(lang, tx.site, [{ name: tx.site.git }])}
        <h1>${inAfter(esc(w.title), esc(after.title))}</h1>
        <p class="advent-lead">${inAfter(...leads.map(esc))}</p>
        <p class="advent-intro" data-testid="advent-intro">${inline(w.intro)}</p>
        ${gitSort(after.sort)}
        ${wallLegend(tx)}
        <div class="today-slot in-advent" data-testid="advent-today-slot"></div>
        <ul class="wall in-advent" data-testid="advent-wall" data-flag-today="${esc(w.today)}" data-flag-missed="${esc(w.missed)}">
          ${doors}
        </ul>
        ${gitCards(lang, tx)}
        <p class="sr" aria-live="polite" data-testid="advent-live"></p>
      </main>
      ${siteFooter(lang, tx.site, COPY, `${ORIGIN}${gitHome(lang)}`)}
    </div>
  </body>
</html>
`;
}

/** The creatures in the hero of the home page (RSP-156 AC2): one from each status class, so all five colours show. */
const HERO = [102, 201, 304, 418, 502];

/** What each "How it works" step shows (RSP-172 AC3): meet a creature, picture → code, codes that look alike.
 * Decoration only: the step text carries the meaning, so the block is aria-hidden and the pictures have empty alt. */
const stepImg = (c) => `<img src="${art(c)}" alt="" width="640" height="573" loading="lazy" />`;
const chip = (text) => `<span class="step-chip" data-testid="step-chip">${text}</span>`;
const STEP_ART = [
  stepImg(418),
  `${stepImg(304)}<span class="step-sign">→</span>${chip('304 ✓')}`,
  `${chip('502')}<span class="step-sign">≠</span>${chip('504')}`,
];

/** Home page /<lang>/ (RSP-156): what the zoo is, what is open and who builds it. Texts: i18n `home`, `site`. */
/**
 * The Git enclosure on the home page (RSP-195, decided 2026-11-16): before the advent start an announcement with the
 * start date in the page language; from the start an open enclosure that leads to the advent wall. The build writes
 * the state on its own date; js/advent.js swaps in the open one (kept in a <template>) once the visitor's date reaches
 * data-advent-start, so the enclosure opens on the day without a deploy.
 */
function gitEnclosure(lang, h, after) {
  const open = `<a href="${gitHome(lang)}" data-testid="enclosure-git-link">
              <span class="enclosure-top"><span class="sign sign-open" data-testid="sign-git">${esc(h.gitOpenSign)}</span></span>
              <span class="enclosure-name">Git</span>
              <span>${inAfter(esc(h.gitText), esc(after.homeText))}</span>
              <span class="enclosure-go">${inAfter(esc(h.gitEnter), esc(after.homeEnter))}</span>
            </a>`;
  if (adventStarted)
    return `<li class="enclosure" style="--stripe: var(--c4)" data-testid="enclosure-git" data-advent-start="${ADVENT_START}">
            ${open}
          </li>`;
  return `<li class="enclosure enclosure-soon" style="--stripe: var(--c4)" data-testid="enclosure-git" data-advent-start="${ADVENT_START}">
            <span class="enclosure-top"><span class="sign sign-notice" data-testid="sign-git">${esc(h.gitSign(dayMonth(lang, ADVENT_START)))}</span></span>
            <span class="enclosure-name">Git</span>
            <span>${esc(h.gitText)}</span>
            <template>${open}</template>
          </li>`;
}

function homePage(lang, tx) {
  const h = tx.home;
  const app = appUrl(lang);
  const hero = HERO.map(
    (c) => `<figure class="hero-card" data-testid="hero-card-${c}">
            <img src="${art(c)}" alt="${esc(tx.cards[c].art)}" width="640" height="573" />
            <figcaption>${c}</figcaption>
          </figure>`,
  ).join('\n          ');
  const steps = h.steps
    .map(
      ([title, text], i) => `<li class="path-step home-step">
            <span class="path-mark" aria-hidden="true" data-testid="step-marker">${i + 1}</span>
            <div class="step-art" aria-hidden="true" data-testid="step-art">${STEP_ART[i]}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(text)}</p>
          </li>`,
    )
    .join('\n          ');
  const why = h.why.map((p) => `<p>${esc(p)}</p>`).join('\n          ');

  return `<!doctype html>
<html lang="${lang}"${ADVENT_ATTR}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    ${BEACON}
    <title>${esc(h.title)}</title>
    <meta name="description" content="${esc(h.description)}" />
    <link rel="canonical" href="${ORIGIN}${homeUrl(lang)}" />
    ${alternates(homeOrRoot)}
    <script type="application/ld+json">${WEBSITE}</script>
    ${ICONS}
    ${ADVENT_SCRIPT}
    ${styles('home')}
    ${preloads('home', lang)}
    <script type="module" src="/js/site.js"></script>
  </head>
  <body>
    <div class="wrap">
    ${siteHeader(lang, tx.site, langMenu(lang, homeUrl, LANG_NAMES, tx.ui.lang), true)}
    <main class="home" data-testid="home-page">
      <section class="home-hero" aria-labelledby="home-title">
        <div class="home-hero-text">
          <p class="sign sign-open home-kicker" data-testid="home-kicker">${esc(h.kicker)}</p>
          <h1 id="home-title">${esc(h.h1)} <span class="h1-2" data-testid="home-h1-2">${esc(h.h1Line2)}</span></h1>
          <p class="home-lead">${esc(h.lead)}</p>
        </div>
        <div class="home-hero-cards" data-testid="home-hero">
          ${hero}
        </div>
      </section>

      <section id="map" class="home-map" aria-labelledby="map-title" data-testid="zoo-map">
        <h2 id="map-title">${esc(h.mapTitle)}</h2>
        <ul class="enclosures">
          <li class="enclosure enclosure-wide" style="--stripe: var(--c5)">
            <a href="${app}#collection" data-testid="enclosure-http">
              <span class="enclosure-top"><span class="sign sign-open" data-testid="sign-http">${esc(h.httpSign)}</span></span>
              <span class="enclosure-name">${esc(h.httpName)}</span>
              <span>${esc(h.httpText(D.length, D[0].c, D[D.length - 1].c))}</span>
              <span class="enclosure-go">${esc(h.enter)}</span>
            </a>
          </li>
          ${gitEnclosure(lang, h, tx.git.after)}
        </ul>
        <ul class="enclosures" data-testid="zoo-map-row-lab">
          <li class="enclosure" style="--stripe: var(--c1)" data-testid="enclosure-lab">
            <a href="${labUrl(lang)}" data-testid="enclosure-lab-link">
              <span class="enclosure-top"><span class="sign sign-open" data-testid="sign-lab">${esc(h.labSign)}</span></span>
              <span class="enclosure-name">${esc(h.labName)}</span>
              <span>${esc(h.labText)}</span>
              <span class="enclosure-go">${esc(h.labEnter)}</span>
            </a>
          </li>
          <li class="enclosure" style="--stripe: var(--c4)" data-testid="enclosure-sandbox">
            <a href="${sandboxUrl(lang)}" data-testid="enclosure-sandbox-link">
              <span class="enclosure-top"><span class="sign sign-open" data-testid="sign-sandbox">${esc(h.sandboxSign)}</span></span>
              <span class="enclosure-name">${esc(h.sandboxName)}</span>
              <span>${esc(h.sandboxText)}</span>
              <span class="enclosure-go">${esc(h.sandboxEnter)}</span>
            </a>
          </li>
          <li class="enclosure" style="--stripe: var(--guest)" data-testid="enclosure-guest">
            <a href="${guestsUrl(lang)}" data-testid="enclosure-guest-link">
              <span class="enclosure-top"><span class="sign sign-open" data-testid="sign-guest">${esc(h.guestSign)}</span></span>
              <span class="enclosure-name">${esc(h.guestName)}</span>
              <span>${esc(h.guestText)}</span>
              <span class="enclosure-go">${esc(h.guestEnter)}</span>
            </a>
          </li>
        </ul>
        <div class="pavilions">
          <ul class="pavilion-list">
            <li class="pavilion">
              <a href="${app}#traps" data-testid="pavilion-traps">
                <span class="sign" data-testid="sign-pavilion">${esc(h.pavilionSign)}</span>
                <span class="pavilion-name">${esc(h.pairsName)}</span>
                <span>${esc(h.pairsText)}</span>
                <span class="enclosure-go">${esc(h.pairsLink(PAIRS.length))}</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section id="how" class="home-how" aria-labelledby="how-title">
        <h2 id="how-title">${esc(h.howTitle)}</h2>
        <ol class="path-steps path-steps-row home-steps" role="list" data-testid="home-steps">
          ${steps}
        </ol>
      </section>

      <section id="about" class="home-about" aria-labelledby="why-title">
        <div class="home-why">
          <h2 id="why-title">${esc(h.whyTitle)}</h2>
          ${why}
        </div>
        <div class="home-author" data-testid="home-about">
          <h2>${esc(h.aboutTitle)}</h2>
          <p>${esc(h.aboutText)}</p>
          <p class="home-credits" data-testid="home-credits">${esc(h.gitLogo)} <a href="https://git-scm.com/community/logos">Jason Long</a>, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a></p>
          <p class="home-credits" data-testid="home-trademark"${lang === 'en' ? '' : ' lang="en"'}>${TRADEMARK}</p>
        </div>
      </section>
    </main>
    ${siteFooter(lang, tx.site, COPY, `${ORIGIN}${homeUrl(lang)}`)}
    </div>
  </body>
</html>
`;
}

/**
 * "What's new" page (RSP-145), one per language: release notes for visitors, newest first (data/news.js). An entry's
 * date is a month until the release day ('2026-11' → "November 2026"), then a day; formatted in the page language.
 * Every entry ends with a "Spotted a bug?" line (RSP-230, Maryna 2026-11-29): the footer's mail, with the entry's title in
 * the subject and the page in the body, from the template, so no entry can miss it (da/lt/et ship as drafts).
 */
function newsPage(lang, tx) {
  const n = tx.news;
  const date = (d) => {
    const [y, m, day] = d.split('-').map(Number);
    const opts = day ? { day: 'numeric', month: 'long', year: 'numeric' } : { month: 'long', year: 'numeric' };
    return new Intl.DateTimeFormat(lang, { ...opts, timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, day || 1)));
  };
  const entries = NEWS.map((e) => {
    const t = n.entries[e.id];
    const items = t.items
      .map(
        (text, i) =>
          `<li data-testid="news-item"><span class="news-kind news-kind-${e.kinds[i]}" data-testid="news-kind">${esc(n.kinds[e.kinds[i]])}</span><span>${esc(text)}${
            e.reported?.includes(i)
              ? ` <span class="news-reported" data-testid="news-reported">${esc(n.reported)}</span>`
              : ''
          }</span></li>`,
      )
      .join('\n              ');
    return `<li class="news-entry" data-testid="news-entry-${e.id}">
            <time class="news-date" datetime="${e.date}">${esc(date(e.date))}</time>
            <div>
              <h2>${esc(t.title)}</h2>${
                t.line
                  ? `
              <p>${esc(t.line)}</p>`
                  : ''
              }
              <ul class="news-items">
              ${items}
              </ul>
              <p class="news-bug"><a href="${esc(contactHref(n.bugSubject(t.title), tx.site.page, `${ORIGIN}${newsUrl(lang)}`))}" data-testid="news-bug-${e.id}">${esc(n.bug)}<span class="sr-only"> (${esc(tx.site.mail)})</span></a></p>
            </div>
          </li>`;
  }).join('\n          ');
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    ${BEACON}
    <title>${esc(n.title)}</title>
    <meta name="description" content="${esc(n.lead)}" />
    <link rel="canonical" href="${ORIGIN}${newsUrl(lang)}" />
    ${alternates(newsUrl)}
    ${ICONS}
    ${styles('news')}
    ${preloads('news', lang)}
    <script type="module" src="/js/site.js"></script>
  </head>
  <body>
    <div class="wrap">
    ${siteHeader(lang, tx.site, langMenu(lang, newsUrl, LANG_NAMES, tx.ui.lang))}
    <main class="news" data-testid="news-page">
      ${crumbs(lang, tx.site, [{ name: n.h1 }])}
      <h1>${esc(n.h1)}</h1>
      <p class="news-lead">${esc(n.lead)}</p>
      <ol class="news-list" role="list">
          ${entries}
      </ol>
    </main>
    ${siteFooter(lang, tx.site, COPY, `${ORIGIN}${newsUrl(lang)}`)}
    </div>
  </body>
</html>
`;
}

/**
 * The head and frame of one Lab page (RSP-209): title, description, canonical, hreflang, the site header with the
 * language menu to the same Lab page, and the footer. `url` is one of LAB_URLS.
 */
function labPage(
  lang,
  tx,
  url,
  { title, description, testid, body, type = 'lab', fonts = type, main = 'lab', script = '/js/site.js', code },
) {
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    ${BEACON}
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${ORIGIN}${url(lang)}" />
    ${alternates(url)}
    ${ICONS}
    ${styles(type)}
    ${preloads(fonts, lang, code, script)}
    <script type="module" src="${script}"></script>
  </head>
  <body>
    <div class="wrap">
    ${siteHeader(lang, tx.site, langMenu(lang, url, LANG_NAMES, tx.ui.lang))}
    <main class="${main}" data-testid="${testid}">
      ${body}
    </main>
    ${siteFooter(lang, tx.site, COPY, `${ORIGIN}${url(lang)}`)}
    </div>
  </body>
</html>
`;
}

/**
 * Breadcrumbs of a Lab page (RSP-234: the site-wide component, home first): Lab › Geometry › In circles, or
 * Lab › Test algebra › The bus that never was (RSP-251).
 */
function labCrumbs(lang, tx, depth, rubric = 'geometry') {
  return crumbs(
    lang,
    tx.site,
    LAB_TRAILS[rubric]
      .slice(0, depth + 1)
      .map(([url, name], i) => (i === depth ? { name: name(tx.lab) } : { name: name(tx.lab), href: url(lang) })),
  );
}

/** The link card to "In circles", on the Lab page and the Geometry page. */
const circlesCard = (lang, t) => `<div class="lab-card" data-testid="lab-card-circles">
          <div class="lab-card-text">
            <h3><a href="${labCirclesUrl(lang)}" data-testid="lab-link-circles">${esc(t.circles.name)}</a></h3>
            <p>${esc(t.circles.card)}</p>
            <span class="lab-go" aria-hidden="true">${esc(t.circles.go)}</span>
          </div>
          ${TEASER}
        </div>`;

/** The link card to "The bus that never was" (RSP-251), on the Lab page and the Algebra page. */
const busCard = (lang, t) => `<div class="lab-card" data-testid="lab-card-bus">
          <div class="lab-card-text">
            <h3><a href="${labBusUrl(lang)}" data-testid="lab-link-bus">${esc(t.bus.name)}</a></h3>
            <p>${esc(t.bus.card)}</p>
            <span class="lab-go" aria-hidden="true">${esc(t.bus.go)}</span>
          </div>
          ${BUS_TEASER}
        </div>`;

/**
 * The Lab /<lang>/lab/ (RSP-209): my own mnemonics; for now the Geometry rubric with "In circles". No lead under the
 * titles of the Lab and Geometry pages (RSP-233, Maryna 2026-11-30: the home tile already says it); a longer general
 * Lab lead comes later (P-32 in RSP-96).
 */
function labSectionPage(lang, tx) {
  const t = tx.lab;
  return labPage(lang, tx, labUrl, {
    title: t.title,
    description: t.description,
    testid: 'lab-page',
    body: `${circleDefs}
      <section class="lab-intro" aria-labelledby="lab-title">
        ${labCrumbs(lang, tx, 0)}
        <p class="sign sign-open" data-testid="lab-sign">${esc(t.sign)}</p>
        <h1 id="lab-title">${esc(t.h1)}</h1>
      </section>
      <section class="lab-section" aria-labelledby="lab-geometry" data-testid="lab-rubric-geometry">
        <h2 id="lab-geometry"><a href="${labGeometryUrl(lang)}" data-testid="lab-link-geometry">${esc(t.geometry.short)}</a></h2>
        ${circlesCard(lang, t)}
      </section>
      <section class="lab-section" aria-labelledby="lab-algebra" data-testid="lab-rubric-algebra">
        <h2 id="lab-algebra"><a href="${labAlgebraUrl(lang)}" data-testid="lab-link-algebra">${esc(t.algebra.short)}</a></h2>
        ${busCard(lang, t)}
      </section>
      <p class="lab-way" data-testid="lab-to-guests"><span>${esc(t.toGuests)}</span> <a href="${guestsUrl(lang)}" data-testid="lab-guests-link">${esc(t.toGuestsGo)}</a></p>`,
  });
}

/** The Geometry rubric /<lang>/lab/geometry/ (RSP-209): its subsections; for now "In circles". */
function labGeometryPage(lang, tx) {
  const t = tx.lab;
  return labPage(lang, tx, labGeometryUrl, {
    title: t.geometry.title,
    description: t.geometry.description,
    testid: 'lab-geometry-page',
    body: `${circleDefs}
      <section class="lab-intro" aria-labelledby="lab-title">
        ${labCrumbs(lang, tx, 1)}
        <h1 id="lab-title">${esc(t.geometry.name)}</h1>
      </section>
      ${circlesCard(lang, t)}`,
  });
}

/** The Algebra rubric /<lang>/lab/algebra/ (RSP-251): its subsections; for now "The bus that never was". */
function labAlgebraPage(lang, tx) {
  const t = tx.lab;
  return labPage(lang, tx, labAlgebraUrl, {
    title: t.algebra.title,
    description: t.algebra.description,
    testid: 'lab-algebra-page',
    body: `<section class="lab-intro" aria-labelledby="lab-title">
        ${labCrumbs(lang, tx, 1, 'algebra')}
        <h1 id="lab-title">${esc(t.algebra.name)}</h1>
      </section>
      ${busCard(lang, t)}`,
  });
}

/**
 * "The bus that never was" /<lang>/lab/algebra/bus/ (RSP-251): the route screen and the stop with the unknown levels
 * A–D, one question per letter, then the four levels, the "how to decide" table, the moral and the ISTQB note.
 * The answers sit in one field under the questions (Maryna, 2026-12-17): without JavaScript it is a <details> with all
 * four; js/lab-bus.js turns the questions into buttons (they wait in the page, hidden), checks a pick, colours the
 * letter's marks in the picture and shows only the solved answers in the field.
 */
/** Locale text with `code` and *emphasis* (formulas), escaped first. */
const md = (s) =>
  esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');

function labBusPage(lang, tx) {
  const t = tx.lab;
  const b = t.bus;
  const questions = BUS_LEVELS.map(
    ({
      letter,
      level,
    }) => `<li class="bus-q" data-letter="${letter}" data-level="${level}" data-testid="bus-q-${letter}">
          <h2 class="bus-q-head"><span class="bus-badge" aria-hidden="true">${letter}</span> ${esc(b.question(letter))} ${busLineSample(letter)}</h2>
          <div class="bus-opts" role="group" aria-label="${esc(b.options(letter))}" data-testid="bus-opts-${letter}" hidden>
            ${Object.entries(b.levels)
              .map(
                ([k, name]) =>
                  `<button type="button" class="bus-opt" data-level="${k}" data-name="${esc(name)}" data-testid="bus-opt">${busLevelIcon(k)}${esc(name)}</button>`,
              )
              .join('\n            ')}
          </div>
          <p class="bus-status" aria-live="polite" data-testid="bus-status-${letter}"></p>
        </li>`,
  ).join('\n        ');
  // Round 2 "Shall we debug?" (RSP-274): the same cards, buttons and answer field as round 1 (Maryna, 2026-12-18: one
  // set of rules), without a picture; each card has a short name and its condition instead of a letter.
  const levelButtons = (
    label,
    id,
  ) => `<div class="bus-opts" role="group" aria-label="${esc(label)}" data-testid="bus-opts-${id}" hidden>
            ${Object.entries(b.levels)
              .map(
                ([k, name]) =>
                  `<button type="button" class="bus-opt" data-level="${k}" data-name="${esc(name)}" data-testid="bus-opt">${busLevelIcon(k)}${esc(name)}</button>`,
              )
              .join('\n            ')}
          </div>`;
  const debugCards = BUS_DEBUG.map(
    ({ id, level }) => `<li class="bus-q bus-case" data-letter="${id}" data-level="${level}" data-testid="bus-q-${id}">
          <h3 class="bus-q-head">${esc(b.debug[id][0])}</h3>
          <p class="bus-cond">${md(b.debug[id][1])}</p>
          ${levelButtons(b.debug[id][0], id)}
          <p class="bus-status" aria-live="polite" data-testid="bus-status-${id}"></p>
        </li>`,
  ).join('\n        ');
  const debugAnswers = BUS_DEBUG.map(
    ({ id, level }) =>
      `<li class="bus-answer" data-letter="${id}" data-level="${level}" data-testid="bus-answer-${id}"><span><strong>${esc(b.debug[id][0])}:</strong> ${busLevelIcon(level)}<strong>${esc(b.levels[level])}.</strong> ${esc(b.debug[id][2])}</span></li>`,
  ).join('\n              ');
  const answers = BUS_LEVELS.map(
    ({ letter, level }) =>
      `<li class="bus-answer" data-letter="${letter}" data-level="${level}" data-testid="bus-answer-${letter}"><span class="bus-badge">${letter}</span> <span>${busLevelIcon(level)}<strong>${esc(b.levels[level])}.</strong> ${esc(b.why[letter])}</span></li>`,
  ).join('\n              ');
  const texts = JSON.stringify({
    right: b.right('{0}'),
    wrong: b.wrong('{0}'),
    showAll: b.showAll,
    hideAll: b.hideAll,
  }).replace(/</g, '\\u003c');
  // The decide table: one column per level in the order the article explains them (Maryna, 2026-12-17: levels as
  // columns, like the quiz); on a phone each level becomes a card (lab.css).
  const DECIDE_LEVELS = ['unit', 'integration', 'system', 'acceptance'];
  const section = (id) => {
    const s = b.sections[id];
    const items = s.items.length
      ? `<ul>${s.items
          .map((i) => (Array.isArray(i) ? `<li><code>${esc(i[0])}</code> → ${esc(i[1])}</li>` : `<li>${esc(i)}</li>`))
          .join('')}</ul>`
      : '';
    const misses = s.misses.map((m) => `<p><strong>${esc(b.misses)}</strong> ${esc(m)}</p>`).join('');
    return `<section class="lab-section bus-level" aria-labelledby="bus-${id}" data-testid="bus-level-${id}">
        <h2 id="bus-${id}" class="bus-level-head" data-level="${id}">${busLevelIcon(id)}${esc(s.h)}</h2>
        <p>${esc(s.p)}</p>
        ${items}
        ${s.after.map((a) => `<p>${esc(a)}</p>`).join('\n        ')}
        ${misses}
      </section>`;
  };
  return labPage(lang, tx, labBusUrl, {
    title: b.title,
    description: b.description,
    testid: 'lab-bus-page',
    main: 'lab bus-page',
    fonts: 'lab-bus',
    script: '/js/lab-bus.js',
    body: `<section class="lab-intro" aria-labelledby="lab-title">
        ${labCrumbs(lang, tx, 2, 'algebra')}
        <h1 id="lab-title">${esc(b.name)}</h1>
        <p class="lab-lead" data-testid="bus-lead">${esc(b.lead).replace(/\n/g, '<br />')}</p>
      </section>
      <div class="bus-quiz bus-round" data-more="bus-more" data-testid="bus-quiz">
        <div class="bus-pictures" data-testid="bus-pictures">
          <div class="bus-pair">
            ${busScreenSvg(b.art, esc)}
            ${busStopSvg(b.art, esc)}
          </div>
        </div>
        <div class="bus-side">
          <ol class="bus-qs" role="list" aria-label="${esc(b.quizLabel)}" data-testid="bus-questions">
        ${questions}
          </ol>
          <details class="bus-key" data-testid="bus-key">
            <summary>${esc(b.answers)}</summary>
            <ul class="bus-key-list" role="list">
              ${answers}
            </ul>
            <p class="bus-next" data-testid="bus-next"><a href="#bus-debug">${esc(b.debugNext)}</a></p>
          </details>
          <button type="button" class="bus-all" data-testid="bus-show-all" hidden>${esc(b.showAll)}</button>
        </div>
        <script type="application/json" id="bus-texts">${texts}</script>
      </div>
      <details class="bus-more" data-testid="bus-more">
        <summary>${esc(b.more)}</summary>
        <div class="bus-more-body">
      ${['unit', 'integration', 'system', 'acceptance'].map(section).join('\n      ')}
      <section class="lab-section" aria-labelledby="bus-decide" data-testid="bus-decide">
        <h2 id="bus-decide">${esc(b.decideTitle)}</h2>
        <table class="bus-table" data-testid="bus-decide-table">
          <thead>
            <tr><td class="bus-corner"></td>${DECIDE_LEVELS.map((id, c) => `<th scope="col" data-level="${id}" data-c="${c}">${busLevelIcon(id)}${esc(b.levels[id])}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${Object.entries(b.decideRows)
              .map(
                ([row, label], r) =>
                  `<tr><th scope="row">${esc(label)}</th>${DECIDE_LEVELS.map((id, c) => `<td data-level="${id}" data-c="${c}" data-r="${r}" data-label="${esc(label)}">${esc(b.decide[id][row]).replace(/\*([^*]+)\*/g, '<u class="bus-kw">$1</u>')}</td>`).join('')}</tr>`,
              )
              .join('\n            ')}
          </tbody>
        </table>
      </section>
        </div>
      </details>
      <p class="bus-moral" data-testid="bus-moral">${esc(b.moral)}</p>
      <section class="bus-quiz bus-round bus-debug" id="bus-debug" aria-labelledby="bus-debug-title" data-testid="bus-debug">
        <h2 id="bus-debug-title">${esc(b.debugTitle)}</h2>
        <p class="bus-intro">${esc(b.debugIntro)}</p>
        <div class="bus-side">
          <ol class="bus-qs" role="list" aria-label="${esc(b.debugLabel)}" data-testid="bus-debug-questions">
        ${debugCards}
          </ol>
          <details class="bus-key" data-testid="bus-debug-key">
            <summary>${esc(b.answers)}</summary>
            <ul class="bus-key-list" role="list">
              ${debugAnswers}
            </ul>
          </details>
          <button type="button" class="bus-all" data-testid="bus-debug-show-all" hidden>${esc(b.showAll)}</button>
        </div>
      </section>
      <section class="bus-bonus" aria-labelledby="bus-bonus-title" data-testid="bus-bonus">
        <h2 id="bus-bonus-title">${esc(b.bonusTitle)}</h2>
        <ul role="list">
          ${DECIDE_LEVELS.map((id) => `<li data-level="${id}">${busLevelIcon(id)}<span><strong>${esc(b.levels[id])} = ${esc(b.bonus[id][0])}:</strong> ${esc(b.bonus[id][1])}</span></li>`).join('\n          ')}
        </ul>
      </section>
      <details class="bus-more bus-serious" data-testid="bus-serious">
        <summary>${esc(b.seriousTitle)}</summary>
        <div class="bus-more-body">
          ${b.serious.map(([h, p]) => `<section class="lab-section"><h2>${esc(h)}</h2><p>${md(p)}</p></section>`).join('\n          ')}
        </div>
      </details>
      <section class="lab-note" aria-labelledby="lab-note-title" data-testid="lab-istqb">
        <h2 id="lab-note-title">${esc(b.istqbTitle)}</h2>
        <p>${esc(b.istqb)}</p>
        <p><a href="${ISTQB_SYLLABUS}" target="_blank" rel="noopener" data-testid="bus-istqb-link">${esc(b.istqbLink)} ↗<span class="sr-only"> ${esc(tx.guests.newTab)}</span></a></p>
      </section>`,
  });
}

/**
 * "In circles" /<lang>/lab/geometry/circles/ (RSP-211): how to read the circle (the legend), the six panels of the main row, the
 * ISTQB note. Each panel is a <figure>: the picture (its name is the picture description) and a caption with the
 * type's name, its short caption and one sentence that reads the picture (RSP-211 AC8).
 */
function labCirclesPage(lang, tx) {
  const t = tx.lab;
  const c = t.circles;
  const legend = LEGEND.map(
    (group) => `<ul class="lab-legend" role="list">
            ${group.map((k) => `<li>${SWATCH[k]}<span>${esc(c.legend[k])}</span></li>`).join('\n            ')}
          </ul>`,
  ).join('\n          ');
  const panels = PANELS.map((p) => {
    const pt = c.panels[p.id];
    const aka = pt.aka ? ` <span class="lab-panel-aka">${esc(pt.aka)}</span>` : '';
    return `<li>
          <figure class="lab-panel" data-testid="lab-panel-${p.id}">
        ${circleSvg(p, pt.alt, esc)}
            <figcaption>
              <span class="lab-panel-name">${esc(pt.name)}${aka}</span>
              <span class="lab-panel-caption">${esc(pt.caption)}</span>
              <span>${esc(pt.line)}</span>
            </figcaption>
          </figure>
        </li>`;
  }).join('\n        ');
  return labPage(lang, tx, labCirclesUrl, {
    title: c.title,
    description: c.description,
    testid: 'lab-circles-page',
    body: `${circleDefs}
      <section class="lab-intro" aria-labelledby="lab-title">
        ${labCrumbs(lang, tx, 2)}
        <h1 id="lab-title">${esc(c.name)}</h1>
        <p class="lab-lead">${esc(c.lead)}</p>
      </section>
      <section class="lab-how" aria-labelledby="lab-how-title" data-testid="lab-how">
        <h2 id="lab-how-title">${esc(c.howTitle)}</h2>
        <div class="lab-legends" data-testid="lab-legend">
          ${legend}
        </div>
      </section>
      <ul class="lab-panels" role="list" aria-label="${esc(c.panelsLabel)}" data-testid="lab-panels">
        ${panels}
      </ul>
      <section class="lab-note" aria-labelledby="lab-note-title" data-testid="lab-istqb">
        <h2 id="lab-note-title">${esc(c.istqbTitle)}</h2>
        <p>${esc(c.istqb)}</p>
      </section>`,
  });
}

/**
 * Page for a missing address (RSP-148), one per language: dist/<lang>/404.html, and dist/404.html in English.
 * Netlify serves it with status 404 (dist/_redirects picks the language). Bots ask for missing paths thousands of
 * times, so the HTML stays small (AC6, under 10 KB): no inline images, the creature picture loads lazily.
 * The language menu links to the home page in each language; site.js turns them into the same address in the other
 * language (/uk/foo → /pl/foo), so the menu works as on every other page (Maryna, 2026-11-06).
 */
function notFoundPage(lang, tx) {
  const t = tx.notFound;
  const d = BY[404];
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    ${BEACON}
    <meta name="robots" content="noindex" />
    <title>${esc(t.title)}</title>
    ${ICONS}
    ${styles('not-found')}
    ${preloads('not-found', lang)}
    <script type="module" src="/js/site.js"></script>
  </head>
  <body>
    <div class="wrap">
    ${siteHeader(lang, tx.site, langMenu(lang, homeUrl, LANG_NAMES, tx.ui.lang))}
    <main class="not-found" data-testid="not-found-page">
      <div class="not-found-text">
        <h1>${esc(t.h1)}</h1>
        <p>${esc(t.text)}</p>
        <a class="not-found-back" href="${homeUrl(lang)}" data-testid="not-found-back">${esc(t.back)}</a>
      </div>
      <div class="not-found-card"><div class="card cf-static" data-testid="card-404">${cardBody(d, tx.cards[404].line, tx.cards[404].art)}</div></div>
    </main>
    ${siteFooter(lang, tx.site, COPY)}
    </div>
  </body>
</html>
`;
}

/** The app in one language: the template with lang, title, description, canonical and hreflang filled in. */
function appPage(lang, tx) {
  const fills = [
    [/<!-- App template[\s\S]*?-->\n/, ''], // the note is for people reading the source, not for visitors
    [/<html lang="[^"]*">/, `<html lang="${lang}">`],
    [/<!-- styles [\s\S]*?<!-- \/styles -->/, styles('app')],
    [/<!-- build: preloads [\s\S]*?-->/, preloads('app', lang)],
    [/<title>[^<]*<\/title>/, `<title>${esc(tx.ui.appTitle)}</title>`],
    [/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${esc(tx.ui.tag)}" />`],
    [
      '<!-- build: canonical and hreflang -->',
      `<link rel="canonical" href="${ORIGIN}${appUrl(lang)}" />\n    ${alternates(appUrl)}`,
    ],
    // RSP-155: the same site header and footer as on every page; in the header, the app's own JS language menu.
    ['<!-- build: site header -->', siteHeader(lang, tx.site, APP_LANG_MENU)],
    ['<!-- build: site footer -->', siteFooter(lang, tx.site, COPY, `${ORIGIN}${appUrl(lang)}`)],
    ['<!-- build: analytics -->', BEACON],
    ['<!-- build: icons -->', ICONS],
    ['<!-- build: crumbs -->', crumbs(lang, tx.site, [{ name: tx.home.httpName }])],
  ];
  return fills.reduce((html, [from, to]) => {
    if (!html.match(from)) throw new Error(`build-pages: site/app.html has no ${from}`);
    return html.replace(from, to);
  }, APP);
}

/**
 * The page at a language-less path (RSP-216): the English page itself, marked `data-bare` on <html>, with the
 * language hint's texts in every language (js/lang-hint.js shows the visitor's one; the pages load no locale file).
 * Canonical and hreflang stay the English page's: canonical /en/…, x-default = this language-less address.
 * Replaces the chooser pages, whose redirect ran after the page was parsed, so a bare language list flashed first.
 */
function barePage(enHtml, hints) {
  const json = JSON.stringify(hints).replace(/</g, '\\u003c');
  if (!enHtml.includes('<html lang="en"') || !enHtml.includes('</body>'))
    throw new Error('build-pages: an English page has no <html lang="en"> or </body> for its language-less copy');
  return enHtml
    .replace('<html lang="en"', '<html lang="en" data-bare')
    .replace('</body>', `<script type="application/json" id="lang-hint-texts">${json}</script>\n  </body>`);
}

/**
 * dist/_redirects (RSP-138, RSP-183). Language-less URLs (/, /http/, /http/<code>/) are NOT redirected here: they show
 * the English page with a hint to the visitor's language (RSP-216; until then a chooser page redirected in the browser),
 * on Netlify the same as in a local run.
 * Why not Netlify's `Language=` rules (used until RSP-183): Netlify's edge answers two requests for the same URL with
 * the same Accept-Language that arrive together with ONE redirect, whatever their nf_lang cookie (deploy preview
 * #40, 2026-11-11: 6 wrong answers of 20). A language-less page is the same file for everyone, so that can't go wrong.
 * The same goes for a missing address without a language: Netlify's default dist/404.html, in English (Maryna: in
 * every unknown case, English). A missing address with a language gets the 404 page in that language (RSP-148).
 */
function redirects() {
  const notFound = LANGS.map((l) => `/${l}/*  /${l}/404.html  404`);
  // Netlify reads dist/_redirects BEFORE the [[redirects]] in netlify.toml, so the catch-all 404 rules above would hide
  // them. They live here, first (found by Copilot code review, PR #31): the old Netlify address goes to the own domain
  // (RSP-136); scanners asking for /security.txt go to the file (RSP-137, RFC 9116); /ua/… goes to
  // the same page under /uk/ (RSP-256): the language button says "UA", so people type it.
  const first = [
    'https://responsters.netlify.app/*  https://mnemozoo.com/:splat  301!',
    '/security.txt  /.well-known/security.txt  301!',
    '/ua/*  /uk/:splat  301!',
  ];
  const rules = first.concat(notFound);
  // RSP-183: no rule may depend on the visitor's language or cookie (Language=, Cookie=), see above.
  const bad = rules.filter((r) => /\b(Language|Cookie)=/.test(r));
  if (bad.length) throw new Error(`_redirects: no Language=/Cookie= rules (RSP-183): ${bad.join(' | ')}`);
  return `# Generated by scripts/build-pages.mjs (RSP-138, RSP-148, RSP-183): never edit dist/, change the build.\n${rules.join('\n')}\n`;
}

// ── The Playground (RSP-26) ─────────────────────────────────────────────────────────────────────────────────────
// A rubric of its own on the zoo map: hands-on practice, safe to break. /<lang>/sandbox/ lists the attractions as
// cards (room for more); the first one is the curl carousel /<lang>/sandbox/curl/ ("curl", so a round ride).

/** Breadcrumbs of a Playground page: Playground › curl carousel. */
function sandboxCrumbs(lang, tx, depth) {
  const t = tx.sandbox;
  const names = [t.name, t.curl.crumb];
  return crumbs(
    lang,
    tx.site,
    SANDBOX_URLS.slice(0, depth + 1).map((url, i) =>
      i === depth ? { name: names[i] } : { name: names[i], href: url(lang) },
    ),
  );
}

// The carousel picture (RSP-26 review 4, made by Maryna with Gemini 2026-12-13): riders are curl flags -i, -L, -v and
// { }, each with a little flag. 640×712, transparent; it sits on card paper so the dark lines show in the dark theme.
const CAROUSEL_IMG = '/img/sandbox/carousel.webp';
const CAROUSEL = `<img class="lab-teaser sbx-teaser" src="${CAROUSEL_IMG}" width="150" height="167" alt="" loading="lazy" decoding="async" />`;

// "Now on a real site" (RSP-26 review 2): one tab per browser, each with its own documentation.
const REAL_BROWSERS = ['chrome', 'firefox', 'safari'];
const REAL_DOCS = {
  chrome: 'https://developer.chrome.com/docs/devtools/network/reference#copy',
  firefox: 'https://firefox-source-docs.mozilla.org/devtools-user/network_monitor/request_list/index.html#context-menu',
  safari: 'https://support.apple.com/guide/safari-developer/devcb5007d06/mac',
};

/** The card of the curl carousel on the Playground page. */
const curlCard = (lang, t) => `<div class="lab-card" data-testid="sandbox-card-curl">
          <div class="lab-card-text">
            <h2 class="sbx-card-title"><a href="${sandboxCurlUrl(lang)}" data-testid="sandbox-link-curl">${esc(t.curl.name)}</a></h2>
            <p>${esc(t.curl.card)}</p>
            <span class="lab-go" aria-hidden="true">${esc(t.curl.go)}</span>
          </div>
          ${CAROUSEL}
        </div>`;

/** The Playground /<lang>/sandbox/ (RSP-26): its sign, title and the attraction cards. */
function sandboxPage(lang, tx) {
  const t = tx.sandbox;
  return labPage(lang, tx, sandboxUrl, {
    title: t.title,
    description: t.description,
    testid: 'sandbox-page',
    type: 'sandbox',
    body: `<section class="lab-intro" aria-labelledby="sandbox-title">
        ${sandboxCrumbs(lang, tx, 0)}
        <p class="sign sign-open" data-testid="sandbox-sign">${esc(t.sign)}</p>
        <h1 id="sandbox-title">${esc(t.h1)}</h1>
        <p class="lab-lead">${esc(t.description)}</p>
      </section>
      <section class="lab-section sbx-rides" aria-labelledby="sandbox-title" data-testid="sandbox-rides">
        ${curlCard(lang, t)}
      </section>`,
  });
}

/**
 * The texts the carousel's script needs, as JSON in the page (the built pages load no language file). A function
 * text becomes a template: row(name, status) → "Request {0}, status {1}…"; the script fills {0} and {1}.
 */
function curlTexts(c) {
  const tmpl = (v) => (typeof v === 'function' ? v('{0}', '{1}') : v);
  const walk = (o) =>
    Object.fromEntries(
      Object.entries(o).map(([k, v]) => [k, v && typeof v === 'object' && !Array.isArray(v) ? walk(v) : tmpl(v)]),
    );
  return JSON.stringify(walk(c)).replace(/</g, '\\u003c');
}

/**
 * The curl carousel /<lang>/sandbox/curl/ (RSP-26): the page shell; js/sandbox-curl.js draws the pretend page, Chrome
 * DevTools and the terminal for the preset in ?code= (default 400) and answers with the pretend API (js/curl-emu.js).
 * Without the script the page still reads: the intro, the presets, how to do it on a real site.
 */
function sandboxCurlPage(lang, tx) {
  const c = tx.sandbox.curl;
  const chips = CURL_CODES.map(
    (code) =>
      `<li><a class="sbx-chip" href="?code=${code}" data-code="${code}" data-testid="sbx-preset-${code}"><b>${code}</b> <span>${esc(c.presets[code].chip.replace(/^\d{3}\s*/, ''))}</span></a></li>`,
  ).join('\n          ');
  const steps = c.steps
    .map((s, i) => `<li data-testid="sbx-step-${i + 1}">${i + 1}. ${esc(s)}</li>`)
    .join('\n          ');
  return labPage(lang, tx, sandboxCurlUrl, {
    title: c.title,
    description: c.description,
    testid: 'sbx-page',
    type: 'sandbox',
    fonts: 'sandbox-curl',
    main: 'lab sbx',
    script: '/js/sandbox-curl.js',
    body: `<section class="lab-intro" aria-labelledby="sbx-title">
        ${sandboxCrumbs(lang, tx, 1)}
        <div class="sbx-head">
          <div class="sbx-head-text">
            <h1 id="sbx-title">${esc(c.name)}</h1>
            <p class="lab-lead" data-testid="sbx-lead">${esc(c.lead)}</p>
            <p class="sbx-note" data-testid="sbx-note">${esc(c.note)}</p>
          </div>
          <img class="sbx-hero" src="${CAROUSEL_IMG}" width="300" height="334" alt="${esc(c.art)}" data-testid="sbx-hero" />
        </div>
      </section>
      <nav class="sbx-presets" aria-label="${esc(c.presetsLabel)}" data-testid="sbx-presets">
        <a class="sbx-arrow" data-testid="sbx-prev" aria-label="${esc(c.prevPreset)}" hidden>‹</a>
        <ul role="list">
          ${chips}
        </ul>
        <a class="sbx-arrow" data-testid="sbx-next" aria-label="${esc(c.nextPreset)}" hidden>›</a>
        <p class="sbx-count" data-testid="sbx-count" hidden></p>
      </nav>
      <div class="sbx-run" data-testid="sbx-app" hidden>
        <ol class="sbx-steps" role="list" data-testid="sbx-steps">
          ${steps}
        </ol>
        <div class="sbx-task" data-testid="sbx-task" aria-live="polite">
          <h2 class="sbx-task-title" data-testid="sbx-task-title"></h2>
          <p data-testid="sbx-task-text"></p>
          <p class="sbx-creature"><a data-testid="sbx-creature-link" href="${creatureUrl(lang, 400)}"></a></p>
        </div>
        <button type="button" class="sbx-fold" data-testid="sbx-fold" aria-expanded="true" aria-controls="sbx-window" hidden>
          <span data-testid="sbx-fold-text"></span><b></b>
        </button>
        <section class="sbx-window" id="sbx-window" aria-label="${esc(c.browser)}" data-testid="sbx-window"></section>
        <section class="sbx-term" aria-label="${esc(c.terminal)}" data-testid="sbx-terminal">
          <div class="sbx-bar"><span class="sbx-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(c.terminal)}</span></div>
          <label class="sr-only" for="sbx-cmd">${esc(c.command)}</label>
          <textarea class="sbx-cmd" id="sbx-cmd" data-testid="sbx-command" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="${esc(c.placeholder)}"></textarea>
          <div class="sbx-keys">
            <button type="button" data-testid="sbx-run">${esc(c.run)}</button>
            <button type="button" data-testid="sbx-paste">${esc(c.paste)}</button>
            <button type="button" data-testid="sbx-wait" hidden>${esc(c.wait)}</button>
            <span>${esc(c.newline)}</span>
          </div>
          <pre class="sbx-out" data-testid="sbx-output" aria-live="polite"></pre>
        </section>
        <p class="sbx-result" data-testid="sbx-result" aria-live="polite" hidden></p>
      </div>
      <section class="lab-section sbx-flags" aria-labelledby="sbx-flags-title" data-testid="sbx-flags">
        <h2 id="sbx-flags-title">${esc(c.flags.title)}</h2>
        <p>${esc(c.flags.lead)}</p>
        <dl class="sbx-flag-list">
          ${CURL_FLAGS.map((f, i) => `<dt data-testid="sbx-flag"><code>curl ${esc(f)}</code></dt><dd>${esc(c.flags.items[i])}</dd>`).join('\n          ')}
        </dl>
      </section>
      <section class="lab-section sbx-real" aria-labelledby="sbx-real-title" data-testid="sbx-real">
        <h2 id="sbx-real-title">${esc(c.real.title)}</h2>
        <p>${esc(c.real.lead)}</p>
        <div class="sbx-tabs" role="tablist" aria-label="${esc(c.real.tabs)}" data-testid="sbx-browser-tabs" hidden>
          ${REAL_BROWSERS.map(
            (b) =>
              `<button type="button" role="tab" id="sbx-tab-${b}" aria-controls="sbx-panel-${b}" aria-selected="false" tabindex="-1" data-testid="sbx-browser-tab-${b}">${esc(c.real.browsers[b].name)}</button>`,
          ).join('\n          ')}
        </div>
        ${REAL_BROWSERS.map(
          (
            b,
          ) => `<div class="sbx-panel" id="sbx-panel-${b}" role="tabpanel" aria-labelledby="sbx-tab-${b}" data-testid="sbx-browser-panel-${b}">
          <h3 class="sbx-panel-title">${esc(c.real.browsers[b].name)}</h3>
          <ol>${c.real.browsers[b].steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
          <p><a href="${REAL_DOCS[b]}" target="_blank" rel="noopener">${esc(c.real.docs)}: ${esc(c.real.browsers[b].name)} ↗</a></p>
        </div>`,
        ).join('\n        ')}
        <h3>${esc(c.real.pasteTitle)}</h3>
        <ul class="sbx-terminals" data-testid="sbx-terminals">${c.real.terminals.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </section>
      <script type="application/json" id="sbx-texts">${curlTexts(c)}</script>
      <script type="application/json" id="sbx-cards">${JSON.stringify(
        Object.fromEntries(CURL_CODES.map((k) => [k, { name: `${k} ${BY[k].s}`, url: creatureUrl(lang, k) }])),
      )}</script>`,
  });
}

// ── The guest exhibition (RSP-165) ──────────────────────────────────────────────────────────────────────────────
// Other people's mnemonics, credited and linked (data/guests.js). /<lang>/guests/ shows them as tiles (picture, name,
// area, author; the whole tile is the link), each mnemonic has its own page /<lang>/guests/<id>/ like our other cards:
// the picture beside the decoding, when to use it and the source (review 2–4, Maryna 2026-12-15: no turning over).
// Both pages end with the way to the Lab, where our own mnemonics live (RSP-165 comment 10541).

/** The author's name for a tile, or "not found yet". */
const guestAuthor = (g, t) => (g.author ? g.author.name : t.noAuthor);

/** One letter of the decoding: the big letter (decoration: the term starts with it), the term, its translation, a line. */
const guestLetter = ([letter, term], [tr, line], lang) => `<li>
              <span class="g-letter" aria-hidden="true">${esc(letter)}</span>
              <span class="g-term"><b lang="en">${esc(term)}</b>${lang !== 'en' && tr !== term ? ` · ${esc(tr)}` : ''}</span>
              <span class="g-line">${esc(line)}</span>
            </li>`;

/** The source line: author, work and year, a link to the author's own page (new tab); or "author not found yet". */
function guestSource(g, t, lang, site) {
  const a = g.author;
  if (!a) {
    const subject = `Mnemozoo: ${g.word}`;
    return `<p class="g-src" data-testid="guest-source"><b>${esc(t.author)}:</b> ${esc(t.noAuthor)} <a href="${esc(contactHref(subject, site.page, `${ORIGIN}${guestUrl(lang, g.id)}`))}" data-testid="guest-ask">${esc(t.noAuthorAsk)}</a></p>`;
  }
  return `<p class="g-src" data-testid="guest-source"><b>${esc(t.author)}:</b> <a href="${esc(a.url)}" target="_blank" rel="noopener" data-testid="guest-source-link">${esc(a.name)}, <span lang="en">${esc(a.work)}</span> (${a.year}) ↗<span class="sr-only"> ${esc(t.newTab)}</span></a></p>`;
}

/** "by" before the author on a tile (Maryna 2026-12-15); uk shows «авт.», read in full by screen readers. */
const guestTileBy = (g, t) =>
  !g.author
    ? ''
    : t.tileBy === t.tileByFull
      ? `<span class="g-by">${esc(t.tileBy)}</span> `
      : `<span class="g-by" aria-hidden="true">${esc(t.tileBy)}</span><span class="sr-only">${esc(t.tileByFull)}</span> `;

/** One tile on /<lang>/guests/, a pebble (pebbling, Maryna 2026-12-22): the picture painted on a stone, then the name,
 *  "by" the author and the area as a quiet line, centred under the stone. The name is the link over the tile. */
const guestTile = (g, t, lang) => {
  const s = g.stone ?? {};
  const look = `--fit: ${s.fit ?? 0.9}; --dx: ${s.dx ?? 0}%`;
  return `<li class="g-tile" data-testid="guest-tile" data-id="${g.id}">
          <span class="g-slot"><span class="g-stone${s.tone === 'dark' ? ' g-stone-dark' : ''}" style="${look}"><img src="${g.art}" width="720" height="720" alt="" loading="lazy" decoding="async" /></span></span>
          <div class="g-tile-text">
            <h2 class="g-word"><a href="${guestUrl(lang, g.id)}" lang="en" data-testid="guest-link">${esc(g.word)}</a></h2>
            <p class="g-author" data-testid="guest-author">${guestTileBy(g, t)}${esc(guestAuthor(g, t))}</p>
          </div>
          <p class="g-tile-kind" data-testid="guest-kind">${esc(t.kinds[g.kind])}</p>
        </li>`;
};

/** A prompt we tried, built on the mnemonic (review 6): collapsed, in English; none for the others. */
const guestPrompt = (g, t) =>
  PROMPTS[g.id]
    ? `<details class="g-prompt" data-testid="guest-prompt">
            <summary>${esc(t.prompt)}</summary>
            <p>${esc(t.promptNote[g.term])}</p>
            <pre lang="en"><code>${esc(PROMPTS[g.id])}</code></pre>
          </details>`
    : '';

/** A ready-made skill by another author that we tried (SFDIPOT): collapsed like our prompt, with the author's link and
 *  the charter we ran it with. */
const guestSkill = (g, t) => {
  const k = SKILLS[g.id];
  if (!k) return '';
  return `<details class="g-prompt" data-testid="guest-skill">
            <summary>${esc(t.skill)}</summary>
            <p>${esc(t.skillNote[g.term](k.author))}</p>
            <p><a href="${esc(k.url)}" target="_blank" rel="noopener" data-testid="guest-skill-link">${esc(k.author)}, <span lang="en">${esc(k.name)}</span> ↗<span class="sr-only"> ${esc(t.newTab)}</span></a></p>
            <p>${esc(t.skillCharter)}</p>
            <pre lang="en"><code>${esc(k.charter)}</code></pre>
          </details>`;
};

/** The way to the Lab, at the end of the exhibition pages. */
const toLab = (lang, t) =>
  `<p class="lab-way" data-testid="guests-to-lab"><span>${esc(t.toLab)}</span> <a href="${labUrl(lang)}" data-testid="guests-lab-link">${esc(t.toLabGo)}</a></p>`;

/**
 * The exhibition's lead tells where "pebbling" comes from (Maryna 2026-12-18): its word, written [word](#pebbling) in
 * the locale, links to the English Wikipedia article in a new tab, like the sources on the guest pages.
 */
const PEBBLING = 'https://en.wikipedia.org/wiki/Pebbling';
const guestsLead = (t) =>
  esc(t.lead).replace(
    /\[([^\]]+)\]\(#pebbling\)/,
    (_, word) =>
      `<a href="${PEBBLING}" target="_blank" rel="noopener" hreflang="en" data-testid="guests-pebbling-link">${word}&nbsp;↗<span class="sr-only"> ${esc(t.newTab)}</span></a>`,
  );

/** The guest exhibition /<lang>/guests/ (RSP-165): breadcrumbs, sign, title, lead, the tiles, the way to the Lab. */
function guestsPage(lang, tx) {
  const t = tx.guests;
  return labPage(lang, tx, guestsUrl, {
    title: t.title,
    description: t.description,
    testid: 'guests-page',
    type: 'guests',
    body: `<section class="lab-intro" aria-labelledby="guests-title">
        ${crumbs(lang, tx.site, [{ name: t.name }])}
        <p class="sign sign-open" data-testid="guests-sign">${esc(t.sign)}</p>
        <h1 id="guests-title">${esc(t.h1)}</h1>
        <p class="lab-lead" data-testid="guests-lead">${guestsLead(t)}</p>
      </section>
      <ul class="g-tiles" data-testid="guest-tiles">
        ${GUESTS.map((g) => guestTile(g, t, lang)).join('\n        ')}
      </ul>
      ${toLab(lang, t)}`,
  });
}

/** One mnemonic /<lang>/guests/<id>/: breadcrumbs, area, name, author; the picture beside the decoding. */
function guestPage(lang, tx, g) {
  const t = tx.guests;
  const c = t.cards[g.id];
  const terms = g.letters.map(([, term]) => term).join(', ');
  return labPage(lang, tx, (l) => guestUrl(l, g.id), {
    title: `${g.word}: ${t.kinds[g.kind]} · ${t.name} · Mnemozoo`,
    description: `${g.word}: ${terms}. ${c.when}`,
    testid: 'guest-page',
    type: 'guests',
    fonts: /[\u0100-\u024f]/.test(JSON.stringify(c)) ? 'guest-ext' : 'guest',
    code: g.id,
    body: `<section class="lab-intro" aria-labelledby="guest-title">
        ${crumbs(lang, tx.site, [{ name: t.name, href: guestsUrl(lang) }, { name: g.word }])}
        <p class="sign sign-open" data-testid="guest-kind">${esc(t.kinds[g.kind])}</p>
        <h1 id="guest-title" lang="en">${esc(g.word)}</h1>
        <p class="lab-lead g-author" data-testid="guest-author">${esc(t.by[g.term])}: ${esc(guestAuthor(g, t))}</p>
      </section>
      <article class="g-sheet" aria-labelledby="guest-title" data-testid="guest-sheet">
        <img class="g-art" src="${g.art}" width="720" height="720" alt="${esc(c.alt)}" decoding="async" data-testid="guest-art" />
        <div class="g-text">
          ${g.say ? `<p class="g-say">${esc(t.say)}: <span lang="en">${esc(g.say)}</span></p>` : ''}
          <ol class="g-letters" data-testid="guest-letters">
            ${g.letters.map((l, i) => guestLetter(l, c.letters[i], lang)).join('\n            ')}
          </ol>
          <p class="g-when"><b>${esc(t.when)}:</b> ${esc(c.when)}</p>
          ${guestSource(g, t, lang, tx.site)}
          ${guestPrompt(g, t)}${guestSkill(g, t)}
        </div>
      </article>
      <p class="g-back-link"><a class="back" href="${guestsUrl(lang)}" data-testid="guest-back">← ${esc(t.back)}</a></p>
      ${toLab(lang, t)}`,
  });
}

/**
 * sitemap.xml: the home page, the app, "What's new", the Lab pages (RSP-209), the Playground (RSP-26), every creature page and every git card page whose advent day
 * has come (gitIndexed: by INDEX_UNTIL, RSP-199, RSP-232) in every language, each with its hreflang alternates.
 */
function sitemap(today) {
  const groups = [homeOrRoot, appUrl, newsUrl, ...LAB_URLS, ...SANDBOX_URLS, ...GUEST_URLS]
    .concat(D.map((d) => (l) => creatureUrl(l, d.c)))
    .concat(wallIndexed ? [gitHome] : [])
    .concat(GIT.filter(gitIndexed).map((g) => (l) => gitUrl(l, g.id)));
  const alt = (url) =>
    LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN}${url(l)}" />`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${url(null)}" />`)
      .join('\n');
  const entries = groups.flatMap((url) =>
    LANGS.map(
      (l) => `  <url>\n    <loc>${ORIGIN}${url(l)}</loc>\n    <lastmod>${today}</lastmod>\n${alt(url)}\n  </url>`,
    ),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

/** Write one page to dist/<url>index.html, with its link preview tags (shareTags; once: bare pages reuse English HTML). */
async function page(url, html) {
  const dir = path.join(DIST, url);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html.includes('property="og:title"') ? html : shareTags(html));
}

/** Writes dist/css/page-<type>.css for every page type in STYLES (RSP-160). */
async function writeStyles() {
  for (const [type, files] of Object.entries(STYLES)) {
    const parts = await Promise.all(
      files.map(async (f) => `/* ${f}.css */\n${await readFile(path.join(SITE, 'css', `${f}.css`), 'utf8')}`),
    );
    await writeFile(path.join(DIST, 'css', `page-${type}.css`), parts.join('\n'));
  }
}

/**
 * RSP-175 AC4: every page a visitor stays on has the analytics beacon exactly once, the English copies at the
 * language-less paths too (RSP-216: they are pages, no longer chooser pages).
 * Counted in the written files, so a template change that drops or doubles it stops the build.
 */
async function checkBeacons() {
  const count = async (file) =>
    (await readFile(path.join(DIST, file), 'utf8')).split('data-analytics="cloudflare"').length - 1;
  const stay = LANGS.flatMap((l) => [
    `${l}/index.html`,
    `${l}/404.html`,
    `${appUrl(l).slice(1)}index.html`,
    ...D.map((d) => `${creatureUrl(l, d.c).slice(1)}index.html`),
    `${gitHome(l).slice(1)}index.html`,
    ...GIT.map((g) => `${gitUrl(l, g.id).slice(1)}index.html`),
    ...LAB_URLS.map((url) => `${url(l).slice(1)}index.html`),
    ...SANDBOX_URLS.map((url) => `${url(l).slice(1)}index.html`),
    ...GUEST_URLS.map((url) => `${url(l).slice(1)}index.html`),
  ]).concat('404.html');
  const bare = [
    'index.html',
    `${appUrl(null).slice(1)}index.html`,
    `${newsUrl(null).slice(1)}index.html`,
    ...D.map((d) => `${creatureUrl(null, d.c).slice(1)}index.html`),
    `${gitHome(null).slice(1)}index.html`,
    ...GIT.map((g) => `${gitUrl(null, g.id).slice(1)}index.html`),
    ...LAB_URLS.map((url) => `${url(null).slice(1)}index.html`),
    ...SANDBOX_URLS.map((url) => `${url(null).slice(1)}index.html`),
    ...GUEST_URLS.map((url) => `${url(null).slice(1)}index.html`),
  ];
  for (const file of stay.concat(bare))
    if ((await count(file)) !== 1)
      throw new Error(`build-pages: ${file} has the analytics beacon ${await count(file)} times, not once`);
}

/**
 * Picture versions (RSP-228): site/_headers lets browsers keep /img/* for a week without asking, so a changed picture
 * would show the old file to returning visitors. Every /img/ URL in the built HTML, JS and CSS gets ?v=<the first 7
 * hex of the commit the site is built from>, one version for all pictures, and dist/js/img-v.js gets the same version
 * for URLs that JS builds at runtime (util.js imgUrl, art). Production is built only at a release, so the picture cache
 * starts again after each release; `git show <version>` tells which commit a picture URL comes from. The commit is
 * Netlify's COMMIT_REF, otherwise `git rev-parse HEAD`; without git (a folder copied without .git) the version is a hash
 * of all pictures. Stops the build on a reference to a missing picture, and checks afterwards that no /img/ URL is left
 * without the version.
 */
const IMG_REF = /\/img\/[\w\-./]+\.(?:svg|jpe?g|png|webp|gif)(?:\?v=[0-9a-f]+)?/g;
async function pictureVersion(pictures) {
  const commit =
    process.env.COMMIT_REF ||
    (() => {
      try {
        return execFileSync('git', ['rev-parse', 'HEAD'], {
          cwd: ROOT,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'ignore'],
        });
      } catch {
        return '';
      }
    })();
  if (/^[0-9a-f]{7,}/.test(commit.trim())) return commit.trim().slice(0, 7);
  console.warn('build-pages: no commit found (no COMMIT_REF, no git): picture version is a hash of all pictures');
  const h = createHash('sha256');
  for (const f of pictures.sort()) h.update(f).update(await readFile(f));
  return h.digest('hex').slice(0, 7);
}
async function stampPictures() {
  // every file under a folder, as absolute paths
  const files = async (dir) =>
    (await readdir(dir, { recursive: true, withFileTypes: true }))
      .filter((e) => e.isFile())
      .map((e) => path.join(e.parentPath ?? e.path, e.name));
  const pictures = await files(path.join(DIST, 'img'));
  const exists = new Set(pictures.map((f) => '/' + path.relative(DIST, f).split(path.sep).join('/')));
  const v = await pictureVersion(pictures);
  await writeFile(
    path.join(DIST, 'js', 'img-v.js'),
    `// Generated by scripts/build-pages.mjs (RSP-228): the picture version, the commit the site is built from.\nexport const IMG_V = '${v}';\n`,
  );
  const texts = (await files(DIST)).filter(
    (f) => /\.(html|js|css)$/.test(f) && !f.endsWith(path.join('js', 'img-v.js')),
  );
  let stamped = 0;
  for (const f of texts) {
    const before = await readFile(f, 'utf8');
    const after = before.replace(IMG_REF, (ref) => {
      const p = ref.split('?')[0];
      if (!exists.has(p)) throw new Error(`build-pages: ${path.relative(DIST, f)} refers to a missing picture ${p}`);
      stamped++;
      return `${p}?v=${v}`;
    });
    if (after !== before) await writeFile(f, after);
  }
  // The check: every /img/ URL in the output carries this build's version.
  for (const f of texts)
    for (const ref of (await readFile(f, 'utf8')).match(IMG_REF) || [])
      if (ref.split('?v=')[1] !== v)
        throw new Error(`build-pages: ${path.relative(DIST, f)}: ${ref} doesn't carry the version ${v}`);
  return { stamped, v };
}

async function build() {
  await rm(DIST, { recursive: true, force: true });
  await cp(SITE, DIST, { recursive: true });
  await rm(path.join(DIST, 'app.html')); // the template is not a page
  await writeStyles();
  // A preload of a file that isn't there would be a 404 on every page view: stop the build instead.
  for (const type of Object.keys(FIRST_SCREEN_FONTS))
    for (const lang of LANGS)
      for (const f of [
        ...firstScreenFonts(type, lang),
        ...Object.keys(CARD_FONTS[lang] || {}).flatMap((code) => firstScreenFonts('creature', lang, Number(code))),
        ...(type === 'app' ? [`/i18n/${lang}.js`] : []),
      ])
        await readFile(path.join(DIST, f)).catch(() => {
          throw new Error(`build-pages: preload of a missing file ${f} (${type}, ${lang})`);
        });

  // A git card picture (or the placeholder egg) that isn't in site/ would be a broken image on its page: stop instead.
  for (const src of new Set(
    GIT.map((g) => g.art || EGG.src).concat(GIT.flatMap((g) => (g.vigs || []).filter(Boolean))),
  ))
    await readFile(path.join(DIST, src)).catch(() => {
      throw new Error(`build-pages: git card picture ${src} is missing in site/`);
    });

  let pages = 0,
    gitPages = 0;
  const hints = {};
  for (const lang of LANGS) {
    const tx = lang === 'en' ? en : fill((await LOCALES[lang]()).default, en, '', lang);
    hints[lang] = tx.site.langHint;
    await page(homeUrl(lang), homePage(lang, tx));
    await writeFile(path.join(DIST, lang, '404.html'), notFoundPage(lang, tx));
    if (lang === 'en') await writeFile(path.join(DIST, '404.html'), notFoundPage(lang, tx)); // Netlify's default
    await page(appUrl(lang), appPage(lang, tx));
    await page(newsUrl(lang), newsPage(lang, tx));
    await page(labUrl(lang), labSectionPage(lang, tx));
    await page(labGeometryUrl(lang), labGeometryPage(lang, tx));
    await page(labCirclesUrl(lang), labCirclesPage(lang, tx));
    await page(labAlgebraUrl(lang), labAlgebraPage(lang, tx));
    await page(labBusUrl(lang), labBusPage(lang, tx));
    await page(sandboxUrl(lang), sandboxPage(lang, tx));
    await page(sandboxCurlUrl(lang), sandboxCurlPage(lang, tx));
    await page(guestsUrl(lang), guestsPage(lang, tx));
    for (const g of GUESTS) await page(guestUrl(lang, g.id), guestPage(lang, tx, g));
    for (const d of D) {
      await page(creatureUrl(lang, d.c), creaturePage(lang, tx, d));
      pages++;
    }
    await page(gitHome(lang), gitWallPage(lang, tx));
    for (const g of GIT) {
      await page(gitUrl(lang, g.id), gitPage(lang, tx, g));
      gitPages++;
    }
  }
  for (const rest of [
    '/',
    appUrl(null),
    newsUrl(null),
    gitHome(null),
    ...LAB_URLS.map((url) => url(null)),
    ...SANDBOX_URLS.map((url) => url(null)),
    ...GUEST_URLS.map((url) => url(null)),
  ]
    .concat(D.map((d) => creatureUrl(null, d.c)))
    .concat(GIT.map((g) => gitUrl(null, g.id))))
    await page(rest, barePage(await readFile(path.join(DIST, 'en', rest, 'index.html'), 'utf8'), hints));
  await writeFile(path.join(DIST, '_redirects'), redirects());
  await writeFile(path.join(DIST, 'sitemap.xml'), sitemap(new Date().toISOString().slice(0, 10)));
  await checkBeacons();
  const pictures = await stampPictures();
  console.log(
    `build-pages: ${pictures.stamped} picture URLs versioned ?v=${pictures.v} (RSP-228); ${LANGS.length} home pages + ${LANGS.length} app pages + ${LANGS.length} news pages + ${LANGS.length * LAB_URLS.length} Lab pages + ${LANGS.length * SANDBOX_URLS.length} Playground pages + ${LANGS.length * GUEST_URLS.length} guest exhibition pages + ${pages} creature pages (${LANGS.length} languages × ${D.length} cards) + ${gitPages} git card pages (${GIT.filter(gitOpen).length} of ${GIT.length} cards open on ${BUILD_DATE}, ${GIT.filter(gitIndexed).length} indexed until ${INDEX_UNTIL}, advent start ${ADVENT_START}, ${ADVENT_DAYS} days) + the advent wall, the English pages at the language-less paths, _redirects → dist/`,
  );
}

await build();
