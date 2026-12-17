import type { IncomingMessage, ServerResponse } from 'http'
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'fs'
import { basename, dirname, join, resolve } from 'path'
import fg from 'fast-glob'
import matter from 'gray-matter'
import { ADVERSARY_CORPUS_ROOT, COLLECTIONS_ROOT, INDEX_DIR, MONOREPO_ROOT, PLANNING_ROOT, PROJECT_ROOT, PROPOSALS_ROOT } from '../paths.js'
import { filterEntityIndexByReadMode, resolveCorpusFilePath } from '../corpusPaths.js'
import type { AliasMap, EntityMap } from '../types.js'
import { getProposalFolder, getPromoteTarget } from '../proposals/proposalContractsLoader.js'
import { promoteProposal } from '../proposals/proposalPromoter.js'
import { PROPOSAL_TYPE_VALUES } from '../proposals/proposalTypes.js'
import type { ProposalType } from '../proposals/proposalTypes.js'
import { validateProposalFile } from '../proposals/proposalValidator.js'
import { generateProposalFromPrompt } from './karsacRunner.js'
import { readJsonBody, sendError, sendJson } from './httpUtils.js'
import { runAiReview, applyRecommendation } from '../proposals/proposalReviewer.js'

const VALID_PROPOSAL_TYPES = new Set<string>(PROPOSAL_TYPE_VALUES)
const VALID_CONTEXT_RELATIONSHIPS = new Set([
  'npcs',
  'places',
  'adversaries',
  'items',
  'clues',
  'handouts',
  'factions',
  'clueRefs',
  'handoutRefs',
  'factionRefs',
])

type ProposalReviewState = {
  reviewed: boolean
  review_status: 'approved' | 'pending' | 'changes_requested'
  reviewed_at?: string
  review_notes?: string
}

type ProposalSummary = {
  id: string
  title: string
  proposalType: string
  status: string
  canonical: string
  visibility: string
  path: string
  summary: string
  promoteTarget: string
  sourcePrompt: string
  related: Record<string, string[]>
  validation: {
    status: 'pass' | 'warning' | 'fail'
    issues: string[]
  }
  review: ProposalReviewState
  updatedAt?: string
}

type ProposalDetail = ProposalSummary & {
  body: string
  frontmatter: Record<string, unknown>
}

type ProposalResolveState = 'proposal' | 'promoted' | 'missing' | 'ambiguous'

type ProposalResolveCandidate = {
  id: string
  state: Exclude<ProposalResolveState, 'missing' | 'ambiguous'>
  title?: string
  status?: string
  proposalType?: string
  reviewStatus?: ProposalReviewState['review_status']
}

type ProposalResolveItem = (ProposalResolveCandidate & { queryId: string }) | {
  queryId: string
  id: string
  state: 'missing'
} | {
  queryId: string
  id: string
  state: 'ambiguous'
  matches: ProposalResolveCandidate[]
}

type ProposalReviewPayload = {
  reviewed?: boolean
  review_status?: 'approved' | 'pending' | 'changes_requested'
  review_notes?: string
}

type ProposalPromotePayload = {
  force?: boolean
  overwrite?: boolean
}

function parseReadMode(value: string | null): 'live' | 'planning' {
  return value === 'planning' ? 'planning' : 'live'
}

function proposalFiles(): string[] {
  return fg.sync('**/*.proposed.md', { cwd: PROPOSALS_ROOT, absolute: true })
}

function planningFiles(): string[] {
  return fg.sync('**/*.md', { cwd: PLANNING_ROOT, absolute: true })
}

function proposalPathForId(id: string): string | null {
  const exact = proposalFiles().find((file) => {
    try {
      const raw = readFileSync(file, 'utf-8')
      const parsed = matter(raw).data as Record<string, unknown>
      return String(parsed.id ?? '').trim() === id
    } catch {
      return false
    }
  })
  return exact ?? null
}

function proposalReviewState(frontmatter: Record<string, unknown>): ProposalReviewState {
  const reviewed = frontmatter.reviewed === true || frontmatter.review_status === 'approved'
  const reviewStatus = reviewed
    ? 'approved'
    : frontmatter.review_status === 'changes_requested'
      ? 'changes_requested'
      : 'pending'

  const state: ProposalReviewState = {
    reviewed,
    review_status: reviewStatus,
  }

  if (typeof frontmatter.reviewed_at === 'string' && frontmatter.reviewed_at.trim()) {
    state.reviewed_at = frontmatter.reviewed_at.trim()
  }

  if (typeof frontmatter.review_notes === 'string' && frontmatter.review_notes.trim()) {
    state.review_notes = frontmatter.review_notes.trim()
  }

  return state
}

