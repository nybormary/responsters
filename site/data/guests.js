// The guest exhibition (RSP-165): other people's mnemonics we picked, credited and linked, in our own words. One card
// per mnemonic: the face is the word drawn as a picture (Maryna, Gemini, 2026-11-30; the letters are the picture, so
// one picture for every language), the back is the decoding, the author and when to use it. First batch, the
// "chocolate" one (Maryna 2026-12-15): SPIES, SFDIPOT, SPIFFy. Texts in i18n/<lang>.js under guests.cards.<id>.
// Rules (Confluence "Mnemozoo — concept and ideas" section 4, knowledge/claude/guest-exhibition.md): link the author's
// own latest version, never a copy from a compilation; no author we couldn't check: author null → "author not
// established"; the original terms stay in English (the letters only work with them).
//   letters: the letters in order, each with its original term (shown as is, lang="en")
//   kind: the testing area, shown as the card's sign (i18n guests.kinds.<kind>)
//   say: how to say it, if the word isn't one (shown as is)
//   author: { name, work, year, url } of the first source, checked 2026-12-15
export const GUESTS = [
  {
    id: 'spies',
    word: 'SPIES',
    kind: 'i18n',
    art: '/img/guests/spies.webp',
    letters: [
      ['S', 'Special Characters'],
      ['P', 'Pages & Content'],
      ['I', 'Integrations'],
      ['E', 'Error & Warning Messages'],
      ['S', 'Special Formats'],
    ],
    author: {
      name: 'Nancy Kelln',
      work: 'International SPIES in Testing',
      year: 2011,
      url: 'https://www.associationforsoftwaretesting.org/2011/01/30/international-spies-in-testing-2/',
    },
  },
  {
    id: 'sfdipot',
    word: 'SFDIPOT',
    kind: 'exploratory',
    art: '/img/guests/sfdipot.webp',
    say: 'San Francisco Depot',
    letters: [
      ['S', 'Structure'],
      ['F', 'Function'],
      ['D', 'Data'],
      ['I', 'Interfaces'],
      ['P', 'Platform'],
      ['O', 'Operations'],
      ['T', 'Time'],
    ],
    author: {
      name: 'James Bach',
      work: 'Heuristic Test Strategy Model',
      year: 2024,
      url: 'https://www.satisfice.com/download/heuristic-test-strategy-model',
    },
  },
  {
    id: 'spiffy',
    word: 'SPIFFy',
    kind: 'automation',
    art: '/img/guests/spiffy.webp',
    letters: [
      ['S', 'Small'],
      ['P', 'Precise'],
      ['I', 'Isolated'],
      ['F', 'Fast'],
      ['F', 'Frequently run'],
    ],
    // No page of Industrial Logic names it; the earliest record we found (2026-12-15) is Keith Ray's comment of
    // 2009-11-15: he, Mike Hill and colleagues at Industrial Logic call TDD's tests microtests and want them SPIFFy.
    // Author "Industrial Logic" with that comment (Maryna, 2026-12-15).
    author: {
      name: 'Industrial Logic',
      work: 'Keith Ray’s comment on “It’s OK not to call them unit tests”',
      year: 2009,
      url: 'https://lizkeogh.com/2009/11/06/its-ok-not-to-call-them-unit-tests/',
    },
  },
];
