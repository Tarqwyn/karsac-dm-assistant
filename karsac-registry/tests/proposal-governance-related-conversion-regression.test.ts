/**
 * RFC-0007 Phase 3.5 — proposalGovernance.ts's Named NPC boundary check converted
 * from reading `anchorEntity.related` directly to reading `predicates.json`'s
 * `related_to` edges (via `buildRelatedIndex`), matching the ask.ts and
 * corpusApi.ts conversions. This is the fourth and final reader.
 *
 * This pins that the allowlist built from an anchor entity's related buckets
 * (used to permit named NPCs/factions mentioned in a proposal without
 * triggering a "Named NPC boundary" issue) is unchanged from what direct
 * entity.related indexing produced, using a small fixture corpus with a bare
 * slug (needing bucket-prefix inference) and an already-prefixed slug.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mkdtempSync, mkdirSync, writeFileSync } from 'fs'
import { join, resolve } from 'path'
import { tmpdir } from 'os'

function writeMarkdown(root: string, relativePath: string, content: string): void {
  const fullPath = resolve(root, relativePath)
  mkdirSync(join(fullPath, '..'), { recursive: true })
  writeFileSync(fullPath, content, 'utf8')
}

const FIXTURE_ANCHOR = `---
id: npcs/jarl-beorn
type: npc
title: Jarl Beorn
canonical: "true"
related:
  npcs: [jarl-mathr]
  factions: [factions/house-mathr]
tags: [jarl]
---

# Jarl Beorn

Beorn rules Valweg.
`

const FIXTURE_NPC = `---
id: npcs/jarl-mathr
type: npc
title: Jarl Mathr
canonical: "true"
---

# Jarl Mathr

A rival jarl.
`

const FIXTURE_FACTION = `---
id: factions/house-mathr
type: faction
title: House Mathr
canonical: "true"
---

# House Mathr

A rival house.
`

const FRONTMATTER = {
  proposal_type: 'npc',
  id: 'proposals/test-boundary-conversion',
  title: 'Jarl Beorn',
  status: 'proposed',
  canonical: 'provisional',
  visibility: 'dm-only',
  source_prompt: 'Propose a new NPC: Jarl Beorn.',
  corpus_named: true,
  corpus_anchor_entity: 'npcs/jarl-beorn',
  corpus_policy_id: 'npcs/jarl-beorn',
  promote_target: 'corpus/planning/npcs',
  summary: 'Jarl Beorn',
  route_profile: 'npc-design',
  related: { factions: [], places: [], npcs: [], chapters: [], sessions: [], items: [] },
}

const BODY = `# NPC: Jarl Beorn

## Role
Council leader. Acts alongside Jarl Mathr.

## can_know
- Jarl Mathr manages every visit.

## must_not_know
- Hidden.

## Dramatic Utility
Political pressure.

## player_safe
Visible.

## dm_only
He acts against Jarl Mathr's schemes with House Mathr.
`

describe('proposalGovernance related_to conversion (Phase 3.5 regression guard)', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('builds the same named-NPC-boundary allowlist from related_to edges as direct entity.related indexing did', async () => {
    const root = mkdtempSync(join(tmpdir(), 'karsac-governance-related-'))
    const collections = resolve(root, 'corpus/collections')
    const planning = resolve(root, 'corpus/planning')
    const indexDir = resolve(root, '.karsac-index')
    const stateRoot = resolve(root, 'corpus/state')
    mkdirSync(collections, { recursive: true })
    mkdirSync(planning, { recursive: true })
    mkdirSync(indexDir, { recursive: true })
    mkdirSync(stateRoot, { recursive: true })

    writeMarkdown(collections, 'karsac-major-npcs/jarl-beorn.md', FIXTURE_ANCHOR)
    writeMarkdown(collections, 'karsac-minor-npcs/jarl-mathr.md', FIXTURE_NPC)
    writeMarkdown(collections, 'karsac-factions/house-mathr.md', FIXTURE_FACTION)

    vi.stubEnv('KARSAC_INDEX_DIR', indexDir)
    vi.stubEnv('KARSAC_COLLECTIONS_DIR', collections)
    vi.stubEnv('KARSAC_PLANNING_DIR', planning)
    vi.stubEnv('KARSAC_STATE_DIR', stateRoot)

    const { buildIndex } = await import('../src/build-index.js')
    await buildIndex()

    const { validateProposalGovernance } = await import('../src/proposals/proposalGovernance.js')

    const result = validateProposalGovernance(FRONTMATTER, BODY, 'npc')

    // Jarl Mathr (bare slug in related.npcs, needed bucket-prefix inference)
    // and House Mathr (already-prefixed) are both in the anchor's allowlist —
    // neither should trigger a Named NPC boundary conflict.
    const boundaryIssues = result.issues.filter((i) => i.includes('Named NPC boundary') && i.includes('Mathr'))
    expect(boundaryIssues).toHaveLength(0)
  })
})