function slugFromId(id: string): string {
  return id.split('/').filter(Boolean).pop() ?? id
}

function titleToSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

function relationshipKeysForCandidate(candidate: ProposalResolveCandidate): Set<string> {
  const keys = new Set<string>()
  const id = candidate.id.trim()
  if (id) {
    keys.add(id)
    keys.add(id.replace(/^proposals\//, ''))
    keys.add(slugFromId(id))
  }
  if (candidate.title) keys.add(titleToSlug(candidate.title))
  if (candidate.proposalType) {
    const folder = getProposalFolder(candidate.proposalType as ProposalType)
    if (folder) keys.add(`${folder}/${slugFromId(id)}`)
  }
  return keys
}

function dedupeResolveCandidates(candidates: ProposalResolveCandidate[]): ProposalResolveCandidate[] {
  const seen = new Set<string>()
  return candidates.filter((candidate) => {
    const key = `${candidate.state}:${candidate.id}:${candidate.proposalType ?? ''}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function resolveProposalOrPromotedEntity(id: string, candidates: ProposalResolveCandidate[]): ProposalResolveItem {
  const matches = dedupeResolveCandidates(candidates.filter((candidate) => relationshipKeysForCandidate(candidate).has(id)))
  if (!matches.length) return { queryId: id, id, state: 'missing' }
  if (matches.length === 1) return { queryId: id, ...matches[0], id: matches[0].id }
  return { queryId: id, id, state: 'ambiguous', matches }
}

function loadResolveCandidates(): ProposalResolveCandidate[] {
  const proposalCandidates = proposalFiles().flatMap((file): ProposalResolveCandidate[] => {
    try {
      const fm = matter(readFileSync(file, 'utf-8')).data as Record<string, unknown>
      const status = String(fm.status ?? '')
      const reviewState = proposalReviewState(fm)
      return [{
        id: String(fm.id ?? '').trim(),
        state: status === 'promoted' ? 'promoted' : 'proposal',
        title: String(fm.title ?? ''),
        status,
        proposalType: String(fm.proposal_type ?? ''),
        reviewStatus: reviewState.review_status,
      }]
    } catch {
      return []
    }
  })

  const planningCandidates = planningFiles().flatMap((file): ProposalResolveCandidate[] => {
    try {
      const fm = matter(readFileSync(file, 'utf-8')).data as Record<string, unknown>
      const id = String(fm.id ?? '').trim()
      if (!id) return []
      return [{
        id,
        state: 'promoted',
        title: String(fm.title ?? ''),
        status: String(fm.status ?? 'promoted'),
        proposalType: String(fm.proposal_type ?? ''),
      }]
    } catch {
      return []
    }
  })

  return [...proposalCandidates, ...planningCandidates]
}

function proposalSummaryFrom(filePath: string): ProposalSummary {
  const raw = readFileSync(filePath, 'utf-8')
  const parsed = matter(raw)
  const fm = parsed.data as Record<string, unknown>
  const validation = validateProposalFile(filePath)
  const related = fm.related && typeof fm.related === 'object' && !Array.isArray(fm.related)
    ? Object.fromEntries(
      Object.entries(fm.related as Record<string, unknown>)
        .filter((entry): entry is [string, string[]] => Array.isArray(entry[1]) && entry[1].every((value) => typeof value === 'string')),
    )
    : {}

  return {
    id: String(fm.id ?? ''),
    title: String(fm.title ?? ''),
    proposalType: String(fm.proposal_type ?? ''),
    status: String(fm.status ?? ''),
    canonical: String(fm.canonical ?? ''),
    visibility: String(fm.visibility ?? ''),
    path: filePath,
    summary: String(fm.summary ?? '').trim() || parsed.content.trim().split('\n\n', 1)[0] || 'No summary available.',
    promoteTarget: String(fm.promote_target ?? ''),
    sourcePrompt: String(fm.source_prompt ?? ''),
    related,
    validation: {
      status: validation.status,
      issues: validation.issues,
    },
    review: proposalReviewState(fm),
    updatedAt: typeof fm.promoted_at === 'string' ? fm.promoted_at : (typeof fm.reviewed_at === 'string' ? fm.reviewed_at : undefined),
  }
}

function proposalDetailFrom(filePath: string): ProposalDetail {
  const raw = readFileSync(filePath, 'utf-8')
  const parsed = matter(raw)
  const fm = parsed.data as Record<string, unknown>
  const summary = proposalSummaryFrom(filePath)
  return {
    ...summary,
    body: parsed.content.trim(),
    frontmatter: fm,
  }
}

function readProposalBody(filePath: string): { frontmatter: Record<string, unknown>; body: string } {
  const raw = readFileSync(filePath, 'utf-8')
  const parsed = matter(raw)
  return {
    frontmatter: parsed.data as Record<string, unknown>,
    body: parsed.content,
  }
}

function writeProposalFrontmatter(filePath: string, frontmatter: Record<string, unknown>, body: string): void {
  const output = matter.stringify(body, frontmatter)
  writeFileSync(filePath, output, 'utf-8')
}

function deleteProposalFile(filePath: string): 'deleted' | 'promoted' {
  const { frontmatter } = readProposalBody(filePath)
  if (String(frontmatter.status) === 'promoted') return 'promoted'
  unlinkSync(filePath)
  return 'deleted'
}

function toReviewPayload(value: unknown): ProposalReviewPayload | null {
  if (!value || typeof value !== 'object') return null
  const candidate = value as ProposalReviewPayload
  if (candidate.reviewed !== undefined && typeof candidate.reviewed !== 'boolean') return null
  if (candidate.review_status !== undefined && !['approved', 'pending', 'changes_requested'].includes(candidate.review_status)) return null
  if (candidate.review_notes !== undefined && typeof candidate.review_notes !== 'string') return null
  return candidate
}

function toPromotePayload(value: unknown): ProposalPromotePayload | null {
  if (!value || typeof value !== 'object') return null
  const candidate = value as ProposalPromotePayload
  if (candidate.force !== undefined && typeof candidate.force !== 'boolean') return null
  if (candidate.overwrite !== undefined && typeof candidate.overwrite !== 'boolean') return null
  return candidate
}

type ProposalContext = {
  chapterId?: string
  segmentId?: string
  relationship?: string
  parentProposalId?: string
  suggestedSubjectId?: string
  returnTo?: string
}

type ProposalGeneratePayload = { type: ProposalType; prompt: string; llmMode?: 'local' | 'edge'; context?: ProposalContext }
type ProposalCreatePayload = { type: ProposalType; title: string; summary?: string; body?: string; related?: Record<string, string[]>; corpusAnchorEntity?: string; visibility?: 'player-facing' | 'dm-only'; tags?: Record<string, string[]>; context?: ProposalContext }
type ProposalUpdatePayload = {
  title?: string
  summary?: string
  body?: string
  related?: Record<string, string[]>
  visibility?: 'player-facing' | 'dm-only'
  tags?: Record<string, string[]>
}

function toContext(value: unknown): ProposalContext | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined
  const c = value as Record<string, unknown>
  const ctx: ProposalContext = {}
  if (typeof c.chapterId === 'string') ctx.chapterId = c.chapterId
  if (typeof c.segmentId === 'string') ctx.segmentId = c.segmentId
  if (typeof c.relationship === 'string') ctx.relationship = c.relationship
  if (typeof c.parentProposalId === 'string') ctx.parentProposalId = c.parentProposalId
  if (typeof c.suggestedSubjectId === 'string') ctx.suggestedSubjectId = c.suggestedSubjectId
  if (typeof c.returnTo === 'string') ctx.returnTo = c.returnTo
  return ctx
}

function toGeneratePayload(value: unknown): ProposalGeneratePayload | null {
  if (!value || typeof value !== 'object') return null
  const candidate = value as Record<string, unknown>
  if (typeof candidate.type !== 'string' || !VALID_PROPOSAL_TYPES.has(candidate.type)) return null
  if (typeof candidate.prompt !== 'string' || !candidate.prompt.trim()) return null
  if (candidate.llmMode !== undefined && candidate.llmMode !== 'local' && candidate.llmMode !== 'edge') return null
  return {
    type: candidate.type as ProposalType,
    prompt: candidate.prompt.trim(),
    llmMode: candidate.llmMode as 'local' | 'edge' | undefined,
    context: toContext(candidate.context),
  }
}

function toCreatePayload(value: unknown): ProposalCreatePayload | null {
  if (!value || typeof value !== 'object') return null
  const candidate = value as Record<string, unknown>
  if (typeof candidate.type !== 'string' || !VALID_PROPOSAL_TYPES.has(candidate.type)) return null
  if (typeof candidate.title !== 'string' || !candidate.title.trim()) return null
  const payload: ProposalCreatePayload = {
    type: candidate.type as ProposalType,
    title: candidate.title.trim(),
  }
  if (typeof candidate.summary === 'string') payload.summary = candidate.summary
  if (candidate.body !== undefined) {
    if (typeof candidate.body !== 'string') return null
    payload.body = candidate.body
  }
  if (candidate.related !== undefined) {
    if (!isStringArrayRecord(candidate.related)) return null
    payload.related = candidate.related
  }
  if (candidate.corpusAnchorEntity !== undefined) {
    if (typeof candidate.corpusAnchorEntity !== 'string' || !candidate.corpusAnchorEntity.trim()) return null
    payload.corpusAnchorEntity = candidate.corpusAnchorEntity.trim()
  }
  if (candidate.visibility !== undefined) {
    if (candidate.visibility !== 'player-facing' && candidate.visibility !== 'dm-only') return null
    payload.visibility = candidate.visibility
  }
  if (candidate.tags !== undefined) {
    if (!isStringArrayRecord(candidate.tags)) return null
    payload.tags = candidate.tags
  }
  payload.context = toContext(candidate.context)
  return payload
}

function contextIssues(context: ProposalContext | undefined): string[] {
  const issues: string[] = []
  if (!context) return issues
  if (context.relationship && !VALID_CONTEXT_RELATIONSHIPS.has(context.relationship)) {
    issues.push(`Unknown relationship slot "${context.relationship}".`)
  }
  return issues
}

function contextualPrompt(prompt: string, context: ProposalContext | undefined): string {
  if (!context) return prompt
  const lines = [
    'Context for this proposal:',
    context.chapterId ? `- originating chapter: ${context.chapterId}` : '',
    context.segmentId ? `- originating segment: ${context.segmentId}` : '',
    context.relationship ? `- relationship slot: ${context.relationship}` : '',
    context.parentProposalId ? `- parent artifact: ${context.parentProposalId}` : '',
    context.suggestedSubjectId ? `- suggested subject: ${context.suggestedSubjectId}` : '',
    '',
    'Proposal request:',
    prompt,
  ].filter((line) => line !== '')
  return lines.join('\n')
}

function isStringArrayRecord(value: unknown): value is Record<string, string[]> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  return Object.values(value).every(
    (v) => Array.isArray(v) && v.every((item) => typeof item === 'string'),
  )
}

function loadJSON<T>(name: string): T {
  const p = resolve(INDEX_DIR, name)
  if (!existsSync(p)) {
    throw new Error(`Index file not found: ${p}`)
  }
  return JSON.parse(readFileSync(p, { encoding: 'utf-8' })) as T
}

function findEntityById(id: string, entities: EntityMap): import('../types.js').Entity | null {
  const exact = entities[id]
  if (exact) return exact
  const lower = id.toLowerCase()
  return Object.values(entities).find((entity) => entity.id.toLowerCase() === lower) ?? null
}

function loadCorpusAnchorEntity(id: string, readMode: 'live' | 'planning'): { id: string; title: string; type: string; collection: string; summary: string; excerpt: string } | null {
  const entities = loadJSON<EntityMap>('entities.json')
  const aliases = loadJSON<AliasMap>('aliases.json')
  const corpus = filterEntityIndexByReadMode(entities, aliases, readMode)
  const entity = findEntityById(id, corpus.entities)
  if (!entity) return null

  const sourceRoots = { collections: COLLECTIONS_ROOT, planning: PLANNING_ROOT, adversary: ADVERSARY_CORPUS_ROOT } as const
  const contentPath = resolveCorpusFilePath(entity.path, sourceRoots)
  if (!existsSync(contentPath)) return null

  const parsed = matter(readFileSync(contentPath, 'utf-8'))
  const excerpt = parsed.content
    .trim()
    .split(/\n\s*\n/)
    .filter(Boolean)
    .slice(0, 2)
    .join('\n\n')
    .trim()

  return {
    id: entity.id,
    title: entity.title,
    type: entity.type,
    collection: entity.collection,
    summary: entity.summary,
    excerpt: excerpt.length > 900 ? `${excerpt.slice(0, 900).trimEnd()}…` : excerpt,
  }
}

function buildBaseSeedSection(base: { id: string; title: string; type: string; collection: string; summary: string; excerpt: string }): string {
  const lines = [
    '## Base Corpus Seed',
    '',
    `- Source: \`${base.id}\``,
    `- Title: ${base.title}`,
    `- Type: ${base.type}`,
    `- Collection: ${base.collection}`,
    `- Summary: ${base.summary || 'No summary available.'}`,
  ]

  if (base.excerpt) {
    lines.push('', '### Excerpt', '', base.excerpt)
  }

  return lines.join('\n')
}

function buildManualProposalBody(
  proposalType: ProposalType,
  title: string,
  base: { id: string; title: string; type: string; collection: string; summary: string; excerpt: string } | null,
): string {
  const sections: string[] = [`# ${title}`, '']

  if (base) {
    sections.push(buildBaseSeedSection(base), '')
  }

  sections.push('## Schema Outline', '')
  if (proposalType === 'npc') {
    sections.push(
      '- Role',
      '- Physical Bearing',
      '- What They Want',
      '- What They Hide',
      '- can_know',
      '- must_not_know',
      '- Lines to Inhabit',
      '- Dramatic Utility',
      '- player_safe',
      '- dm_only',
      '',
    )
  } else if (proposalType === 'adversary') {
    sections.push(
      '- Doctrine',
      '- Doctrine Under Pressure',
      '- Behavioural Stages',
      '- Tactical Notes',
      '- Doctrine-Expressive Mechanics',
      '- Stat Block',
      '- Variant Options',
      '- Player-Safe Description',
      '- DM-Only Notes',
      '',
    )
  }

  if (proposalType === 'npc') {
    sections.push(
      '## Role',
      '',
      '- Describe the NPC\'s role in the scene or settlement.',
      '',
      '## Physical Bearing',
      '',
      '- Describe what a player would notice first.',
      '',
      '## What They Want',
      '',
      '- Describe the immediate goal.',
      '',
      '## What They Hide',
      '',
      '- Describe the deeper secret or tension.',
      '',
      '## can_know',
      '',
      '- What this person can safely know.',
      '',
      '## must_not_know',
      '',
      '- What they must not know.',
      '',
      '## Lines to Inhabit',
      '',
      '- Spoken cadence or dialogue fragments.',
      '',
      '## Dramatic Utility',
      '',
      '- What scene pressure they create.',
      '',
      '## player_safe',
      '',
      '- What the players can safely perceive.',
      '',
      '## dm_only',
      '',
      '- What only the DM should use.',
    )
    return sections.join('\n')
  }

  if (proposalType === 'adversary') {
    sections.push(
      '## Doctrine',
      '',
      '- Describe what the adversary is doing and why it exists.',
      '',
      '## Doctrine Under Pressure',
      '',
      '- Explain how it behaves when the party closes in.',
      '',
      '## Behavioural Stages',
      '',
      '- Stage 1, Stage 2, Stage 3.',
      '',
      '## Tactical Notes',
      '',
      '- How it survives contact with the party.',
      '',
      '## Doctrine-Expressive Mechanics',
      '',
      '- Mechanics that express the doctrine under pressure.',
      '',
      '## Stat Block',
      '',
      '- Complete stat block or mechanical chassis.',
      '',
      '## Variant Options',
      '',
      '- Alternate loadouts or variants.',
      '',
      '## Player-Safe Description',
      '',
      '- What the players can notice.',
      '',
      '## DM-Only Notes',
      '',
      '- Hidden truth or special handling notes.',
    )
    return sections.join('\n')
  }

  sections.push('<!-- Add proposal content here. -->')
  return sections.join('\n')
}

function buildManualProposalBodyWithOutline(
  proposalType: ProposalType,
  title: string,
  base: { id: string; title: string; type: string; collection: string; summary: string; excerpt: string } | null,
  body?: string,
): string {
  if (body && body.trim()) return body
  return buildManualProposalBody(proposalType, title, base)
}

function toUpdatePayload(value: unknown): ProposalUpdatePayload | null {
  if (!value || typeof value !== 'object') return null
  const candidate = value as Record<string, unknown>
  const payload: ProposalUpdatePayload = {}
  if (candidate.title !== undefined) {
    if (typeof candidate.title !== 'string') return null
    payload.title = candidate.title
  }
  if (candidate.summary !== undefined) {
    if (typeof candidate.summary !== 'string') return null
    payload.summary = candidate.summary
  }
  if (candidate.body !== undefined) {
    if (typeof candidate.body !== 'string') return null
    payload.body = candidate.body
  }
  if (candidate.related !== undefined) {
    if (!isStringArrayRecord(candidate.related)) return null
    payload.related = candidate.related
  }
  if (candidate.visibility !== undefined) {
    if (candidate.visibility !== 'player-facing' && candidate.visibility !== 'dm-only') return null
    payload.visibility = candidate.visibility
  }
  if (candidate.tags !== undefined) {
    if (!isStringArrayRecord(candidate.tags)) return null
    payload.tags = candidate.tags
  }
  return payload
}

function scaffoldProposal(payload: ProposalCreatePayload, readMode: 'live' | 'planning'): { filePath: string; returnTo?: string } | { conflict: string; error?: string } {
  const folder = getProposalFolder(payload.type)
  const slug = titleToSlug(payload.title)
  const id = `proposals/${folder}/${slug}`
  const dir = join(PROPOSALS_ROOT, folder)
  const filePath = join(dir, `${slug}.proposed.md`)

  if (existsSync(filePath)) {
    return { conflict: `A proposal with slug '${slug}' already exists in ${folder}.` }
  }

  mkdirSync(dir, { recursive: true })

  const base = payload.corpusAnchorEntity
    ? loadCorpusAnchorEntity(payload.corpusAnchorEntity, readMode)
    : null
  if (payload.corpusAnchorEntity && !base) {
    return { conflict: `Could not resolve base corpus entity: ${payload.corpusAnchorEntity}` }
  }

  const related: Record<string, string[]> = {}
  if (payload.related) {
    for (const [key, value] of Object.entries(payload.related)) {
      related[key] = [...value]
    }
  }
  if (payload.context?.parentProposalId) {
    related.scenes = [payload.context.parentProposalId]
  }

  const frontmatter: Record<string, unknown> = {
    id,
    proposal_type: payload.type,
    title: payload.title,
    status: 'proposed',
    canonical: 'provisional',
    visibility: payload.visibility ?? 'dm-only',
    created_at: new Date().toISOString(),
    promote_target: getPromoteTarget(payload.type) ?? '',
    summary: payload.summary ?? '',
    ...(payload.corpusAnchorEntity ? {
      corpus_anchor_entity: payload.corpusAnchorEntity,
      corpus_named: true,
    } : {}),
    ...(Object.keys(related).length ? { related } : {}),
    ...(payload.tags && Object.keys(payload.tags).length ? { tags: payload.tags } : {}),
  }

  const body = buildManualProposalBodyWithOutline(payload.type, payload.title, base, payload.body)
  writeProposalFrontmatter(filePath, frontmatter, body)
  return { filePath, returnTo: payload.context?.returnTo }
}

export async function handleProposalApiRequest(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<boolean> {
  if (!req.url) return false

  const url = new URL(req.url, 'http://localhost')
  const pathname = url.pathname
  const path = pathname.startsWith('/api/v1/proposals')
    ? pathname
    : pathname.startsWith('/v1/proposals')
      ? pathname
      : null
  if (!path) return false

  const readMode = parseReadMode(url.searchParams.get('mode'))
  const prefix = path.startsWith('/api/v1/proposals') ? '/api/v1/proposals' : '/v1/proposals'
  const remainder = path.slice(prefix.length).replace(/^\/+/, '')
  const segments = remainder ? remainder.split('/') : []
  const proposalId = segments[0] ? decodeURIComponent(segments[0]) : ''
  const action = segments[1] ?? ''

  try {
    if (req.method === 'GET' && !proposalId) {
      const summaries = proposalFiles()
        .map((file) => proposalSummaryFrom(file))
        .sort((a, b) => a.title.localeCompare(b.title))

      sendJson(res, 200, {
        mode: readMode,
        count: summaries.length,
        proposals: summaries,
      })
      return true
    }

    if (req.method === 'GET' && proposalId === 'resolve' && !action) {
      const rawIds = url.searchParams.get('ids') ?? ''
      const ids = rawIds.split(',').map((s) => s.trim()).filter(Boolean)
      if (!ids.length) {
        sendError(res, 400, 'ids query parameter is required.', 'invalid_request_error')
        return true
      }
      const candidates = loadResolveCandidates()
      const items = ids.map((id) => resolveProposalOrPromotedEntity(id, candidates))
      sendJson(res, 200, { items })
      return true
    }

    if (req.method === 'POST' && proposalId === 'generate' && !action) {
      const payload = toGeneratePayload(await readJsonBody(req))
      if (!payload) {
        sendError(res, 400, 'Invalid generate payload. Expected { type, prompt }.', 'invalid_request_error')
        return true
      }
      const issues = contextIssues(payload.context)
      if (issues.length) {
        sendJson(res, 422, { error: { message: 'Invalid proposal context.', type: 'validation_error', issues } })
        return true
      }
      const generated = await generateProposalFromPrompt(contextualPrompt(payload.prompt, payload.context), payload.type, payload.llmMode)
      if (!generated.proposalPath) {
        sendError(res, 500, 'Proposal generation did not produce an output file.', 'server_error')
        return true
      }
      const responseBody: Record<string, unknown> = {
        mode: readMode,
        validationStatus: generated.validationStatus,
        proposal: proposalDetailFrom(generated.proposalPath),
      }
      if (payload.context?.returnTo) responseBody.returnTo = payload.context.returnTo
      sendJson(res, 200, responseBody)
      return true
    }

    if (req.method === 'POST' && !proposalId) {
      const payload = toCreatePayload(await readJsonBody(req))
      if (!payload) {
        sendError(res, 400, 'Invalid create payload. Expected { type, title }.', 'invalid_request_error')
        return true
      }
      const issues = contextIssues(payload.context)
      if (issues.length) {
        sendJson(res, 422, { error: { message: 'Invalid proposal context.', type: 'validation_error', issues } })
        return true
      }
      const scaffold = scaffoldProposal(payload, readMode)
      if ('conflict' in scaffold) {
        sendError(res, scaffold.error ? 400 : 409, scaffold.conflict, scaffold.error ? 'invalid_request_error' : 'conflict_error')
        return true
      }
      const responseBody: Record<string, unknown> = {
        mode: readMode,
        proposal: proposalDetailFrom(scaffold.filePath),
      }
      if (scaffold.returnTo) responseBody.returnTo = scaffold.returnTo
      sendJson(res, 201, responseBody)
      return true
    }

    const filePath = proposalPathForId(proposalId)
    if (!filePath) {
      sendError(res, 404, `Proposal not found: ${proposalId}`, 'not_found_error')
      return true
    }

    if (req.method === 'GET' && proposalId && !action) {
      sendJson(res, 200, {
        mode: readMode,
        proposal: proposalDetailFrom(filePath),
      })
      return true
    }

    if ((req.method === 'DELETE' && proposalId && !action) || (req.method === 'POST' && proposalId && action === 'delete')) {
      const result = deleteProposalFile(filePath)
      if (result === 'promoted') {
        sendError(res, 409, 'Cannot delete a promoted proposal.', 'invalid_request_error')
        return true
      }
      sendJson(res, 200, {
        mode: readMode,
        id: proposalId,
        deleted: true,
      })
      return true
    }

    if (req.method === 'PUT' && proposalId && !action) {
      const { frontmatter, body } = readProposalBody(filePath)
      if (String(frontmatter.status) === 'promoted') {
        sendError(res, 409, 'Cannot update a promoted proposal.', 'invalid_request_error')
        return true
      }
      const payload = toUpdatePayload(await readJsonBody(req))
      if (!payload) {
        sendError(res, 400, 'Invalid update payload.', 'invalid_request_error')
        return true
      }
      const nextFrontmatter: Record<string, unknown> = { ...frontmatter }
      if (payload.title !== undefined) nextFrontmatter.title = payload.title
      if (payload.summary !== undefined) nextFrontmatter.summary = payload.summary
      if (payload.related !== undefined) nextFrontmatter.related = payload.related
      if (payload.visibility !== undefined) nextFrontmatter.visibility = payload.visibility
      if (payload.tags !== undefined) nextFrontmatter.tags = payload.tags
      const nextBody = payload.body !== undefined ? payload.body : body
      writeProposalFrontmatter(filePath, nextFrontmatter, nextBody)
      sendJson(res, 200, {
        mode: readMode,
        proposal: proposalDetailFrom(filePath),
      })
      return true
    }

    if (req.method === 'PATCH' && action === 'review') {
      const payload = toReviewPayload(await readJsonBody(req))
      if (!payload) {
        sendError(res, 400, 'Invalid proposal review payload.')
        return true
      }

      const { frontmatter, body } = readProposalBody(filePath)
      const reviewed = payload.reviewed ?? true
      const nextFrontmatter: Record<string, unknown> = {
        ...frontmatter,
        reviewed,
        review_status: payload.review_status ?? (reviewed ? 'approved' : 'pending'),
        reviewed_at: new Date().toISOString(),
      }

      if (payload.review_notes !== undefined) {
        nextFrontmatter.review_notes = payload.review_notes
      }

      writeProposalFrontmatter(filePath, nextFrontmatter, body)
      sendJson(res, 200, {
        mode: readMode,
        proposal: proposalDetailFrom(filePath),
      })
      return true
    }

    if (req.method === 'POST' && action === 'ai-review') {
      try {
        const { frontmatter, body } = readProposalBody(filePath)
        const related = (frontmatter.related ?? {}) as Record<string, string[]>
        const proposalType = String(frontmatter.proposal_type ?? 'unknown')
        const validation = validateProposalFile(filePath)
        const review = await runAiReview(body, proposalType, related, validation.issues)

        const nextFrontmatter: Record<string, unknown> = { ...frontmatter, ai_review: review }
        writeProposalFrontmatter(filePath, nextFrontmatter, body)
        sendJson(res, 200, {
          mode: readMode,
          proposal: proposalDetailFrom(filePath),
          review,
        })
      } catch (err) {
        sendError(res, 500, err instanceof Error ? err.message : 'AI review failed.', 'server_error')
      }
      return true
    }

    if (req.method === 'POST' && action === 'ai-review-apply') {
      const payload = await readJsonBody(req) as { recommendationIndex?: number }
      const index = payload?.recommendationIndex
      if (typeof index !== 'number') {
        sendError(res, 400, 'Missing recommendationIndex.', 'invalid_request_error')
        return true
      }

      const { frontmatter, body } = readProposalBody(filePath)
      const review = frontmatter.ai_review as { recommendations?: unknown[] } | undefined
      const rec = review?.recommendations?.[index]
      if (!rec) {
        sendError(res, 404, `No recommendation at index ${index}.`, 'not_found_error')
        return true
      }

      const { body: newBody, frontmatter: newFm, applied, error } = applyRecommendation(body, frontmatter, rec as any)
      if (!applied) {
        sendError(res, 422, error || 'Could not apply recommendation.', 'invalid_request_error')
        return true
      }

      // Mark recommendation applied in frontmatter
      const updatedRecs = [...(review!.recommendations as any[])]
      updatedRecs[index] = { ...updatedRecs[index], applied: true }
      const finalFm: Record<string, unknown> = {
        ...newFm,
        ai_review: { ...review, recommendations: updatedRecs },
      }
      writeProposalFrontmatter(filePath, finalFm, newBody)
      sendJson(res, 200, {
        mode: readMode,
        proposal: proposalDetailFrom(filePath),
      })
      return true
    }

    if (req.method === 'POST' && action === 'promote') {
      const payload = toPromotePayload(await readJsonBody(req)) ?? {}
      const result = await promoteProposal(filePath, MONOREPO_ROOT, payload.overwrite ?? false, payload.force ?? false)

      if (!result.success) {
        const statusCode = result.error?.toLowerCase().includes('validation failed') ? 409 : 400
        if (statusCode === 409) {
          sendJson(res, statusCode, {
            error: {
              message: 'Proposal promotion blocked by validation failures.',
              type: 'validation_error',
            },
            issues: result.validationIssues,
            result,
          })
        } else {
          sendError(res, statusCode, result.error || 'Proposal promotion failed.', 'invalid_request_error')
        }
        return true
      }

      sendJson(res, 200, {
        mode: readMode,
        result,
        proposal: proposalDetailFrom(filePath),
      })
      return true
    }

    sendError(res, 405, 'Method not allowed.', 'invalid_request_error')
    return true
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Proposal API request failed.'
    sendError(res, 500, message, 'server_error')
    return true
  }
}
