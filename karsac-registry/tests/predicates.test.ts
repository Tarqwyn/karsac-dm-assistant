/**
 * RFC-0007 Phase 3 — predicate-typed edges (triggers, surfaces, member_of),
 * computed from existing chapter/party state rather than new frontmatter.
 * Purely additive: written to a new predicates.json, never touching
 * relationships.json or entity.related.
 */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mkdtempSync, mkdirSync, writeFileSync } from 'fs'
import { join, resolve } from 'path'
import { tmpdir } from 'os'

function writeJson(root: string, relativePath: string, data: unknown): void {
  const fullPath = resolve(root, relativePath)
  mkdirSync(join(fullPath, '..'), { recursive: true })
  writeFileSync(fullPath, JSON.stringify(data, null, 2), 'utf8')
}

function makeStateRoot(): string {
  return mkdtempSync(join(tmpdir(), 'karsac-state-predicates-'))
}

describe('predicate edge extraction', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('derives triggers, surfaces, and member_of edges from chapter/party state', async () => {
    const stateRoot = makeStateRoot()

    writeJson(stateRoot, 'chapters/chapter-3/triggers.json', {
      chapterId: 'chapter-3',
      triggers: [
        { on: 'beat', id: 'scene-1-subscene-2-beat-1', threadId: 'the-thinning-gradient', setStatus: 'hot' },
      ],
    })

    writeJson(stateRoot, 'chapters/chapter-3/plan.json', {
      threads: [
        { threadId: 'the-thinning-gradient', hook: '', cueSceneIds: ['scene-2', 'scene-5'] },
      ],
    })

    writeJson(stateRoot, 'party-state.json', {
      characters: [
        { id: 'korvann', status: 'present' },
        { id: 'ragnfridd', status: 'present' },
        { id: 'erwing_pc', status: 'potential' },
      ],
    })

    vi.stubEnv('KARSAC_STATE_DIR', stateRoot)

    const { buildPredicates } = await import('../src/predicates.js')
    const predicates = buildPredicates({})

    expect(predicates.triggers).toEqual([
      { source: 'chapters/chapter-3#scene-1-subscene-2-beat-1', predicate: 'triggers', target: 'threads/the-thinning-gradient' },
    ])

    expect(predicates.surfaces).toEqual([
      { source: 'threads/the-thinning-gradient', predicate: 'surfaces', target: 'chapters/chapter-3#scene-2' },
      { source: 'threads/the-thinning-gradient', predicate: 'surfaces', target: 'chapters/chapter-3#scene-5' },
    ])

    // korvann (present) maps cleanly; erwing_pc is "potential" (excluded) and
    // has no pcs/*.md counterpart regardless — both must be silently skipped,
    // not thrown as errors.
    expect(predicates.member_of).toEqual([
      { source: 'pcs/korvann', predicate: 'member_of', target: 'party' },
      { source: 'pcs/ragnfrid', predicate: 'member_of', target: 'party' },
    ])
  })

  it('derives related_to edges as a mechanical, lossless reshape of relationships.json', async () => {
    const stateRoot = makeStateRoot()
    vi.stubEnv('KARSAC_STATE_DIR', stateRoot)

    const { buildPredicates } = await import('../src/predicates.js')
    const relationships = {
      'npcs/jarl-beorn': {
        places: ['valweg'], // bare slug — needs bucket-prefix inference
        factions: ['factions/red-hand'], // already prefixed — must not double-prefix
      },
      'places/valweg': {
        places: ['valweg/council-archives'], // sub-location slug — has a slash but no known prefix
      },
    }

    const predicates = buildPredicates(relationships)

    expect(predicates.related_to).toEqual([
      { source: 'npcs/jarl-beorn', predicate: 'places', target: 'places/valweg' },
      { source: 'npcs/jarl-beorn', predicate: 'factions', target: 'factions/red-hand' },
      { source: 'places/valweg', predicate: 'places', target: 'places/valweg/council-archives' },
    ])
  })
})
