// "What's new" (RSP-145): one entry per release that changes something a visitor sees (cards, rules, pages), newest
// first. Releases with only tests, CI or docs get none. date: 'YYYY-MM' until the release day (shown as the month),
// then 'YYYY-MM-DD' (shown as the day) — set on release day, a step of the release flow. kinds: one per item, in the
// order of the texts: 'new' | 'improved' | 'fixed'. Texts (title, one line that may be left out, up to 3 items; the
// Git launch rubric entry has 6, Maryna 2026-11-29, a launch is the exception) in i18n/<lang>.js under
// news.entries.<id>: what the change brings the visitor, in everyday words — not how it works ("the Collection page
// is now much faster", not "modulepreloads"); no ticket numbers. Tone set by Maryna, 2026-11-13.
// reported (RSP-238): indexes of the items a visitor reported (counted from 0); they get the label news.reported.
export const NEWS = [
  { id: 'small-fixes', date: '2026-12-29', kinds: ['fixed', 'fixed'] },
  { id: 'git-open', date: '2026-12-25', kinds: ['new', 'improved'] },
  { id: 'test-algebra', date: '2026-12-23', kinds: ['new'] },
  { id: 'pebbles', date: '2026-12-23', kinds: ['improved', 'fixed', 'fixed'] },
  { id: 'guests', date: '2026-12-16', kinds: ['new', 'new'] },
  { id: 'playground', date: '2026-12-16', kinds: ['new', 'improved', 'improved'] },
  { id: 'breadcrumbs', date: '2026-12-04', kinds: ['new', 'improved'] },
  { id: 'git-fixes', date: '2026-12-01', kinds: ['fixed', 'fixed'], reported: [0, 1] },
  { id: 'lab', date: '2026-11-30', kinds: ['new', 'fixed', 'improved'] },
  { id: 'git-launch', date: '2026-11-29', kinds: ['new', 'new', 'new', 'new', 'new', 'new'] },
  { id: 'site-look', date: '2026-11-29', kinds: ['improved', 'new'] },
  { id: 'advent-preview', date: '2026-11-19', kinds: ['new', 'improved', 'improved'] },
  { id: 'footer-news', date: '2026-11-13', kinds: ['new', 'new', 'improved'] },
  { id: 'visitors', date: '2026-11-12', kinds: ['improved', 'improved', 'new'] },
];

export const KINDS = ['new', 'improved', 'fixed'];
