export type ReadMode = 'live' | 'planning'
export type CorpusSource = 'collections' | 'planning' | 'external'
export type ReviewStatus = 'approved' | 'pending' | 'changes_requested'
export type ValidationStatus = 'pass' | 'warning' | 'fail'
export const VALIDATION_STATUS_VALUES: ValidationStatus[] = ['pass', 'warning', 'fail']

/**
 * Lifecycle-only proposal_status vocabulary, per ADR-0009. Validation
 * outcome (pass/warning/fail) is tracked separately via ValidationStatus,
 * not folded into this field. Pre-ADR-0009 corpus files may still carry the
 * old folded values (warn, fail, resolved) — this is the target vocabulary
 * for new writes and for UI comparisons, not a strict runtime enum.
 */
export const ProposalStatus = {
  PROPOSED: 'proposed',
  PROMOTED: 'promoted',
  CANON: 'canon',
  SUPERSEDED: 'superseded',
  REJECTED: 'rejected',
} as const
export type ProposalLifecycleStatus = typeof ProposalStatus[keyof typeof ProposalStatus]
export const PROPOSAL_STATUS_VALUES: ProposalLifecycleStatus[] = [
  ProposalStatus.PROPOSED,
  ProposalStatus.PROMOTED,
  ProposalStatus.CANON,
  ProposalStatus.SUPERSEDED,
  ProposalStatus.REJECTED,
]

export interface CorpusEntitySummary {
  id: string
  title: string
  type: string
  collection: string
  path: string
  source: CorpusSource
  canonical?: string
  visibility?: string
  summary?: string
  aliases: string[]
  related: Record<string, string[]>
}

export interface CorpusEntityDetail extends CorpusEntitySummary {
  visibleInMode: boolean
  contentPath: string
  content: string
}

export interface CorpusEntitiesResponse {
  mode: ReadMode
  query: string
  count: number
  entities: CorpusEntitySummary[]
}

export interface CorpusEntityResponse {
  mode: ReadMode
  entity: CorpusEntityDetail
}

export interface ProposalReviewState {
  reviewed: boolean
  review_status: ReviewStatus
  reviewed_at?: string
  review_notes?: string
}

export interface ProposalValidation {
  status: ValidationStatus
  issues: string[]
}

export interface ProposalSummary {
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
  validation: ProposalValidation
  review: ProposalReviewState
  updatedAt?: string
}

export interface ProposalDetail extends ProposalSummary {
  body: string
  frontmatter: Record<string, unknown>
}

export interface ProposalListResponse {
  mode: ReadMode
  count: number
  proposals: ProposalSummary[]
}

export interface ProposalDetailResponse {
  mode: ReadMode
  proposal: ProposalDetail
  returnTo?: string
}

export interface ProposalPromotionResult {
  success?: boolean
  error?: string
  validationIssues?: string[]
  outputPath?: string
  promotedPath?: string
}

export interface ProposalPromotionResponse {
  mode: ReadMode
  result: ProposalPromotionResult
  proposal: ProposalDetail
}

export interface ProposalDeleteResponse {
  mode: ReadMode
  id: string
  deleted: true
}

export const PROPOSAL_TYPES = [
  'adversary', 'encounter', 'chapter-outline', 'session-outline',
  'scene', 'npc', 'place', 'item', 'clue', 'handout', 'faction', 'state-update',
] as const

export type ProposalType = typeof PROPOSAL_TYPES[number]
export type LlmMode = 'local' | 'edge'

export interface ProposalCreateRequest {
  type: ProposalType
  title: string
  summary?: string
  body?: string
  related?: Record<string, string[]>
  corpusAnchorEntity?: string
  visibility?: 'player-facing' | 'dm-only'
  tags?: Record<string, string[]>
  context?: ProposalContextRequest
}

export interface ProposalUpdateRequest {
  title?: string
  summary?: string
  body?: string
  related?: Record<string, string[]>
  visibility?: 'player-facing' | 'dm-only'
  tags?: Record<string, string[]>
}

export interface ProposalGenerateRequest {
  type: ProposalType
  prompt: string
  llmMode?: LlmMode
  context?: ProposalContextRequest
}

