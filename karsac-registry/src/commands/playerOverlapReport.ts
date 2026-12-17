import { writeFileSync, mkdirSync } from 'fs';
import { dirname, resolve } from 'path';
import { COLLECTIONS_ROOT } from '../paths.js';
import { buildPlayerBundle, crossFileOverlaps } from '../player/playerBundle.js';

const bundle = buildPlayerBundle(COLLECTIONS_ROOT);
const hits = crossFileOverlaps(bundle, COLLECTIONS_ROOT);
const baseline = process.argv.includes('--write-baseline');
if (baseline) {
  const f = resolve('tests/fixtures/player-overlap-baseline.json');
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, JSON.stringify([...new Set(hits.map(h => h.id))].sort(), null, 2) + '\n');
  console.log(`baseline written: ${new Set(hits.map(h => h.id)).size} entities with KNOWN (not yet DM-reviewed) overlaps -> ${f}`);
}
const lines = ['# Player bundle cross-file overlaps', '',
  'Phrases (8+ words) in bundled player text that also occur in DM-only material elsewhere.',
  'Tier A = copied from a DM section of a player-visible file (probably a real leak).',
  'Tier B = also appears in a dm-only file (often a benign restatement of public fact).', ''];
for (const tier of ['A', 'B'] as const) {
  lines.push(`## Tier ${tier} (${hits.filter(h => h.tier === tier).length})`, '');
  for (const h of hits.filter(x => x.tier === tier)) lines.push(`- \`${h.id}\`: "${h.phrase}" <= \`${h.source}\``);
  lines.push('');
}
const out = resolve('../corpus/state/reports/player-bundle-overlaps.md');
writeFileSync(out, lines.join('\n'));
console.log(`report: ${out}  (A=${hits.filter(h => h.tier === 'A').length}, B=${hits.filter(h => h.tier === 'B').length})`);
