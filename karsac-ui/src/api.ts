import type {
  CampaignState,
  CheckpointMutationResult,
  ChapterBundle,
  ChapterPlanMaterializeResponse,
  ChapterPlanMaterializeRequest,
  ChapterPlanResponse,
  ChapterArtifactSuggestionsState,
  ChapterListResponse,
  ClockMutationResult,
  CorpusEntitiesResponse,
  CorpusEntityResponse,
  ProposalCreateRequest,
  ProposalDeleteResponse,
  ProposalDetailResponse,
  ProposalGenerateRequest,
  ProposalGenerateResponse,
  ProposalListResponse,
  ProposalPromotionResponse,
  ProposalResolveResponse,
  ProposalUpdateRequest,
  ReadMode,
  SessionClosePreviewResponse,
  SessionCloseResponse,
  SetChapterLockResult,
  SetCurrentChapterResult,
  SetCurrentSessionResult,
  TrackerMutationResult,
  WorldThreadsState,
} from '@karsac/shared'

const DEFAULT_PROXY_BASE = ''

function getBaseUrl(): string {
  return (import.meta.env.VITE_KARSAC_API_BASE_URL || DEFAULT_PROXY_BASE).replace(/\/$/, '')
}

function authHeaders(): Record<string, string> {
  const apiKey = import.meta.env.VITE_KARSAC_API_KEY
  return apiKey ? { Authorization: `Bearer ${apiKey}` } : {}
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${getBaseUrl()}${path}`, {
    ...init,
    headers: {
      ...authHeaders(),
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init.headers || {}),
    },
  })

  if (!response.ok) {
    let message = `Request failed: ${response.status}`
    let issues: string[] | undefined
    let scaffold: Record<string, unknown> | undefined

    try {
      const payload = await response.json()
      if (payload?.error?.message) message = payload.error.message
      if (Array.isArray(payload?.issues)) issues = payload.issues
      if (payload?.scaffold && typeof payload.scaffold === 'object') scaffold = payload.scaffold
    } catch {
      // Ignore parse errors on non-JSON error responses.
    }

    const error = new Error(message) as Error & { issues?: string[]; scaffold?: Record<string, unknown>; statusCode?: number }
    if (issues) error.issues = issues
    if (scaffold) error.scaffold = scaffold
    error.statusCode = response.status
    throw error
  }

  return response.json() as Promise<T>
}

export function fetchCorpusEntities(mode: ReadMode): Promise<CorpusEntitiesResponse> {
  return request(`/api/v1/corpus/entities?mode=${encodeURIComponent(mode)}`)
}

export function reindexCorpus(): Promise<{ entities: number; message: string }> {
  return request('/api/v1/corpus/reindex', { method: 'POST' })
}

export function generateProse(payload: {
  mode: 'prose' | 'voice-lines'
  entity?: string
  sceneContext?: string
  chapterId?: string
  prompt: string
}): Promise<{ text: string; mode: string }> {
  return request('/api/v1/corpus/prose', { method: 'POST', body: JSON.stringify(payload) })
}

export function askCorpus(payload: {
  entityId?: string
  question: string
  mode: ReadMode
}): Promise<{ text: string; mode: ReadMode; profile?: string; entityId?: string | null; provider: 'local' }> {
  const { mode, ...body } = payload
  return request(`/api/v1/corpus/ask?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function fetchCorpusEntity(id: string, mode: ReadMode): Promise<CorpusEntityResponse> {
  return request(`/api/v1/corpus/entities/${encodeURIComponent(id)}?mode=${encodeURIComponent(mode)}`)
}

export function updateCorpusEntityRelated(id: string, related: Record<string, string[]>, mode: ReadMode): Promise<{ ok: boolean }> {
  return request(`/api/v1/corpus/entities/${encodeURIComponent(id)}?mode=${encodeURIComponent(mode)}`, {
    method: 'PATCH',
    body: JSON.stringify({ related }),
  })
}

export function generateBeatProse(
  chapterId: string,
  payload: {
    scenes: Array<{
      id: string
      label: string
      summary?: string
      artifactRef?: string | null
      npcs?: string[]
      places?: string[]
      adversaries?: string[]
      items?: string[]
      clueRefs?: string[]
      handoutRefs?: string[]
      factionRefs?: string[]
      subscenes?: Array<{
        id: string
        label: string
        summary?: string
        order: number
        beats: Array<{ id: string; label: string; desc?: string }>
        facts: Array<{ id: string; label: string; desc?: string }>
        handouts: Array<{ id: string; label: string; desc?: string; artifactRef?: string | null }>
      }>
      encounters?: Array<{
        id: string
        label: string
        summary?: string
        order: number
        beats: Array<{ id: string; label: string; desc?: string }>
        facts: Array<{ id: string; label: string; desc?: string }>
        handouts: Array<{ id: string; label: string; desc?: string; artifactRef?: string | null }>
      }>
      facts?: Array<{ id: string; label: string; desc?: string }>
      handouts?: Array<{ id: string; label: string; desc?: string }>
      beats: Array<{ id: string; label: string; desc?: string }>
    }>
    sceneId: string
    beatId: string
    subsceneId?: string
    encounterId?: string
    prompt?: string
  },
): Promise<{ text: string }> {
  return request(`/api/v1/chapters/${encodeURIComponent(chapterId)}/beat-prose`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function fetchCampaignState(mode: ReadMode): Promise<CampaignState> {
  return request(`/api/v1/state/campaign?mode=${encodeURIComponent(mode)}`)
}

export function fetchChapterList(mode: ReadMode): Promise<ChapterListResponse> {
  return request(`/api/v1/state/chapters?mode=${encodeURIComponent(mode)}`)
}

export function fetchChapterState(chapterId: string, mode: ReadMode): Promise<ChapterBundle> {
  return request(`/api/v1/state/chapters/${encodeURIComponent(chapterId)}?mode=${encodeURIComponent(mode)}`)
}

export function fetchChapterArtifactSuggestions(chapterId: string, mode: ReadMode): Promise<ChapterArtifactSuggestionsState> {
  return request(`/api/v1/state/chapters/${encodeURIComponent(chapterId)}/artifact-suggestions?mode=${encodeURIComponent(mode)}`)
}

export function generateChapterArtifactSuggestions(
  chapterId: string,
  mode: ReadMode,
  sceneIds: string[] = [],
): Promise<ChapterArtifactSuggestionsState> {
  return request(`/api/v1/state/chapters/${encodeURIComponent(chapterId)}/artifact-suggestions/generate?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ chapterId, sceneIds }),
  })
}

export function setSceneCompletion(
  chapterId: string,
  payload: {
    sceneId: string
    completed: boolean
    subsceneId?: string
    encounterId?: string
  },
): Promise<ChapterBundle> {
  return request('/api/v1/state/scenes/set', {
    method: 'POST',
    body: JSON.stringify({ chapterId, ...payload }),
  })
}

export function sealCompletedScenes(chapterId: string): Promise<ChapterBundle> {
  return request('/api/v1/state/scenes/seal', {
    method: 'POST',
    body: JSON.stringify({ chapterId }),
  })
}

export function fetchChapterPlan(chapterId: string): Promise<ChapterPlanResponse> {
  return request(`/api/v1/chapters/${encodeURIComponent(chapterId)}/plan`)
}

export function saveChapterPlan(chapterId: string, data: Record<string, unknown>): Promise<ChapterPlanResponse> {
  return request(`/api/v1/chapters/${encodeURIComponent(chapterId)}/plan`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function patchChapterPlan(chapterId: string, data: Record<string, unknown>): Promise<ChapterPlanResponse> {
  return request(`/api/v1/chapters/${encodeURIComponent(chapterId)}/plan`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
}

export function materializeChapterPlan(
  chapterId: string,
  payload: ChapterPlanMaterializeRequest = {},
): Promise<ChapterPlanMaterializeResponse> {
  return request(`/api/v1/chapters/${encodeURIComponent(chapterId)}/materialise`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function fetchWorldThreads(mode: ReadMode): Promise<WorldThreadsState> {
  return request(`/api/v1/state/world-threads?mode=${encodeURIComponent(mode)}`)
}

export function fetchProposals(mode: ReadMode): Promise<ProposalListResponse> {
  return request(`/api/v1/proposals?mode=${encodeURIComponent(mode)}`)
}

export function fetchProposal(id: string, mode: ReadMode): Promise<ProposalDetailResponse> {
  return request(`/api/v1/proposals/${encodeURIComponent(id)}?mode=${encodeURIComponent(mode)}`)
}

export function reviewProposal(
  id: string,
  mode: ReadMode,
  payload: Record<string, unknown> = {},
): Promise<ProposalDetailResponse> {
  return request(`/api/v1/proposals/${encodeURIComponent(id)}/review?mode=${encodeURIComponent(mode)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export function aiReviewProposal(id: string, mode: ReadMode): Promise<ProposalDetailResponse> {
  return request(`/api/v1/proposals/${encodeURIComponent(id)}/ai-review?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
  })
}

export function applyAiReviewRecommendation(
  id: string,
  mode: ReadMode,
  recommendationIndex: number,
): Promise<ProposalDetailResponse> {
  return request(`/api/v1/proposals/${encodeURIComponent(id)}/ai-review-apply?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ recommendationIndex }),
  })
}

export function promoteProposal(
  id: string,
  mode: ReadMode,
  payload: Record<string, unknown> = {},
): Promise<ProposalPromotionResponse> {
  return request(`/api/v1/proposals/${encodeURIComponent(id)}/promote?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function generateProposal(data: ProposalGenerateRequest, mode: ReadMode): Promise<ProposalGenerateResponse> {
  return request(`/api/v1/proposals/generate?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function createProposal(data: ProposalCreateRequest, mode: ReadMode): Promise<ProposalDetailResponse> {
  return request(`/api/v1/proposals?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function resolveProposals(ids: string[]): Promise<ProposalResolveResponse> {
  return request(`/api/v1/proposals/resolve?ids=${ids.map(encodeURIComponent).join(',')}`)
}

export function updateProposal(id: string, data: ProposalUpdateRequest, mode: ReadMode): Promise<ProposalDetailResponse> {
  return request(`/api/v1/proposals/${encodeURIComponent(id)}?mode=${encodeURIComponent(mode)}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function deleteProposal(id: string, mode: ReadMode): Promise<ProposalDeleteResponse> {
  return request(`/api/v1/proposals/${encodeURIComponent(id)}/delete?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
  })
}

export function revealFact(chapterId: string, factId: string, mode: ReadMode): Promise<TrackerMutationResult> {
  return request(`/api/v1/state/facts/reveal?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ chapterId, factId }),
  })
}

export function hideFact(chapterId: string, factId: string, mode: ReadMode): Promise<TrackerMutationResult> {
  return request(`/api/v1/state/facts/hide?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ chapterId, factId }),
  })
}

export function postHandout(chapterId: string, handoutId: string, mode: ReadMode): Promise<TrackerMutationResult> {
  return request(`/api/v1/state/handouts/post?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ chapterId, handoutId }),
  })
}

export function unpostHandout(chapterId: string, handoutId: string, mode: ReadMode): Promise<TrackerMutationResult> {
  return request(`/api/v1/state/handouts/unpost?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ chapterId, handoutId }),
  })
}

export function markBeat(chapterId: string, beatId: string, mode: ReadMode): Promise<TrackerMutationResult> {
  return request(`/api/v1/state/beats/mark?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ chapterId, beatId }),
  })
}

