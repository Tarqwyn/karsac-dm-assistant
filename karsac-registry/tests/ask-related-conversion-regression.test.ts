/**
 * RFC-0007 Phase 3.5 — ask.ts converted from reading `entity.related` directly
 * to reading `related_to` predicate edges (predicates.json), grouped into a
 * per-entity RelatedIndex via `buildRelatedIndex`. This is the first of the
 * four reader conversions.
 *
 * This pins that loadDeepLoreContext's expansion/skip decisions and
 * loadRulesRelatedContext's rules-lookup are unchanged from what direct
 * entity.related indexing produced, using a small fixture corpus with the
 * same shapes exercised by the pre-conversion code: a bare slug needing
 * bucket-prefix inference, an already-prefixed slug, an excluded-type
 * target, a missing-entity target, and an already-prefixed rules slug.
 */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mkdtempSync, mkdirSync, writeFileSync } from 'fs'
import { join, resolve } from 'path'
import { tmpdir } from 'os'

function writeMarkdown(root: string, relativePath: string, content: string): void {
  const fullPath = resolve(root, relativePath)
  mkdirSync(join(fullPath, '..'), { recursive: true })
  writeFileSync(fullPath, content, 'utf8')
}

function makeFixtureRoots(): { collections: string; planning: string; indexDir: string; stateRoot: string } {
  const root = mkdtempSync(join(tmpdir(), 'karsac-ask-related-'))
  const collections = resolve(root, 'corpus/collections')
  const planning = resolve(root, 'corpus/planning')
  const indexDir = resolve(root, '.karsac-index')
  const stateRoot = resolve(root, 'corpus/state')
  mkdirSync(collections, { recursive: true })
  mkdirSync(planning, { recursive: true })
  mkdirSync(indexDir, { recursive: true })
  mkdirSync(stateRoot, { recursive: true })
  return { collections, planning, indexDir, stateRoot }
}

const FIXTURE_NPC = `---
id: npcs/jarl-beorn
type: npc
title: Jarl Beorn
canonical: "true"
related:
  places: [valweg]
  factions: [factions/house-mathr]
  npcs: [npcs/missing-thrall]
  mechanics: [mechanics/some-mechanic]
tags: [jarl]
---

# Jarl Beorn

Beorn rules Valweg.
`

const FIXTURE_PLACE = `---
id: places/valweg
type: place
title: Valweg
canonical: "true"
---

# Valweg

A fjord-side hold.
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

const FIXTURE_MECHANIC = `---
id: mechanics/some-mechanic
type: mechanics
title: Some Mechanic
canonical: "true"
---

# Some Mechanic

Excluded type — should only surface if named explicitly in the question.
`

const FIXTURE_RULE_A = `---
id: rules/core/grappling
type: rule
title: Grappling
canonical: "true"
related:
  rules: [rules/core/shoving]
---

# Grappling

Rules for grappling.
`

const FIXTURE_RULE_B = `---
id: rules/core/shoving
type: rule
title: Shoving
canonical: "true"
---

# Shoving

Rules for shoving.
`

describe('ask.ts related_to conversion (Phase 3.5 regression guard)', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('produces the same deep-lore expansion/skip decisions as direct entity.related indexing did', async () => {
    const fixture = makeFixtureRoots()

    writeMarkdown(fixture.collections, 'karsac-major-npcs/jarl-beorn.md', FIXTURE_NPC)
    writeMarkdown(fixture.collections, 'karsac-places/valweg.md', FIXTURE_PLACE)
    writeMarkdown(fixture.collections, 'karsac-factions/house-mathr.md', FIXTURE_FACTION)
    writeMarkdown(fixture.collections, 'karsac-mechanics/some-mechanic.md', FIXTURE_MECHANIC)

    vi.stubEnv('KARSAC_INDEX_DIR', fixture.indexDir)
    vi.stubEnv('KARSAC_COLLECTIONS_DIR', fixture.collections)
    vi.stubEnv('KARSAC_PLANNING_DIR', fixture.planning)
    vi.stubEnv('KARSAC_STATE_DIR', fixture.stateRoot)

    const { buildIndex } = await import('../src/build-index.js')
    await buildIndex()

    const { readFileSync } = await import('fs')
    const entities = JSON.parse(readFileSync(resolve(fixture.indexDir, 'entities.json'), 'utf8'))
    const aliases = JSON.parse(readFileSync(resolve(fixture.indexDir, 'aliases.json'), 'utf8'))
    const predicates = JSON.parse(readFileSync(resolve(fixture.indexDir, 'predicates.json'), 'utf8'))

    const { buildRelatedIndex } = await import('../src/predicates.js')
    const { loadDeepLoreContext } = await import('../src/ask.js')
    const relatedIndex = buildRelatedIndex(predicates.related_to)

    const jarlEntity = entities['npcs/jarl-beorn']
    const match = { entity: jarlEntity, score: 1, reasons: [] } as any

    const ctx = loadDeepLoreContext(
      [match],
      entities,
      aliases,
      fixture.collections,
      'Tell me about Jarl Beorn',
      ['places', 'factions', 'npcs', 'mechanics'],
      8,
      relatedIndex,
      false,
    )

    // places/valweg (bare slug, needed bucket-prefix inference) and
    // factions/house-mathr (already-prefixed) both resolve and expand.
    expect(ctx.expandedCanons.map((c) => c.id).sort()).toEqual(['factions/house-mathr', 'places/valweg'])

    // npcs/missing-thrall has no backing file — skipped as missing.
    expect(ctx.skipped.some((s) => s.id === 'npcs/missing-thrall' && s.reason.includes('missing entity'))).toBe(true)

    // mechanics/some-mechanic is an excluded type not named in the question — skipped.
    expect(
      ctx.skipped.some((s) => s.id === 'mechanics/some-mechanic' && s.reason.includes('excluded')),
    ).toBe(true)
  })

  it('produces the same rules-related lookup as direct entity.related indexing did', async () => {
    const fixture = makeFixtureRoots()

    writeMarkdown(fixture.collections, 'karsac-rules/grappling.md', FIXTURE_RULE_A)
    writeMarkdown(fixture.collections, 'karsac-rules/shoving.md', FIXTURE_RULE_B)

    vi.stubEnv('KARSAC_INDEX_DIR', fixture.indexDir)
    vi.stubEnv('KARSAC_COLLECTIONS_DIR', fixture.collections)
    vi.stubEnv('KARSAC_PLANNING_DIR', fixture.planning)
    vi.stubEnv('KARSAC_STATE_DIR', fixture.stateRoot)

    const { buildIndex } = await import('../src/build-index.js')
    await buildIndex()

    const { readFileSync } = await import('fs')
    const entities = JSON.parse(readFileSync(resolve(fixture.indexDir, 'entities.json'), 'utf8'))
    const predicates = JSON.parse(readFileSync(resolve(fixture.indexDir, 'predicates.json'), 'utf8'))

    const { buildRelatedIndex } = await import('../src/predicates.js')
    const { loadRulesRelatedContext } = await import('../src/ask.js')
    const relatedIndex = buildRelatedIndex(predicates.related_to)

    const grapplingEntity = entities['rules/core/grappling']
    const match = { entity: grapplingEntity, score: 1, reasons: [] } as any

    const related = loadRulesRelatedContext([match], entities, fixture.collections, relatedIndex, fixture.planning)

    expect(related.map((c) => c.id)).toEqual(['rules/core/shoving'])
  })
})
