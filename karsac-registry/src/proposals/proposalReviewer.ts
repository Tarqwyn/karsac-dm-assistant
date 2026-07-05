import { existsSync, readFileSync } from 'fs'
import { resolve, join } from 'path'
import matter from 'gray-matter'
import { COLLECTIONS_ROOT, INDEX_DIR } from '../paths.js'
import type { AliasMap, EntityMap, Entity } from '../types.js'
import { normalizeEntityName } from '../proposals/proposalEntityRegistry.js'

const REVIEW_MODEL = process.env.KARSAC_REVIEW_MODEL?.trim() || 'claude-sonnet-4-6'
const MAX_ENTITY_CHARS = 2000
const MAX_ENTITIES = 12

export type ReviewVerdict = 'pass' | 'warn' | 'fail'
export type RecommendationType = 'text_patch' | 'metadata' | 'note'
export type RecommendationSeverity = 'error' | 'warning' | 'suggestion'

export interface ReviewRecommendation {
  id: string
  severity: RecommendationSeverity
  description: string
  type: RecommendationType
  // text_patch
  find?: string
  replace?: string
  // metadata
  field?: string
  value?: unknown
  applied: boolean
}

export interface AiReview {
  model: string
  reviewed_at: string
  verdict: ReviewVerdict
  summary: string
  recommendations: ReviewRecommendation[]
}

interface EntityIndex {
  [id: string]: {
    id: string
    type: string
    title: string
    path: string
    summary?: string
  }
}

function loadEntityIndex(): EntityIndex {
  const path = join(INDEX_DIR, 'entities.json')
  if (!existsSync(path)) return {}
  try {
    return JSON.parse(readFileSync(path, { encoding: 'utf-8' })) as EntityIndex
  } catch {
    return {}
  }
}

// ── Deterministic registry-fix pass ──────────────────────────────────────────

interface RegistryIndex { aliases: AliasMap; entities: EntityMap }
let registryCache: RegistryIndex | null = null

function loadRegistryIndex(): RegistryIndex | null {
  if (registryCache) return registryCache
  try {
    const aliases = JSON.parse(readFileSync(join(INDEX_DIR, 'aliases.json'), 'utf-8')) as AliasMap
    const entities = JSON.parse(readFileSync(join(INDEX_DIR, 'entities.json'), 'utf-8')) as EntityMap
    registryCache = { aliases, entities }
    return registryCache
  } catch { return null }
}

function findByAlias(reg: RegistryIndex, text: string, type: string): Entity | null {
  // Direct entity ID match (e.g. "npcs/pell-duvash" → reg.entities["npcs/pell-duvash"])
  const direct = reg.entities[text]
  if (direct && direct.type === type) return direct
  // Alias map lookup using the same normalization as the validator
  const key = normalizeEntityName(text)
  const ids = reg.aliases[key] ?? []
  return ids.map(id => reg.entities[id]).find(e => e && e.type === type) ?? null
}

function levenshtein(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0))
  for (let i = 0; i <= a.length; i++) dp[i][0] = i
  for (let j = 0; j <= b.length; j++) dp[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
    }
  }
  return dp[a.length][b.length]
}

function findClosest(reg: RegistryIndex, text: string, type: string): Entity | null {
  const key = normalizeEntityName(text)
  let best: { entity: Entity; dist: number } | null = null
  for (const entity of Object.values(reg.entities)) {
    if (entity.type !== type) continue
    const names = [entity.title, entity.id.split('/').pop() ?? '', ...(entity.aliases ?? [])]
    for (const name of names) {
      const dist = levenshtein(key, normalizeEntityName(name))
      if (best === null || dist < best.dist) best = { entity, dist }
    }
  }
  return best && best.dist <= 3 ? best.entity : null
}

const RELATED_KEY_TO_TYPE: Record<string, string> = {
  npcs: 'npc',
  places: 'place',
  items: 'item',
  factions: 'faction',
  events: 'event',
  adversaries: 'adversary',
}

export interface RegistryFix {
  field: string       // e.g. "related.npcs"
  badId: string
  correctId: string | null   // null = no match, just remove
  correctTitle: string | null
  action: 'replace' | 'remove'
}