export function unmarkBeat(chapterId: string, beatId: string, mode: ReadMode): Promise<TrackerMutationResult> {
  return request(`/api/v1/state/beats/unmark?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ chapterId, beatId }),
  })
}

export function setThreadStatus(chapterId: string, threadId: string, status: string, mode: ReadMode): Promise<TrackerMutationResult> {
  return request(`/api/v1/state/threads/set?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ chapterId, threadId, status }),
  })
}

export function createWorldThread(payload: {
  id?: string
  name: string
  type?: string
  origin?: string
  defaultStatus?: string
  summary?: string
  pokeWhen?: string
  closesWhen?: string
}): Promise<{ thread: WorldThreadsState['threads'][number]; worldThreads: WorldThreadsState }> {
  return request('/api/v1/state/threads/create', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function setCheckpoint(chapterId: string, checkpointIndex: number, mode: ReadMode): Promise<CheckpointMutationResult> {
  return request(`/api/v1/state/checkpoint/set?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ chapterId, checkpointIndex }),
  })
}

export function setClock(value: number, mode: ReadMode): Promise<ClockMutationResult> {
  return request(`/api/v1/state/clock/set?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ value }),
  })
}

export function setCurrentChapter(chapterId: string, lockCurrent: boolean, mode: ReadMode): Promise<SetCurrentChapterResult> {
  return request(`/api/v1/state/campaign/chapter?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ chapterId, lockCurrent }),
  })
}

export function setCurrentSession(sessionId: number | null, mode: ReadMode): Promise<SetCurrentSessionResult> {
  return request(`/api/v1/state/campaign/session?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ sessionId }),
  })
}

export function setChapterLock(chapterId: string, locked: boolean, mode: ReadMode): Promise<SetChapterLockResult> {
  return request(`/api/v1/state/campaign/lock?mode=${encodeURIComponent(mode)}`, {
    method: 'POST',
    body: JSON.stringify({ chapterId, locked }),
  })
}

export function previewSessionClose(mode: ReadMode, chapterId?: string): Promise<SessionClosePreviewResponse> {
  const chapter = chapterId ? `&chapterId=${encodeURIComponent(chapterId)}` : ''
  return request(`/api/v1/session/close/preview?mode=${encodeURIComponent(mode)}${chapter}`)
}

export function closeSession(
  mode: ReadMode,
  chapterId?: string,
  review?: {
    title?: string
    tableSummary?: string
    stateChanges?: string
    dmNotes?: string
    nextSession?: string
  },
): Promise<SessionCloseResponse> {
  const chapter = chapterId ? `&chapterId=${encodeURIComponent(chapterId)}` : ''
  return request(`/api/v1/session/close?mode=${encodeURIComponent(mode)}${chapter}`, {
    method: 'POST',
    body: JSON.stringify({ ...(review ?? {}), chapterId }),
  })
}
