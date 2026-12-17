import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'fs'
import { createHash, randomUUID } from 'crypto'
import { dirname, join } from 'path'
import fg from 'fast-glob'
import matter from 'gray-matter'
import { INDEX_DIR, PROPOSALS_ROOT, STATE_ROOT } from '../paths.js'
import type { EntityMap } from '../types.js'
import { refreshChapterState } from './chapterRefresh.js'
import { callLlmModel } from '../llmClient.js'
import { cleanInlineMarkdown } from '../proposals/renderers/markdownHelpers.js'

type ChapterFileKey = 'progress' | 'facts' | 'handouts' | 'beats' | 'radar' | 'triggers' | 'scenes' | 'plan' | 'artifact-suggestions'

type FactRecord = {
  id: string
  scene?: string
  knowledgeStatus: string
  revealed: boolean
}

type HandoutRecord = {
  id: string
  scene?: string
  posted: boolean
}

type BeatRecord = {
  id: string
  scene?: string
  completed: boolean
  prose?: string
}

type ChapterFactsState = {
  facts: FactRecord[]
}

type ChapterHandoutsState = {
  handouts: HandoutRecord[]
}

type ChapterBeatsState = {
  beats: BeatRecord[]
}

type ChapterProgressState = {
  currentCheckpoint: {
    id: string
    index: number
    label: string
    pauseLabel: string | null
    pauseClass: string | null
    recap: string[]
  }
  checkpoints: Array<{
    id: string
    index: number
    label: string
    pauseLabel: string | null
    pauseClass: string | null
    recap: string[]
  }>
  coverage: {
    facts: { completed: number; total: number }
    handouts: { completed: number; total: number }
    beats: { completed: number; total: number }
    percent: number
  }
}

type ChapterPlanBeat = {
  id: string
  label: string
  desc: string
  prose?: string
  sourceRef?: string | null
}

type ChapterPlanFact = {
  id: string
  label: string
  desc?: string
  sourceRef?: string | null
}

type ChapterPlanHandout = {
  id: string
  label: string
  desc?: string
  artifactRef?: string | null
}

type ChapterPlanSubscene = {
  id: string
  label: string
  summary: string
  order: number
  purpose: string
  location: string
  pressure: string
  choices: string[]
  clues: string[]
  failure: string
  exitState: string
  npcs?: string[]
  adversaries?: string[]
  places?: string[]
  items?: string[]
  beats: ChapterPlanBeat[]
  facts: ChapterPlanFact[]
  handouts: ChapterPlanHandout[]
}

type ChapterPlanEncounter = ChapterPlanSubscene

type ChapterSceneSubscene = ChapterPlanSubscene & {
  completed?: boolean
  played?: boolean
  playedAt?: string | null
  materializationLocked?: boolean
}

type ChapterSceneEncounter = ChapterPlanEncounter & {
  completed?: boolean
  played?: boolean
  playedAt?: string | null
  materializationLocked?: boolean
}

type ChapterArtifactSuggestion = {
  kind: 'vtt-scene' | 'battle-map' | 'token' | 'handout' | 'scene-art'
  label: string
  reason: string
  tableUse: string
  prompt: string
  negativePrompt?: string
  priority: 'high' | 'medium' | 'low'
  artifactRef?: string | null
}

type ChapterArtifactSuggestionUnit = {
  id: string
  scopeType: 'scene' | 'subscene' | 'encounter'
  scopeId: string
  scopeLabel: string
  sourceHash: string
  version: number
  suggestions: ChapterArtifactSuggestion[]
}

type ChapterArtifactSuggestionsState = {
  id: string
  type: 'chapter-artifact-suggestions'
  campaign: string
  chapterId: string
  source: string
  importStatus: string
  version: number
  generatedAt: string
  model: string
  units: ChapterArtifactSuggestionUnit[]
}

type ChapterPlanTrigger = {
  on: 'fact' | 'beat' | 'handout'
  id: string
  threadId: string
  setStatus: 'hot' | 'simmering' | 'dormant' | 'closed' | 'abandoned'
}

type ChapterPlanScene = {
  id: string
  label: string
  kind: string
  order: number
  summary: string
  completed?: boolean
  played?: boolean
  playedAt?: string | null
  materializationLocked?: boolean
  artifactRef?: string | null
  checkpoint?: {
    label?: string
    pauseLabel?: string | null
  } | null
  npcs?: string[]
  places?: string[]
  adversaries?: string[]
  items?: string[]
  clueRefs?: string[]
  handoutRefs?: string[]
  factionRefs?: string[]
  encounterRefs?: string[]
  conceptRefs?: string[]
  forceRefs?: string[]
  subscenes: ChapterSceneSubscene[]
  encounters: ChapterSceneEncounter[]
  beats: ChapterPlanBeat[]
  facts: ChapterPlanFact[]
  handouts: ChapterPlanHandout[]
  triggers: ChapterPlanTrigger[]
}

function isSceneMaterializationLocked(scene: { played?: unknown; materializationLocked?: unknown }): boolean {
  return scene.played === true || scene.materializationLocked === true || (scene as { completed?: unknown }).completed === true
}

function isSceneSealed(scene: { played?: unknown; materializationLocked?: unknown }): boolean {
  return scene.played === true || scene.materializationLocked === true
}

function markScenePlayedLock(scene: Record<string, any>, playedAt: string, target?: Record<string, any>): void {
  scene.materializationLocked = true
  scene.playedAt = typeof scene.playedAt === 'string' && scene.playedAt.trim().length > 0 ? scene.playedAt : playedAt
  if (target && target !== scene) {
    target.played = true
    target.materializationLocked = true
    target.playedAt = typeof target.playedAt === 'string' && target.playedAt.trim().length > 0 ? target.playedAt : playedAt
    return
  }
  scene.played = true
}

function findSealedSceneForTrackedItem(scenesState: any, sceneId: unknown): { id?: string } | null {
  if (typeof sceneId !== 'string') return null
  const scenes = Array.isArray(scenesState?.scenes) ? scenesState.scenes : []
  const scene = scenes.find((entry: { id?: string }) => entry.id === sceneId)
  return scene && isSceneSealed(scene) ? scene : null
}

type ChapterPlanThread = {
  threadId: string
  hook: string
  cueSceneIds?: string[]
}

type CreateWorldThreadInput = {
  id?: string
  name: string
  type?: string
  origin?: string
  defaultStatus?: string
  summary?: string
  pokeWhen?: string
  closesWhen?: string
}

type ChapterPlanCheckpoint = {
  id: string
  index: number
  label: string
  sceneIds: string[]
  pauseLabel?: string | null
}

type SceneCheckpoint = {
  label?: string
  pauseLabel?: string | null
}

type ChapterPlan = {
  id: string
  type: 'chapter-plan'
  campaign: string
  chapterId: string
  source: string
  importStatus: string
  title: string
  updatedAt?: string
  notes?: string
  workingSet?: string[]
  scenes: ChapterPlanScene[]
  threads: ChapterPlanThread[]
  checkpoints: ChapterPlanCheckpoint[]
}

type ProposalReferenceStatus = 'promoted' | 'reviewed' | 'proposed' | 'missing'

type ChapterPlanReferenceStatus = {
  proposalId: string
  status: ProposalReferenceStatus
  title?: string
  proposalType?: string
  reviewStatus?: string
  promoteTarget?: string
}

type ChapterPlanReadResult = {
  plan: ChapterPlan
  referenceStatuses: ChapterPlanReferenceStatus[]
}

type ChapterPlanMaterializeResult = {
  chapterId: string
  bundle: ChapterStateBundle
  writtenFiles: string[]
  skippedLockedSceneIds: string[]
}

type ChapterPlanMaterializeRequest = {
  sceneIds?: string[]
}

type ProposalRecord = {
  id: string
  title: string
  proposalType: string
  status: string
  reviewStatus: string
  promoteTarget: string
}

type EntityRecord = {
  id: string
  title: string
  type: string
}

type StateMutationResult = {
  fact?: FactRecord
  handout?: HandoutRecord
  beat?: BeatRecord
  thread?: { id: string; currentStatus: string }
  worldThreads: any
  playerKnowledge: any
  progress: any | null
}

type CheckpointMutationResult = {
  progress: any
}

type ClockMutationResult = {
  clock: any
}

type SessionCloseSummary = {
  chapterId: string
  sessionId: number | string | null
  clock: {
    value: number
    max: number
  }
  coverage: {
    facts: { completed: number; total: number }
    handouts: { completed: number; total: number }
    beats: { completed: number; total: number }
    percent: number
  }
  openThreads: Array<{
    id: string
    name: string
    status: string
  }>
  review?: {
    title?: string
    tableSummary?: string
    stateChanges?: string
    dmNotes?: string
    nextSession?: string
  }
  published?: boolean
  exportPaths: string[]
}

type SessionCloseReviewInput = {
  title?: string
  tableSummary?: string
  stateChanges?: string
  dmNotes?: string
  nextSession?: string
}

type SessionCloseResult = {
  summary: SessionCloseSummary
  pathsWritten: string[]
  logEntry: {
    action: string
    targetId: string
  }
}

type ChapterStateBundle = {
  chapterId: string
  progress: any | null
  artifactSuggestions: ChapterArtifactSuggestionsState | null
  facts: any | null
  handouts: any | null
  beats: any | null
  radar: any | null
  triggers: any | null
  scenes: any | null
}

type CampaignState = {
  currentChapter?: number | null
  currentSession?: number | null
  currentScene?: string | null
  currentLocation?: string | null
  lockedChapters?: string[] | null
  [key: string]: any
}

type ChapterSummary = {
  id: string
  locked: boolean
  current: boolean
}

const CHAPTER_FILES: Record<ChapterFileKey, string> = {
  progress: 'progress.json',
  facts: 'facts.json',
  handouts: 'handouts.json',
  beats: 'beats.json',
  radar: 'radar.json',
  triggers: 'triggers.json',
  scenes: 'scenes.json',
  plan: 'plan.json',
  'artifact-suggestions': 'artifact-suggestions.json',
}

export class StateServiceError extends Error {
  statusCode: number
  type: string
  issues?: string[]

  constructor(statusCode: number, message: string, type = 'invalid_request_error', issues?: string[]) {
    super(message)
    this.statusCode = statusCode
    this.type = type
    this.issues = issues
  }
}

function readJsonFile(filePath: string): any {
  return JSON.parse(readFileSync(filePath, 'utf8'))
}

function writeJsonAtomic(filePath: string, data: unknown): void {
  mkdirSync(dirname(filePath), { recursive: true })
  const tmpPath = `${filePath}.${randomUUID()}.tmp`
  writeFileSync(tmpPath, JSON.stringify(data, null, 2) + '\n', 'utf8')
  renameSync(tmpPath, filePath)
}

function appendLog(filePath: string, event: Record<string, unknown>): void {
  mkdirSync(dirname(filePath), { recursive: true })
  appendFileSync(filePath, JSON.stringify(event) + '\n', 'utf8')
}

function chapterFilePath(root: string, chapterId: string, key: ChapterFileKey): string {
  return join(root, 'chapters', chapterId, CHAPTER_FILES[key])
}

function readOptionalChapterFile(root: string, chapterId: string, key: ChapterFileKey): any | null {
  const filePath = chapterFilePath(root, chapterId, key)
  if (!existsSync(filePath)) return null
  return readJsonFile(filePath)
}

function readRequiredChapterFile(root: string, chapterId: string, key: ChapterFileKey): any {
  const filePath = chapterFilePath(root, chapterId, key)
  if (!existsSync(filePath)) {
    throw new StateServiceError(404, `Missing chapter state file "${CHAPTER_FILES[key]}" for ${chapterId}.`, 'not_found_error')
  }
  return readJsonFile(filePath)
}

