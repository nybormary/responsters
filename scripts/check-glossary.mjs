// RSP-288: every term in docs/glossary.md has its own number (the # column), because the screenshots in Confluence and
// references like "(#12)" point at it. The "Translations" section repeats the numbers on purpose and is left out.
// Run from anywhere: npm run check-glossary   (exit code 1 on any problem). Another file: node scripts/check-glossary.mjs <file>
import { readFileSync } from 'node:fs';

const file = process.argv[2] ?? new URL('../docs/glossary.md', import.meta.url);
const terms = new Map(); // number → [{ term, line }]
let section = '';
readFileSync(file, 'utf8')
  .split('\n')
  .forEach((text, i) => {
    if (text.startsWith('## ')) section = text.slice(3).trim();
    if (section === 'Translations') return;
    const row = /^\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|/.exec(text);
    if (!row) return;
    const [, number, term] = row;
    terms.set(number, [...(terms.get(number) ?? []), { term, line: i + 1 }]);
  });

if (!terms.size) {
  console.error('✗ no numbered terms found in the glossary: has the format of its tables changed?');
  process.exit(1);
}
const repeated = [...terms].filter(([, rows]) => rows.length > 1);
if (repeated.length) {
  console.error(`✗ ${repeated.length} number(s) used by more than one term in the glossary:`);
  for (const [number, rows] of repeated)
    console.error(`  #${number}: ${rows.map((r) => `"${r.term}" (line ${r.line})`).join(', ')}`);
  console.error(`  The next free number is ${Math.max(...[...terms.keys()].map(Number)) + 1}.`);
  process.exit(1);
}
console.log(`✓ glossary: ${terms.size} terms, each with its own number`);
