/**
 * Player state projection (Phase 3).
 *
 * Deny-by-default: the output is built by COPYING NAMED FIELDS from state
 * records that pass an explicit gate. Nothing is spread or passed through, so a
 * new DM-only field added to a state file can never reach players.
 *
 * Deliberately excluded (shared party view):
 *  - unrevealed facts, unposted handouts, beats, world threads, NPC state
 *  - per-character notes, threads and unresolved questions: some are private
 *    to one player (e.g. an unshared find), so they cannot go in a shared view
 *  - item powers/next-state/dmReveal fields
 */
import { createHash } from 'crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'fs';
import { join, resolve } from 'path';

export type PlayerStateInput = {
  party: { characters?: Array<Record<string, unknown>> };
  items: { items?: Array<Record<string, unknown>> };
  facts: Array<Record<string, unknown>>;
  handouts: Array<Record<string, unknown>>;
};

export type PlayerState = {
  id: 'player-state';
  campaign: string;
  scope: 'party';
  party: Array<{ id: string; name: string; class: string; status: string }>;
  items: Array<{ id: string; name: string; form: string; owner: string; found: string }>;
  knownFacts: Array<{ id: string; label: string }>;
  postedHandouts: Array<{ id: string; label: string; desc: string }>;
  contentSha256: string;
};

const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const PARTY_KNOWN = new Set(['party', 'revealed']);

export function projectPlayerState(input: PlayerStateInput, campaign = 'karsac'): PlayerState {
  const party = (input.party.characters ?? [])
    .filter((c) => str(c.id) && str(c.name))
    .map((c) => ({ id: str(c.id), name: str(c.name), class: str(c.class), status: str(c.status) }));

  const items = (input.items.items ?? [])
    .filter((i) => str(i.id) && str(i.name))
    .map((i) => ({ id: str(i.id), name: str(i.name), form: str(i.form), owner: str(i.owner), found: str(i.found) }));

  const knownFacts = input.facts
    .filter((f) => f.revealed === true && PARTY_KNOWN.has(str(f.knowledgeStatus)) && str(f.id) && str(f.label))
    .map((f) => ({ id: str(f.id), label: str(f.label) }));

  const postedHandouts = input.handouts
    .filter((h) => h.posted === true && str(h.visibility) === 'player-facing-when-posted' && str(h.id) && str(h.label))
    .map((h) => ({ id: str(h.id), label: str(h.label), desc: str(h.desc) }));

  const body = { party, items, knownFacts, postedHandouts };
  const contentSha256 = createHash('sha256').update(JSON.stringify(body)).digest('hex');
  return { id: 'player-state', campaign, scope: 'party', ...body, contentSha256 };
}

function readJson(p: string): any {
  return JSON.parse(readFileSync(p, 'utf-8'));
}

export function loadPlayerStateInput(stateRoot: string): PlayerStateInput {
  const facts: Array<Record<string, unknown>> = [];
  const handouts: Array<Record<string, unknown>> = [];
  const chapters = join(stateRoot, 'chapters');
  if (existsSync(chapters)) {
    for (const ch of readdirSync(chapters).sort()) {
      const f = join(chapters, ch, 'facts.json');
      const h = join(chapters, ch, 'handouts.json');
      if (existsSync(f)) facts.push(...(readJson(f).facts ?? []));
      if (existsSync(h)) handouts.push(...(readJson(h).handouts ?? []));
    }
  }
  return {
    party: existsSync(join(stateRoot, 'party-state.json')) ? readJson(join(stateRoot, 'party-state.json')) : {},
    items: existsSync(join(stateRoot, 'items-state.json')) ? readJson(join(stateRoot, 'items-state.json')) : {},
    facts,
    handouts,
  };
}

export function writePlayerState(state: PlayerState, outDir: string): string {
  mkdirSync(outDir, { recursive: true });
  const p = resolve(outDir, 'player-state.json');
  writeFileSync(p, JSON.stringify(state, null, 2) + '\n');
  return p;
}
