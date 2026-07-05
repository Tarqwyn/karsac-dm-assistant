import type { IncomingMessage, ServerResponse } from 'http'
import { readFileSync, existsSync } from 'fs'
import matter from 'gray-matter'
import { readJsonBody, sendError, sendJson } from './httpUtils.js'
import { createStateService, StateService, StateServiceError } from '../state/service.js'
import { runKarsacRequest } from './karsacRunner.js'
import { PROPOSALS_ROOT, PLANNING_ROOT } from '../paths.js'
import { resolveCorpusFilePath } from '../corpusPaths.js'

type Dependencies = {
  stateService?: StateService
}

function getStateService(deps: Dependencies): StateService {
  return deps.stateService ?? createStateService()
}

function parsePath(url: string): string {
  return url.split('?', 1)[0] ?? url
}

function sendStateServiceError(res: ServerResponse, error: StateServiceError): void {
  if (error.issues?.length) {
    sendJson(res, error.statusCode, {
      error: {
        message: error.message,
        type: error.type,
      },
      issues: error.issues,
    })
    return
  }
  sendError(res, error.statusCode, error.message, error.type)
}

function scaffoldFor(chapterId: string) {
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
    scenes: [],
    threads: [],
    checkpoints: [],
  }
}

export async function handleChapterApiRequest(
  req: IncomingMessage,
  res: ServerResponse,
  deps: Dependencies = {},
): Promise<boolean> {
  if (!req.url) return false

  const path = parsePath(req.url)
  const planMatch = path.match(/^\/api\/v1\/chapters\/(chapter-[A-Za-z0-9._-]+)\/plan$/)
  const materializeMatch = path.match(/^\/api\/v1\/chapters\/(chapter-[A-Za-z0-9._-]+)\/materialise$/)
  const beatProseMatch = path.match(/^\/api\/v1\/chapters\/(chapter-[A-Za-z0-9._-]+)\/beat-prose$/)
  const stateService = getStateService(deps)

  try {
    if (req.method === 'GET' && planMatch) {
      try {
        sendJson(res, 200, stateService.readChapterPlan(planMatch[1]))
      } catch (error) {
        if (error instanceof StateServiceError && error.statusCode === 404) {
          sendJson(res, 404, {
            error: {
              message: error.message,
              type: error.type,
            },
            hint: `Create ${planMatch[1]} by saving the scaffolded plan first.`,
            scaffold: scaffoldFor(planMatch[1]),
          })
          return true
        }
        throw error
      }
      return true
    }

    if (req.method === 'PUT' && planMatch) {
      sendJson(res, 200, stateService.writeChapterPlan(planMatch[1], await readJsonBody(req)))
      return true
    }

    if (req.method === 'PATCH' && planMatch) {
      sendJson(res, 200, stateService.patchChapterPlan(planMatch[1], await readJsonBody(req)))
      return true
    }

    if (req.method === 'POST' && materializeMatch) {
      const body = await readJsonBody(req) as { sceneIds?: string[] } | undefined
      sendJson(res, 200, stateService.materializeChapterPlan(materializeMatch[1], body ?? {}))
      return true
    }

    if (req.method === 'POST' && beatProseMatch) {
      const chapterId = beatProseMatch[1]
      const body = await readJsonBody(req) as {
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
            purpose?: string
            location?: string
            pressure?: string
            choices?: string[]
            clues?: string[]
            failure?: string
            exitState?: string
            npcs?: string[]
            adversaries?: string[]
            places?: string[]
            items?: string[]
            beats: Array<{ id: string; label: string; desc?: string }>
            facts: Array<{ id: string; label: string; desc?: string }>
            handouts: Array<{ id: string; label: string; desc?: string; artifactRef?: string | null }>
          }>
          encounters?: Array<{
            id: string
            label: string
            summary?: string
            order: number
            purpose?: string
            location?: string
            pressure?: string
            choices?: string[]
            clues?: string[]
            failure?: string
            exitState?: string
            npcs?: string[]
            adversaries?: string[]
            places?: string[]
            items?: string[]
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
      }
      if (!body?.sceneId || !body?.beatId || !Array.isArray(body?.scenes)) {
        sendError(res, 400, 'Body must include scenes, sceneId, and beatId', 'invalid_request')
        return true
      }

      const currentScene = body.scenes.find((s) => s.id === body.sceneId)
      const currentSubscene = currentScene?.subscenes?.find((s) => s.id === body.subsceneId)
        ?? currentScene?.subscenes?.find((s) => s.beats.some((b) => b.id === body.beatId))
      const currentEncounter = currentScene?.encounters?.find((s) => s.id === body.encounterId)
        ?? currentScene?.encounters?.find((s) => s.beats.some((b) => b.id === body.beatId))
      const beat = currentEncounter?.beats.find((b) => b.id === body.beatId)
        ?? currentSubscene?.beats.find((b) => b.id === body.beatId)
        ?? currentScene?.beats.find((b) => b.id === body.beatId)
      if (!currentScene || !beat) {
        sendError(res, 404, 'Scene or beat not found in provided plan', 'not_found_error')
        return true
      }

      // Try to read artifact proposal body for richer scene context
      let artifactBody = ''
      if (currentScene.artifactRef) {
        try {
          const sourceRoots = { collections: PLANNING_ROOT, planning: PLANNING_ROOT }
          // Try proposals dir first, then planning dir
          const proposalPath = resolveCorpusFilePath(
            `openwebui-runtime-proposals/${currentScene.artifactRef.replace(/^proposals\//, '')}.proposed.md`,
            { collections: PROPOSALS_ROOT, planning: PLANNING_ROOT },
          )
          const planningPath = resolveCorpusFilePath(
            `openwebui-runtime-planning/${currentScene.artifactRef.replace(/^proposals\/[^/]+\//, '')}.md`,
            sourceRoots,
          )
          const filePath = existsSync(proposalPath) ? proposalPath : existsSync(planningPath) ? planningPath : ''
          if (filePath) {
            artifactBody = matter(readFileSync(filePath, 'utf-8')).content.slice(0, 3000)
          }
        } catch { /* non-fatal */ }
      }

      const scopeBeats = currentEncounter?.beats ?? currentSubscene?.beats ?? currentScene.beats
      const currentBeatIndex = scopeBeats.findIndex((entry) => entry.id === beat.id)
      const previousBeat = currentBeatIndex > 0 ? scopeBeats[currentBeatIndex - 1] : undefined
      const nextBeat = currentBeatIndex >= 0 && currentBeatIndex < scopeBeats.length - 1
        ? scopeBeats[currentBeatIndex + 1]
        : undefined
      const subsceneContext = currentScene.subscenes?.length
        ? `Subscenes: ${currentScene.subscenes.map((subscene) => [
            `${subscene.id}: ${subscene.label}`,
            subscene.summary ? `summary=${subscene.summary}` : '',
            subscene.purpose ? `purpose=${subscene.purpose}` : '',
            subscene.location ? `location=${subscene.location}` : '',
            subscene.pressure ? `pressure=${subscene.pressure}` : '',
            subscene.choices?.length ? `choices=${subscene.choices.join(' || ')}` : '',
            subscene.clues?.length ? `clues=${subscene.clues.join(' || ')}` : '',
            subscene.failure ? `failure=${subscene.failure}` : '',
            subscene.exitState ? `exitState=${subscene.exitState}` : '',
          ].filter(Boolean).join(' ; ')).join(' | ')}`
        : ''
      const encounterContext = currentScene.encounters?.length
        ? `Encounters: ${currentScene.encounters.map((encounter) => [
            `${encounter.id}: ${encounter.label}`,
            encounter.summary ? `summary=${encounter.summary}` : '',
            encounter.purpose ? `purpose=${encounter.purpose}` : '',
            encounter.location ? `location=${encounter.location}` : '',
            encounter.pressure ? `pressure=${encounter.pressure}` : '',
            encounter.choices?.length ? `choices=${encounter.choices.join(' || ')}` : '',
            encounter.clues?.length ? `clues=${encounter.clues.join(' || ')}` : '',
            encounter.failure ? `failure=${encounter.failure}` : '',
            encounter.exitState ? `exitState=${encounter.exitState}` : '',
          ].filter(Boolean).join(' ; ')).join(' | ')}`
        : ''
      const activeScopeContext = currentSubscene
        ? [
            `Scope id: ${currentSubscene.id}`,
            `Scope label: ${currentSubscene.label}`,
            currentSubscene.summary ? `Scope summary: ${currentSubscene.summary}` : '',
            currentSubscene.purpose ? `Scope purpose: ${currentSubscene.purpose}` : '',
            currentSubscene.location ? `Scope location: ${currentSubscene.location}` : '',
            currentSubscene.pressure ? `Scope pressure: ${currentSubscene.pressure}` : '',
            currentSubscene.choices?.length ? `Scope choices: ${currentSubscene.choices.join(' | ')}` : '',
            currentSubscene.clues?.length ? `Scope clues: ${currentSubscene.clues.join(' | ')}` : '',
            currentSubscene.failure ? `Scope failure: ${currentSubscene.failure}` : '',
            currentSubscene.exitState ? `Scope exit state: ${currentSubscene.exitState}` : '',
            currentSubscene.beats.length ? `Scope beats: ${currentSubscene.beats.map((entry) => `${entry.id}: ${entry.label}${entry.desc ? ` — ${entry.desc}` : ''}`).join(' | ')}` : '',
            currentSubscene.facts.length ? `Scope facts: ${currentSubscene.facts.map((fact) => `${fact.id}: ${fact.label}${fact.desc ? ` — ${fact.desc}` : ''}`).join(' | ')}` : '',
            currentSubscene.handouts.length ? `Scope handouts: ${currentSubscene.handouts.map((handout) => `${handout.id}: ${handout.label}${handout.desc ? ` — ${handout.desc}` : ''}`).join(' | ')}` : '',
          ].filter(Boolean).join('\n')
        : currentEncounter
          ? [
              `Scope id: ${currentEncounter.id}`,
              `Scope label: ${currentEncounter.label}`,
              currentEncounter.summary ? `Scope summary: ${currentEncounter.summary}` : '',
              currentEncounter.purpose ? `Scope purpose: ${currentEncounter.purpose}` : '',
              currentEncounter.location ? `Scope location: ${currentEncounter.location}` : '',
              currentEncounter.pressure ? `Scope pressure: ${currentEncounter.pressure}` : '',
              currentEncounter.choices?.length ? `Scope choices: ${currentEncounter.choices.join(' | ')}` : '',
              currentEncounter.clues?.length ? `Scope clues: ${currentEncounter.clues.join(' | ')}` : '',
              currentEncounter.failure ? `Scope failure: ${currentEncounter.failure}` : '',
              currentEncounter.exitState ? `Scope exit state: ${currentEncounter.exitState}` : '',
              currentEncounter.beats.length ? `Scope beats: ${currentEncounter.beats.map((entry) => `${entry.id}: ${entry.label}${entry.desc ? ` — ${entry.desc}` : ''}`).join(' | ')}` : '',
              currentEncounter.facts.length ? `Scope facts: ${currentEncounter.facts.map((fact) => `${fact.id}: ${fact.label}${fact.desc ? ` — ${fact.desc}` : ''}`).join(' | ')}` : '',
              currentEncounter.handouts.length ? `Scope handouts: ${currentEncounter.handouts.map((handout) => `${handout.id}: ${handout.label}${handout.desc ? ` — ${handout.desc}` : ''}`).join(' | ')}` : '',
            ].filter(Boolean).join('\n')
          : ''

      const sceneContext = [
        `Scene id: ${currentScene.id}`,
        `Scene label: ${currentScene.label}`,
        currentScene.summary ? `Scene summary: ${currentScene.summary}` : '',
        currentScene.artifactRef ? `Artifact ref: ${currentScene.artifactRef}` : '',
        currentScene.npcs?.length ? `NPCs: ${currentScene.npcs.join(', ')}` : '',
        currentScene.places?.length ? `Places: ${currentScene.places.join(', ')}` : '',
        currentScene.adversaries?.length ? `Adversaries: ${currentScene.adversaries.join(', ')}` : '',
        currentScene.items?.length ? `Items: ${currentScene.items.join(', ')}` : '',
        currentScene.clueRefs?.length ? `Clues: ${currentScene.clueRefs.join(', ')}` : '',
        currentScene.handoutRefs?.length ? `Handouts: ${currentScene.handoutRefs.join(', ')}` : '',
        currentScene.factionRefs?.length ? `Factions: ${currentScene.factionRefs.join(', ')}` : '',
        currentScene.facts?.length ? `Facts: ${currentScene.facts.map((fact) => `${fact.id}: ${fact.label}${fact.desc ? ` — ${fact.desc}` : ''}`).join(' | ')}` : '',
        currentScene.handouts?.length ? `Scene handouts: ${currentScene.handouts.map((handout) => `${handout.id}: ${handout.label}${handout.desc ? ` — ${handout.desc}` : ''}`).join(' | ')}` : '',
        `Scene spine beats: ${(scopeBeats ?? currentScene.beats).map((entry) => `${entry.id}: ${entry.label}${entry.desc ? ` — ${entry.desc}` : ''}`).join(' | ')}`,
        subsceneContext,
        encounterContext,
        currentBeatIndex >= 0 ? `Current beat index: ${currentBeatIndex + 1} of ${currentScene.beats.length}` : '',
        previousBeat ? `Previous beat: ${previousBeat.id}: ${previousBeat.label}${previousBeat.desc ? ` — ${previousBeat.desc}` : ''}` : '',
        nextBeat ? `Next beat: ${nextBeat.id}: ${nextBeat.label}${nextBeat.desc ? ` — ${nextBeat.desc}` : ''}` : '',
      ].filter(Boolean).join('\n')

      const message = [
        `Chapter: ${chapterId}`,
        '',
        'Beat scope:',
        'Write only for the current scene and the current beat.',
        'Treat the current scene as the only scope boundary.',
        'Do not borrow NPCs, places, items, adversaries, factions, facts, handouts, or scene pressure from other scenes.',
        '',
        'Current scene context:',
        sceneContext,
        activeScopeContext ? `\nCurrent subscene context:\n${activeScopeContext}` : '',
        artifactBody ? `\nScene detail:\n${artifactBody}` : '',
        '',
        `Beat to write: "${beat.label}"`,
        beat.desc ? `Beat description: ${beat.desc}` : '',
        body.prompt ? `\nAdditional guidance: ${body.prompt}` : '',
        '',
        'Write 1–2 paragraphs of DM read-aloud prose for this beat. Karsac register: terse, grounded, old-Norse-inflected. Short sentences. Sensory detail. No purple prose. Write only the prose — no preamble, no labels.',
      ].filter((l) => l !== undefined).join('\n')

      const result = await runKarsacRequest({ message, forceMode: 'ask' })
      sendJson(res, 200, { text: result.text })
      return true
    }

    return false
  } catch (error) {
    if (error instanceof StateServiceError) {
      sendStateServiceError(res, error)
      return true
    }

    throw error
  }
}
