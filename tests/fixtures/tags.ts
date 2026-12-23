// Group tags. They match the testomat.io folders, so a test sits in the same group in both places.
// Run one group: npx playwright test --grep @practice
// Every test also has its testomat.io id (@T…) at the end of its title.

export const TAG = {
  collection: '@collection',
  practice: '@practice',
  traps: '@traps',
  language: '@language',
  progress: '@progress',
  navigation: '@navigation', // tabs and the URL (RSP-114)
  home: '@home', // the home page /<lang>/ (RSP-156)
  privacy: '@privacy', // what leaves the browser: other hosts, analytics, cookies (RSP-160, RSP-175)
  a11y: '@a11y', // automated accessibility checks: landmarks, alt text, later axe (RSP-138, RSP-162)
  performance: '@performance', // what the HTML asks the browser to fetch early: preloads (RSP-188)
  git: '@git', // the git rubric: card pages, later the advent wall (RSP-115)
  lab: '@lab', // the Lab: own mnemonics and explanations, Test algebra (RSP-251)
  sandbox: '@sandbox', // the Playground and its attractions, first the curl carousel (RSP-26)
  smoke: '@smoke', // the short production check in the release flow
  external: '@external', // asks a site outside ours (git-scm.com): opt-in, `npm run test:external`; never in the default run
} as const;