export function detectRegistryFixes(related: Record<string, string[]>): RegistryFix[] {
  const reg = loadRegistryIndex()
  if (!reg) return []
  const fixes: RegistryFix[] = []

  for (const [relKey, entityType] of Object.entries(RELATED_KEY_TO_TYPE)) {
    const ids = related[relKey]
    if (!Array.isArray(ids)) continue
    for (const id of ids) {
      if (findByAlias(reg, id, entityType)) continue  // already canonical
      const closest = findClosest(reg, id, entityType)
      fixes.push({
        field: `related.${relKey}`,
        badId: id,
        correctId: closest?.id ?? null,
        correctTitle: closest?.title ?? null,
        action: closest ? 'replace' : 'remove',
      })
    }
  }
  return fixes
}

// ─────────────────────────────────────────────────────────────────────────────

function resolveEntityPath(indexPath: string): string {
  // Index paths are like "openwebui-runtime-collections/karsac-major-npcs/brynja.md"
  // Strip the openwebui prefix and resolve against COLLECTIONS_ROOT
  const withoutPrefix = indexPath.replace(/^openwebui-runtime-collections\//, '')
  return resolve(COLLECTIONS_ROOT, withoutPrefix)
}

function readEntityContent(entityId: string, index: EntityIndex): string | null {
  const entry = index[entityId]
  if (!entry) return null
  const fsPath = resolveEntityPath(entry.path)
  if (!existsSync(fsPath)) return null
  try {
    const raw = readFileSync(fsPath, { encoding: 'utf-8' })
    const parsed = matter(raw)
    // Return title + body, capped to avoid token bloat
    const text = `### ${entry.title}\n${parsed.content.trim()}`
    return text.length > MAX_ENTITY_CHARS ? text.slice(0, MAX_ENTITY_CHARS) + '\n[truncated]' : text
  } catch {
    return null
  }
}

function buildEntityContext(related: Record<string, string[]>, index: EntityIndex): string {
  const sections: string[] = []
  let count = 0

  for (const ids of Object.values(related)) {
    for (const id of ids) {
      if (count >= MAX_ENTITIES) break
      const content = readEntityContent(id, index)
      if (content) {
        sections.push(content)
        count++
      }
    }
    if (count >= MAX_ENTITIES) break
  }

  return sections.join('\n\n---\n\n')
}

const REVIEW_TOOL = {
  name: 'submit_review',
  description: 'Submit the structured review of this proposal',
  input_schema: {
    type: 'object',
    required: ['verdict', 'summary', 'recommendations'],
    properties: {
      verdict: {
        type: 'string',
        enum: ['pass', 'warn', 'fail'],
        description: 'pass = no issues; warn = minor issues; fail = lore contradictions or structural problems',
      },
      summary: {
        type: 'string',
        description: 'One or two sentence overall assessment for the DM',
      },
      recommendations: {
        type: 'array',
        items: {
          type: 'object',
          required: ['id', 'severity', 'description', 'type'],
          properties: {
            id: { type: 'string' },
            severity: { type: 'string', enum: ['error', 'warning', 'suggestion'] },
            description: {
              type: 'string',
              description: 'What the issue is and why it matters. Be specific.',
            },
            type: {
              type: 'string',
              enum: ['text_patch', 'metadata', 'note'],
            },
            find: {
              type: 'string',
              description: 'Exact verbatim text from the proposal body to replace. Required for text_patch.',
            },
            replace: {
              type: 'string',
              description: 'Replacement text. Required for text_patch.',
            },
            field: {
              type: 'string',
              description: 'Frontmatter field path to update. Required for metadata. E.g. "related.npcs"',
            },
            value: {
              description: 'New value for the field. Required for metadata.',
            },
          },
        },
      },
    },
  },
}

function buildSystemPrompt(hasValidationFailures: boolean): string {
  const primary = hasValidationFailures
    ? `Your PRIMARY job is to resolve the validation failures listed below. Each failure is blocking this proposal from being promoted into the canon corpus. For every FAIL: item, provide a concrete recommendation (text_patch or metadata) that would fix it.`
    : `Your job is to check this proposal for lore consistency and DM usability before promotion.`

  return `You are a reviewer for the Karsac D&D campaign corpus.

${primary}

After addressing validation failures, you may also flag:
- Lore contradictions with the provided canon entities
- Anything that would be confusing or unusable at the table

Rules for recommendations:
- For text_patch: provide the EXACT verbatim phrase from the proposal body to find (short, specific — not whole paragraphs) and the replacement text.
- For metadata: provide the frontmatter field path (e.g. "related.npcs") and the new value.
- For note: informational only — omit find/replace/field/value.
- If a validation failure cannot be fixed by a text or metadata patch (e.g. it requires structural work), use type "note" and explain what the DM must do manually.
- Keep recommendations focused. One recommendation per distinct issue.`
}

function buildUserPrompt(
  proposalType: string,
  proposalBody: string,
  entityContext: string,
  validationIssues: string[],
): string {
  const parts = [`## Proposal type: ${proposalType}`]

  const failures = validationIssues.filter(i => i.startsWith('FAIL:'))
  const warnings = validationIssues.filter(i => i.startsWith('WARN:'))

  if (failures.length > 0) {
    parts.push('', '## Validation failures (MUST fix before promotion)')
    failures.forEach(f => parts.push(`- ${f}`))
  }
  if (warnings.length > 0) {
    parts.push('', '## Validation warnings')
    warnings.forEach(w => parts.push(`- ${w}`))
  }

  parts.push('', '## Proposal body', proposalBody.trim())

  if (entityContext.trim()) {
    parts.push('', '## Relevant canon entities (for lore context)', entityContext)
  }

  return parts.join('\n')
}

function registryFixToRecommendation(fix: RegistryFix, idx: number): ReviewRecommendation {
  if (fix.action === 'replace' && fix.correctId) {
    return {
      id: `reg-fix-${idx}`,
      severity: 'error',
      type: 'metadata',
      description: `Registry fix: replace \`${fix.badId}\` with canonical \`${fix.correctId}\` ("${fix.correctTitle}") in ${fix.field}`,
      field: fix.field,
      value: fix.correctId,
      applied: false,
    }
  }
  return {
    id: `reg-fix-${idx}`,
    severity: 'error',
    type: 'metadata',
    description: `Registry fix: remove \`${fix.badId}\` from ${fix.field} — no canonical match found in the entity index`,
    field: fix.field,
    value: null,
    applied: false,
  }
}

export async function runAiReview(
  proposalBody: string,
  proposalType: string,
  related: Record<string, string[]>,
  validationIssues: string[] = [],
): Promise<AiReview> {
  const apiKey = process.env.KARSAC_EDGE_API_KEY?.trim() || process.env.ANTHROPIC_API_KEY?.trim()
  if (!apiKey) throw new Error('AI review requires KARSAC_EDGE_API_KEY or ANTHROPIC_API_KEY.')

  // ── Step 1: deterministic registry fixes (free, instant, accurate) ──
  const registryFixes = detectRegistryFixes(related)
  const deterministicRecs = registryFixes.map((fix, i) => registryFixToRecommendation(fix, i))

  // Filter out registry mismatch failures that we've already handled deterministically
  const handledIds = new Set(registryFixes.map(f => f.badId))
  const remainingIssues = validationIssues.filter(issue => {
    const match = issue.match(/registry mismatch: "([^"]+)"/)
    return !match || !handledIds.has(match[1])
  })

  // ── Step 2: Sonnet for everything else ──
  const index = loadEntityIndex()
  const entityContext = buildEntityContext(related, index)
  const hasFailures = remainingIssues.some(i => i.startsWith('FAIL:'))

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: REVIEW_MODEL,
      max_tokens: 4096,
      system: buildSystemPrompt(hasFailures),
      tools: [REVIEW_TOOL],
      tool_choice: { type: 'tool', name: 'submit_review' },
      messages: [
        {
          role: 'user',
          content: buildUserPrompt(proposalType, proposalBody, entityContext, remainingIssues),
        },
      ],
    }),
  })

  if (!response.ok) {
    throw new Error(`Anthropic review API returned HTTP ${response.status}: ${await response.text()}`)
  }

  const payload = await response.json() as {
    content: Array<{ type: string; name?: string; input?: unknown }>
  }

  const toolUse = payload.content.find((c) => c.type === 'tool_use' && c.name === 'submit_review')
  if (!toolUse?.input) throw new Error('AI review did not return a structured result.')

  const raw = toolUse.input as {
    verdict: ReviewVerdict
    summary: string
    recommendations: Array<Omit<ReviewRecommendation, 'applied'>>
  }

  const aiRecs: ReviewRecommendation[] = (raw.recommendations ?? []).map((r, i) => ({
    ...r,
    id: r.id || `ai-rec-${i}`,
    applied: false,
  }))

  const allRecs = [...deterministicRecs, ...aiRecs]
  const verdict: ReviewVerdict =
    deterministicRecs.length > 0 || raw.verdict === 'fail' ? 'fail'
    : raw.verdict === 'warn' || allRecs.length > 0 ? 'warn'
    : 'pass'

  const summary = deterministicRecs.length > 0
    ? `${deterministicRecs.length} registry ID(s) need fixing. ${raw.summary}`
    : raw.summary

  return {
    model: REVIEW_MODEL,
    reviewed_at: new Date().toISOString(),
    verdict,
    summary,
    recommendations: allRecs,
  }
}

