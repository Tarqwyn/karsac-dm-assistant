import { describe, expect, it } from 'vitest'
import { loadPlayerStateInput, projectPlayerState } from '../src/player/playerState.js'
import { STATE_ROOT } from '../src/paths.js'
import { readFileSync } from 'fs'

describe('player state projection (canary)', () => {
  const state = projectPlayerState({
    party: { characters: [{ id: 'a', name: 'Ann', class: 'Ranger', status: 'present', dmNote: 'CANARY-dmNote', wound: 'CANARY-wound', karsac: 'CANARY-karsac', threads: [{ hot: true, text: 'CANARY-thread' }] }] },
    items: { items: [{ id: 'i', name: 'Blade', form: 'sword', owner: 'Ann', found: 'cave', dmReveal: 'CANARY-dmReveal', nextTrigger: 'CANARY-next', identity: 'CANARY-identity' }] },
    facts: [
      { id: 'f1', label: 'Known fact', revealed: true, knowledgeStatus: 'party' },
      { id: 'f2', label: 'CANARY-unrevealed', revealed: false, knowledgeStatus: 'available' },
      { id: 'f3', label: 'CANARY-dmonly', revealed: false, knowledgeStatus: 'dm-only' },
      { id: 'f4', label: 'CANARY-revealed-but-dm', revealed: true, knowledgeStatus: 'dm-only' },
    ],
    handouts: [
      { id: 'h1', label: 'Posted', desc: 'ok', posted: true, visibility: 'player-facing-when-posted' },
      { id: 'h2', label: 'CANARY-unposted', desc: 'x', posted: false, visibility: 'player-facing-when-posted' },
      { id: 'h3', label: 'CANARY-dm-handout', desc: 'x', posted: true, visibility: 'dm-only' },
    ],
  })
  const json = JSON.stringify(state)
  it('keeps only gated records', () => {
    expect(state.knownFacts.map((f) => f.id)).toEqual(['f1'])
    expect(state.postedHandouts.map((h) => h.id)).toEqual(['h1'])
  })
  it('never carries a canary or an undeclared field', () => {
    expect(json).not.toContain('CANARY')
    expect(Object.keys(state.party[0]).sort()).toEqual(['class', 'id', 'name', 'status'])
    expect(Object.keys(state.items[0]).sort()).toEqual(['form', 'found', 'id', 'name', 'owner'])
  })
  it('is deterministic', () => {
    expect(projectPlayerState({ party: {}, items: {}, facts: [], handouts: [] }).contentSha256)
      .toBe(projectPlayerState({ party: {}, items: {}, facts: [], handouts: [] }).contentSha256)
  })
})

describe('real state: player projection', () => {
  const input = loadPlayerStateInput(STATE_ROOT)
  const state = projectPlayerState(input)
  const json = JSON.stringify(state).toLowerCase()
  it('excludes every unrevealed fact and unposted handout label', () => {
    for (const f of input.facts) if (f.revealed !== true) expect(json).not.toContain(String(f.label).toLowerCase())
    for (const h of input.handouts) if (h.posted !== true) expect(json).not.toContain(String(h.label).toLowerCase())
  })
  it('excludes private/DM fields from party and items', () => {
    const party = JSON.parse(readFileSync(`${STATE_ROOT}/party-state.json`, 'utf-8'))
    for (const c of party.characters) {
      for (const k of ['wound', 'karsac', 'dmNote', 'namNote']) if (c[k]) expect(json).not.toContain(String(c[k]).toLowerCase())
      for (const t of c.threads ?? []) expect(json).not.toContain(String(t.text).toLowerCase())
    }
    expect(json).not.toContain('western records')
  })
  it('has the expected shape', () => {
    expect(state.party.length).toBeGreaterThan(0)
    expect(state.knownFacts.length).toBeGreaterThan(0)
  })
})