export interface ProposalGenerateResponse {
  mode: ReadMode
  validationStatus?: string
  proposal: ProposalDetail
  returnTo?: string
}

export interface CampaignClock {
  value: number
  max?: number
  tiers?: Record<string, string>
  meaning?: string
}

export interface CampaignProgress {
  step?: number
  steps?: number
}

export interface CampaignState {
  currentChapter?: number | string | null
  session?: number | string | null
  currentSession?: number | string | null
  clock?: CampaignClock
  progress?: CampaignProgress
  [key: string]: unknown
}

export interface ChapterSummary {
  id: string
  current?: boolean
  locked?: boolean
  [key: string]: unknown
}

export interface CoverageCount {
  completed: number
  total: number
}

export interface ChapterCoverage {
  facts?: CoverageCount
  handouts?: CoverageCount
  beats?: CoverageCount
  percent?: number
}

export interface ChapterCheckpoint {
  id?: string
  index?: number
  label?: string
  pauseLabel?: string | null
  pauseClass?: string | null
  recap?: string[]
}

export interface ChapterProgressState {
  currentCheckpoint?: ChapterCheckpoint
  checkpoints?: ChapterCheckpoint[]
  coverage?: ChapterCoverage
}

export type ChapterArtifactSuggestionKind = 'vtt-scene' | 'battle-map' | 'token' | 'handout' | 'scene-art'
export type ChapterArtifactSuggestionPriority = 'high' | 'medium' | 'low'
export type ChapterArtifactSuggestionScope = 'scene' | 'subscene' | 'encounter'

export interface ChapterArtifactSuggestion {
  kind: ChapterArtifactSuggestionKind
  label: string
  reason: string
  tableUse: string
  prompt: string
  negativePrompt?: string
  priority: ChapterArtifactSuggestionPriority
  artifactRef?: string | null
}

export interface ChapterArtifactSuggestionUnit {
  id: string
  scopeType: ChapterArtifactSuggestionScope
  scopeId: string
  scopeLabel: string
  sourceHash: string
  version: number
  suggestions: ChapterArtifactSuggestion[]
}

