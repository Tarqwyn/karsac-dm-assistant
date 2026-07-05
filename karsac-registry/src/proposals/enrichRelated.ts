import { existsSync, readFileSync } from 'fs'
import { resolve } from 'path'
import { INDEX_DIR } from '../paths.js'
import type { ProposalFrontmatter } from './proposalTypes.js'

type RelatedKey = keyof ProposalFrontmatter['related']

// Maps corpus entity type → proposal related key
const ENTITY_TYPE_TO_RELATED_KEY: Record<string, RelatedKey> = {
  npc: 'npcs',
  pc: 'npcs',
  place: 'places',
  item: 'items',
  faction: 'factions',
  adversary: 'adversaries',
  event: 'events',
}

interface AliasMatch {
  entityId: string
  relatedKey: RelatedKey
}

interface AliasEntry {
  alias: string
  matches: AliasMatch[]
}

let _aliasEntries: AliasEntry[] | null = null

function loadAliasEntries(): AliasEntry[] {
  if (_aliasEntries) return _aliasEntries

  const aliasPath = resolve(INDEX_DIR, 'aliases.json')
  const entityPath = resolve(INDEX_DIR, 'entities.json')
  if (!existsSync(aliasPath) || !existsSync(entityPath)) return []

  const aliasMap = JSON.parse(readFileSync(aliasPath, { encoding: 'utf-8' })) as Record<string, string[]>
  const entityMap = JSON.parse(readFileSync(entityPath, { encoding: 'utf-8' })) as Record<string, { type: string }>

  const entries: AliasEntry[] = []

  for (const [alias, entityIds] of Object.entries(aliasMap)) {
    // Skip: too short, hyphenated slugs, or slash-style IDs
    if (alias.length < 5) continue
    if (alias.includes('/')) continue
    if (alias.includes('-')) continue

    // Filter to only the first non-entity-card entity per id
    const resolved = entityIds
      .filter((id) => !id.startsWith('entity-cards/'))
      .map((id) => {
        const entity = entityMap[id]
        if (!entity) return null
        const relatedKey = ENTITY_TYPE_TO_RELATED_KEY[entity.type]
        if (!relatedKey) return null
        return { entityId: id, relatedKey }
      })
      .filter((m): m is AliasMatch => m !== null)

    if (resolved.length === 0) continue
    // Skip highly ambiguous aliases that map to many different entities
    if (resolved.length > 2) continue

    entries.push({ alias: alias.toLowerCase(), matches: resolved })
  }

  // Sort longest first so longer phrases match before substrings
  entries.sort((a, b) => b.alias.length - a.alias.length)

  _aliasEntries = entries
  return entries
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function enrichRelated(
  bodyText: string,
  existingRelated: ProposalFrontmatter['related'],
): ProposalFrontmatter['related'] {
  const entries = loadAliasEntries()
  const lowerBody = bodyText.toLowerCase()

  const additions: Partial<Record<RelatedKey, Set<string>>> = {}

  for (const entry of entries) {
    const pattern = new RegExp(`(?<![a-z0-9])${escapeRegex(entry.alias)}(?![a-z0-9])`, 'i')
    if (!pattern.test(lowerBody)) continue

    for (const { entityId, relatedKey } of entry.matches) {
      const existing = existingRelated[relatedKey]
      if (Array.isArray(existing) && existing.includes(entityId)) continue
      if (!additions[relatedKey]) additions[relatedKey] = new Set()
      additions[relatedKey]!.add(entityId)
    }
  }

  if (Object.keys(additions).length === 0) return existingRelated

  const result = { ...existingRelated }
  for (const [key, ids] of Object.entries(additions) as [RelatedKey, Set<string>][]) {
    const existing = result[key]
    result[key] = [...(Array.isArray(existing) ? existing : []), ...Array.from(ids)] as string[]
  }
  return result
}

export function enrichmentAdditions(
  bodyText: string,
  existingRelated: ProposalFrontmatter['related'],
): Partial<Record<RelatedKey, string[]>> {
  const entries = loadAliasEntries()
  const lowerBody = bodyText.toLowerCase()
  const additions: Partial<Record<RelatedKey, Set<string>>> = {}

  for (const entry of entries) {
    const pattern = new RegExp(`(?<![a-z0-9])${escapeRegex(entry.alias)}(?![a-z0-9])`, 'i')
    if (!pattern.test(lowerBody)) continue

    for (const { entityId, relatedKey } of entry.matches) {
      const existing = existingRelated[relatedKey]
      if (Array.isArray(existing) && existing.includes(entityId)) continue
      if (!additions[relatedKey]) additions[relatedKey] = new Set()
      additions[relatedKey]!.add(entityId)
    }
  }

  return Object.fromEntries(
    Object.entries(additions).map(([k, v]) => [k, Array.from(v as Set<string>)])
  ) as Partial<Record<RelatedKey, string[]>>
}

/** Clear the cached alias entries — call after re-indexing. */
export function clearEnrichmentCache(): void {
  _aliasEntries = null
}