export function applyRecommendation(
  body: string,
  frontmatter: Record<string, unknown>,
  rec: ReviewRecommendation,
): { body: string; frontmatter: Record<string, unknown>; applied: boolean; error?: string } {
  if (rec.type === 'note') {
    return { body, frontmatter, applied: true }
  }

  if (rec.type === 'text_patch') {
    if (!rec.find) {
      return { body, frontmatter, applied: false, error: 'text_patch recommendation has no find text' }
    }
    // Normalize Unicode curly quotes/apostrophes to straight equivalents for matching
    const normalizeQ = (s: string) =>
      s.replace(/[‘’‚‛]/g, "'").replace(/[“”„‟]/g, '"')
    const findNorm = normalizeQ(rec.find)
    const bodyNorm = normalizeQ(body)
    const idx = bodyNorm.indexOf(findNorm)
    if (idx === -1) {
      return { body, frontmatter, applied: false, error: `Could not find text: "${rec.find.slice(0, 60)}…"` }
    }
    // Splice replacement into original body (char indices match after normalization since all quotes are 1 JS char)
    const newBody = body.slice(0, idx) + (rec.replace ?? '') + body.slice(idx + findNorm.length)
    return { body: newBody, frontmatter, applied: true }
  }

  if (rec.type === 'metadata') {
    if (!rec.field) {
      return { body, frontmatter, applied: false, error: 'metadata recommendation has no field' }
    }
    const updated = JSON.parse(JSON.stringify(frontmatter)) as Record<string, unknown>

    // Registry-fix recs: mutate the array in place (replace badId or remove it)
    if (rec.id.startsWith('reg-fix-')) {
      const parts = rec.field.split('.')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let cursor: any = updated
      for (let i = 0; i < parts.length - 1; i++) cursor = cursor[parts[i]] ?? {}
      const arr = cursor[parts[parts.length - 1]]
      if (!Array.isArray(arr)) {
        return { body, frontmatter, applied: false, error: `Field ${rec.field} is not an array` }
      }
      // Extract badId from description: `replace \`badId\`` or `remove \`badId\``
      const badIdMatch = rec.description.match(/replace `([^`]+)`|remove `([^`]+)`/)
      const badId = badIdMatch?.[1] ?? badIdMatch?.[2]
      if (!badId) return { body, frontmatter, applied: false, error: 'Could not extract badId from description' }

      if (rec.value) {
        // replace
        cursor[parts[parts.length - 1]] = arr.map((id: string) => id === badId ? rec.value : id)
      } else {
        // remove
        cursor[parts[parts.length - 1]] = arr.filter((id: string) => id !== badId)
      }
      return { body, frontmatter: updated, applied: true }
    }

    // Generic metadata set
    const parts = rec.field.split('.')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let cursor: any = updated
    for (let i = 0; i < parts.length - 1; i++) {
      if (typeof cursor[parts[i]] !== 'object') cursor[parts[i]] = {}
      cursor = cursor[parts[i]]
    }
    cursor[parts[parts.length - 1]] = rec.value
    return { body, frontmatter: updated, applied: true }
  }

  return { body, frontmatter, applied: false, error: `Unknown recommendation type: ${rec.type}` }
}
