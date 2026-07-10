/**
 * RFC-0007 Phase 3.5 — corpusApi.ts's GET-side entity summary converted from
 * reading `entity.related` directly to reading `predicates.json`'s
 * `related_to` edges (via `buildRelatedIndex`), matching the ask.ts
 * conversion. The PATCH endpoint deliberately keeps writing straight to
 * frontmatter's `related:` field — that field is the authored source
 * `related_to` is derived from, so it cannot itself be converted.
 *
 * This pins that the summarized `related` bucket → id[] shape returned by
 * GET /v1/corpus/entities/:id and the list endpoint is unchanged from what
 * direct entity.related indexing produced, including bare-slug prefix
 * inference and already-prefixed slugs.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { mkdtempSync, mkdirSync, writeFileSync } from 'fs'
import { resolve, join } from 'path'
import { tmpdir } from 'os'

const authHeaders = {
  Authorization: 'Bearer local-karsac-dev-key',
}

const FIXTURE_NPC = `---
id: npcs/jarl-beorn
type: npc
title: Jarl Beorn
canonical: "true"
related:
  places: [valweg]
  factions: [factions/house-mathr]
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

describe('corpusApi related_to conversion (Phase 3.5 regression guard)', () => {
  let root = ''
  let server: import('http').Server | undefined
  let baseUrl = ''

  beforeAll(async () => {
    root = mkdtempSync(join(tmpdir(), 'karsac-corpus-api-related-'))
    process.env.KARSAC_COLLECTIONS_DIR = resolve(root, 'corpus/collections')
    process.env.KARSAC_PLANNING_DIR = resolve(root, 'corpus/planning')
    process.env.KARSAC_INDEX_DIR = resolve(root, '.karsac-index')
    process.env.KARSAC_STATE_DIR = resolve(root, 'corpus/state')

    mkdirSync(resolve(root, 'corpus/collections/karsac-major-npcs'), { recursive: true })
    mkdirSync(resolve(root, 'corpus/collections/karsac-places'), { recursive: true })
    mkdirSync(resolve(root, 'corpus/collections/karsac-factions'), { recursive: true })
    mkdirSync(resolve(root, 'corpus/planning'), { recursive: true })
    mkdirSync(resolve(root, 'corpus/state'), { recursive: true })

    writeFileSync(resolve(root, 'corpus/collections/karsac-major-npcs/jarl-beorn.md'), FIXTURE_NPC, 'utf-8')
    writeFileSync(resolve(root, 'corpus/collections/karsac-places/valweg.md'), FIXTURE_PLACE, 'utf-8')
    writeFileSync(resolve(root, 'corpus/collections/karsac-factions/house-mathr.md'), FIXTURE_FACTION, 'utf-8')

    const { buildIndex } = await import('../src/build-index.js')
    await buildIndex()

    const mod = await import('../src/gateway/server.js')
    server = mod.createGatewayServer()
    await new Promise<void>((resolveListen) => {
      server!.listen(0, '127.0.0.1', () => {
        const address = server!.address()
        if (!address || typeof address === 'string') throw new Error('No address bound for corpus api test server.')
        baseUrl = `http://127.0.0.1:${address.port}`
        resolveListen()
      })
    })
  })

  afterAll(() => {
    server?.close()
  })

  it('resolves bare and already-prefixed related slugs to full entity ids on the single-entity GET', async () => {
    const res = await fetch(`${baseUrl}/api/v1/corpus/entities/npcs%2Fjarl-beorn`, { headers: authHeaders })
    expect(res.status).toBe(200)
    const body = await res.json() as { entity: { related: Record<string, string[]> } }

    expect(body.entity.related).toEqual({
      places: ['places/valweg'],
      factions: ['factions/house-mathr'],
    })
  })

  it('resolves the same related shape on the list endpoint', async () => {
    const res = await fetch(`${baseUrl}/api/v1/corpus/entities?query=Jarl Beorn`, { headers: authHeaders })
    expect(res.status).toBe(200)
    const body = await res.json() as { entities: { id: string; related: Record<string, string[]> }[] }

    const jarl = body.entities.find((e) => e.id === 'npcs/jarl-beorn')
    expect(jarl?.related).toEqual({
      places: ['places/valweg'],
      factions: ['factions/house-mathr'],
    })
  })
})