function buildCoverage(facts: ChapterFactsState, handouts: ChapterHandoutsState, beats: ChapterBeatsState) {
  const factCoverage = { completed: facts.facts.filter((fact) => fact.revealed).length, total: facts.facts.length }
  const handoutCoverage = { completed: handouts.handouts.filter((handout) => handout.posted).length, total: handouts.handouts.length }
  const beatCoverage = { completed: beats.beats.filter((beat) => beat.completed).length, total: beats.beats.length }
  const totalCompleted = factCoverage.completed + handoutCoverage.completed + beatCoverage.completed
  const totalItems = factCoverage.total + handoutCoverage.total + beatCoverage.total

  return {
    facts: factCoverage,
    handouts: handoutCoverage,
    beats: beatCoverage,
    percent: totalItems > 0 ? Math.round((totalCompleted / totalItems) * 100) : 0,
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function hashJson(value: unknown): string {
  return createHash('sha256').update(JSON.stringify(value)).digest('hex')
}

function extractJsonPayload(text: string): string {
  const trimmed = text.trim()
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i)
  if (fenced?.[1]) return fenced[1].trim()
  const start = trimmed.indexOf('{')
  const end = trimmed.lastIndexOf('}')
  if (start >= 0 && end > start) return trimmed.slice(start, end + 1).trim()
  return trimmed
}

function chapterArtifactModel(): string {
  return process.env.KARSAC_ARTIFACT_MODEL?.trim() || process.env.KARSAC_REVIEW_MODEL?.trim() || 'claude-sonnet-4-6'
}

function buildArtifactUnitPayload(scene: ChapterPlanScene, scopeType: 'scene' | 'subscene' | 'encounter', scopeId: string, scopeLabel: string, content: Record<string, unknown>): Record<string, unknown> {
  return {
    scopeType,
    scopeId,
    scopeLabel,
    sceneId: scene.id,
    sceneLabel: scene.label,
    sceneSummary: scene.summary,
    content,
  }
}

function buildArtifactSuggestionPrompt(chapterId: string, chapterTitle: string, unit: Record<string, unknown>): string {
  return [
    'You are advising a GM on which table-facing artefacts are worth creating for this chapter unit.',
    'Return STRICT JSON only. No markdown, no commentary, no code fences.',
    'Only suggest an artefact if it is materially useful at the table.',
    'If the unit does not justify an artefact, return {"suggestions":[]}.',
    'Do not force every scene to have something.',
    '',
    `Chapter: ${chapterId}`,
    chapterTitle ? `Title: ${chapterTitle}` : '',
    `Unit: ${JSON.stringify(unit)}`,
    '',
    'Allowed suggestion kinds:',
    '- vtt-scene: a scene card or VTT scene frame when the table needs a visual anchor.',
    '- battle-map: only when spatial layout, tactical movement, or terrain meaningfully matters.',
    '- token: only when an NPC/adversary needs repeated visual identification at the table.',
    '- handout: only when players should read, hold, or refer to a prop.',
    '- scene-art: only when a visual mood anchor helps the table understand the moment.',
    '',
    'Each suggestion must include:',
    '- kind',
    '- label',
    '- reason',
    '- tableUse',
    '- prompt',
    '- priority (high, medium, low)',
    '- optional negativePrompt',
    '',
    'Keep prompts concise, specific, and suitable for a raster image generator.',
    'Do not suggest multiple weak artefacts where one is enough.',
    'Prefer empty suggestions over filler.',
  ].filter(Boolean).join('\n')
}

function defaultArtifactSuggestionsState(chapterId: string): ChapterArtifactSuggestionsState {
  return {
    id: `${chapterId}-artifact-suggestions`,
    type: 'chapter-artifact-suggestions',
    campaign: 'karsac',
    chapterId,
    source: 'chapter-plan',
    importStatus: 'live',
    version: 0,
    generatedAt: new Date().toISOString(),
    model: chapterArtifactModel(),
    units: [],
  }
}

export interface StateService {
  readCampaignState(): any
  readPlayerKnowledge(): any
  readWorldThreads(): any
  readChapterList(): ChapterSummary[]
  readChapterState(chapterId: string): ChapterStateBundle
  readChapterPlan(chapterId: string): ChapterPlanReadResult
  readArtifactSuggestions(chapterId: string): ChapterArtifactSuggestionsState
  generateArtifactSuggestions(chapterId: string, sceneIds?: string[]): Promise<ChapterArtifactSuggestionsState>
  writeChapterPlan(chapterId: string, plan: unknown): ChapterPlanReadResult
  patchChapterPlan(chapterId: string, patch: unknown): ChapterPlanReadResult
  materializeChapterPlan(chapterId: string, request?: ChapterPlanMaterializeRequest): ChapterPlanMaterializeResult
  revealFact(chapterId: string, factId: string): StateMutationResult
  hideFact(chapterId: string, factId: string): StateMutationResult
  postHandout(chapterId: string, handoutId: string): StateMutationResult
  unpostHandout(chapterId: string, handoutId: string): StateMutationResult
  markBeat(chapterId: string, beatId: string): StateMutationResult
  unmarkBeat(chapterId: string, beatId: string): StateMutationResult
  setSceneCompletion(chapterId: string, sceneId: string, completed: boolean, subsceneId?: string, encounterId?: string): ChapterStateBundle
  sealCompletedScenes(chapterId: string): ChapterStateBundle
  createWorldThread(input: CreateWorldThreadInput): any
  setThreadStatus(chapterId: string, threadId: string, status: string): StateMutationResult
  setCheckpoint(chapterId: string, checkpointIndex: number): CheckpointMutationResult
  setClock(value: number): ClockMutationResult
  setCurrentSession(sessionId: number | null): { campaign: CampaignState }
  previewSessionClose(chapterId?: string): { summary: SessionCloseSummary }
  closeSession(review?: SessionCloseReviewInput, chapterId?: string): SessionCloseResult
  setChapterLock(chapterId: string, locked: boolean): { campaign: CampaignState; chapterList: ChapterSummary[] }
  setCurrentChapter(chapterId: string, lockCurrent?: boolean): {
    campaign: CampaignState
    chapter: ChapterStateBundle
    chapterList: ChapterSummary[]
    worldThreads: any
    playerKnowledge: any
  }
}

export function createStateService(stateRoot = STATE_ROOT): StateService {
  const logPath = join(stateRoot, 'state-log.ndjson')
  const chaptersRoot = join(stateRoot, 'chapters')

  function readCampaignState(): CampaignState {
    return readJsonFile(join(stateRoot, 'campaign-state.json'))
  }

  function writeCampaignState(campaign: CampaignState): void {
    writeJsonAtomic(join(stateRoot, 'campaign-state.json'), campaign)
  }

  function readLockedChapters(campaign: CampaignState): string[] {
    return Array.isArray(campaign.lockedChapters)
      ? campaign.lockedChapters.filter((chapterId): chapterId is string => typeof chapterId === 'string')
      : []
  }

  function isChapterLocked(campaign: CampaignState, chapterId: string): boolean {
    return readLockedChapters(campaign).includes(chapterId)
  }

  function assertChapterWritable(campaign: CampaignState, chapterId: string): void {
    if (isChapterLocked(campaign, chapterId)) {
      throw new StateServiceError(403, `Chapter "${chapterId}" is locked.`, 'forbidden_error')
    }
  }

  function readChapterIds(): string[] {
    if (!existsSync(chaptersRoot)) return []
    return readdirSync(chaptersRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && /^chapter-\d+$/.test(entry.name))
      .map((entry) => entry.name)
      .sort((a, b) => Number(a.slice(8)) - Number(b.slice(8)))
  }

  function readChapterList(): ChapterSummary[] {
    const campaign = readCampaignState()
    const currentChapterId = typeof campaign.currentChapter === 'number' ? `chapter-${campaign.currentChapter}` : null
    const lockedChapters = new Set(readLockedChapters(campaign))
    return readChapterIds().map((id) => ({
      id,
      locked: lockedChapters.has(id),
      current: currentChapterId === id,
    }))
  }

  function readPlayerKnowledge(): any {
    return readJsonFile(join(stateRoot, 'player-knowledge.json'))
  }

  function readWorldThreads(): any {
    return readJsonFile(join(stateRoot, 'world-threads.json'))
  }

  function currentChapterId(campaign: CampaignState): string {
    if (typeof campaign.currentChapter !== 'number' || !Number.isInteger(campaign.currentChapter)) {
      throw new StateServiceError(400, 'Campaign state does not have a valid currentChapter.', 'invalid_request_error')
    }
    return `chapter-${campaign.currentChapter}`
  }

  function relativeStatePath(...parts: string[]): string {
    return join('corpus', 'state', ...parts)
  }

  function sessionClosePaths(chapterId: string, sessionId: number | string | null): { jsonPath: string; markdownPath: string; targetId: string } {
    const sessionLabel = sessionId == null ? 'session-unknown' : `session-${sessionId}`
    const targetId = `${sessionLabel}-${chapterId}`
    return {
      jsonPath: join(stateRoot, 'session-close', `${targetId}.summary.json`),
      markdownPath: join(stateRoot, 'session-close', `${targetId}.summary.md`),
      targetId,
    }
  }

  function buildSessionCloseSummary(chapterIdOverride?: string): SessionCloseSummary {
    const campaign = readCampaignState()
    const chapterId = chapterIdOverride || currentChapterId(campaign)
    if (!readChapterIds().includes(chapterId)) {
      throw new StateServiceError(404, `Unknown chapter "${chapterId}".`, 'not_found_error')
    }
    const facts = readRequiredChapterFile(stateRoot, chapterId, 'facts') as ChapterFactsState
    const handouts = (readOptionalChapterFile(stateRoot, chapterId, 'handouts') ?? { handouts: [] }) as ChapterHandoutsState
    const beats = (readOptionalChapterFile(stateRoot, chapterId, 'beats') ?? { beats: [] }) as ChapterBeatsState
    const coverage = buildCoverage(facts, handouts, beats)
    const threads = readWorldThreads()
    const openThreads = Array.isArray(threads.threads)
      ? threads.threads
        .filter((thread: { currentStatus?: string }) => {
          const status = String(thread.currentStatus ?? '').toLowerCase()
          return status === 'hot' || status === 'simmering' || status === 'dormant'
        })
        .map((thread: { id: string; name?: string; currentStatus?: string }) => ({
          id: thread.id,
          name: thread.name ?? thread.id,
          status: String(thread.currentStatus ?? 'unknown'),
        }))
      : []
    const paths = sessionClosePaths(chapterId, campaign.currentSession ?? null)

    return {
      chapterId,
      sessionId: campaign.currentSession ?? null,
      clock: {
        value: Number(campaign.clock?.value) || 0,
        max: Number(campaign.clock?.max) || 16,
      },
      coverage,
      openThreads,
      published: existsSync(paths.jsonPath) || existsSync(paths.markdownPath),
      exportPaths: [
        relativeStatePath('session-close', `${paths.targetId}.summary.json`),
        relativeStatePath('session-close', `${paths.targetId}.summary.md`),
      ],
    }
  }

  function renderSessionCloseMarkdown(summary: SessionCloseSummary): string {
    const threadLines = summary.openThreads.length
      ? summary.openThreads.map((thread) => `- ${thread.name} (\`${thread.id}\`) — ${thread.status}`).join('\n')
      : '- None'
    const review = summary.review ?? {}
    const title = review.title?.trim() || 'Session Close Summary'

    return [
      `# ${title}`,
      '',
      `- Chapter: \`${summary.chapterId}\``,
      `- Session: \`${summary.sessionId ?? 'unknown'}\``,
      `- Clock: ${summary.clock.value}/${summary.clock.max}`,
      `- Coverage: ${summary.coverage.percent}%`,
      '',
      `## Table Summary`,
      '',
      review.tableSummary?.trim() || '_No table summary recorded._',
      '',
      `## State Changes`,
      '',
      review.stateChanges?.trim() || '_No state changes recorded._',
      '',
      `## DM Notes`,
      '',
      review.dmNotes?.trim() || '_No DM notes recorded._',
      '',
      `## Next Session`,
      '',
      review.nextSession?.trim() || '_No next-session notes recorded._',
      '',
      `## Coverage`,
      '',
      `- Facts: ${summary.coverage.facts.completed}/${summary.coverage.facts.total}`,
      `- Handouts: ${summary.coverage.handouts.completed}/${summary.coverage.handouts.total}`,
      `- Beats: ${summary.coverage.beats.completed}/${summary.coverage.beats.total}`,
      '',
      `## Open Threads`,
      '',
      threadLines,
      '',
      `## Export Paths`,
      '',
      ...summary.exportPaths.map((path) => `- \`${path}\``),
      '',
    ].join('\n')
  }

  function readChapterState(chapterId: string): ChapterStateBundle {
    return {
      chapterId,
      progress: readOptionalChapterFile(stateRoot, chapterId, 'progress'),
      artifactSuggestions: readOptionalChapterFile(stateRoot, chapterId, 'artifact-suggestions'),
      facts: readOptionalChapterFile(stateRoot, chapterId, 'facts'),
      handouts: readOptionalChapterFile(stateRoot, chapterId, 'handouts'),
      beats: readOptionalChapterFile(stateRoot, chapterId, 'beats'),
      radar: readOptionalChapterFile(stateRoot, chapterId, 'radar'),
      triggers: readOptionalChapterFile(stateRoot, chapterId, 'triggers'),
      scenes: readOptionalChapterFile(stateRoot, chapterId, 'scenes'),
    }
  }

  function readArtifactSuggestionsState(chapterId: string): ChapterArtifactSuggestionsState {
    return (readOptionalChapterFile(stateRoot, chapterId, 'artifact-suggestions') ?? defaultArtifactSuggestionsState(chapterId)) as ChapterArtifactSuggestionsState
  }

  function extractSceneUnits(plan: ChapterPlan, selectedSceneIds?: Set<string>): Array<{
    scopeType: 'scene' | 'subscene' | 'encounter'
    scopeId: string
    scopeLabel: string
    payload: Record<string, unknown>
  }> {
    const units: Array<{
      scopeType: 'scene' | 'subscene' | 'encounter'
      scopeId: string
      scopeLabel: string
      payload: Record<string, unknown>
    }> = []
    for (const scene of plan.scenes) {
      if (selectedSceneIds && !selectedSceneIds.has(scene.id)) continue
      units.push({
        scopeType: 'scene',
        scopeId: scene.id,
        scopeLabel: scene.label,
        payload: buildArtifactUnitPayload(scene, 'scene', scene.id, scene.label, {
          kind: scene.kind,
          summary: scene.summary,
          checkpoint: scene.checkpoint ?? null,
          npcs: scene.npcs ?? [],
          adversaries: scene.adversaries ?? [],
          places: scene.places ?? [],
          items: scene.items ?? [],
          clueRefs: scene.clueRefs ?? [],
          handoutRefs: scene.handoutRefs ?? [],
          factionRefs: scene.factionRefs ?? [],
          subscenes: scene.subscenes.map((subscene) => ({
            id: subscene.id,
            label: subscene.label,
            summary: subscene.summary,
            purpose: subscene.purpose,
            location: subscene.location,
            pressure: subscene.pressure,
            choices: subscene.choices,
            clues: subscene.clues,
            failure: subscene.failure,
            exitState: subscene.exitState,
            beats: subscene.beats.map((beat) => ({ id: beat.id, label: beat.label, desc: beat.desc })),
            facts: subscene.facts.map((fact) => ({ id: fact.id, label: fact.label, desc: fact.desc ?? '' })),
            handouts: subscene.handouts.map((handout) => ({ id: handout.id, label: handout.label, desc: handout.desc ?? '', artifactRef: handout.artifactRef ?? null })),
          })),
          encounters: scene.encounters.map((encounter) => ({
            id: encounter.id,
            label: encounter.label,
            summary: encounter.summary,
            purpose: encounter.purpose,
            location: encounter.location,
            pressure: encounter.pressure,
            choices: encounter.choices,
            clues: encounter.clues,
            failure: encounter.failure,
            exitState: encounter.exitState,
            beats: encounter.beats.map((beat) => ({ id: beat.id, label: beat.label, desc: beat.desc })),
            facts: encounter.facts.map((fact) => ({ id: fact.id, label: fact.label, desc: fact.desc ?? '' })),
            handouts: encounter.handouts.map((handout) => ({ id: handout.id, label: handout.label, desc: handout.desc ?? '', artifactRef: handout.artifactRef ?? null })),
          })),
        }),
      })
      for (const subscene of scene.subscenes) {
        units.push({
          scopeType: 'subscene',
          scopeId: subscene.id,
          scopeLabel: subscene.label,
          payload: buildArtifactUnitPayload(scene, 'subscene', subscene.id, subscene.label, {
            parentSceneId: scene.id,
            purpose: subscene.purpose,
            location: subscene.location,
            pressure: subscene.pressure,
            choices: subscene.choices,
            clues: subscene.clues,
            failure: subscene.failure,
            exitState: subscene.exitState,
          }),
        })
      }
      for (const encounter of scene.encounters) {
        units.push({
          scopeType: 'encounter',
          scopeId: encounter.id,
          scopeLabel: encounter.label,
          payload: buildArtifactUnitPayload(scene, 'encounter', encounter.id, encounter.label, {
            parentSceneId: scene.id,
            purpose: encounter.purpose,
            location: encounter.location,
            pressure: encounter.pressure,
            choices: encounter.choices,
            clues: encounter.clues,
            failure: encounter.failure,
            exitState: encounter.exitState,
          }),
        })
      }
    }
    return units
  }

  async function suggestArtifactUnits(chapterId: string, plan: ChapterPlan, selectedSceneIds?: Set<string>): Promise<ChapterArtifactSuggestionsState> {
    const existing: ChapterArtifactSuggestionsState = readArtifactSuggestionsState(chapterId)
    const sourceUnits = extractSceneUnits(plan, selectedSceneIds)
    const nextUnits: ChapterArtifactSuggestionUnit[] = []
    let nextVersion = existing.version
    let changed = false

    for (const unit of sourceUnits) {
      const sourceHash = hashJson(unit.payload)
      const previousIndex = existing.units.findIndex(
        (entry) => entry.id === `${unit.scopeType}:${unit.scopeId}` && entry.sourceHash === sourceHash,
      )
      const previous = previousIndex >= 0 ? existing.units[previousIndex] : undefined
      if (previous) {
        nextUnits.push(previous)
        continue
      }

      changed = true
      const payload = buildArtifactSuggestionPrompt(chapterId, plan.title, unit.payload)
      const text = await callLlmModel([
        { role: 'system', content: 'You are a GM-facing table artefact advisor. Output JSON only.' },
        { role: 'user', content: payload },
      ], {
        model: chapterArtifactModel(),
        mode: 'edge',
        settings: { temperature: 0.2, topP: 0.8 },
      })

      let parsedSuggestions: ChapterArtifactSuggestion[] = []
      try {
        const parsed = JSON.parse(extractJsonPayload(text)) as { suggestions?: ChapterArtifactSuggestion[] }
        if (Array.isArray(parsed.suggestions)) {
          parsedSuggestions = parsed.suggestions
            .filter((entry) => entry && typeof entry === 'object')
            .map((entry) => {
              const candidate = entry as Record<string, unknown>
              return {
                kind: ['vtt-scene', 'battle-map', 'token', 'handout', 'scene-art'].includes(String(candidate.kind)) ? String(candidate.kind) as ChapterArtifactSuggestion['kind'] : 'scene-art',
                label: String(candidate.label ?? ''),
                reason: String(candidate.reason ?? ''),
                tableUse: String(candidate.tableUse ?? ''),
                prompt: String(candidate.prompt ?? ''),
                negativePrompt: typeof candidate.negativePrompt === 'string' ? candidate.negativePrompt : undefined,
                priority: ['high', 'medium', 'low'].includes(String(candidate.priority)) ? String(candidate.priority) as ChapterArtifactSuggestion['priority'] : 'medium',
                artifactRef: typeof candidate.artifactRef === 'string' ? candidate.artifactRef : null,
              }
            })
            .filter((entry) => entry.label && entry.reason && entry.prompt)
        }
      } catch {
        parsedSuggestions = []
      }

      nextUnits.push({
        id: `${unit.scopeType}:${unit.scopeId}`,
        scopeType: unit.scopeType,
        scopeId: unit.scopeId,
        scopeLabel: unit.scopeLabel,
        sourceHash,
        version: previousIndex >= 0 ? existing.units[previousIndex].version + 1 : 1,
        suggestions: parsedSuggestions,
      })
    }

    if (changed || existing.units.length !== nextUnits.length) {
      nextVersion = existing.version + 1
    }

    const output: ChapterArtifactSuggestionsState = {
      ...existing,
      id: `${chapterId}-artifact-suggestions`,
      type: 'chapter-artifact-suggestions',
      campaign: 'karsac',
      chapterId,
      source: 'chapter-plan',
      importStatus: 'live',
      generatedAt: new Date().toISOString(),
      model: chapterArtifactModel(),
      version: nextVersion,
      units: nextUnits,
    }
    writeJsonAtomic(chapterFilePath(stateRoot, chapterId, 'artifact-suggestions'), output)
    return output
  }

  function createPlanScaffold(chapterId: string): ChapterPlan {
    const chapterNumber = chapterId.match(/^chapter-(\d+)$/)?.[1]
    return {
      id: `${chapterId}-plan`,
      type: 'chapter-plan',
      campaign: 'karsac',
      chapterId,
      source: 'authored',
      importStatus: 'live',
      title: chapterNumber ? `Chapter ${chapterNumber}` : chapterId,
      updatedAt: new Date().toISOString(),
      notes: '',
      workingSet: [],
      scenes: [],
      threads: [],
      checkpoints: [],
    }
  }

  function assertChapterId(chapterId: string): void {
    if (!/^chapter-[A-Za-z0-9._-]+$/.test(chapterId)) {
      throw new StateServiceError(400, `Invalid chapter id "${chapterId}".`, 'invalid_request_error')
    }
  }

  function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
  }

  function asString(value: unknown, label: string): string {
    if (typeof value !== 'string' || !value.trim()) {
      throw new StateServiceError(400, `${label} must be a non-empty string.`, 'invalid_request_error')
    }
    return value.trim()
  }

  function asOptionalString(value: unknown): string | undefined {
    return typeof value === 'string' ? value : undefined
  }

  function asStringArray(value: unknown, label: string): string[] {
    if (value === undefined) return []
    if (!Array.isArray(value) || value.some((entry) => typeof entry !== 'string' || !entry.trim())) {
      throw new StateServiceError(400, `${label} must be an array of non-empty strings.`, 'invalid_request_error')
    }
    return value.map((entry) => entry.trim())
  }

  function labelFromId(value: string): string {
    const last = value.split('/').filter(Boolean).pop() ?? value
    return last
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase())
  }

  function normalizePlanBeat(value: unknown, index: number): ChapterPlanBeat {
    if (!isObject(value)) {
      throw new StateServiceError(400, `scenes[].beats[${index}] must be an object.`, 'invalid_request_error')
    }
    return {
      id: asString(value.id, `scenes[].beats[${index}].id`),
      label: asString(value.label, `scenes[].beats[${index}].label`),
      desc: asOptionalString(value.desc) ?? '',
      prose: asOptionalString(value.prose),
      sourceRef: value.sourceRef == null ? null : asString(value.sourceRef, `scenes[].beats[${index}].sourceRef`),
    }
  }

  function normalizePlanFact(value: unknown, index: number): ChapterPlanFact {
    if (!isObject(value)) {
      throw new StateServiceError(400, `scenes[].facts[${index}] must be an object.`, 'invalid_request_error')
    }
    return {
      id: asString(value.id, `scenes[].facts[${index}].id`),
      label: asString(value.label, `scenes[].facts[${index}].label`),
      desc: asOptionalString(value.desc),
      sourceRef: value.sourceRef == null ? null : asString(value.sourceRef, `scenes[].facts[${index}].sourceRef`),
    }
  }

  function normalizeSceneCheckpoint(value: unknown, label: string): SceneCheckpoint | null {
    if (value == null) return null
    if (value === false) return null
    if (value === true) return {}
    if (!isObject(value)) {
      throw new StateServiceError(400, `${label} must be an object when defined.`, 'invalid_request_error')
    }
    return {
      label: typeof value.label === 'string' ? value.label : '',
      pauseLabel: value.pauseLabel == null ? null : String(value.pauseLabel),
    }
  }

  function normalizePlanHandout(value: unknown, index: number): ChapterPlanHandout {
    if (!isObject(value)) {
      throw new StateServiceError(400, `scenes[].handouts[${index}] must be an object.`, 'invalid_request_error')
    }
    return {
      id: asString(value.id, `scenes[].handouts[${index}].id`),
      label: asString(value.label, `scenes[].handouts[${index}].label`),
      desc: asOptionalString(value.desc),
      artifactRef: value.artifactRef == null ? null : asString(value.artifactRef, `scenes[].handouts[${index}].artifactRef`),
    }
  }

  function uniquifyScopedItems<T extends { id: string }>(
    items: T[],
    scopeId: string,
    prefix: string,
    label: string,
  ): T[] {
    const used = new Set<string>()
    return items.map((item, index) => {
      const rawId = asString(item.id, `${label}[${index}].id`)
      if (!used.has(rawId)) {
        used.add(rawId)
        return item
      }
      let nextIndex = 1
      let candidate = `${scopeId}-${prefix}-${nextIndex}`
      while (used.has(candidate)) {
        nextIndex += 1
        candidate = `${scopeId}-${prefix}-${nextIndex}`
      }
      used.add(candidate)
      return { ...item, id: candidate }
    })
  }

  function scopeHandoutItems<T extends { id: string }>(
    items: T[],
    scopeId: string,
    label: string,
  ): T[] {
    const used = new Set<string>()
    const prefix = `${scopeId}-handout-`
    return items.map((item, index) => {
      const rawId = asString(item.id, `${label}[${index}].id`)
      if (rawId.startsWith(prefix) && !used.has(rawId)) {
        used.add(rawId)
        return item
      }
      const rawSuffix = rawId.match(/(\d+)$/)?.[1]
      let nextIndex = rawSuffix ? Number(rawSuffix) : index + 1
      let candidate = `${scopeId}-handout-${nextIndex}`
      while (used.has(candidate)) {
        nextIndex += 1
        candidate = `${scopeId}-handout-${nextIndex}`
      }
      used.add(candidate)
      return { ...item, id: candidate }
    })
  }

  function normalizePlanSubscene(value: unknown, index: number): ChapterPlanSubscene {
    if (!isObject(value)) {
      throw new StateServiceError(400, `scenes[].subscenes[${index}] must be an object.`, 'invalid_request_error')
    }
    if (!Number.isInteger(value.order)) {
      throw new StateServiceError(400, `scenes[].subscenes[${index}].order must be an integer.`, 'invalid_request_error')
    }
    return {
      id: asString(value.id, `scenes[].subscenes[${index}].id`),
      label: asString(value.label, `scenes[].subscenes[${index}].label`),
      summary: typeof value.summary === 'string' ? value.summary : '',
      order: Number(value.order),
      purpose: typeof value.purpose === 'string' ? value.purpose : (typeof value.summary === 'string' ? value.summary : ''),
      location: typeof value.location === 'string' ? value.location : '',
      pressure: typeof value.pressure === 'string' ? value.pressure : '',
      choices: asStringArray(value.choices, `scenes[].subscenes[${index}].choices`),
      clues: asStringArray(value.clues, `scenes[].subscenes[${index}].clues`),
      failure: typeof value.failure === 'string' ? value.failure : '',
      exitState: typeof value.exitState === 'string' ? value.exitState : '',
      npcs: asStringArray(value.npcs, `scenes[].subscenes[${index}].npcs`),
      adversaries: asStringArray(value.adversaries, `scenes[].subscenes[${index}].adversaries`),
      places: asStringArray(value.places, `scenes[].subscenes[${index}].places`),
      items: asStringArray(value.items, `scenes[].subscenes[${index}].items`),
      beats: Array.isArray(value.beats) ? uniquifyScopedItems(value.beats.map((entry, beatIndex) => normalizePlanBeat(entry, beatIndex)), asString(value.id, `scenes[].subscenes[${index}].id`), 'beat', `scenes[].subscenes[${index}].beats`) : [],
      facts: Array.isArray(value.facts) ? uniquifyScopedItems(value.facts.map((entry, factIndex) => normalizePlanFact(entry, factIndex)), asString(value.id, `scenes[].subscenes[${index}].id`), 'fact', `scenes[].subscenes[${index}].facts`) : [],
      handouts: Array.isArray(value.handouts) ? scopeHandoutItems(value.handouts.map((entry, handoutIndex) => normalizePlanHandout(entry, handoutIndex)), asString(value.id, `scenes[].subscenes[${index}].id`), `scenes[].subscenes[${index}].handouts`) : [],
    }
  }

  function normalizePlanTrigger(value: unknown, sceneIndex: number, triggerIndex: number): ChapterPlanTrigger {
    const label = `scenes[${sceneIndex}].triggers[${triggerIndex}]`
    if (!isObject(value)) {
      throw new StateServiceError(400, `${label} must be an object.`, 'invalid_request_error')
    }
    const on = asString(value.on, `${label}.on`)
    const setStatus = asString(value.setStatus, `${label}.setStatus`)
    if (!['fact', 'beat', 'handout'].includes(on)) {
      throw new StateServiceError(400, `${label}.on must be fact, beat, or handout.`, 'invalid_request_error')
    }
    if (!['hot', 'simmering', 'dormant', 'closed', 'abandoned'].includes(setStatus)) {
      throw new StateServiceError(400, `${label}.setStatus must be a valid thread status.`, 'invalid_request_error')
    }
    return {
      on: on as ChapterPlanTrigger['on'],
      id: asString(value.id, `${label}.id`),
      threadId: asString(value.threadId, `${label}.threadId`),
      setStatus: setStatus as ChapterPlanTrigger['setStatus'],
    }
  }

  function normalizePlanScene(value: unknown, index: number): ChapterPlanScene {
    if (!isObject(value)) {
      throw new StateServiceError(400, `scenes[${index}] must be an object.`, 'invalid_request_error')
    }
    if (!Number.isInteger(value.order)) {
      throw new StateServiceError(400, `scenes[${index}].order must be an integer.`, 'invalid_request_error')
    }
    const artifactRef = value.artifactRef == null ? null : asString(value.artifactRef, `scenes[${index}].artifactRef`)
    const scene: ChapterPlanScene = {
      id: asString(value.id, `scenes[${index}].id`),
      label: asString(value.label, `scenes[${index}].label`),
      kind: asString(value.kind, `scenes[${index}].kind`),
      order: Number(value.order),
      summary: typeof value.summary === 'string' ? value.summary : '',
      bodyMd: typeof value.bodyMd === 'string' ? value.bodyMd : null,
      notesMd: typeof value.notesMd === 'string' ? value.notesMd : null,
      artifactRef,
      checkpoint: normalizeSceneCheckpoint(value.checkpoint, `scenes[${index}].checkpoint`),
      npcs: asStringArray(value.npcs, `scenes[${index}].npcs`),
      places: asStringArray(value.places, `scenes[${index}].places`),
      adversaries: asStringArray(value.adversaries, `scenes[${index}].adversaries`),
      items: asStringArray(value.items, `scenes[${index}].items`),
      clueRefs: asStringArray(value.clueRefs, `scenes[${index}].clueRefs`),
      handoutRefs: asStringArray(value.handoutRefs, `scenes[${index}].handoutRefs`),
      factionRefs: asStringArray(value.factionRefs, `scenes[${index}].factionRefs`),
      encounterRefs: asStringArray(value.encounterRefs, `scenes[${index}].encounterRefs`),
      conceptRefs: asStringArray(value.conceptRefs, `scenes[${index}].conceptRefs`),
      forceRefs: asStringArray(value.forceRefs, `scenes[${index}].forceRefs`),
      subscenes: Array.isArray(value.subscenes) ? value.subscenes.map((entry, subsceneIndex) => normalizePlanSubscene(entry, subsceneIndex)) : [],
      encounters: Array.isArray(value.encounters) ? value.encounters.map((entry, encounterIndex) => normalizePlanSubscene(entry, encounterIndex)) : [],
      beats: Array.isArray(value.beats) ? uniquifyScopedItems(value.beats.map((entry, beatIndex) => normalizePlanBeat(entry, beatIndex)), asString(value.id, `scenes[${index}].id`), 'beat', `scenes[${index}].beats`) : [],
      facts: Array.isArray(value.facts) ? uniquifyScopedItems(value.facts.map((entry, factIndex) => normalizePlanFact(entry, factIndex)), asString(value.id, `scenes[${index}].id`), 'fact', `scenes[${index}].facts`) : [],
      handouts: Array.isArray(value.handouts) ? scopeHandoutItems(value.handouts.map((entry, handoutIndex) => normalizePlanHandout(entry, handoutIndex)), asString(value.id, `scenes[${index}].id`), `scenes[${index}].handouts`) : [],
      triggers: Array.isArray(value.triggers)
        ? value.triggers.map((entry, triggerIndex) => normalizePlanTrigger(entry, index, triggerIndex))
        : [],
    }

    if (scene.subscenes.length === 0 && scene.encounters.length === 0) {
      const facts = [...scene.facts]
      const handouts = [...scene.handouts]
      scene.subscenes = scene.beats.length > 0
        ? scene.beats.map((beat, beatIndex) => ({
            id: `${scene.id}-subscene-${beatIndex + 1}`,
            label: beat.label,
            summary: beat.desc || scene.summary || beat.label,
            order: (beatIndex + 1) * 10,
            purpose: beat.desc || beat.label,
            location: scene.summary || scene.label,
            pressure: '',
            choices: [],
            clues: [],
            failure: '',
            exitState: '',
            beats: [beat],
            facts: beatIndex === 0 ? facts : [],
            handouts: beatIndex === 0 ? handouts : [],
          }))
        : []
      if (scene.subscenes.length > 0) {
        scene.facts = []
        scene.handouts = []
      }

      scene.encounters = (scene.encounterRefs ?? []).length > 0
        ? (scene.encounterRefs ?? []).map((encounterRef, encounterIndex) => ({
            id: `${scene.id}-encounter-${encounterIndex + 1}`,
            label: labelFromId(encounterRef),
            summary: scene.summary,
            order: (encounterIndex + 1) * 10,
            purpose: scene.summary || labelFromId(encounterRef),
            location: scene.summary || scene.label,
            pressure: '',
            choices: [],
            clues: [],
            failure: '',
            exitState: '',
            beats: [],
            facts: encounterIndex === 0 && scene.subscenes.length === 0 ? facts : [],
            handouts: encounterIndex === 0 && scene.subscenes.length === 0 ? handouts : [],
          }))
        : scene.encounters

      if (scene.encounters.length > 0 && scene.subscenes.length === 0) {
        scene.facts = []
        scene.handouts = []
      }
      scene.beats = []
    }

    return scene
  }

  function applyLegacyCheckpointsToScenes(scenes: ChapterPlanScene[], checkpoints: ChapterPlanCheckpoint[]): void {
    const sceneById = new Map(scenes.map((scene) => [scene.id, scene]))
    for (const checkpoint of checkpoints) {
      for (const sceneId of checkpoint.sceneIds ?? []) {
        const scene = sceneById.get(sceneId)
        if (!scene || scene.checkpoint) continue
        scene.checkpoint = {
          label: checkpoint.label,
          pauseLabel: checkpoint.pauseLabel ?? null,
        }
      }
    }
  }

  function derivePlanCheckpointsFromScenes(scenes: ChapterPlanScene[]): ChapterPlanCheckpoint[] {
    return scenes
      .filter((scene) => Boolean(scene.checkpoint))
      .map((scene, index) => ({
        id: `checkpoint-${scene.id}`,
        index,
        label: scene.checkpoint?.label?.trim() || scene.label || `Checkpoint ${index + 1}`,
        sceneIds: [scene.id],
        pauseLabel: scene.checkpoint?.pauseLabel ?? null,
      }))
  }

  function normalizePlanThread(value: unknown, index: number): ChapterPlanThread {
    if (!isObject(value)) {
      throw new StateServiceError(400, `threads[${index}] must be an object.`, 'invalid_request_error')
    }
    return {
      threadId: asString(value.threadId, `threads[${index}].threadId`),
      hook: typeof value.hook === 'string' ? value.hook : '',
      cueSceneIds: asStringArray(value.cueSceneIds, `threads[${index}].cueSceneIds`),
    }
  }

  function normalizePlanCheckpoint(value: unknown, index: number): ChapterPlanCheckpoint {
    if (!isObject(value)) {
      throw new StateServiceError(400, `checkpoints[${index}] must be an object.`, 'invalid_request_error')
    }
    if (!Number.isInteger(value.index)) {
      throw new StateServiceError(400, `checkpoints[${index}].index must be an integer.`, 'invalid_request_error')
    }
    return {
      id: asString(value.id, `checkpoints[${index}].id`),
      index: Number(value.index),
      label: asString(value.label, `checkpoints[${index}].label`),
      sceneIds: asStringArray(value.sceneIds, `checkpoints[${index}].sceneIds`),
      pauseLabel: value.pauseLabel == null ? null : String(value.pauseLabel),
    }
  }

  function normalizeChapterPlan(chapterId: string, raw: unknown, base?: ChapterPlan): ChapterPlan {
    assertChapterId(chapterId)
    const scaffold = createPlanScaffold(chapterId)
    const source = base ?? scaffold
    if (!isObject(raw)) {
      throw new StateServiceError(400, 'Chapter plan payload must be an object.', 'invalid_request_error')
    }
    if (raw.chapterId !== undefined && raw.chapterId !== chapterId) {
      throw new StateServiceError(400, `Plan chapterId must match route chapter "${chapterId}".`, 'invalid_request_error')
    }

    const nextPlan: ChapterPlan = {
      ...source,
      id: `${chapterId}-plan`,
      type: 'chapter-plan',
      campaign: 'karsac',
      chapterId,
      source: 'authored',
      importStatus: 'live',
      title: raw.title !== undefined ? asString(raw.title, 'title') : source.title,
      updatedAt: new Date().toISOString(),
      notes: raw.notes !== undefined ? String(raw.notes) : (source.notes ?? ''),
      workingSet: raw.workingSet !== undefined
        ? asStringArray(raw.workingSet, 'workingSet')
        : (source.workingSet ?? []),
      scenes: raw.scenes !== undefined
        ? (Array.isArray(raw.scenes) ? raw.scenes.map((entry, index) => normalizePlanScene(entry, index)) : (() => { throw new StateServiceError(400, 'scenes must be an array.', 'invalid_request_error') })())
        : source.scenes,
      threads: raw.threads !== undefined
        ? (Array.isArray(raw.threads) ? raw.threads.map((entry, index) => normalizePlanThread(entry, index)) : (() => { throw new StateServiceError(400, 'threads must be an array.', 'invalid_request_error') })())
        : source.threads,
      checkpoints: raw.checkpoints !== undefined
        ? (Array.isArray(raw.checkpoints) ? raw.checkpoints.map((entry, index) => normalizePlanCheckpoint(entry, index)) : (() => { throw new StateServiceError(400, 'checkpoints must be an array.', 'invalid_request_error') })())
        : source.checkpoints,
    }

    nextPlan.scenes = [...nextPlan.scenes].sort((a, b) => a.order - b.order)
    const explicitCheckpoints = [...nextPlan.checkpoints].sort((a, b) => a.index - b.index)
    applyLegacyCheckpointsToScenes(nextPlan.scenes, explicitCheckpoints)
    nextPlan.checkpoints = explicitCheckpoints.length > 0
      ? explicitCheckpoints
      : derivePlanCheckpointsFromScenes(nextPlan.scenes).sort((a, b) => a.index - b.index)
    return nextPlan
  }

  function validateChapterPlan(plan: ChapterPlan): string[] {
    const issues: string[] = []
    const planThreadIds = new Set(plan.threads.map((thread) => thread.threadId))
    const worldThreads = readWorldThreads()
    const worldThreadIds = new Set<string>(
      Array.isArray(worldThreads?.threads)
        ? (worldThreads.threads as Array<{ id?: string }>).map((thread) => thread.id).filter((id): id is string => Boolean(id))
        : [],
    )
    const validStatuses = new Set(['hot', 'simmering', 'dormant', 'closed', 'abandoned'])

    for (const scene of plan.scenes) {
      const sceneItems = {
        beat: new Set<string>(),
        fact: new Set<string>(),
        handout: new Set<string>(),
      }

      const validateContainerItems = (
        label: string,
        beats: ChapterPlanBeat[],
        facts: ChapterPlanFact[],
        handouts: ChapterPlanHandout[],
      ) => {
        const localItems = {
          beat: new Set<string>(),
          fact: new Set<string>(),
          handout: new Set<string>(),
        }
        for (const item of beats) {
          if (localItems.beat.has(item.id)) {
            issues.push(`${scene.id} beat id "${item.id}" is duplicated within the ${label}.`)
          }
          localItems.beat.add(item.id)
          sceneItems.beat.add(item.id)
        }
        for (const item of facts) {
          if (localItems.fact.has(item.id)) {
            issues.push(`${scene.id} fact id "${item.id}" is duplicated within the ${label}.`)
          }
          localItems.fact.add(item.id)
          sceneItems.fact.add(item.id)
        }
        for (const item of handouts) {
          if (localItems.handout.has(item.id)) {
            issues.push(`${scene.id} handout id "${item.id}" is duplicated within the ${label}.`)
          }
          localItems.handout.add(item.id)
          sceneItems.handout.add(item.id)
        }
      }

      validateContainerItems('scene', scene.beats, scene.facts, scene.handouts)
      for (const subscene of scene.subscenes) {
        validateContainerItems(`subscene ${subscene.id}`, subscene.beats, subscene.facts, subscene.handouts)
      }

      for (const encounter of scene.encounters) {
        validateContainerItems(`encounter ${encounter.id}`, encounter.beats, encounter.facts, encounter.handouts)
      }

      for (const trigger of scene.triggers) {
        if (!sceneItems[trigger.on].has(trigger.id)) {
          issues.push(`${scene.id} trigger ${trigger.on}:${trigger.id} must reference a ${trigger.on} in the same segment.`)
        }
        if (!planThreadIds.has(trigger.threadId)) {
          issues.push(`${scene.id} trigger ${trigger.on}:${trigger.id} references thread "${trigger.threadId}" outside plan.threads.`)
        }
        if (!worldThreadIds.has(trigger.threadId)) {
          issues.push(`${scene.id} trigger ${trigger.on}:${trigger.id} references unknown world thread "${trigger.threadId}".`)
        }
        if (!validStatuses.has(trigger.setStatus)) {
          issues.push(`${scene.id} trigger ${trigger.on}:${trigger.id} uses invalid thread status "${trigger.setStatus}".`)
        }
      }
    }

    return issues
  }

  function resolveProposalsRoot(): string {
    const candidates = [
      join(stateRoot, 'proposals'),
      join(stateRoot, 'corpus', 'proposals'),
      join(dirname(stateRoot), 'proposals'),
      PROPOSALS_ROOT,
    ]
    return candidates.find((candidate) => existsSync(candidate)) ?? PROPOSALS_ROOT
  }

  function readProposalIndex(): Map<string, ProposalRecord> {
    const proposalsRoot = resolveProposalsRoot()
    if (!existsSync(proposalsRoot)) return new Map()

    const files = fg.sync('**/*.proposed.md', { cwd: proposalsRoot, absolute: true })
    const proposals = new Map<string, ProposalRecord>()
    for (const filePath of files) {
      const parsed = matter(readFileSync(filePath, 'utf8'))
      const frontmatter = parsed.data as Record<string, unknown>
      const id = typeof frontmatter.id === 'string' ? frontmatter.id.trim() : ''
      if (!id) continue
      const reviewed = frontmatter.reviewed === true || frontmatter.review_status === 'approved'
      proposals.set(id, {
        id,
        title: typeof frontmatter.title === 'string' ? frontmatter.title : id,
        proposalType: typeof frontmatter.proposal_type === 'string' ? frontmatter.proposal_type : '',
        status: typeof frontmatter.status === 'string' ? frontmatter.status : 'proposed',
        reviewStatus: reviewed
          ? 'approved'
          : (typeof frontmatter.review_status === 'string' ? frontmatter.review_status : 'pending'),
        promoteTarget: typeof frontmatter.promote_target === 'string' ? frontmatter.promote_target : '',
      })
    }
    return proposals
  }

  function readProposalBodyById(proposalId: string): string | null {
    const proposalsRoot = resolveProposalsRoot()
    if (!existsSync(proposalsRoot)) return null

    const files = fg.sync('**/*.proposed.md', { cwd: proposalsRoot, absolute: true })
    for (const filePath of files) {
      const parsed = matter(readFileSync(filePath, 'utf8'))
      const frontmatter = parsed.data as Record<string, unknown>
      if (typeof frontmatter.id !== 'string' || frontmatter.id.trim() !== proposalId) continue
      const content = typeof parsed.content === 'string' ? parsed.content.trim() : ''
      return content.length > 0 ? content : null
    }

    return null
  }

  function readEntityIndex(): Map<string, EntityRecord> {
    const indexPath = join(INDEX_DIR, 'entities.json')
    if (!existsSync(indexPath)) return new Map()
    try {
      const raw = JSON.parse(readFileSync(indexPath, 'utf8')) as EntityMap
      return new Map(
        Object.values(raw)
          .filter((entity) => entity && typeof entity.id === 'string')
          .map((entity) => [entity.id, { id: entity.id, title: entity.title, type: entity.type }]),
      )
    } catch {
      return new Map()
    }
  }

  function referenceTypeFromId(referenceId: string): string {
    const prefix = referenceId.split('/')[0] ?? ''
    return {
      adversaries: 'adversary',
      clues: 'clue',
      concepts: 'concept',
      encounters: 'encounter',
      factions: 'faction',
      forces: 'force',
      handouts: 'handout',
      items: 'item',
      npcs: 'npc',
      places: 'place',
      scenes: 'scene',
      threads: 'thread',
    }[prefix] ?? prefix
  }

  function collectPlanReferenceIds(plan: ChapterPlan): string[] {
    const ids = new Set<string>()
    for (const scene of plan.scenes) {
      if (scene.artifactRef) ids.add(scene.artifactRef)
      for (const proposalId of scene.npcs ?? []) ids.add(proposalId)
      for (const proposalId of scene.places ?? []) ids.add(proposalId)
      for (const proposalId of scene.adversaries ?? []) ids.add(proposalId)
      for (const proposalId of scene.items ?? []) ids.add(proposalId)
      for (const proposalId of scene.clueRefs ?? []) ids.add(proposalId)
      for (const proposalId of scene.handoutRefs ?? []) ids.add(proposalId)
      for (const proposalId of scene.factionRefs ?? []) ids.add(proposalId)
      for (const proposalId of scene.encounterRefs ?? []) ids.add(proposalId)
    }
    return Array.from(ids)
  }

  function seedWorkingSet(plan: ChapterPlan): ChapterPlan {
    if ((plan.workingSet ?? []).length > 0) return plan
    return {
      ...plan,
      workingSet: collectPlanReferenceIds(plan),
    }
  }

  function annotatePlanReferences(plan: ChapterPlan): ChapterPlanReferenceStatus[] {
    const proposalIndex = readProposalIndex()
    const entityIndex = readEntityIndex()
    return collectPlanReferenceIds(plan).map((proposalId) => {
      const proposal = proposalIndex.get(proposalId)
      if (proposal) {
        const status: ProposalReferenceStatus = proposal.status === 'promoted'
          ? 'promoted'
          : proposal.reviewStatus === 'approved'
            ? 'reviewed'
            : 'proposed'
        return {
          proposalId,
          status,
          title: proposal.title,
          proposalType: proposal.proposalType,
          reviewStatus: proposal.reviewStatus,
          promoteTarget: proposal.promoteTarget,
        }
      }
      const entity = entityIndex.get(proposalId)
      if (entity) {
        return {
          proposalId,
          status: 'promoted',
          title: entity.title,
          proposalType: entity.type,
          reviewStatus: 'approved',
          promoteTarget: '',
        }
      }
      if (!proposalId.startsWith('proposals/')) {
        return {
          proposalId,
          status: 'promoted',
          title: proposalId,
          proposalType: referenceTypeFromId(proposalId),
          reviewStatus: 'approved',
          promoteTarget: '',
        }
      }
      return { proposalId, status: 'missing' }
    })
  }

  function readChapterPlan(chapterId: string): ChapterPlanReadResult {
    assertChapterId(chapterId)
    const filePath = chapterFilePath(stateRoot, chapterId, 'plan')
    if (!existsSync(filePath)) {
      throw new StateServiceError(
        404,
        `No chapter plan exists for ${chapterId}. Save a plan to create ${join('corpus', 'state', 'chapters', chapterId, 'plan.json')}.`,
        'not_found_error',
      )
    }
    const plan = seedWorkingSet(normalizeChapterPlan(chapterId, readJsonFile(filePath)))
    return {
      plan,
      referenceStatuses: annotatePlanReferences(plan),
    }
  }

  function writeChapterPlan(chapterId: string, plan: unknown): ChapterPlanReadResult {
    const normalized = normalizeChapterPlan(chapterId, plan)
    const issues = validateChapterPlan(normalized)
    if (issues.length > 0) {
      throw new StateServiceError(400, `Chapter plan validation failed for ${chapterId}.`, 'validation_error', issues)
    }
    writeJsonAtomic(chapterFilePath(stateRoot, chapterId, 'plan'), normalized)
    appendLog(logPath, {
      ts: new Date().toISOString(),
      action: 'chapter.plan.write',
      chapterId,
      targetType: 'chapter-plan',
      targetId: normalized.id,
    })
    return {
      plan: normalized,
      referenceStatuses: annotatePlanReferences(normalized),
    }
  }

  function patchChapterPlan(chapterId: string, patch: unknown): ChapterPlanReadResult {
    const current = existsSync(chapterFilePath(stateRoot, chapterId, 'plan'))
      ? normalizeChapterPlan(chapterId, readJsonFile(chapterFilePath(stateRoot, chapterId, 'plan')))
      : createPlanScaffold(chapterId)
    const normalized = normalizeChapterPlan(chapterId, patch, current)
    const issues = validateChapterPlan(normalized)
    if (issues.length > 0) {
      throw new StateServiceError(400, `Chapter plan validation failed for ${chapterId}.`, 'validation_error', issues)
    }
    writeJsonAtomic(chapterFilePath(stateRoot, chapterId, 'plan'), normalized)
    appendLog(logPath, {
      ts: new Date().toISOString(),
      action: 'chapter.plan.patch',
      chapterId,
      targetType: 'chapter-plan',
      targetId: normalized.id,
    })
    return {
      plan: normalized,
      referenceStatuses: annotatePlanReferences(normalized),
    }
  }

  function materializeChapterPlan(chapterId: string, request: ChapterPlanMaterializeRequest = {}): ChapterPlanMaterializeResult {
    const { plan, referenceStatuses } = readChapterPlan(chapterId)
    const referenceLookup = new Map(referenceStatuses.map((entry) => [entry.proposalId, entry]))
    const selectedSceneIds = Array.isArray(request.sceneIds) && request.sceneIds.length > 0
      ? new Set(request.sceneIds.filter((sceneId): sceneId is string => typeof sceneId === 'string' && sceneId.trim().length > 0))
      : null
    let selectedPlan = selectedSceneIds
      ? Object.assign({}, plan, {
          scenes: plan.scenes.filter((scene) => selectedSceneIds.has(scene.id)),
        })
      : plan
    const issues = validateChapterPlan(selectedPlan)

    if (selectedSceneIds && selectedPlan.scenes.length === 0) {
      issues.push('No selected scenes were found in the chapter plan.')
    }

    for (const scene of selectedPlan.scenes) {
      const refs = [
        scene.artifactRef ? { slot: 'artifactRef', proposalId: scene.artifactRef } : null,
        ...(scene.npcs ?? []).map((proposalId) => ({ slot: 'npcs', proposalId })),
        ...(scene.places ?? []).map((proposalId) => ({ slot: 'places', proposalId })),
        ...(scene.adversaries ?? []).map((proposalId) => ({ slot: 'adversaries', proposalId })),
        ...(scene.items ?? []).map((proposalId) => ({ slot: 'items', proposalId })),
        ...(scene.clueRefs ?? []).map((proposalId) => ({ slot: 'clueRefs', proposalId })),
        ...(scene.handoutRefs ?? []).map((proposalId) => ({ slot: 'handoutRefs', proposalId })),
        ...(scene.factionRefs ?? []).map((proposalId) => ({ slot: 'factionRefs', proposalId })),
        ...(scene.encounterRefs ?? []).map((proposalId) => ({ slot: 'encounterRefs', proposalId })),
      ].filter((entry): entry is { slot: string; proposalId: string } => Boolean(entry))

      for (const ref of refs) {
        const status = referenceLookup.get(ref.proposalId)?.status ?? 'missing'
        if (status !== 'promoted') {
          issues.push(`${scene.id} ${ref.slot} reference ${ref.proposalId} is ${status}, not promoted.`)
        }
      }
    }

    if (issues.length > 0) {
      throw new StateServiceError(409, `Cannot materialise ${chapterId} until the plan is valid and all references are promoted.`, 'validation_error', issues)
    }

    const existingScenesState = readOptionalChapterFile(stateRoot, chapterId, 'scenes')
    const existingScenes = Array.isArray(existingScenesState?.scenes) ? existingScenesState.scenes : []

    // Scenes already sealed (played) are never rebuilt, even if present in the request — their
    // existing state is preserved untouched instead of blocking the whole materialize call.
    const lockedSelectedScenes = selectedPlan.scenes
      .map((planScene) => existingScenes.find((scene: { id?: string }) => scene.id === planScene.id))
      .filter((scene: { played?: unknown; materializationLocked?: unknown } | undefined): scene is { id: string; label?: string; played?: unknown; materializationLocked?: unknown } => Boolean(scene && isSceneSealed(scene)))
    const lockedSelectedIds = new Set(lockedSelectedScenes.map((scene) => scene.id))

    if (selectedSceneIds && lockedSelectedIds.size > 0 && lockedSelectedIds.size === selectedPlan.scenes.length) {
      throw new StateServiceError(
        409,
        `Cannot materialise ${chapterId} because the selected scene(s) have already been played.`,
        'validation_error',
        lockedSelectedScenes.map((scene) => `${scene.id} is locked after play and cannot be rematerialised.`),
      )
    }

    if (lockedSelectedIds.size > 0) {
      selectedPlan = Object.assign({}, selectedPlan, {
        scenes: selectedPlan.scenes.filter((scene) => !lockedSelectedIds.has(scene.id)),
      })
    }

    // Scenes not part of this materialize request (including the locked ones just excluded above)
    // keep their existing facts/handouts/beats/scene/trigger state untouched.
    const effectiveSelectedIds = new Set(selectedPlan.scenes.map((scene) => scene.id))
    const existingFactsState = readOptionalChapterFile(stateRoot, chapterId, 'facts') as ChapterFactsState | null
    const existingHandoutsState = readOptionalChapterFile(stateRoot, chapterId, 'handouts') as ChapterHandoutsState | null
    const existingBeatsState = readOptionalChapterFile(stateRoot, chapterId, 'beats') as ChapterBeatsState | null
    const existingProgressState = readOptionalChapterFile(stateRoot, chapterId, 'progress') as ChapterProgressState | null
    const existingTriggersState = readOptionalChapterFile(stateRoot, chapterId, 'triggers') as { triggers?: unknown[] } | null
    const preservedFacts = (existingFactsState?.facts ?? []).filter((fact) => !effectiveSelectedIds.has(fact.scene as string))
    const preservedHandouts = (existingHandoutsState?.handouts ?? []).filter((handout) => !effectiveSelectedIds.has(handout.scene as string))
    const preservedBeats = (existingBeatsState?.beats ?? []).filter((beat) => !effectiveSelectedIds.has(beat.scene as string))
    const preservedScenes = existingScenes.filter((scene: { id?: string }) => !effectiveSelectedIds.has(scene.id as string))
    const triggerSceneOwner = new Map<string, string>()
    for (const scene of plan.scenes) {
      for (const trigger of scene.triggers) {
        triggerSceneOwner.set(JSON.stringify(trigger), scene.id)
      }
    }
    const preservedTriggers = (existingTriggersState?.triggers ?? []).filter((trigger) => {
      const owner = triggerSceneOwner.get(JSON.stringify(trigger))
      return owner ? !effectiveSelectedIds.has(owner) : true
    })

    const sceneLookup = new Map(selectedPlan.scenes.map((scene) => [scene.id, scene]))
    const worldThreads = readWorldThreads()
    const worldThreadById = new Map(
      Array.isArray(worldThreads?.threads)
        ? worldThreads.threads.map((thread: { id: string }) => [thread.id, thread])
        : [],
    )

    const sceneBeats = selectedPlan.scenes.flatMap((scene) => [
      ...scene.beats,
      ...scene.subscenes.flatMap((subscene) => subscene.beats),
      ...scene.encounters.flatMap((encounter) => encounter.beats),
    ])
    const sceneFacts = selectedPlan.scenes.flatMap((scene) => [
      ...scene.facts,
      ...scene.subscenes.flatMap((subscene) => subscene.facts),
      ...scene.encounters.flatMap((encounter) => encounter.facts),
    ])
    const sceneHandouts = selectedPlan.scenes.flatMap((scene) => [
      ...scene.handouts,
      ...scene.subscenes.flatMap((subscene) => subscene.handouts),
      ...scene.encounters.flatMap((encounter) => encounter.handouts),
    ])

    const facts = {
      id: `${chapterId}-facts`,
      type: 'chapter-facts',
      campaign: 'karsac',
      chapterId,
      source: 'chapter-plan',
      importStatus: 'live',
      facts: [
        ...preservedFacts,
        ...sceneFacts.map((fact) => ({
          id: fact.id,
          label: fact.label,
          scene: plan.scenes.find((scene) => scene.facts.includes(fact) || scene.subscenes.some((subscene) => subscene.facts.includes(fact)))?.id ?? chapterId,
          desc: fact.desc || fact.label,
          sourceRef: fact.sourceRef ?? null,
          knowledgeStatus: 'available',
          revealed: false,
          type: 'chapter-fact',
          chapter: chapterId,
          source: 'chapter-plan',
          importStatus: 'live',
        })),
      ],
    }

    const handouts = {
      id: `${chapterId}-handouts`,
      type: 'chapter-handouts',
      campaign: 'karsac',
      chapterId,
      source: 'chapter-plan',
      importStatus: 'live',
      handouts: [
        ...preservedHandouts,
        ...sceneHandouts.map((handout) => ({
          id: handout.id,
          label: handout.label,
          scene: plan.scenes.find((scene) => scene.handouts.includes(handout) || scene.subscenes.some((subscene) => subscene.handouts.includes(handout)))?.id ?? chapterId,
          desc: handout.desc || handout.label,
          artifactRef: handout.artifactRef ?? null,
          posted: false,
          visibility: 'player-facing-when-posted',
          type: 'chapter-handout',
          chapter: chapterId,
          source: 'chapter-plan',
          importStatus: 'live',
        })),
      ],
    }

    const beats = {
      id: `${chapterId}-beats`,
      type: 'chapter-beats',
      campaign: 'karsac',
      chapterId,
      source: 'chapter-plan',
      importStatus: 'live',
      beats: [
        ...preservedBeats,
        ...sceneBeats.map((beat) => ({
          id: beat.id,
          label: beat.label,
          scene: plan.scenes.find((scene) => scene.beats.includes(beat) || scene.subscenes.some((subscene) => subscene.beats.includes(beat)))?.id ?? chapterId,
          desc: beat.desc || beat.label,
          prose: beat.prose || '',
          sourceRef: beat.sourceRef ?? null,
          completed: false,
          type: 'chapter-beat',
          chapter: chapterId,
          source: 'chapter-plan',
          importStatus: 'live',
        })),
      ],
    }

    const freshScenes = selectedPlan.scenes.map((scene) => {
        const subsceneBeats = scene.subscenes.flatMap((subscene) => subscene.beats)
        const subsceneFacts = scene.subscenes.flatMap((subscene) => subscene.facts)
        const subsceneHandouts = scene.subscenes.flatMap((subscene) => subscene.handouts)
        return {
          id: scene.id,
          label: scene.label,
          kind: scene.kind,
          order: scene.order,
          meta: scene.kind,
          title: scene.label,
          summary: cleanInlineMarkdown(scene.summary || scene.label),
          artifactRef: scene.artifactRef ?? null,
          completed: false,
          checkpoint: scene.checkpoint ?? null,
          npcs: scene.npcs,
          adversaries: scene.adversaries,
          places: scene.places,
          items: scene.items,
          clueRefs: scene.clueRefs,
          handoutRefs: scene.handoutRefs,
          factionRefs: scene.factionRefs,
          subscenes: scene.subscenes.map((subscene) => ({
            id: subscene.id,
            label: subscene.label,
            summary: cleanInlineMarkdown(subscene.summary || subscene.label),
            order: subscene.order,
            purpose: cleanInlineMarkdown(subscene.purpose),
            location: cleanInlineMarkdown(subscene.location),
            pressure: cleanInlineMarkdown(subscene.pressure),
            choices: subscene.choices,
            clues: subscene.clues,
            failure: cleanInlineMarkdown(subscene.failure),
            exitState: cleanInlineMarkdown(subscene.exitState),
            npcs: subscene.npcs,
            adversaries: subscene.adversaries,
            places: subscene.places,
            items: subscene.items,
            beats: subscene.beats.map((beat) => beat.id),
            facts: subscene.facts.map((fact) => fact.id),
            handouts: subscene.handouts.map((handout) => handout.id),
            completed: false,
          })),
          encounters: scene.encounters.map((encounter) => ({
            id: encounter.id,
            label: encounter.label,
            summary: cleanInlineMarkdown(encounter.summary || encounter.label),
            order: encounter.order,
            purpose: cleanInlineMarkdown(encounter.purpose),
            location: cleanInlineMarkdown(encounter.location),
            pressure: cleanInlineMarkdown(encounter.pressure),
            choices: encounter.choices,
            clues: encounter.clues,
            failure: cleanInlineMarkdown(encounter.failure),
            exitState: cleanInlineMarkdown(encounter.exitState),
            npcs: encounter.npcs,
            adversaries: encounter.adversaries,
            places: encounter.places,
            items: encounter.items,
            beats: encounter.beats.map((beat) => beat.id),
            facts: encounter.facts.map((fact) => fact.id),
            handouts: encounter.handouts.map((handout) => handout.id),
            completed: false,
          })),
          facts: [...scene.facts, ...subsceneFacts].map((fact) => fact.id),
          handouts: [...scene.handouts, ...subsceneHandouts].map((handout) => handout.id),
          beats: [...scene.beats, ...subsceneBeats].map((beat) => beat.id),
          bodyMd: [
            typeof scene.bodyMd === 'string' ? scene.bodyMd.trim() : '',
            typeof scene.notesMd === 'string' ? scene.notesMd.trim() : '',
            scene.artifactRef ? readProposalBodyById(scene.artifactRef) ?? '' : '',
          ].find((value) => Boolean(value)) ?? null,
          blocks: [
            {
              type: 'paragraph',
              bodyHtml: `<p>${escapeHtml(scene.summary || scene.label)}</p>`,
            },
          ],
          notesMd: [
            typeof scene.notesMd === 'string' ? scene.notesMd.trim() : '',
            [
              scene.artifactRef ? `Artifact: \`${scene.artifactRef}\`` : '',
              (scene.npcs ?? []).length ? `NPCs: ${(scene.npcs ?? []).map((value) => `\`${value}\``).join(', ')}` : '',
              (scene.places ?? []).length ? `Places: ${(scene.places ?? []).map((value) => `\`${value}\``).join(', ')}` : '',
              (scene.adversaries ?? []).length ? `Adversaries: ${(scene.adversaries ?? []).map((value) => `\`${value}\``).join(', ')}` : '',
              (scene.items ?? []).length ? `Items: ${(scene.items ?? []).map((value) => `\`${value}\``).join(', ')}` : '',
              (scene.clueRefs ?? []).length ? `Clue refs: ${(scene.clueRefs ?? []).map((value) => `\`${value}\``).join(', ')}` : '',
              (scene.handoutRefs ?? []).length ? `Handout refs: ${(scene.handoutRefs ?? []).map((value) => `\`${value}\``).join(', ')}` : '',
              (scene.factionRefs ?? []).length ? `Faction refs: ${(scene.factionRefs ?? []).map((value) => `\`${value}\``).join(', ')}` : '',
            ].filter(Boolean).join('\n'),
          ].filter(Boolean).join('\n\n') || null,
        }
      })

    const scenes = {
      id: `${chapterId}-scenes`,
      type: 'chapter-scenes',
      campaign: 'karsac',
      chapterId,
      source: 'chapter-plan',
      importStatus: 'live',
      scenes: (() => {
        const freshScenesById = new Map(freshScenes.map((scene) => [scene.id, scene]))
        const preservedScenesById = new Map(preservedScenes.map((scene: { id?: string }) => [scene.id, scene]))
        return plan.scenes
          .map((planScene) => freshScenesById.get(planScene.id) ?? preservedScenesById.get(planScene.id))
          .filter((scene): scene is NonNullable<typeof scene> => Boolean(scene))
      })(),
    }

    const checkpointPlans = (
      selectedSceneIds
        ? (plan.checkpoints.length > 0 ? plan.checkpoints : derivePlanCheckpointsFromScenes(plan.scenes))
            .filter((checkpoint) => checkpoint.sceneIds.some((sceneId) => effectiveSelectedIds.has(sceneId)))
        : (plan.checkpoints.length > 0 ? plan.checkpoints : derivePlanCheckpointsFromScenes(plan.scenes))
    ).sort((a, b) => a.index - b.index)

    const freshCheckpoints: ChapterProgressState['checkpoints'] = checkpointPlans.map((checkpoint) => ({
      id: checkpoint.id,
      index: checkpoint.index,
      label: checkpoint.label,
      pauseLabel: checkpoint.pauseLabel ?? null,
      pauseClass: null,
      recap: checkpoint.sceneIds
        .map((sceneId) => sceneLookup.get(sceneId)?.label)
        .filter((label): label is string => Boolean(label)),
    }))

    // Preserve checkpoints not touched by this materialize request instead of dropping them —
    // but only ones the current authored plan still defines, not stale leftovers from an older plan.
    const planCheckpointIds = new Set(
      (plan.checkpoints.length > 0 ? plan.checkpoints : derivePlanCheckpointsFromScenes(plan.scenes)).map((checkpoint) => checkpoint.id),
    )
    const checkpointsById = new Map(freshCheckpoints.map((checkpoint) => [checkpoint.id, checkpoint]))
    for (const checkpoint of existingProgressState?.checkpoints ?? []) {
      if (!checkpointsById.has(checkpoint.id) && planCheckpointIds.has(checkpoint.id)) checkpointsById.set(checkpoint.id, checkpoint)
    }
    const checkpoints = Array.from(checkpointsById.values()).sort((a, b) => a.index - b.index)

    const defaultCheckpoint = checkpoints[0] ?? {
      id: 'checkpoint-0',
      index: 0,
      label: 'Opening',
      pauseLabel: null,
      pauseClass: null,
      recap: [],
    }
    // Don't regress real party progress: keep the existing current checkpoint if it's still valid.
    const currentCheckpoint =
      existingProgressState?.currentCheckpoint && checkpointsById.has(existingProgressState.currentCheckpoint.id)
        ? existingProgressState.currentCheckpoint
        : defaultCheckpoint

    const progress = {
      id: `${chapterId}-progress`,
      type: 'chapter-progress',
      campaign: 'karsac',
      chapterId,
      source: 'chapter-plan',
      importStatus: 'live',
      currentCheckpoint,
      checkpoints,
      coverage: buildCoverage(facts, handouts, beats),
    }

    const radar = {
      id: `${chapterId}-radar`,
      type: 'chapter-radar',
      campaign: 'karsac',
      chapterId,
      source: 'chapter-plan',
      importStatus: 'live',
      radar: selectedPlan.threads.map((thread, index) => {
        const worldThread = worldThreadById.get(thread.threadId) as { name?: string; currentStatus?: string } | undefined
        const cueScenes = thread.cueSceneIds ?? []
        return {
          id: `${thread.threadId}-${index + 1}`,
          nav: thread.threadId,
          worldThreadId: thread.threadId,
          title: worldThread?.name || thread.threadId,
          surface: cueScenes.map((sceneId) => sceneLookup.get(sceneId)?.label || sceneId).join(', ') || selectedPlan.title,
          relation: thread.hook || 'Chapter thread',
          hook: thread.hook || 'Chapter thread',
          cueScenes,
          cueText: cueScenes.map((sceneId) => sceneLookup.get(sceneId)?.label || sceneId).join(', ') || 'No cue scenes assigned.',
          currentThreadStatus: typeof worldThread?.currentStatus === 'string' ? worldThread.currentStatus : 'dormant',
          type: 'chapter-radar-entry',
          chapter: chapterId,
        }
      }),
    }

    const triggers = {
      id: `${chapterId}-triggers`,
      type: 'chapter-triggers',
      campaign: 'karsac',
      chapterId,
      source: 'chapter-plan',
      importStatus: 'live',
      triggers: [...preservedTriggers, ...selectedPlan.scenes.flatMap((scene) => scene.triggers)],
    }

    const files: Array<[ChapterFileKey, unknown]> = [
      ['facts', facts],
      ['handouts', handouts],
      ['beats', beats],
      ['scenes', scenes],
      ['progress', progress],
      ['radar', radar],
      ['triggers', triggers],
    ]
    const writtenFiles = files.map(([key]) => join('corpus', 'state', 'chapters', chapterId, CHAPTER_FILES[key]))
    for (const [key, payload] of files) {
      writeJsonAtomic(chapterFilePath(stateRoot, chapterId, key), payload)
    }

    appendLog(logPath, {
      ts: new Date().toISOString(),
      action: 'chapter.materialize',
      chapterId,
      targetType: 'chapter',
      targetId: chapterId,
      value: {
        writtenFiles,
        skippedLockedSceneIds: Array.from(lockedSelectedIds),
      },
    })

    return {
      chapterId,
      bundle: readChapterState(chapterId),
      writtenFiles,
      skippedLockedSceneIds: Array.from(lockedSelectedIds),
    }
  }

  function refreshDerivedChapterState(chapterId: string, facts: ChapterFactsState, handouts: ChapterHandoutsState, beats: ChapterBeatsState) {
    const triggers = readOptionalChapterFile(stateRoot, chapterId, 'triggers') ?? { triggers: [] }
    const worldThreads = readJsonFile(join(stateRoot, 'world-threads.json'))
    const partyState = existsSync(join(stateRoot, 'party-state.json'))
      ? readJsonFile(join(stateRoot, 'party-state.json'))
      : { characters: [] }
    const progressPath = chapterFilePath(stateRoot, chapterId, 'progress')
    const progress = readOptionalChapterFile(stateRoot, chapterId, 'progress') as ChapterProgressState | null

    const refreshed = refreshChapterState({
      campaign: 'karsac',
      chapterId,
      facts,
      handouts,
      beats,
      triggers,
      worldThreads,
      partyState,
      source: [
        `corpus/state/chapters/${chapterId}/facts.json`,
        `corpus/state/chapters/${chapterId}/handouts.json`,
        `corpus/state/chapters/${chapterId}/beats.json`,
        'corpus/state/world-threads.json',
        'corpus/state/party-state.json',
      ],
    })

    const nextProgress = progress
      ? Object.assign({}, progress, { coverage: buildCoverage(facts, handouts, beats) })
      : null

    writeJsonAtomic(join(stateRoot, 'world-threads.json'), refreshed.worldThreads)
    writeJsonAtomic(join(stateRoot, 'player-knowledge.json'), refreshed.playerKnowledge)
    if (nextProgress) writeJsonAtomic(progressPath, nextProgress)

    return {
      worldThreads: refreshed.worldThreads,
      playerKnowledge: refreshed.playerKnowledge,
      progress: nextProgress,
    }
  }

  function setCurrentChapter(chapterId: string, lockCurrent = false) {
    const chapterIds = readChapterIds()
    if (!chapterIds.includes(chapterId)) {
      throw new StateServiceError(404, `Unknown chapter "${chapterId}".`, 'not_found_error')
    }

    const campaign = readCampaignState()
    const nextLocked = new Set(readLockedChapters(campaign))
    if (lockCurrent && typeof campaign.currentChapter === 'number') {
      nextLocked.add(`chapter-${campaign.currentChapter}`)
    }

    const chapterNumber = Number(chapterId.slice(8))
    if (!Number.isInteger(chapterNumber)) {
      throw new StateServiceError(400, `Invalid chapter id "${chapterId}".`, 'invalid_request_error')
    }
    campaign.currentChapter = chapterNumber
    campaign.currentScene = null
    campaign.currentLocation = null
    campaign.lockedChapters = Array.from(nextLocked)

    const facts = readRequiredChapterFile(stateRoot, chapterId, 'facts') as ChapterFactsState
    const handouts = (readOptionalChapterFile(stateRoot, chapterId, 'handouts') ?? { handouts: [] }) as ChapterHandoutsState
    const beats = (readOptionalChapterFile(stateRoot, chapterId, 'beats') ?? { beats: [] }) as ChapterBeatsState
    const refreshed = refreshDerivedChapterState(chapterId, facts, handouts, beats)
    const progress = readOptionalChapterFile(stateRoot, chapterId, 'progress') as ChapterProgressState | null
    const nextProgress = progress ? Object.assign({}, progress, { coverage: buildCoverage(facts, handouts, beats) }) : null
    campaign.progress = Object.assign({}, campaign.progress, { step: nextProgress?.currentCheckpoint?.index ?? 0 })
    writeCampaignState(campaign)

    if (nextProgress) writeJsonAtomic(chapterFilePath(stateRoot, chapterId, 'progress'), nextProgress)

    appendLog(logPath, {
      ts: new Date().toISOString(),
      action: 'chapter.set',
      chapterId,
      targetType: 'chapter',
      targetId: chapterId,
      value: {
        lockCurrent,
        lockedChapters: campaign.lockedChapters || [],
      },
    })

    return {
      campaign,
      chapter: {
        chapterId,
        progress: nextProgress,
        artifactSuggestions: readOptionalChapterFile(stateRoot, chapterId, 'artifact-suggestions'),
        facts: readOptionalChapterFile(stateRoot, chapterId, 'facts'),
        handouts: readOptionalChapterFile(stateRoot, chapterId, 'handouts'),
        beats: readOptionalChapterFile(stateRoot, chapterId, 'beats'),
        radar: readOptionalChapterFile(stateRoot, chapterId, 'radar'),
        triggers: readOptionalChapterFile(stateRoot, chapterId, 'triggers'),
        scenes: readOptionalChapterFile(stateRoot, chapterId, 'scenes'),
      },
      chapterList: readChapterList(),
      worldThreads: refreshed.worldThreads,
      playerKnowledge: refreshed.playerKnowledge,
    }
  }

  function setCurrentSession(sessionId: number | null) {
    if (sessionId !== null && (!Number.isInteger(sessionId) || sessionId < 0)) {
      throw new StateServiceError(400, `Invalid session id "${sessionId}".`, 'invalid_request_error')
    }

    const campaign = readCampaignState()
    campaign.currentSession = sessionId
    writeCampaignState(campaign)

    appendLog(logPath, {
      ts: new Date().toISOString(),
      action: 'session.set',
      targetType: 'campaign-session',
      targetId: sessionId == null ? 'session-null' : `session-${sessionId}`,
      value: sessionId,
    })

    return { campaign }
  }

  function setChapterLock(chapterId: string, locked: boolean) {
    const chapterIds = readChapterIds()
    if (!chapterIds.includes(chapterId)) {
      throw new StateServiceError(404, `Unknown chapter "${chapterId}".`, 'not_found_error')
    }

    const campaign = readCampaignState()
    const nextLocked = new Set(readLockedChapters(campaign))
    if (locked) nextLocked.add(chapterId)
    else nextLocked.delete(chapterId)
    campaign.lockedChapters = Array.from(nextLocked)
    writeCampaignState(campaign)

    appendLog(logPath, {
      ts: new Date().toISOString(),
      action: 'chapter.lock',
      chapterId,
      targetType: 'chapter',
      targetId: chapterId,
      value: locked,
    })

    return {
      campaign,
      chapterList: readChapterList(),
    }
  }

  function mutateFact(chapterId: string, factId: string, revealed: boolean, action: 'fact.reveal' | 'fact.hide'): StateMutationResult {
    assertChapterWritable(readCampaignState(), chapterId)
    const factsPath = chapterFilePath(stateRoot, chapterId, 'facts')
    const facts = readRequiredChapterFile(stateRoot, chapterId, 'facts') as ChapterFactsState
    const fact = facts.facts.find((entry) => entry.id === factId)
    if (!fact) {
      throw new StateServiceError(404, `Unknown fact "${factId}" in ${chapterId}.`, 'not_found_error')
    }
    const sealedScene = findSealedSceneForTrackedItem(readOptionalChapterFile(stateRoot, chapterId, 'scenes'), fact.scene)
    if (sealedScene) {
      throw new StateServiceError(409, `Fact "${factId}" in ${chapterId} belongs to sealed scene "${sealedScene.id}" and cannot be changed.`, 'validation_error', [
        `${factId} is sealed for session summary.`,
      ])
    }

    fact.knowledgeStatus = revealed ? 'revealed' : 'available'
    fact.revealed = revealed
    writeJsonAtomic(factsPath, facts)

    const handouts = (readOptionalChapterFile(stateRoot, chapterId, 'handouts') ?? { handouts: [] }) as ChapterHandoutsState
    const beats = (readOptionalChapterFile(stateRoot, chapterId, 'beats') ?? { beats: [] }) as ChapterBeatsState
    const refreshed = refreshDerivedChapterState(chapterId, facts, handouts, beats)

    appendLog(logPath, {
      ts: new Date().toISOString(),
      action,
      chapterId,
      targetType: 'fact',
      targetId: factId,
      value: revealed,
    })

    return {
      fact,
      worldThreads: refreshed.worldThreads,
      playerKnowledge: refreshed.playerKnowledge,
      progress: refreshed.progress,
    }
  }

  function mutateHandout(chapterId: string, handoutId: string, posted: boolean, action: 'handout.post' | 'handout.unpost'): StateMutationResult {
    assertChapterWritable(readCampaignState(), chapterId)
    const handoutsPath = chapterFilePath(stateRoot, chapterId, 'handouts')
    const handouts = readRequiredChapterFile(stateRoot, chapterId, 'handouts') as ChapterHandoutsState
    const handout = handouts.handouts.find((entry) => entry.id === handoutId)
    if (!handout) {
      throw new StateServiceError(404, `Unknown handout "${handoutId}" in ${chapterId}.`, 'not_found_error')
    }
    const sealedScene = findSealedSceneForTrackedItem(readOptionalChapterFile(stateRoot, chapterId, 'scenes'), handout.scene)
    if (sealedScene) {
      throw new StateServiceError(409, `Handout "${handoutId}" in ${chapterId} belongs to sealed scene "${sealedScene.id}" and cannot be changed.`, 'validation_error', [
        `${handoutId} is sealed for session summary.`,
      ])
    }

    handout.posted = posted
    writeJsonAtomic(handoutsPath, handouts)

    const facts = readRequiredChapterFile(stateRoot, chapterId, 'facts') as ChapterFactsState
    const beats = (readOptionalChapterFile(stateRoot, chapterId, 'beats') ?? { beats: [] }) as ChapterBeatsState
    const refreshed = refreshDerivedChapterState(chapterId, facts, handouts, beats)

    appendLog(logPath, {
      ts: new Date().toISOString(),
      action,
      chapterId,
      targetType: 'handout',
      targetId: handoutId,
      value: posted,
    })

    return {
      handout,
      worldThreads: refreshed.worldThreads,
      playerKnowledge: refreshed.playerKnowledge,
      progress: refreshed.progress,
    }
  }

  function mutateBeat(chapterId: string, beatId: string, completed: boolean, action: 'beat.mark' | 'beat.unmark'): StateMutationResult {
    assertChapterWritable(readCampaignState(), chapterId)
    const beatsPath = chapterFilePath(stateRoot, chapterId, 'beats')
    const beats = readRequiredChapterFile(stateRoot, chapterId, 'beats') as ChapterBeatsState
    const beat = beats.beats.find((entry) => entry.id === beatId)
    if (!beat) {
      throw new StateServiceError(404, `Unknown beat "${beatId}" in ${chapterId}.`, 'not_found_error')
    }
    const sealedScene = findSealedSceneForTrackedItem(readOptionalChapterFile(stateRoot, chapterId, 'scenes'), beat.scene)
    if (sealedScene) {
      throw new StateServiceError(409, `Beat "${beatId}" in ${chapterId} belongs to sealed scene "${sealedScene.id}" and cannot be changed.`, 'validation_error', [
        `${beatId} is sealed for session summary.`,
      ])
    }

    beat.completed = completed
    writeJsonAtomic(beatsPath, beats)

    const facts = readRequiredChapterFile(stateRoot, chapterId, 'facts') as ChapterFactsState
    const handouts = (readOptionalChapterFile(stateRoot, chapterId, 'handouts') ?? { handouts: [] }) as ChapterHandoutsState
    const refreshed = refreshDerivedChapterState(chapterId, facts, handouts, beats)

    appendLog(logPath, {
      ts: new Date().toISOString(),
      action,
      chapterId,
      targetType: 'beat',
      targetId: beatId,
      value: completed,
    })

    return {
      beat,
      worldThreads: refreshed.worldThreads,
      playerKnowledge: refreshed.playerKnowledge,
      progress: refreshed.progress,
    }
  }

  function mutateSceneCompletion(
    chapterId: string,
    sceneId: string,
    completed: boolean,
    subsceneId?: string,
    encounterId?: string,
  ): ChapterStateBundle {
    assertChapterWritable(readCampaignState(), chapterId)
    const scenesPath = chapterFilePath(stateRoot, chapterId, 'scenes')
    const scenes = readRequiredChapterFile(stateRoot, chapterId, 'scenes')
    const scene = Array.isArray(scenes?.scenes) ? scenes.scenes.find((entry: { id: string }) => entry.id === sceneId) : null
    if (!scene) {
      throw new StateServiceError(404, `Unknown scene "${sceneId}" in ${chapterId}.`, 'not_found_error')
    }
    if (isSceneSealed(scene)) {
      throw new StateServiceError(409, `Scene "${sceneId}" in ${chapterId} is sealed and cannot be changed.`, 'validation_error', [
        `${sceneId} is sealed for session summary.`,
      ])
    }

    if (subsceneId) {
      const subscene = Array.isArray(scene.subscenes) ? scene.subscenes.find((entry: { id: string }) => entry.id === subsceneId) : null
      if (!subscene) {
        throw new StateServiceError(404, `Unknown subscene "${subsceneId}" in ${sceneId}.`, 'not_found_error')
      }
      subscene.completed = completed
    } else if (encounterId) {
      const encounter = Array.isArray(scene.encounters) ? scene.encounters.find((entry: { id: string }) => entry.id === encounterId) : null
      if (!encounter) {
        throw new StateServiceError(404, `Unknown encounter "${encounterId}" in ${sceneId}.`, 'not_found_error')
      }
      encounter.completed = completed
    } else {
      scene.completed = completed
    }

    writeJsonAtomic(scenesPath, scenes)

    appendLog(logPath, {
      ts: new Date().toISOString(),
      action: completed ? 'scene.complete' : 'scene.reopen',
      chapterId,
      targetType: subsceneId ? 'subscene' : encounterId ? 'encounter' : 'scene',
      targetId: subsceneId || encounterId || sceneId,
      value: completed,
    })

    return readChapterState(chapterId)
  }

  function resolveSealableSceneIds(chapterId: string): Set<string> | null {
    const progress = readOptionalChapterFile(stateRoot, chapterId, 'progress') as ChapterProgressState | null
    const currentIndex = progress?.currentCheckpoint?.index
    if (typeof currentIndex !== 'number') return null

    let plan: ChapterPlan
    try {
      plan = readChapterPlan(chapterId).plan
    } catch {
      return null
    }

    if (!Array.isArray(plan.checkpoints) || plan.checkpoints.length === 0) return null

    const orderById = new Map(plan.scenes.map((scene) => [scene.id, scene.order]))
    const reachedOrders = plan.checkpoints
      .filter((checkpoint) => checkpoint.index <= currentIndex)
      .flatMap((checkpoint) => checkpoint.sceneIds ?? [])
      .map((sceneId) => orderById.get(sceneId))
      .filter((order): order is number => typeof order === 'number')

    if (reachedOrders.length === 0) return null
    const maxReachedOrder = Math.max(...reachedOrders)

    return new Set(
      plan.scenes.filter((scene) => typeof scene.order === 'number' && scene.order <= maxReachedOrder).map((scene) => scene.id),
    )
  }

  function sealCompletedScenes(chapterId: string): ChapterStateBundle {
    assertChapterWritable(readCampaignState(), chapterId)
    const scenesPath = chapterFilePath(stateRoot, chapterId, 'scenes')
    const scenes = readRequiredChapterFile(stateRoot, chapterId, 'scenes')
    const sceneList = Array.isArray(scenes?.scenes) ? scenes.scenes : []
    if (!sceneList.length) {
      throw new StateServiceError(409, `Cannot seal ${chapterId} because it has no materialised scenes.`, 'validation_error', [
        'No materialised scenes found.',
      ])
    }

    // Only scenes at or before the party's current checkpoint are eligible to be sealed —
    // a scene marked "complete" ahead of actual progress (e.g. during content review) must
    // not get locked alongside genuinely played scenes.
    const sealableSceneIds = resolveSealableSceneIds(chapterId)
    const sealableScenes = sceneList.filter(
      (scene: { id?: string }) => sealableSceneIds === null || (typeof scene.id === 'string' && sealableSceneIds.has(scene.id)),
    )

    const incompleteScenes = sealableScenes.filter((scene: { completed?: unknown; played?: unknown; materializationLocked?: unknown }) => !isSceneMaterializationLocked(scene))
    if (incompleteScenes.length > 0) {
      throw new StateServiceError(
        409,
        `Cannot seal ${chapterId} until all materialised scenes up to the current checkpoint are complete.`,
        'validation_error',
        incompleteScenes.map((scene: { id?: string }) => `${scene.id || 'unknown-scene'} is not complete.`),
      )
    }

    const playedAt = new Date().toISOString()
    for (const scene of sealableScenes) {
      markScenePlayedLock(scene, playedAt)
    }

    writeJsonAtomic(scenesPath, scenes)

    appendLog(logPath, {
      ts: new Date().toISOString(),
      action: 'scenes.seal',
      chapterId,
      targetType: 'chapter',
      targetId: chapterId,
      value: sealableScenes.map((scene: { id?: string }) => scene.id).filter(Boolean),
    })

    return readChapterState(chapterId)
  }

  function slugifyThreadId(value: string): string {
    return value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      || `thread-${randomUUID().slice(0, 8)}`
  }

  function createWorldThread(input: CreateWorldThreadInput): any {
    const name = String(input.name ?? '').trim()
    if (!name) {
      throw new StateServiceError(400, 'Thread name is required.', 'invalid_request_error')
    }

    const validStatuses = new Set(['hot', 'simmering', 'dormant', 'closed', 'abandoned'])
    const defaultStatus = input.defaultStatus && validStatuses.has(input.defaultStatus) ? input.defaultStatus : 'dormant'
    const worldThreadsPath = join(stateRoot, 'world-threads.json')
    const worldThreads = readJsonFile(worldThreadsPath)
    const existingIds = new Set((worldThreads.threads ?? []).map((thread: { id: string }) => thread.id))
    const baseId = slugifyThreadId(input.id || name)
    let id = baseId
    let counter = 2
    while (existingIds.has(id)) {
      id = `${baseId}-${counter}`
      counter += 1
    }

    const thread = {
      id,
      name,
      type: String(input.type || 'world').trim() || 'world',
      origin: String(input.origin || 'authored').trim() || 'authored',
      defaultStatus,
      currentStatus: defaultStatus,
      statusSource: 'manual',
      summary: String(input.summary || 'New campaign thread.').trim() || 'New campaign thread.',
      players: [],
      npcs: [],
      pokeWhen: String(input.pokeWhen || 'When this thread becomes relevant during play.').trim() || 'When this thread becomes relevant during play.',
      closesWhen: String(input.closesWhen || 'When the thread is resolved at the table.').trim() || 'When the thread is resolved at the table.',
      autoTriggers: [],
    }

    worldThreads.threads = [...(worldThreads.threads ?? []), thread]
    writeJsonAtomic(worldThreadsPath, worldThreads)

    appendLog(logPath, {
      ts: new Date().toISOString(),
      action: 'thread.create',
      targetType: 'thread',
      targetId: id,
      value: thread.name,
    })

    return { thread, worldThreads }
  }

  function mutateThreadStatus(chapterId: string, threadId: string, status: string): StateMutationResult {
    assertChapterWritable(readCampaignState(), chapterId)
    const worldThreadsPath = join(stateRoot, 'world-threads.json')
    const worldThreads = readJsonFile(worldThreadsPath)
    const thread = worldThreads.threads.find((entry: { id: string }) => entry.id === threadId)
    if (!thread) {
      throw new StateServiceError(404, `Unknown thread "${threadId}".`, 'not_found_error')
    }

    thread.currentStatus = status
    thread.statusSource = 'manual'
    writeJsonAtomic(worldThreadsPath, worldThreads)

    const facts = readRequiredChapterFile(stateRoot, chapterId, 'facts') as ChapterFactsState
    const handouts = (readOptionalChapterFile(stateRoot, chapterId, 'handouts') ?? { handouts: [] }) as ChapterHandoutsState
    const beats = (readOptionalChapterFile(stateRoot, chapterId, 'beats') ?? { beats: [] }) as ChapterBeatsState
    const refreshed = refreshDerivedChapterState(chapterId, facts, handouts, beats)

    appendLog(logPath, {
      ts: new Date().toISOString(),
      action: 'thread.set',
      chapterId,
      targetType: 'thread',
      targetId: threadId,
      value: status,
    })

    return {
      thread: { id: threadId, currentStatus: status },
      worldThreads: refreshed.worldThreads,
      playerKnowledge: refreshed.playerKnowledge,
      progress: refreshed.progress,
    }
  }

  return {
    readCampaignState,
    readPlayerKnowledge,
    readWorldThreads,
    readChapterList,
    readChapterState,
    readChapterPlan,
    readArtifactSuggestions(chapterId: string): ChapterArtifactSuggestionsState {
      return readArtifactSuggestionsState(chapterId)
    },
    generateArtifactSuggestions(chapterId: string, sceneIds?: string[]): Promise<ChapterArtifactSuggestionsState> {
      const plan = readChapterPlan(chapterId).plan
      const selectedSceneIds = sceneIds && sceneIds.length ? new Set(sceneIds) : undefined
      return suggestArtifactUnits(chapterId, plan, selectedSceneIds)
    },
    writeChapterPlan,
    patchChapterPlan,
    materializeChapterPlan,
    revealFact(chapterId: string, factId: string): StateMutationResult {
      return mutateFact(chapterId, factId, true, 'fact.reveal')
    },
    hideFact(chapterId: string, factId: string): StateMutationResult {
      return mutateFact(chapterId, factId, false, 'fact.hide')
    },
    postHandout(chapterId: string, handoutId: string): StateMutationResult {
      return mutateHandout(chapterId, handoutId, true, 'handout.post')
    },
    unpostHandout(chapterId: string, handoutId: string): StateMutationResult {
      return mutateHandout(chapterId, handoutId, false, 'handout.unpost')
    },
    markBeat(chapterId: string, beatId: string): StateMutationResult {
      return mutateBeat(chapterId, beatId, true, 'beat.mark')
    },
    unmarkBeat(chapterId: string, beatId: string): StateMutationResult {
      return mutateBeat(chapterId, beatId, false, 'beat.unmark')
    },
    setSceneCompletion(chapterId: string, sceneId: string, completed: boolean, subsceneId?: string, encounterId?: string): ChapterStateBundle {
      return mutateSceneCompletion(chapterId, sceneId, completed, subsceneId, encounterId)
    },
    sealCompletedScenes,
    createWorldThread,
    setThreadStatus(chapterId: string, threadId: string, status: string): StateMutationResult {
      return mutateThreadStatus(chapterId, threadId, status)
    },
    setCheckpoint(chapterId: string, checkpointIndex: number): CheckpointMutationResult {
      const progressPath = chapterFilePath(stateRoot, chapterId, 'progress')
      const progress = readRequiredChapterFile(stateRoot, chapterId, 'progress') as ChapterProgressState
      const checkpoint = progress.checkpoints.find((entry) => entry.index === checkpointIndex)
      if (!checkpoint) {
        throw new StateServiceError(404, `Unknown checkpoint index "${checkpointIndex}" in ${chapterId}.`, 'not_found_error')
      }

      progress.currentCheckpoint = checkpoint
      writeJsonAtomic(progressPath, progress)

      const campaignPath = join(stateRoot, 'campaign-state.json')
      const campaign = readJsonFile(campaignPath)
      campaign.progress = Object.assign({}, campaign.progress, { step: checkpointIndex })
      writeJsonAtomic(campaignPath, campaign)

      appendLog(logPath, {
        ts: new Date().toISOString(),
        action: 'checkpoint.set',
        chapterId,
        targetType: 'checkpoint',
        targetId: checkpoint.id,
        value: checkpointIndex,
      })

      return { progress }
    },
    setClock(value: number): ClockMutationResult {
      const campaignPath = join(stateRoot, 'campaign-state.json')
      const campaign = readJsonFile(campaignPath)
      const max = Number(campaign.clock && campaign.clock.max) || 16
      const nextValue = Math.max(0, Math.min(max, value))
      campaign.clock = Object.assign({}, campaign.clock, { value: nextValue })
      writeJsonAtomic(campaignPath, campaign)

      appendLog(logPath, {
        ts: new Date().toISOString(),
        action: 'clock.set',
        targetType: 'clock',
        targetId: 'campaign-clock',
        value: nextValue,
      })

      return { clock: campaign.clock }
    },
    previewSessionClose(chapterId?: string) {
      return { summary: buildSessionCloseSummary(chapterId) }
    },
    closeSession(review?: SessionCloseReviewInput, chapterId?: string): SessionCloseResult {
      const summary = buildSessionCloseSummary(chapterId)
      if (review) {
        summary.review = {
          title: typeof review.title === 'string' ? review.title : '',
          tableSummary: typeof review.tableSummary === 'string' ? review.tableSummary : '',
          stateChanges: typeof review.stateChanges === 'string' ? review.stateChanges : '',
          dmNotes: typeof review.dmNotes === 'string' ? review.dmNotes : '',
          nextSession: typeof review.nextSession === 'string' ? review.nextSession : '',
        }
      }
      const paths = sessionClosePaths(summary.chapterId, summary.sessionId)
      const markdown = renderSessionCloseMarkdown(summary)

      writeJsonAtomic(paths.jsonPath, summary)
      writeFileSync(paths.markdownPath, markdown, 'utf8')

      const logEntry = {
        ts: new Date().toISOString(),
        action: 'session.close',
        chapterId: summary.chapterId,
        targetType: 'session-close',
        targetId: paths.targetId,
        value: {
          exportPaths: summary.exportPaths,
          coverage: summary.coverage,
          sessionId: summary.sessionId,
        },
      }
      appendLog(logPath, logEntry)

      return {
        summary,
        pathsWritten: summary.exportPaths,
        logEntry: {
          action: logEntry.action,
          targetId: logEntry.targetId,
        },
      }
    },
    setChapterLock(chapterId: string, locked: boolean) {
      return setChapterLock(chapterId, locked)
    },
    setCurrentChapter(chapterId: string, lockCurrent = false) {
      return setCurrentChapter(chapterId, lockCurrent)
    },
    setCurrentSession(sessionId: number | null) {
      return setCurrentSession(sessionId)
    },
  }
}
