/**
 * Player bundle: the ONLY corpus view the player runtime may read.
 *
 * Deny-by-default. An entity enters the bundle only if all of these hold:
 *   - it lives under the collections root (never planning/adversary/state)
 *   - its visibility is player-safe, player-facing or dm-and-player
 *   - it is not an entity card (cards are a routing layer, not lore)
 * Content is filtered when the bundle is BUILT, not when it is read:
 *   - frontmatter is dropped (summaries routinely state reveals)
 *   - HTML comments are dropped
 *   - the preamble between the H1 and the first "##" is dropped
 *     (Canon File ID / Retrieval Summary / blockquote summary)
 *   - DM sections are dropped (same rules as the runtime filter)
 *   - any remaining paragraph that repeats an 8+ word phrase from the same
 *     file's DM text is quarantined, and recorded in the manifest
 *   - aliases are kept only if they occur in the surviving public text
 */
import { createHash } from 'crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import fg from 'fast-glob';
import matter from 'gray-matter';
import { extractDmText, filterPlayerContent, firstSharedPhrase, shingleSet } from './playerFilter.js';

export const PLAYER_VISIBILITIES = new Set(['player-safe', 'player-facing', 'dm-and-player']);

export interface PlayerEntity {
  id: string;
  type: string;
  title: string;
  aliases: string[];
  content: string;
}

export interface PlayerManifest {
  generatedAt: string;
  entityCount: number;
  contentSha256: string;
  excluded: Record<string, number>;
  quarantined: Array<{ id: string; phrase: string }>;
}

export interface PlayerBundle {
  manifest: PlayerManifest;
  entities: PlayerEntity[];
}

function extractH1(body: string): string | null {
  const m = body.match(/^#\s+(.+?)\s*$/m);
  return m ? m[1].trim() : null;
}

/** Drop everything between the H1 and the first "##" heading, and HTML comments. */
function stripPreambleAndComments(body: string): string {
  const noComments = body.replace(/<!--[\s\S]*?-->/g, '');
  const lines = noComments.split('\n');
  const h1 = lines.findIndex(l => /^#\s+\S/.test(l));
  const h2 = lines.findIndex(l => /^##\s+\S/.test(l));
  if (h2 === -1) {
    // No sections at all: keep prose but drop metadata-style lines.
    return lines
      .filter(l => !/^\*\*(Canon File ID|Retrieval Summary):\*\*/.test(l) && !/^>\s/.test(l))
      .join('\n');
  }
  const head = h1 !== -1 && h1 < h2 ? [lines[h1], ''] : [];
  return [...head, ...lines.slice(h2)].join('\n');
}

const TITLE_STOP = new Set(['the', 'a', 'an', 'of', 'house', 'lord', 'lady', 'king', 'queen', 'captain', 'mount', 'isle', 'old', 'new', 'saint', 'sir', 'jarl', 'high', 'grand', 'elder', 'master', 'brother', 'sister', 'prince', 'princess', 'dame']);

/**
 * Lookup names for an entity. Deliberately NOT the registry's tag-derived
 * aliases: tags can encode secrets. Title, title without "The", the first word
 * of a multi-word title, and explicit frontmatter aliases.
 */
export function deriveAliases(title: string, fmAliases: string[]): string[] {
  const out = new Set<string>();
  const add = (s: string, min = 4) => { const t = s.trim(); if (t.length >= min) out.add(t); };
  add(title);
  const words = title.split(/\s+/);
  // "The Maw" -> "Maw": three letters is enough when the only thing dropped is the article.
  if (words[0]?.toLowerCase() === 'the' && words.length > 1) add(words.slice(1).join(' '), 3);
  if (words.length > 1 && !TITLE_STOP.has(words[0].toLowerCase())) add(words[0]);
  for (const a of fmAliases) add(a);
  return [...out];
}

/**
 * People are asked about by their last name ("Dugweb", "Duvash", "Mathr") as often
 * as by their full title. Add the final word of a person's title as an alias, but
 * only when it is unique among people (a shared house name like "Vane" would pull
 * arbitrary relatives) and only when it appears in the entity's own public text.
 */
export function addSurnameAliases(entities: PlayerEntity[]): void {
  const people = entities.filter(e => e.type === 'npc' || e.type === 'pc');
  const lastOf = (e: PlayerEntity): string | null => {
    const words = e.title.replace(/\(.*?\)/g, '').trim().split(/\s+/);
    let stripped = false;
    while (words.length > 1 && TITLE_STOP.has(words[0].toLowerCase())) { words.shift(); stripped = true; }
    if (words.length < (stripped ? 1 : 2)) return null;
    const w = words[words.length - 1];
    return w.length >= 4 && /^\p{Lu}/u.test(w) ? w : null;
  };
  const counts = new Map<string, number>();
  for (const e of people) { const w = lastOf(e); if (w) counts.set(w.toLowerCase(), (counts.get(w.toLowerCase()) ?? 0) + 1); }
  const taken = new Set(entities.flatMap(e => e.aliases.map(a => a.toLowerCase())));
  for (const e of people) {
    const w = lastOf(e);
    if (!w || counts.get(w.toLowerCase()) !== 1 || taken.has(w.toLowerCase())) continue;
    if (!(e.title + '\n' + e.content).toLowerCase().includes(w.toLowerCase())) continue;
    e.aliases.push(w);
  }
}

export function buildPlayerBundle(collectionsRoot: string): PlayerBundle {
  const files = fg.sync('**/*.md', { cwd: collectionsRoot, absolute: true, dot: false }).sort();
  const entities: PlayerEntity[] = [];
  const excluded: Record<string, number> = {};
  const quarantined: Array<{ id: string; phrase: string }> = [];
  const skip = (why: string) => { excluded[why] = (excluded[why] ?? 0) + 1; };

  for (const file of files) {
    const raw = readFileSync(file, 'utf-8').replace(/^(\s*<!--[\s\S]*?-->\s*)+/, '');
    const { data: fm, content: body } = matter(raw);
    if (!fm.id) { skip('no-frontmatter-id'); continue; }
    const id = String(fm.id);
    if (fm.type === 'entity-card' || id.startsWith('entity-cards/')) { skip('entity-card'); continue; }
    const vis = String(fm.visibility ?? '').toLowerCase();
    if (!PLAYER_VISIBILITIES.has(vis)) { skip(vis ? `visibility:${vis}` : 'visibility:missing'); continue; }

    const dmShingles = shingleSet(extractDmText(body));
    const filtered = filterPlayerContent(stripPreambleAndComments(body));

    // Quarantine paragraphs that repeat the file's own DM text.
    const kept: string[] = [];
    for (const para of filtered.split(/\n{2,}/)) {
      const hit = dmShingles.size ? firstSharedPhrase(para, dmShingles) : null;
      if (hit) quarantined.push({ id, phrase: hit });
      else kept.push(para);
    }
    const content = kept.join('\n\n').trim();
    const title = extractH1(content) ?? extractH1(body) ?? id;
    const haystack = (title + '\n' + content).toLowerCase();
    const aliases = deriveAliases(title, Array.isArray(fm.aliases) ? fm.aliases.map(String) : [])
      .filter(a => haystack.includes(a.toLowerCase()));
    entities.push({ id, type: String(fm.type ?? ''), title, aliases, content });
  }

  addSurnameAliases(entities);

  const contentSha256 = createHash('sha256').update(JSON.stringify(entities)).digest('hex');
  return {
    manifest: { generatedAt: new Date().toISOString(), entityCount: entities.length, contentSha256, excluded, quarantined },
    entities,
  };
}

export function writePlayerBundle(bundle: PlayerBundle, dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'player-bundle.json'), JSON.stringify(bundle));
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify(bundle.manifest, null, 2));
}

