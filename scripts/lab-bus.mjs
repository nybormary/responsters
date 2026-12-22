// "The bus that never was" (RSP-251): the pictures of Lab › Test algebra. Our own drawing of a journey planner's route
// screen and of the bus stop beside it (not a screenshot: no third-party interface or brand). Four test levels are
// marked on them as unknowns A–D; the reader solves which is which. Each level has its own line style, so the levels
// are told apart without colour (Maryna, 2026-12-14); the colour comes only with the right answer (class "on").
// Place names, 115, RE and the times are the same in every language; the words come from lab.bus.art.

/** The unknowns in Maryna's order, with the level each one stands for. */
export const BUS_LEVELS = [
  { letter: 'A', level: 'system' },
  { letter: 'B', level: 'acceptance' },
  { letter: 'C', level: 'unit' },
  { letter: 'D', level: 'integration' },
];

/** Round 2 "Shall we debug?" (RSP-274): the same trip with one new bug each, and the level that finds it. No letters
 * (they belong to round 1): each case has a short name (lab.bus.debug.<id>). */
export const BUS_DEBUG = [
  { id: 'walk', level: 'unit' },
  { id: 'tz', level: 'integration' },
  { id: 'label', level: 'system' },
  { id: 'live', level: 'acceptance' },
];

/** The line style of each letter: long dashes, dash-dot, fine dots, a thick solid line. */
export const BUS_LINES = {
  A: 'stroke-width="3" stroke-dasharray="16 7"',
  B: 'stroke-width="3" stroke-dasharray="14 6 0.1 6" stroke-linecap="round"',
  C: 'stroke-width="3.5" stroke-dasharray="0.1 6" stroke-linecap="round"',
  D: 'stroke-width="5"',
};

/** A letter's badge in the picture. */
const badge = (letter, x, y) =>
  `<circle class="bus-badge-dot" cx="${x}" cy="${y}" r="14" /><text class="bus-badge-letter" x="${x}" y="${y}">${letter}</text>`;

/** A letter's group: its marks drawn in its line style, then its badge. */
const level = (letter, marks, x, y) =>
  `<g class="bus-mark" data-letter="${letter}" data-testid="bus-mark-${letter}">${marks
    .map((m) => m.replace('/>', ` ${BUS_LINES[letter]} />`))
    .join('')}${badge(letter, x, y)}</g>`;

/** The route screen: train RE to Høje Taastrup 12:25, a 5-minute walk, bus 115 at 12:28, 27 minutes, arrival 12:35. */
export function busScreenSvg(a, esc) {
  return `<svg class="bus-art bus-screen" viewBox="0 0 316 440" width="316" height="440" role="img" aria-label="${esc(a.screenAlt)}" data-testid="bus-screen">
          <rect class="bus-phone" x="14" y="14" width="236" height="412" rx="24" />
          <text class="bus-t bus-b" x="30" y="50">RE › 115</text>
          <line class="bus-rule" x1="28" y1="64" x2="236" y2="64" />
          <rect class="bus-train" x="30" y="80" width="8" height="48" rx="4" />
          <text class="bus-t bus-m" x="48" y="96">${esc(a.train)}</text>
          <text class="bus-t bus-b bus-l" x="48" y="120">Høje Taastrup</text>
          <text class="bus-t bus-l" x="236" y="120" text-anchor="end">12:25</text>
          <circle class="bus-dot" cx="34" cy="146" r="3" /><circle class="bus-dot" cx="34" cy="158" r="3" /><circle class="bus-dot" cx="34" cy="170" r="3" />
          <text class="bus-t bus-l" x="48" y="166">5 ${esc(a.min)}</text>
          <text class="bus-t" x="100" y="166">${esc(a.walk)}</text>
          <rect class="bus-busline" x="30" y="192" width="8" height="96" rx="4" />
          <rect class="bus-number" x="48" y="194" width="46" height="26" rx="6" />
          <text class="bus-t bus-b" x="71" y="213" text-anchor="middle">115</text>
          <text class="bus-t" x="48" y="246">Høje Taastrup St.</text>
          <text class="bus-t bus-l" x="236" y="246" text-anchor="end">12:28</text>
          <text class="bus-t bus-m" x="48" y="272">${esc(a.scheduled)}</text>
          <text class="bus-t bus-m" x="48" y="298">${esc(a.also)}</text>
          <line class="bus-rule" x1="28" y1="340" x2="236" y2="340" />
          <text class="bus-t bus-big" x="30" y="392">27 ${esc(a.min)}</text>
          <text class="bus-t bus-m" x="236" y="392" text-anchor="end">${esc(a.arrival)}</text>
          ${level('C', ['<ellipse cx="213" cy="114" rx="28" ry="17" />', '<ellipse cx="68" cy="160" rx="28" ry="16" />', '<ellipse cx="213" cy="240" rx="28" ry="17" />'], 222, 177)}
          ${level('D', ['<path d="M262 114 h16 v126 h-16" />'], 296, 177)}
          ${level('A', ['<rect x="6" y="6" width="252" height="428" rx="30" />'], 16, 16)}
        </svg>`;
}