export interface ChapterArtifactSuggestionsState {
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

export interface ChapterFact {
  id: string
  label?: string
  desc?: string
  knowledgeStatus?: string
  revealed?: boolean
  sourceRef?: string | null
  [key: string]: unknown
}

export interface ChapterHandout {
  id: string
  label?: string
  desc?: string
  source?: string
  artifactRef?: string | null
  posted?: boolean
  [key: string]: unknown
}

export interface ChapterBeat {
  id: string
  label?: string
  desc?: string
  completed?: boolean
  prose?: string
  sourceRef?: string | null
  [key: string]: unknown
}

export interface ChapterScene {
  id: string
  kind?: string
  order?: number
  label?: string
  title?: string
  summary?: string
  bodyMd?: string | null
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
  beats?: string[]
  facts?: string[]
  handouts?: string[]
  subscenes?: Array<{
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
    beats: string[]
    facts: string[]
    handouts: string[]
    completed?: boolean
    played?: boolean
    playedAt?: string | null
    materializationLocked?: boolean
  }>
  encounters?: Array<{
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
    beats: string[]
    facts: string[]
    handouts: string[]
    completed?: boolean
    played?: boolean
    playedAt?: string | null
    materializationLocked?: boolean
  }>
  [key: string]: unknown
}

export type ProposalRefStatus = 'promoted' | 'reviewed' | 'proposed' | 'missing'

export interface ChapterPlanBeat {
  id: string
  label: string
  desc: string
  prose?: string
  sourceRef?: string | null
}

export interface ChapterPlanFact {
  id: string
  label: string
  desc?: string
  sourceRef?: string | null
}

export interface ChapterPlanHandout {
  id: string
  label: string
  desc?: string
  artifactRef?: string | null
}

export interface ChapterPlanSubscene {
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

export interface ChapterPlanEncounter extends ChapterPlanSubscene {}

export type ChapterPlanTriggerEvent = 'fact' | 'beat' | 'handout'
export type ThreadStatus = 'hot' | 'simmering' | 'dormant' | 'closed' | 'abandoned'

/**
 * RFC-0007 Phase 4 — read-time derived view over ChapterScene.played/playedAt
 * and ChapterBeat.completed (Contradiction #1). Not a stored field: alias
 * the taxonomy's binary Execution state onto the richer fields that already
 * exist, rather than introducing a second source of truth.
 */
export type ExecutionState = 'not_played' | 'played'

export function deriveExecutionState(entry: { played?: boolean }): ExecutionState {
  return entry.played ? 'played' : 'not_played'
}

export function deriveBeatExecutionState(beat: { completed?: boolean }): ExecutionState {
  return beat.completed ? 'played' : 'not_played'
}

/**
 * RFC-0007 Phase 4 — read-time derived view over WorldThread.currentStatus
 * (Contradiction #2). The real vocabulary already matches the taxonomy's
 * proposed Priority states, so this is an alias, not a value migration;
 * unrecognized strings fall back to 'dormant' rather than throwing, since
 * currentStatus is only loosely typed as `string` on WorldThread today.
 */
export type Priority = ThreadStatus

const THREAD_STATUSES: readonly ThreadStatus[] = ['hot', 'simmering', 'dormant', 'closed', 'abandoned']

export function deriveThreadPriority(currentStatus: string): Priority {
  return (THREAD_STATUSES as readonly string[]).includes(currentStatus) ? (currentStatus as Priority) : 'dormant'
}

/**
 * RFC-0007 Phase 4 / Contradiction #2 — the one real modeling gap: PC-owned
 * personal threads (party-state.json's characters[].threads) are free-text
 * objects today, not addressable Thread nodes. `id` is optional so existing
 * threads without one remain valid; only threads that opt in can be
 * referenced as graph nodes.
 */
export interface PartyCharacterThread {
  id?: string
  hot: boolean
  text: string
}

export interface ChapterPlanTrigger {
  on: ChapterPlanTriggerEvent
  id: string
  threadId: string
  setStatus: ThreadStatus
}

export interface ChapterPlanScene {
  id: string
  label: string
  kind: string
  order: number
  summary: string
  bodyMd?: string | null
  notesMd?: string | null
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
  subscenes: ChapterPlanSubscene[]
  encounters: ChapterPlanEncounter[]
  beats: ChapterPlanBeat[]
  facts: ChapterPlanFact[]
  handouts: ChapterPlanHandout[]
  triggers: ChapterPlanTrigger[]
}

export interface ChapterPlanThread {
  threadId: string
  hook: string
  cueSceneIds?: string[]
}

export interface ChapterPlanCheckpoint {
  id: string
  index: number
  label: string
  sceneIds: string[]
  pauseLabel?: string | null
}

export interface ChapterPlan {
  id: string
  type: 'chapter-plan'
  campaign: string
  chapterId: string
  source: string | string[]
  importStatus: string
  title: string
  updatedAt?: string
  notes?: string
  workingSet?: string[]
  scenes: ChapterPlanScene[]
  threads: ChapterPlanThread[]
  checkpoints: ChapterPlanCheckpoint[]
}

export interface ChapterPlanReferenceStatus {
  proposalId: string
  status: ProposalRefStatus
  title?: string
  proposalType?: string
  reviewStatus?: ReviewStatus
  promoteTarget?: string
}

export interface ChapterPlanResponse {
  plan: ChapterPlan
  referenceStatuses: ChapterPlanReferenceStatus[]
}

export interface ChapterPlanMaterializeResponse {
  chapterId: string
  bundle: ChapterBundle
  writtenFiles: string[]
  skippedLockedSceneIds: string[]
}

export interface ChapterPlanMaterializeRequest {
  sceneIds?: string[]
}

export interface ChapterSceneRelationship {
  readonly relatedKey: string
  readonly planField: keyof ChapterPlanScene
  readonly proposalType: string
  readonly label: string
}

export const CHAPTER_SCENE_RELATIONSHIPS: readonly ChapterSceneRelationship[] = [
  { relatedKey: 'npcs',        planField: 'npcs',        proposalType: 'npc',       label: 'NPCs' },
  { relatedKey: 'places',      planField: 'places',      proposalType: 'place',     label: 'Places' },
  { relatedKey: 'adversaries', planField: 'adversaries', proposalType: 'adversary', label: 'Adversaries' },
  { relatedKey: 'items',       planField: 'items',       proposalType: 'item',      label: 'Items' },
  { relatedKey: 'clues',       planField: 'clueRefs',    proposalType: 'clue',      label: 'Clues' },
  { relatedKey: 'handouts',    planField: 'handoutRefs',   proposalType: 'handout',   label: 'Handout Refs' },
  { relatedKey: 'factions',    planField: 'factionRefs',   proposalType: 'faction',   label: 'Factions' },
  { relatedKey: 'encounters',  planField: 'encounterRefs', proposalType: 'encounter', label: 'Encounters' },
  { relatedKey: 'concepts',    planField: 'conceptRefs',   proposalType: 'concept',   label: 'Concepts' },
  { relatedKey: 'forces',      planField: 'forceRefs',     proposalType: 'force',     label: 'Forces' },
]

export type ProposalResolveState = 'proposal' | 'promoted' | 'missing' | 'ambiguous'

export interface ProposalResolveItem {
  queryId?: string
  id: string
  state: ProposalResolveState
  title?: string
  status?: string
  proposalType?: string
  reviewStatus?: string
  matches?: Array<{
    id: string
    state: 'proposal' | 'promoted'
    title?: string
    status?: string
    proposalType?: string
    reviewStatus?: string
  }>
}

export interface ProposalResolveResponse {
  items: ProposalResolveItem[]
}

export interface ProposalContextRequest {
  chapterId?: string
  segmentId?: string
  relationship?: string
  parentProposalId?: string
  suggestedSubjectId?: string
  returnTo?: string
}

export interface ChapterCollection {
  id: string
  type: string
  chapterId: string
  [key: string]: unknown
}

export interface ChapterFactsState extends ChapterCollection {
  facts: ChapterFact[]
}

export interface ChapterHandoutsState extends ChapterCollection {
  handouts: ChapterHandout[]
}

export interface ChapterBeatsState extends ChapterCollection {
  beats: ChapterBeat[]
}

export interface ChapterScenesState extends ChapterCollection {
  scenes: ChapterScene[]
}

export interface ChapterBundle {
  chapterId: string
  title?: string
  summary?: string
  progress?: ChapterProgressState
  artifactSuggestions?: ChapterArtifactSuggestionsState
  facts?: ChapterFactsState
  handouts?: ChapterHandoutsState
  beats?: ChapterBeatsState
  scenes?: ChapterScenesState
  [key: string]: unknown
}

export interface ChapterListResponse {
  chapters: ChapterSummary[]
}

export interface WorldThread {
  id: string
  name: string
  currentStatus: string
  summary?: string
  [key: string]: unknown
}

export interface WorldThreadsState {
  threads: WorldThread[]
  [key: string]: unknown
}

export interface TrackerMutationResult {
  fact?: ChapterFact
  handout?: ChapterHandout
  beat?: ChapterBeat
  thread?: { id: string; currentStatus: string }
  worldThreads: WorldThreadsState
  playerKnowledge: Record<string, unknown>
  progress: ChapterProgressState | null
}

export interface CheckpointMutationResult {
  progress: ChapterProgressState
}

export interface ClockMutationResult {
  clock: CampaignClock
}

export interface SetCurrentChapterResult {
  campaign: CampaignState
  chapter: ChapterBundle
  chapterList: ChapterSummary[]
  worldThreads: WorldThreadsState
  playerKnowledge: Record<string, unknown>
}

export interface SetCurrentSessionResult {
  campaign: CampaignState
}

export interface SetChapterLockResult {
  campaign: CampaignState
  chapterList: ChapterSummary[]
}

export interface SessionCloseSummary {
  chapterId: string
  sessionId: number | string | null
  clock: {
    value: number
    max: number
  }
  coverage: {
    facts: CoverageCount
    handouts: CoverageCount
    beats: CoverageCount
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

export interface SessionClosePreviewResponse {
  summary: SessionCloseSummary
}

export interface SessionCloseResponse {
  summary: SessionCloseSummary
  pathsWritten: string[]
  logEntry: {
    action: string
    targetId: string
  }
}
