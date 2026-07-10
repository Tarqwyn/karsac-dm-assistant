/**
 * RFC-0007 Phase 3 mitigation #1: a fixture-based snapshot of
 * proposalEntityRegistry.ts's governance decision, captured against the
 * unmodified indexer. Phase 3 adds predicate-typed edges to relationships.json
 * as a purely additive change — this test pins the fields the governance
 * reader actually relies on (id, type, canonical, doNotConfuseWith, and the
 * snippet-extraction inputs) so a Phase 3 edit to parser.ts/build-index.ts
 * cannot silently perturb them.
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

function makeFixtureRoots(): { collections: string; planning: string; indexDir: string } {
  const root = mkdtempSync(join(tmpdir(), 'karsac-registry-predicate-'))
  const collections = resolve(root, 'corpus/collections')
  const planning = resolve(root, 'corpus/planning')
  const indexDir = resolve(root, '.karsac-index')
  mkdirSync(collections, { recursive: true })
  mkdirSync(planning, { recursive: true })
  mkdirSync(indexDir, { recursive: true })
  return { collections, planning, indexDir }
}

const FIXTURE_NPC = `---
id: npcs/jarl-beorn
type: npc
title: Jarl Beorn
canonical: "true"
related:
  places: [places/valweg]
  factions: [factions/house-mathr]
tags: [jarl, chieftain]
---

# Jarl Beorn

**Canon File ID:** \`npcs/jarl-beorn\`

**Do Not Confuse With:** Jarl Dugweb, Jarl Osvind

## Overview

Jarl Beorn rules the fjord-side hold of Valweg with a wary, negotiated
authority — chieftain in name, broker in practice, holding together a
coalition of housecarls who would rather be raiding than farming.

## History

Beorn inherited the hold after a contested succession that still shapes
who trusts him and who merely tolerates him. His alliance with House Mathr
was forged in that succession crisis and remains transactional rather than
warm, a debt neither side has fully forgiven the other for needing.

## Motivations

Beorn wants Valweg's independence preserved without provoking the larger
powers circling it. He will trade favors, hostages, and silence to keep
that balance, and he measures every visitor by what stability they
threaten or offer.

## Relationships

His housecarls are loyal but restless; his standing arrangement with House
Mathr provides protection at the cost of obligation. He trusts few outside
his own hold, and even those he trusts, he verifies.

## Voice and Manner

Beorn speaks plainly and rarely raises his voice, preferring long silences
to bluster — a habit that unsettles visitors expecting a chieftain to
posture. He listens more than he answers, and when he does answer, he
answers the question actually asked rather than the one performed for an
audience. Those who mistake his quiet for weakness tend to regret it once
they realize how much he has been withholding.

## Plot Hooks

Beorn's tenuous grip on Valweg means any faction wanting a foothold in the
fjord has reason to court, pressure, or destabilize him. His debt to House
Mathr is a lever any sufficiently informed party could pull, and his own
housecarls are not above being turned if the price or grievance is right.
`

describe('proposalEntityRegistry governance snapshot (Phase 3 regression guard)', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('preserves the governance-critical fields for a fixture NPC anchor', async () => {
    const fixture = makeFixtureRoots()

    writeMarkdown(fixture.collections, 'karsac-major-npcs/jarl-beorn.md', FIXTURE_NPC)

    vi.stubEnv('KARSAC_INDEX_DIR', fixture.indexDir)
    vi.stubEnv('KARSAC_COLLECTIONS_DIR', fixture.collections)
    vi.stubEnv('KARSAC_PLANNING_DIR', fixture.planning)

    const { buildIndex } = await import('../src/build-index.js')
    await buildIndex()

    const { detectCorpusAnchorForProposal } = await import('../src/proposals/proposalEntityRegistry.js')
    const anchor = detectCorpusAnchorForProposal('npc', 'Jarl Beorn')

    expect(anchor.corpusNamed).toBe(true)
    expect(anchor.entity?.id).toBe('npcs/jarl-beorn')
    expect(anchor.entity?.type).toBe('npc')
    expect(anchor.entity?.canonical).toBe('true')
    expect(anchor.entity?.doNotConfuseWith).toEqual(['Jarl Dugweb', 'Jarl Osvind'])
    expect(anchor.stubLevel).toBe(false)
    expect(anchor.exactSnippets.length).toBeGreaterThan(0)
    expect(anchor.exactSnippets.some((s) => s.includes('fjord-side hold of Valweg'))).toBe(true)
  })
})