/** The bus stop: a person waits under the 115 sign; the real bus comes at 12:44. */
export function busStopSvg(a, esc) {
  return `<svg class="bus-art bus-stop" viewBox="0 0 240 300" width="240" height="300" role="img" aria-label="${esc(a.stopAlt)}" data-testid="bus-stop">
          <line class="bus-pole" x1="60" y1="70" x2="60" y2="270" />
          <rect class="bus-number bus-sign" x="30" y="30" width="60" height="40" rx="6" />
          <text class="bus-t bus-b" x="60" y="57" text-anchor="middle">115</text>
          <rect class="bus-clock" x="110" y="60" width="100" height="44" rx="10" />
          <text class="bus-late" x="160" y="91" text-anchor="middle">12:44</text>
          <circle class="bus-person" cx="160" cy="150" r="16" />
          <path class="bus-person" d="M160 166 v56 M160 184 l-20 22 M160 184 l20 -10 M160 222 l-16 40 M160 222 l16 40" />
          <line class="bus-rule" x1="20" y1="272" x2="220" y2="272" />
          ${level('B', ['<rect x="6" y="6" width="228" height="288" rx="20" />'], 16, 16)}
        </svg>`;
}

/**
 * One icon per level, drawn from the picture itself, so a level never depends on its colour alone (Maryna,
 * 2026-12-17): unit = one brick, integration = two bricks joined, system = a house of bricks, acceptance = the
 * person from the stop. Generic bricks, our own drawing. No digits (Copenhagen fare zones are numbered). Decoration: the level's name always stands beside it.
 */
const ICONS = {
  unit: '<rect x="1.5" y="9" width="17" height="8.5" rx="1" /><rect x="3" y="6.5" width="3.5" height="2.5" rx="0.6" /><rect x="8.25" y="6.5" width="3.5" height="2.5" rx="0.6" /><rect x="13.5" y="6.5" width="3.5" height="2.5" rx="0.6" />',
  integration:
    '<rect x="1" y="13" width="12" height="5.5" rx="1" /><rect x="7" y="7" width="12" height="5.5" rx="1" /><rect x="2.5" y="11" width="3" height="2" rx="0.5" /><rect x="9" y="5" width="3" height="2" rx="0.5" /><rect x="14" y="5" width="3" height="2" rx="0.5" />',
  system:
    '<path d="M2 10.5 10 3.5l8 7" /><rect x="4" y="10" width="12" height="8.5" rx="1" /><rect x="8.5" y="13" width="3" height="5.5" />',
  acceptance:
    '<circle cx="10" cy="4" r="3" /><path d="M10 7v6.5M10 9l-5 3M10 9l5 -2.5M10 13.5l-3.5 5.5M10 13.5l3.5 5.5" />',
};
// Each icon's box is cut to its drawing (stroke included), so the space to the text is the same for every level
// (Maryna, 2026-12-18: the person had more air on its side than the brick). [x, width] of the 20-high viewBox.
const ICON_BOX = { unit: [0.5, 19], integration: [0, 20], system: [1, 18], acceptance: [4.5, 11] };
/** The ISTQB Foundation Level syllabus (v4.0.1, official PDF); test levels are section 2.2.1. */
export const ISTQB_SYLLABUS = 'https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf';

export const busLevelIcon = (level) => {
  const [x, w] = ICON_BOX[level];
  return `<svg class="bus-icon" aria-hidden="true" width="${w}" height="20" viewBox="${x} 0 ${w} 20" data-icon="${level}">${ICONS[level]}</svg>`;
};

/** The line sample of a letter, beside its question (decoration: the letter says it). */
export const busLineSample = (letter) =>
  `<svg class="bus-line" aria-hidden="true" width="64" height="12" viewBox="0 0 64 12"><line x1="3" y1="6" x2="61" y2="6" ${BUS_LINES[letter]} /></svg>`;

/** The link card's picture: the stop sign and the late clock. Decorative. */
export const BUS_TEASER = `<svg class="lab-teaser bus-teaser" aria-hidden="true" width="190" height="76" viewBox="0 0 190 76">
              <line class="bus-pole" x1="40" y1="44" x2="40" y2="74" />
              <rect class="bus-number bus-sign" x="12" y="8" width="56" height="36" rx="6" />
              <text class="bus-t bus-b" x="40" y="32" text-anchor="middle">115</text>
              <rect class="bus-clock" x="86" y="18" width="96" height="42" rx="10" />
              <text class="bus-late" x="134" y="48" text-anchor="middle">12:44</text>
            </svg>`;
