import { existsSync, readdirSync, readFileSync } from 'fs'
import { join, resolve } from 'path'
import type { ProposalFrontmatter } from './proposalTypes.js'

type RelatedKey = keyof ProposalFrontmatter['related']

// Only direct entity arrays — *Refs fields hold proposal IDs, not entity paths
const PLAN_FIELD_TO_RELATED: Record<string, RelatedKey> = {
  npcs: 'npcs',
  places: 'places',
  items: 'items',
  factions: 'factions',
  adversaries: 'adversaries',
}

interface ChapterPlanScene {
  id: string
  artifactRef?: string | null
  npcs?: string[]
  places?: string[]
  items?: string[]
  factions?: string[]
  adversaries?: string[]
}

interface ChapterPlan {
  scenes?: ChapterPlanScene[]
}

function findPlanFiles(stateChaptersRoot: string): string[] {
  const plans: string[] = []
  if (!existsSync(stateChaptersRoot)) return plans
  for (const entry of readdirSync(stateChaptersRoot)) {
    const planPath = join(stateChaptersRoot, entry, 'plan.json')
    if (existsSync(planPath)) plans.push(planPath)
  }
  return plans
}

function readPlan(planPath: string): ChapterPlan | null {
  try {
    return JSON.parse(readFileSync(planPath, { encoding: 'utf-8' })) as ChapterPlan
  } catch {
    return null
  }
}

/**
 * Scan all chapter plans and collect joins from any scene where proposalId
 * is the artifactRef. Merges them into existingRelated without duplicates.
 */
export function mergeChapterPlanJoins(
  proposalId: string,
  existingRelated: ProposalFrontmatter['related'],
  projectRoot: string,
): { related: ProposalFrontmatter['related']; mergedFrom: string[] } {
  const stateChaptersRoot = resolve(projectRoot, 'corpus', 'state', 'chapters')
  const planFiles = findPlanFiles(stateChaptersRoot)

  const additions: Partial<Record<RelatedKey, Set<string>>> = {}
  const mergedFrom: string[] = []

  for (const planPath of planFiles) {
    const plan = readPlan(planPath)
    if (!plan?.scenes) continue

    for (const scene of plan.scenes) {
      if (scene.artifactRef !== proposalId) continue

      mergedFrom.push(planPath)

      for (const [planField, relatedKey] of Object.entries(PLAN_FIELD_TO_RELATED)) {
        const values = scene[planField as keyof ChapterPlanScene]
        if (!Array.isArray(values)) continue

        for (const value of values as string[]) {
          const existing = existingRelated[relatedKey]
          if (Array.isArray(existing) && existing.includes(value)) continue
          if (!additions[relatedKey]) additions[relatedKey] = new Set()
          additions[relatedKey]!.add(value)
        }
      }
    }
  }

  if (Object.keys(additions).length === 0) {
    return { related: existingRelated, mergedFrom }
  }

  const result = { ...existingRelated }
  for (const [key, ids] of Object.entries(additions) as [RelatedKey, Set<string>][]) {
    const existing = result[key]
    result[key] = [...(Array.isArray(existing) ? existing : []), ...Array.from(ids)] as string[]
  }

  return { related: result, mergedFrom }
}
