import type { IncomingMessage, ServerResponse } from 'http'
import { readJsonBody, sendError, sendJson } from './httpUtils.js'
import { createStateService, StateService, StateServiceError } from '../state/service.js'

type Dependencies = {
  stateService?: StateService
}

type FactMutationPayload = {
  chapterId?: string
  factId?: string
}

type HandoutMutationPayload = {
  chapterId?: string
  handoutId?: string
}

type BeatMutationPayload = {
  chapterId?: string
  beatId?: string
}

type SceneMutationPayload = {
  chapterId?: string
  sceneId?: string
  subsceneId?: string
  encounterId?: string
  completed?: boolean
}

type ThreadMutationPayload = {
  chapterId?: string
  threadId?: string
  status?: string
}

type ThreadCreatePayload = {
  id?: string
  name?: string
  type?: string
  origin?: string
  defaultStatus?: string
  summary?: string
  pokeWhen?: string
  closesWhen?: string
}

type CheckpointPayload = {
  chapterId?: string
  checkpointIndex?: number
}

type ClockPayload = {
  value?: number
}

type ChapterSelectionPayload = {
  chapterId?: string
  lockCurrent?: boolean
}

type SessionSelectionPayload = {
  sessionId?: number | null
}

type ArtifactSuggestionPayload = {
  chapterId?: string
  sceneIds?: string[]
}

type ChapterLockPayload = {
  chapterId?: string
  locked?: boolean
}

type SessionCloseReviewPayload = {
  title?: string
  tableSummary?: string
  stateChanges?: string
  dmNotes?: string
  nextSession?: string
}

function getStateService(deps: Dependencies): StateService {
  return deps.stateService ?? createStateService()
}

function parseStatePath(url: string): string {
  return url.split('?', 1)[0] ?? url
}

function isStatePath(path: string, suffix: string): boolean {
  return path === `/api/state${suffix}` || path === `/api/v1/state${suffix}`
}

function isFactMutationPayload(value: unknown): value is FactMutationPayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as FactMutationPayload
  return typeof candidate.chapterId === 'string' && typeof candidate.factId === 'string'
}

function isHandoutMutationPayload(value: unknown): value is HandoutMutationPayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as HandoutMutationPayload
  return typeof candidate.chapterId === 'string' && typeof candidate.handoutId === 'string'
}

function isBeatMutationPayload(value: unknown): value is BeatMutationPayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as BeatMutationPayload
  return typeof candidate.chapterId === 'string' && typeof candidate.beatId === 'string'
}

function isSceneMutationPayload(value: unknown): value is SceneMutationPayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as SceneMutationPayload
  return typeof candidate.chapterId === 'string'
    && typeof candidate.sceneId === 'string'
    && typeof candidate.completed === 'boolean'
    && (candidate.subsceneId === undefined || typeof candidate.subsceneId === 'string')
    && (candidate.encounterId === undefined || typeof candidate.encounterId === 'string')
}

function isThreadMutationPayload(value: unknown): value is ThreadMutationPayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as ThreadMutationPayload
  return typeof candidate.chapterId === 'string' && typeof candidate.threadId === 'string' && typeof candidate.status === 'string'
}

function isThreadCreatePayload(value: unknown): value is ThreadCreatePayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as ThreadCreatePayload
  return typeof candidate.name === 'string'
    && (candidate.id === undefined || typeof candidate.id === 'string')
    && (candidate.type === undefined || typeof candidate.type === 'string')
    && (candidate.origin === undefined || typeof candidate.origin === 'string')
    && (candidate.defaultStatus === undefined || typeof candidate.defaultStatus === 'string')
    && (candidate.summary === undefined || typeof candidate.summary === 'string')
    && (candidate.pokeWhen === undefined || typeof candidate.pokeWhen === 'string')
    && (candidate.closesWhen === undefined || typeof candidate.closesWhen === 'string')
}

function isCheckpointPayload(value: unknown): value is CheckpointPayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as CheckpointPayload
  return typeof candidate.chapterId === 'string' && typeof candidate.checkpointIndex === 'number'
}

function isClockPayload(value: unknown): value is ClockPayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as ClockPayload
  return typeof candidate.value === 'number'
}

function isChapterSelectionPayload(value: unknown): value is ChapterSelectionPayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as ChapterSelectionPayload
  return typeof candidate.chapterId === 'string' && (candidate.lockCurrent === undefined || typeof candidate.lockCurrent === 'boolean')
}

function isSessionSelectionPayload(value: unknown): value is SessionSelectionPayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as SessionSelectionPayload
  return candidate.sessionId === undefined || candidate.sessionId === null || typeof candidate.sessionId === 'number'
}

function isChapterLockPayload(value: unknown): value is ChapterLockPayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as ChapterLockPayload
  return typeof candidate.chapterId === 'string' && (candidate.locked === undefined || typeof candidate.locked === 'boolean')
}

