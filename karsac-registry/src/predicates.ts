import { existsSync, readFileSync, readdirSync } from 'fs';
import { resolve } from 'path';
import { STATE_ROOT } from './paths.js';
import { normalizeRelatedId } from './resolver.js';
import type { RelationshipMap } from './types.js';

export interface PredicateEdge {
  source: string;
  predicate: string;
  target: string;
}

export interface PredicateMap {
  triggers: PredicateEdge[];
  surfaces: PredicateEdge[];
  member_of: PredicateEdge[];
  related_to: PredicateEdge[];
}

interface ChapterPlanTrigger {
  on: 'fact' | 'beat' | 'handout';
  id: string;
  threadId: string;
  setStatus: string;
}

interface ChapterTriggersFile {
  chapterId: string;
  triggers: ChapterPlanTrigger[];
}

interface ChapterPlanThread {
  threadId: string;
  hook: string;
  cueSceneIds?: string[];
}

interface ChapterPlanFile {
  threads?: ChapterPlanThread[];
}

interface PartyCharacter {
  id: string;
  status: string;
}

interface PartyStateFile {
  characters?: PartyCharacter[];
}

function readJson<T>(path: string): T | null {
  if (!existsSync(path)) return null;
  return JSON.parse(readFileSync(path, 'utf-8')) as T;
}

function listChapterIds(): string[] {
  const chaptersDir = resolve(STATE_ROOT, 'chapters');
  if (!existsSync(chaptersDir)) return [];
  return readdirSync(chaptersDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

/**
 * Known campaign-state id variants that don't match their pcs/*.md entity id.
 * Small and human-maintained rather than fuzzy-matched: proper-noun typo
 * variants are easy to mismatch silently, and the party is a fixed, tiny set.
 */
const PARTY_ID_TO_PC_ENTITY_ID: Record<string, string> = {
  korvann: 'pcs/korvann',
  ragnfridd: 'pcs/ragnfrid',
  xyrrath: 'pcs/xyrrathh',
  rowan: 'pcs/rowan',
  thorlakk: 'pcs/paladin', // played name of the guest paladin PC (planned as Mira Varek)
};

export function buildTriggerEdges(): PredicateEdge[] {
  const edges: PredicateEdge[] = [];
  for (const chapterId of listChapterIds()) {
    const triggersFile = readJson<ChapterTriggersFile>(resolve(STATE_ROOT, 'chapters', chapterId, 'triggers.json'));
    if (!triggersFile?.triggers) continue;
    for (const trigger of triggersFile.triggers) {
      edges.push({
        source: `chapters/${chapterId}#${trigger.id}`,
        predicate: 'triggers',
        target: `threads/${trigger.threadId}`,
      });
    }
  }
  return edges;
}

export function buildSurfaceEdges(): PredicateEdge[] {
  const edges: PredicateEdge[] = [];
  for (const chapterId of listChapterIds()) {
    const planFile = readJson<ChapterPlanFile>(resolve(STATE_ROOT, 'chapters', chapterId, 'plan.json'));
    if (!planFile?.threads) continue;
    for (const thread of planFile.threads) {
      for (const sceneId of thread.cueSceneIds ?? []) {
        edges.push({
          source: `threads/${thread.threadId}`,
          predicate: 'surfaces',
          target: `chapters/${chapterId}#${sceneId}`,
        });
      }
    }
  }
  return edges;
}

export function buildMemberOfEdges(): PredicateEdge[] {
  const edges: PredicateEdge[] = [];
  const partyState = readJson<PartyStateFile>(resolve(STATE_ROOT, 'party-state.json'));
  for (const character of partyState?.characters ?? []) {
    if (character.status !== 'present') continue;
    const entityId = PARTY_ID_TO_PC_ENTITY_ID[character.id];
    if (!entityId) {
      console.warn(`  [predicates] no pcs/* mapping for party-state id "${character.id}" — skipping member_of edge`);
      continue;
    }
    edges.push({ source: entityId, predicate: 'member_of', target: 'party' });
  }
  return edges;
}

/**
 * Mechanical reshape of entity.related (as already collected into
 * relationships.json) into predicate-edge form: one edge per
 * (entity, bucket, target) triple, predicate name == the bucket's own field
 * name (npcs, places, items, ...). This carries no new semantic meaning
 * beyond what related.* already encodes — it's a lossless restatement, not a
 * new relationship vocabulary — so that Phase 3.5's reader conversions have
 * a behavior-preserving substrate to convert onto before any real semantic
 * predicates (knows/belongs_to/current_location) are designed.
 */
export function buildRelatedToEdges(relationships: RelationshipMap): PredicateEdge[] {
  const edges: PredicateEdge[] = [];
  for (const [entityId, buckets] of Object.entries(relationships)) {
    for (const [bucket, slugs] of Object.entries(buckets)) {
      for (const slug of slugs) {
        edges.push({
          source: entityId,
          predicate: bucket,
          target: normalizeRelatedId(bucket, slug),
        });
      }
    }
  }
  return edges;
}

/** entity id → bucket (predicate name) → target entity id[], grouped from related_to edges. */
export type RelatedIndex = Record<string, Record<string, string[]>>;

export function buildRelatedIndex(edges: PredicateEdge[]): RelatedIndex {
  const index: RelatedIndex = {};
  for (const edge of edges) {
    const bySource = index[edge.source] ?? (index[edge.source] = {});
    (bySource[edge.predicate] ?? (bySource[edge.predicate] = [])).push(edge.target);
  }
  return index;
}

export function buildPredicates(relationships: RelationshipMap): PredicateMap {
  return {
    triggers: buildTriggerEdges(),
    surfaces: buildSurfaceEdges(),
    member_of: buildMemberOfEdges(),
    related_to: buildRelatedToEdges(relationships),
  };
}