export function loadPlayerBundle(dir: string): PlayerBundle {
  return JSON.parse(readFileSync(join(dir, 'player-bundle.json'), 'utf-8')) as PlayerBundle;
}

export interface Overlap {
  id: string;
  phrase: string;
  source: string;
  /** A = phrase comes from a DM section of a player-visible file (likely real); B = from a dm-only file (often benign restatement). */
  tier: 'A' | 'B';
}

/**
 * Cross-file overlap: 8+ word phrases in bundled public text that also appear
 * in DM-only material elsewhere. Same-file overlap is already quarantined at
 * build time; this finds secrets restated in a different public file.
 */
export function crossFileOverlaps(bundle: PlayerBundle, collectionsRoot: string): Overlap[] {
  const dm = new Map<string, { source: string; tier: 'A' | 'B' }>();
  for (const file of fg.sync('**/*.md', { cwd: collectionsRoot, absolute: true }).sort()) {
    const raw = readFileSync(file, 'utf-8').replace(/^(\s*<!--[\s\S]*?-->\s*)+/, '');
    const { data, content } = matter(raw);
    if (!data.id) continue;
    const vis = String(data.visibility ?? '').toLowerCase();
    const isDmFile = !PLAYER_VISIBILITIES.has(vis);
    const text = isDmFile ? content : extractDmText(content);
    for (const s of shingleSet(text)) {
      const prev = dm.get(s);
      const tier = isDmFile ? 'B' : 'A';
      if (!prev || (prev.tier === 'B' && tier === 'A')) dm.set(s, { source: String(data.id), tier });
    }
  }
  const set = new Set(dm.keys());
  const out: Overlap[] = [];
  for (const e of bundle.entities) {
    const phrase = firstSharedPhrase(e.content, set);
    if (phrase) out.push({ id: e.id, phrase, ...dm.get(phrase)! });
  }
  return out;
}
