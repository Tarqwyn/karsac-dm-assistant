import { resolve } from 'path';
import { readFileSync } from 'fs';
import { CORPUS_ROOT, INDEX_DIR } from '../paths.js';
import { buildSceneIndex, writeSceneIndex } from '../player/playerScenes.js';

const out = process.argv[2] ? resolve(process.argv[2]) : resolve(INDEX_DIR, 'player');
const entities = JSON.parse(readFileSync(resolve(out, 'player-bundle.json'), 'utf-8')).entities as { id: string; title: string; aliases: string[] }[];
const idx = buildSceneIndex(resolve(CORPUS_ROOT, 'writeups'), entities);
writeSceneIndex(idx, out);
const words = idx.scenes.reduce((n, s) => n + s.text.split(/\s+/).length, 0);
console.log(`Player scenes: ${idx.scenes.length} scenes, ${words} words -> ${out}`);
console.log(`Entities with write-up citations: ${Object.keys(idx.cites ?? {}).length}`);
console.log(`sha256: ${idx.sha256}`);
