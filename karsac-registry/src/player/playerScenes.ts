/**
 * Session write-ups as retrievable "scenes". The write-ups are handed to the players,
 * so their text is public by definition; this module is separate from the entity bundle
 * (which is filtered from DM-visible canon) and is never mixed into it.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, basename } from 'path';
import fg from 'fast-glob';
import { createHash } from 'crypto';

export interface Scene { id: string; label: string; text: string }
export interface SceneIndex { version: 1; sha256: string; scenes: Scene[]; /** entity id -> write-up slugs where it is most mentioned (computed at build time) */ cites?: Record<string, string[]> }

const MIN_WORDS = 350;
const MAX_WORDS = 650;

const wc = (s: string) => s.split(/\s+/).filter(Boolean).length;

/** "03-session-2-torweg-the-weight-of-morning" -> "Session 2 (Torweg): The Weight of Morning" */
export function labelFromSlug(slug: string): string {
  const m = slug.replace(/^\d+-/, '').match(/^session-(\d+)-([a-z-]+?)-(.+)$/);
  const title = (t: string) => t.split('-').map((w, i) => (i > 0 && ['the', 'of', 'a', 'to', 'had', 'he', 'who', 'is', 'in', 'what', 'could', 'not', 'be'].includes(w) ? w : w[0].toUpperCase() + w.slice(1))).join(' ');
  if (!m) return slug;
  const place = m[2].split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
  return `Session ${m[1]} (${place})`;
}

export function chunkWriteup(slug: string, text: string): Scene[] {
  const paras = text.split(/\n+/).map(p => p.trim()).filter(Boolean);
  const label = labelFromSlug(slug);
  const scenes: Scene[] = [];
  let cur: string[] = [];
  let words = 0;
  const flush = () => {
    if (!cur.length) return;
    const n = scenes.length + 1;
    scenes.push({ id: `${slug}#${n}`, label: `${label}, part ${n}`, text: cur.join('\n') });
    cur = []; words = 0;
  };
  for (const p of paras) {
    const w = wc(p);
    if (words >= MIN_WORDS && words + w > MAX_WORDS) flush();
    cur.push(p); words += w;
    if (words >= MAX_WORDS) flush();
  }
  if (words && scenes.length && words < MIN_WORDS / 2) {
    const last = scenes[scenes.length - 1]; last.text += '\n' + cur.join('\n'); cur = [];
  }
  flush();
  return scenes;
}

const fold = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** For each entity, the (up to 3) write-ups that mention its names most, if at least 3 times. */
export function computeCites(scenes: Scene[], entities: { id: string; title: string; aliases: string[] }[]): Record<string, string[]> {
  const bySlug = new Map<string, string>();
  for (const sc of scenes) { const sl = sc.id.split('#')[0]; bySlug.set(sl, (bySlug.get(sl) ?? '') + '\n' + fold(sc.text)); }
  const cites: Record<string, string[]> = {};
  for (const e of entities) {
    const names = [...new Set([e.title, ...e.aliases].map(n => fold(n.trim())).filter(n => n.length >= 4))];
    if (!names.length) continue;
    const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${names.map(esc).join('|')})(?![\\p{L}\\p{N}])`, 'gu');
    const counts = [...bySlug].map(([sl, text]) => [sl, (text.match(re) ?? []).length] as const).filter(([, c]) => c >= 3).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 3);
    if (counts.length) cites[e.id] = counts.map(([sl]) => sl);
  }
  return cites;
}

export function buildSceneIndex(writeupsDir: string, entities: { id: string; title: string; aliases: string[] }[] = []): SceneIndex {
  const files = fg.sync('*.txt', { cwd: writeupsDir, absolute: true }).sort();
  const scenes = files.flatMap(f => chunkWriteup(basename(f, '.txt'), readFileSync(f, 'utf-8')));
  const cites = computeCites(scenes, entities);
  const sha256 = createHash('sha256').update(JSON.stringify({ scenes, cites })).digest('hex');
  return { version: 1, sha256, scenes, cites };
}

export function writeSceneIndex(idx: SceneIndex, outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'player-scenes.json'), JSON.stringify(idx));
}

// ---------- retrieval ----------

const STOP = new Set(('the and who was are you did his her him how why not but for out our has had its can any all one two who way get got see saw say may now about above after again also been before being between both could does done during each from have here into just like many more most much must only other over said same some such than that their them then there these they this those through under until upon very were what when where which while whom will with would your tell know knows told happened happen did does any anyone anything who how why scene party session players').split(' '));

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
const stem = (t: string) => (t.length > 6 ? t.slice(0, 6) : t.replace(/s$/, ''));
const tokens = (s: string) => (norm(s).match(/[a-z]{3,}/g) ?? []).map(stem);

/** Write-up slugs an entity page cites, e.g. "Word Versions/14 - The Orders He Gave" -> a slug containing "14-" and "the-orders-he-gave". */
export function citedSlugs(content: string, scenes: Scene[]): Set<string> {
  const out = new Set<string>();
  const slugs = [...new Set(scenes.map(sc => sc.id.split('#')[0]))];
  for (const m of content.matchAll(/Word Versions\/(\d+)\s*-\s*([^\n]+)/g)) {
    const key = m[2].toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    for (const sl of slugs) if (sl.startsWith(m[1].padStart(2, '0') + '-') && key.length > 3 && sl.includes(key)) out.add(sl);
  }
  return out;
}

export interface SceneHit { scene: Scene; score: number }

/**
 * Score scenes by (a) names matched in the question (entity titles/aliases) and
 * (b) rare content words, weighted by inverse document frequency across scenes.
 * Returns [] when nothing is convincing; callers then fall back to entity pages only.
 */
export function retrieveScenes(question: string, idx: SceneIndex, names: string[], max = 2, prefer: Set<string> = new Set()): SceneHit[] {
  const scenes = idx.scenes;
  if (!scenes.length) return [];
  const docs = scenes.map(s => norm(s.text));
  const df = new Map<string, number>();
  const sets = docs.map(d => new Set(tokens(d)));
  const raw = docs;
  for (const s of sets) for (const t of s) df.set(t, (df.get(t) ?? 0) + 1);
  const qTerms = [...new Set(tokens(question))].filter(t => !STOP.has(t));
  const nameTerms = [...new Set(names.flatMap(n => tokens(n)))];
  const N = scenes.length;
  const hits: SceneHit[] = [];
  let strong = 0;
  scenes.forEach((scene, i) => {
    let score = 0, matched = 0, nameHit = 0;
    for (const t of qTerms) {
      if (!sets[i].has(t)) continue;
      const idf = Math.log(1 + N / (df.get(t) ?? 1));
      const isName = nameTerms.includes(t);
      const occ = raw[i].split(t).length - 1;
      // A named entity: favour the scenes it dominates. Other words: saturate quickly.
      score += isName ? idf * Math.min(occ, 15) * 0.15 : idf * (0.6 + 0.2 * Math.min(3, occ));
      matched++;
      if (nameTerms.includes(t)) nameHit = Math.max(nameHit, raw[i].split(t).length - 1);
    }
    if (prefer.has(scene.id.split('#')[0]) && nameHit > 0) score += 2 + Math.min(nameHit, 10) * 0.3;
    if (matched >= 2 || (prefer.has(scene.id.split('#')[0]) && nameHit >= 2) || (matched === 1 && (qTerms.length === 1 || nameHit >= 3))) { hits.push({ scene, score }); strong++; }
  });
  void strong;
  return hits.sort((a, b) => b.score - a.score || a.scene.id.localeCompare(b.scene.id)).slice(0, max);
}