function isArtifactSuggestionPayload(value: unknown): value is ArtifactSuggestionPayload {
  if (!value || typeof value !== 'object') return false
  const candidate = value as ArtifactSuggestionPayload
  return typeof candidate.chapterId === 'string'
    && (candidate.sceneIds === undefined || (Array.isArray(candidate.sceneIds) && candidate.sceneIds.every((id) => typeof id === 'string')))
}

function isSessionCloseReviewPayload(value: unknown): value is SessionCloseReviewPayload {
  if (value === undefined || value === null) return true
  if (!value || typeof value !== 'object') return false
  const candidate = value as SessionCloseReviewPayload
  return (candidate.title === undefined || typeof candidate.title === 'string')
    && (candidate.tableSummary === undefined || typeof candidate.tableSummary === 'string')
    && (candidate.stateChanges === undefined || typeof candidate.stateChanges === 'string')
    && (candidate.dmNotes === undefined || typeof candidate.dmNotes === 'string')
    && (candidate.nextSession === undefined || typeof candidate.nextSession === 'string')
}

export async function handleStateApiRequest(
  req: IncomingMessage,
  res: ServerResponse,
  deps: Dependencies = {},
): Promise<boolean> {
  if (!req.url) return false

  const path = parseStatePath(req.url)
  const stateService = getStateService(deps)

  try {
    if (req.method === 'GET' && isStatePath(path, '/campaign')) {
      sendJson(res, 200, stateService.readCampaignState())
      return true
    }

    if (req.method === 'GET' && isStatePath(path, '/player-knowledge')) {
      sendJson(res, 200, stateService.readPlayerKnowledge())
      return true
    }

    if (req.method === 'GET' && isStatePath(path, '/world-threads')) {
      sendJson(res, 200, stateService.readWorldThreads())
      return true
    }

    if (req.method === 'GET' && path === '/api/v1/session/close/preview') {
      const chapterId = new URL(req.url, 'http://localhost').searchParams.get('chapterId') ?? undefined
      sendJson(res, 200, stateService.previewSessionClose(chapterId))
      return true
    }

    if (req.method === 'GET' && isStatePath(path, '/chapters')) {
      sendJson(res, 200, { chapters: stateService.readChapterList() })
      return true
    }

    const artifactSuggestionMatch = req.method === 'GET'
      ? path.match(/^\/api\/(?:v1\/)?state\/chapters\/(chapter-[A-Za-z0-9._-]+)\/artifact-suggestions$/)
      : null
    if (artifactSuggestionMatch) {
      sendJson(res, 200, stateService.readArtifactSuggestions(artifactSuggestionMatch[1]))
      return true
    }

    const chapterMatch = req.method === 'GET'
      ? path.match(/^\/api\/(?:v1\/)?state\/chapters\/(chapter-[A-Za-z0-9._-]+)$/)
      : null
    if (chapterMatch) {
      sendJson(res, 200, stateService.readChapterState(chapterMatch[1]))
      return true
    }

    if (req.method === 'POST' && (isStatePath(path, '/facts/reveal') || isStatePath(path, '/facts/hide'))) {
      const body = await readJsonBody(req)
      if (!isFactMutationPayload(body)) {
        sendError(res, 400, 'Invalid fact mutation payload.')
        return true
      }

      const result = path.endsWith('/reveal')
        ? stateService.revealFact(body.chapterId!, body.factId!)
        : stateService.hideFact(body.chapterId!, body.factId!)

      sendJson(res, 200, result)
      return true
    }

    if (req.method === 'POST' && (isStatePath(path, '/handouts/post') || isStatePath(path, '/handouts/unpost'))) {
      const body = await readJsonBody(req)
      if (!isHandoutMutationPayload(body)) {
        sendError(res, 400, 'Invalid handout mutation payload.')
        return true
      }

      const result = path.endsWith('/post')
        ? stateService.postHandout(body.chapterId!, body.handoutId!)
        : stateService.unpostHandout(body.chapterId!, body.handoutId!)

      sendJson(res, 200, result)
      return true
    }

    if (req.method === 'POST' && (isStatePath(path, '/beats/mark') || isStatePath(path, '/beats/unmark'))) {
      const body = await readJsonBody(req)
      if (!isBeatMutationPayload(body)) {
        sendError(res, 400, 'Invalid beat mutation payload.')
        return true
      }

      const result = path.endsWith('/mark')
        ? stateService.markBeat(body.chapterId!, body.beatId!)
        : stateService.unmarkBeat(body.chapterId!, body.beatId!)

      sendJson(res, 200, result)
      return true
    }

    if (req.method === 'POST' && isStatePath(path, '/scenes/set')) {
      const body = await readJsonBody(req)
      const chapterId = typeof body?.chapterId === 'string'
        ? body.chapterId
        : new URL(req.url, 'http://localhost').searchParams.get('chapterId') ?? undefined
      const candidate = body && typeof body === 'object'
        ? { ...body, chapterId }
        : body
      if (!isSceneMutationPayload(candidate)) {
        sendError(res, 400, 'Invalid scene mutation payload.')
        return true
      }

      sendJson(res, 200, stateService.setSceneCompletion(candidate.chapterId!, candidate.sceneId!, candidate.completed!, candidate.subsceneId, candidate.encounterId))
      return true
    }

    if (req.method === 'POST' && isStatePath(path, '/scenes/seal')) {
      const body = await readJsonBody(req)
      const chapterId = typeof body?.chapterId === 'string'
        ? body.chapterId
        : new URL(req.url, 'http://localhost').searchParams.get('chapterId') ?? undefined
      if (!chapterId) {
        sendError(res, 400, 'Invalid scene seal payload.')
        return true
      }

      sendJson(res, 200, stateService.sealCompletedScenes(chapterId))
      return true
    }

    const artifactSuggestionGenerateMatch = req.method === 'POST'
      ? path.match(/^\/api\/(?:v1\/)?state\/chapters\/(chapter-[A-Za-z0-9._-]+)\/artifact-suggestions\/generate$/)
      : null
    if (artifactSuggestionGenerateMatch) {
      const body = await readJsonBody(req)
      if (!isArtifactSuggestionPayload(body)) {
        sendError(res, 400, 'Invalid artifact suggestion payload.')
        return true
      }
      const result = await stateService.generateArtifactSuggestions(artifactSuggestionGenerateMatch[1], body.sceneIds)
      sendJson(res, 200, result)
      return true
    }

    if (req.method === 'POST' && isStatePath(path, '/threads/set')) {
      const body = await readJsonBody(req)
      if (!isThreadMutationPayload(body)) {
        sendError(res, 400, 'Invalid thread mutation payload.')
        return true
      }

      const result = stateService.setThreadStatus(body.chapterId!, body.threadId!, body.status!)
      sendJson(res, 200, result)
      return true
    }

    if (req.method === 'POST' && isStatePath(path, '/threads/create')) {
      const body = await readJsonBody(req)
      if (!isThreadCreatePayload(body)) {
        sendError(res, 400, 'Invalid thread create payload.')
        return true
      }

      sendJson(res, 201, stateService.createWorldThread(body))
      return true
    }

    if (req.method === 'POST' && isStatePath(path, '/checkpoint/set')) {
      const body = await readJsonBody(req)
      if (!isCheckpointPayload(body)) {
        sendError(res, 400, 'Invalid checkpoint payload.')
        return true
      }

      sendJson(res, 200, stateService.setCheckpoint(body.chapterId!, body.checkpointIndex!))
      return true
    }

    if (req.method === 'POST' && isStatePath(path, '/clock/set')) {
      const body = await readJsonBody(req)
      if (!isClockPayload(body)) {
        sendError(res, 400, 'Invalid clock payload.')
        return true
      }

      sendJson(res, 200, stateService.setClock(body.value!))
      return true
    }

    if (req.method === 'POST' && isStatePath(path, '/campaign/chapter')) {
      const body = await readJsonBody(req)
      if (!isChapterSelectionPayload(body)) {
        sendError(res, 400, 'Invalid chapter selection payload.')
        return true
      }

      sendJson(res, 200, stateService.setCurrentChapter(body.chapterId!, !!body.lockCurrent))
      return true
    }

    if (req.method === 'POST' && isStatePath(path, '/campaign/session')) {
      const body = await readJsonBody(req)
      if (!isSessionSelectionPayload(body)) {
        sendError(res, 400, 'Invalid session selection payload.')
        return true
      }

      sendJson(res, 200, stateService.setCurrentSession(body.sessionId ?? null))
      return true
    }

    if (req.method === 'POST' && isStatePath(path, '/campaign/lock')) {
      const body = await readJsonBody(req)
      if (!isChapterLockPayload(body)) {
        sendError(res, 400, 'Invalid chapter lock payload.')
        return true
      }

      sendJson(res, 200, stateService.setChapterLock(body.chapterId!, body.locked !== false))
      return true
    }

    if (req.method === 'POST' && path === '/api/v1/session/close') {
      const body = await readJsonBody(req)
      const chapterId = typeof body?.chapterId === 'string'
        ? body.chapterId
        : new URL(req.url, 'http://localhost').searchParams.get('chapterId') ?? undefined
      const review = body && typeof body === 'object'
        ? { ...body }
        : body
      if (review && typeof review === 'object') delete (review as { chapterId?: string }).chapterId
      if (!isSessionCloseReviewPayload(review)) {
        sendError(res, 400, 'Invalid session close review payload.')
        return true
      }
      sendJson(res, 200, stateService.closeSession(review, chapterId))
      return true
    }

    return false
  } catch (error) {
    if (error instanceof StateServiceError) {
      sendError(res, error.statusCode, error.message, error.type)
      return true
    }

    throw error
  }
}
