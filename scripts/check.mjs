// Checks the writer files before every build: node scripts/check.mjs
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { buildAtlas } from '../src/data/atlas.js';
import { ERAS } from '../src/data/eras.js';
import { LANGUAGES } from '../src/data/languages.js';

const dir = join(dirname(fileURLToPath(import.meta.url)), '../src/data/writers');
const files = {};
for (const f of readdirSync(dir)) if (f.endsWith('.txt')) files[f.replace('.txt', '')] = readFileSync(join(dir, f), 'utf8');

const atlas = buildAtlas(files);
const pad = (s, n) => String(s).padEnd(n);
console.log(`\nAtlas: ${atlas.writers.length} writers\n`);
console.log('By era:      ' + ERAS.map((e) => `${e.name} ${atlas.byEra[e.id].length}`).join(' · '));
console.log('By language: ' + LANGUAGES.map((l) => `${l.name} ${atlas.byLang[l.id].length}`).join(' · '));
if (process.argv.includes('--list')) for (const w of atlas.writers) console.log(pad(w.id, 22), pad(w.years, 26), pad(w.era, 14), w.lang);

if (atlas.problems.length) {
  console.error(`\n${atlas.problems.length} problem(s) found:\n` + atlas.problems.map((p) => '  - ' + p).join('\n') + '\n');
  process.exit(1);
}
console.log('\nNo problems found.\n');
