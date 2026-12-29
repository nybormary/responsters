// All test ids in one place. Specs never write selectors: they use the page objects in
// fixtures/, and the page objects use these ids. When the markup changes, only this file changes.
//
// Each id is a data-testid attribute in the markup (site/app.html or the js/ that renders it).
// Planned for the first spec (RSP-97, language); the attributes are added to the markup in the next commit.

export const TID = {
  // Language menu: the app's JS menu and the <details> menu of the generated pages carry the same ids (RSP-155)
  langButton: 'lang-button',
  langMenu: 'lang-menu',
  langOption: (lang: string) => `lang-${lang}`,
  howtoOpen: 'howto-open',

  // "How to use" hint
  howto: 'howto',
  howtoClose: 'howto-close',

  // Cards (glossary: card, card picture) and the card page /<lang>/http/<code>/ (RSP-90)
  card: (code: number) => `card-${code}`,
  cardArt: 'card-art',
  cardPage: 'card-page',

  // Git card page /<lang>/git/<id>/ (RSP-199): the card, its parts and the side column
  gitCardPage: 'git-card-page',
  gitCard: 'git-card',
  gitCommand: 'git-command',
  gitGroup: 'git-group',
  gitDanger: 'git-danger',
  gitCareful: 'git-careful',
  gitConf: 'git-conf',
  gitHelpTitle: 'git-help-title',
  gitHelp: 'git-help',
  gitHelpMore: 'git-help-more',
  gitHelpName: 'git-help-name', // the command's line from git help, English (2026-11-21)
  gitManual: 'git-manual',
  gitTitle: 'git-title',
  gitLine: 'git-line',
  gitMove: 'git-move',
  gitHint: 'git-hint',
  gitDoes: 'git-does',
  gitMeta: 'git-meta',
  gitOpt: 'git-opt',
  gitManualSection: 'git-manual-section', // a word in an option text linking to a section of the manual (RSP-242)
  gitFile: 'git-file', // .gitignore: a piece of the file, name on top (variant B, 2026-11-21)
  gitFileLine: 'git-file-line',
  gitTip: 'git-tip',
  gitDocs: 'git-docs',
  gitLinks: 'git-links',

  // Practice (RSP-162): the answers of the current question and the feedback after an answer
  mode: (id: string) => `mode-${id}`, // Practice mode button (RSP-22)
  answer: (code: number) => `answer-${code}`,
  anyAnswer: '[data-testid^="answer-"]',
  feedback: 'feedback',
  // RSP-169: the question in Practice (its picture tells the right code) and one situation in Traps
  question: 'question',
  groupSymbol: 'group-symbol', // the group symbol on a picture (RSP-142)
  situation: (pair: number, line: number) => `situation-${pair}-${line}`,

  // Tabs and views
  tab: (view: View) => `tab-${view}`,
  view: (view: View) => `view-${view}`,

  // Site header and footer (RSP-156; on every page with RSP-155)
  siteHeader: 'site-header',
  siteLogo: 'site-logo',
  crumbs: 'crumbs', // breadcrumbs under the site header (RSP-234)
  // "What's new" page (RSP-145): an entry per release, its items (kind chip + text), the "Spotted a bug?" line (RSP-230)
  // and the "reported by a visitor" label after an item's text (RSP-238)
  newsPage: 'news-page',
  newsEntry: (id: string) => `news-entry-${id}`,
  newsItem: 'news-item',
  newsKind: 'news-kind',
  newsReported: 'news-reported',
  newsBug: (id: string) => `news-bug-${id}`,
  // Playground /<lang>/sandbox/ and its curl carousel /<lang>/sandbox/curl/ (RSP-26): presets, the three steps, the
  // pretend page, pretend DevTools (request rows, the request pane, the right-click menu), the terminal and the result
  qaTry: 'qa-try', // "Try it" after a card's "What to test" item → the curl carousel preset (RSP-176)
  sandboxPage: 'sandbox-page',
  sandboxSign: 'sandbox-sign',
  sandboxCurlLink: 'sandbox-link-curl',
  sbxPage: 'sbx-page',
  sbxPreset: (code: string) => `sbx-preset-${code}`,
  sbxApp: 'sbx-app',
  sbxStep: (n: 1 | 2 | 3) => `sbx-step-${n}`,
  sbxTaskTitle: 'sbx-task-title',
  sbxTaskText: 'sbx-task-text',
  sbxFold: 'sbx-fold',
  sbxWindow: 'sbx-window',
  sbxSend: 'sbx-send',
  sbxDemoMsg: 'sbx-demo-msg',
  sbxRequest: 'sbx-request',
  sbxRequestStatus: 'sbx-request-status',
  sbxRequestMore: 'sbx-request-more',
  sbxPane: 'sbx-pane',
  sbxPaneTab: 'sbx-pane-tab',
  sbxPaneBody: 'sbx-pane-body',
  sbxMenu: 'sbx-menu',
  sbxSubmenu: 'sbx-submenu',
  sbxMenuItem: (act: 'copy' | 'url' | 'cmd' | 'bash' | 'x') => `sbx-menu-${act}`,
  sbxTerminal: 'sbx-terminal',
  sbxCommand: 'sbx-command',
  sbxRun: 'sbx-run',
  sbxPaste: 'sbx-paste',
  sbxWait: 'sbx-wait',
  sbxOutput: 'sbx-output',
  sbxStatusLine: 'sbx-status-line',
  sbxError: 'sbx-error',
  sbxResult: 'sbx-result',
  logoMark: 'logo-mark', // Masik inside the logo word (RSP-239)
  homeH1Line2: 'home-h1-2', // the home h1's second sentence, in the mark colour (RSP-239)
  enclosureHeader: 'enclosure-header', // the app's own header inside <main> (RSP-155)
  siteFooter: 'site-footer',
  // Language hint on the language-less pages (RSP-216)
  langHint: 'lang-hint',
  langHintOpen: 'lang-hint-open',
  langHintClose: 'lang-hint-close',
  navMap: 'nav-map',
  navAbout: 'nav-about',
  // Footer links and note (RSP-139)
  foot: (id: 'map' | 'about' | 'news' | 'linkedin' | 'github' | 'contact' | 'security' | 'copy' | 'credits') =>
    `foot-${id}`,

  // Advent wall /<lang>/git/ (RSP-195; glossary advent wall, door): the doors, the flag on a paper door, the big copy
  // of today's door on a phone, the live region that announces an opened door
  adventPage: 'advent-page',
  adventWall: 'advent-wall',
  adventDoor: 'advent-door',
  doorFlag: 'door-flag',
  adventToday: 'advent-today',
  adventLive: 'advent-live',
  adventLegend: 'advent-legend',
  // The same page after the advent (RSP-197): sorting buttons, the cards, the headed group blocks, one card
  gitSort: 'git-sort',
  groupIcon: 'group-icon',
  gitSortButton: (sort: 'process' | 'alphabet' | 'groups') => `git-sort-${sort}`,
  gitCards: 'git-cards',
  gitGroupBlock: 'git-group-block',
  gitGridCard: 'git-grid-card',
  adventIntro: 'advent-intro', // why the cards are household, above the legend (RSP-219)

  // Home page /<lang>/ (RSP-156): glossary terms home page, hero, zoo map, enclosure, pavilion, about
  homePage: 'home-page',
  homeHero: 'home-hero',
  zooMap: 'zoo-map',
  enclosure: (rubric: 'http' | 'git' | 'lab' | 'sandbox' | 'guest') => `enclosure-${rubric}`,
  enclosureGitLink: 'enclosure-git-link', // the open Git enclosure's link to the advent wall (RSP-195)
  enclosureLabLink: 'enclosure-lab-link', // the Lab's tile on the zoo map leads to /<lang>/lab/ (RSP-233)
  enclosureSandboxLink: 'enclosure-sandbox-link', // the Playground's tile leads to /<lang>/sandbox/ (RSP-26)
  enclosureGuestLink: 'enclosure-guest-link', // RSP-165
  pavilionTraps: 'pavilion-traps',
  homeAbout: 'home-about',
  heroCard: (code: number) => `hero-card-${code}`, // one creature in the hero (RSP-172)
  // Signs (RSP-170; glossary sign): the kicker and the zone / pavilion signs on the home page
  homeKicker: 'home-kicker',
  sign: (name: 'http' | 'git' | 'lab' | 'sandbox' | 'guest' | 'pavilion') => `sign-${name}`,

  // Path steps (RSP-172; glossary path steps, step marker, step art): the same component on the home page and in the app
  homeSteps: 'home-steps', // "How it works" on the home page
  howtoSteps: 'howto-steps', // the list inside "How to use" in the app
  stepMarker: 'step-marker',
  stepArt: 'step-art',
  stepChip: 'step-chip',

  // Lab › Test algebra › "The bus that never was" /<lang>/lab/algebra/bus/ (RSP-251): the unknown levels A–D
  busPage: 'lab-bus-page',
  busScreen: 'bus-screen', // the route screen picture
  busStop: 'bus-stop', // the bus stop picture
  busMark: (letter: string) => `bus-mark-${letter}`, // a letter's marks and badge in a picture
  busQuestion: (letter: string) => `bus-q-${letter}`,
  busOptions: (letter: string) => `bus-opts-${letter}`,
  busOption: 'bus-opt', // one level button in a question
  busStatus: (letter: string) => `bus-status-${letter}`, // the spoken verdict of a pick
  busAnswer: (letter: string) => `bus-answer-${letter}`, // a letter's answer in the answer field
  busKey: 'bus-key', // the one answer field under the questions (a <details> without JS)
  busShowAll: 'bus-show-all',
  busMore: 'bus-more', // the folded breakdown: the four levels and the decide table
  busDecideTable: 'bus-decide-table', // the decide table: one column per level, a card per level under 960px
  busLead: 'bus-lead', // the lead: the story, then the task, each on its own line
  busPictures: 'bus-pictures', // the frame around the route screen and the stop
  busQuestionList: 'bus-questions', // the four question cards
  busMoral: 'bus-moral',
  busNote: 'lab-istqb', // the ISTQB note
  busBonus: 'bus-bonus', // "A bonus for philologists": the four levels on a book
  busIstqbLink: 'bus-istqb-link', // the ISTQB syllabus link in the note
  busNext: 'bus-next', // round 1's link to round 2, once all four are solved (RSP-274)
  busDebug: 'bus-debug', // round 2 "Shall we debug?": the same cards, buttons and answer field, no picture
  busDebugKey: 'bus-debug-key',
  busDebugShowAll: 'bus-debug-show-all',
  busSerious: 'bus-serious', // "And now, a bit more seriously": folded, after the bonus (RSP-274)
  labCardBus: 'lab-card-bus',
  labLinkAlgebra: 'lab-link-algebra',

  // Not-found page /<lang>/404.html (RSP-148)
  notFoundPage: 'not-found-page',
  notFoundBack: 'not-found-back',
} as const;

export type View = 'collection' | 'practice' | 'traps';
