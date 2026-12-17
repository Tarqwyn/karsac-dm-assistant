import { resolve } from 'path';
import { COLLECTIONS_ROOT, INDEX_DIR } from '../paths.js';
import { buildPlayerBundle, writePlayerBundle } from '../player/playerBundle.js';

const out = process.argv[2] ? resolve(process.argv[2]) : resolve(INDEX_DIR, 'player');
const bundle = buildPlayerBundle(COLLECTIONS_ROOT);
writePlayerBundle(bundle, out);
const m = bundle.manifest;
console.log(`Player bundle: ${m.entityCount} entities -> ${out}`);
console.log('Excluded:', JSON.stringify(m.excluded));
console.log(`Quarantined paragraphs: ${m.quarantined.length}`);
for (const q of m.quarantined) console.log(`  ${q.id}: "${q.phrase}"`);
console.log(`sha256: ${m.contentSha256}`);
