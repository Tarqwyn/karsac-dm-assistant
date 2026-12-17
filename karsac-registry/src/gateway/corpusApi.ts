import type { IncomingMessage, ServerResponse } from 'http'
import { existsSync, readFileSync, writeFileSync } from 'fs'
import { resolve } from 'path'
import matter from 'gray-matter'
import type { AliasMap, Entity, EntityMap } from '../types.js'
import { INDEX_DIR, COLLECTIONS_ROOT, PLANNING_ROOT, ADVERSARY_CORPUS_ROOT } from '../paths.js'
import { buildRelatedIndex, type PredicateMap, type RelatedIndex } from '../predicates.js'
import {
  filterEntityIndexByReadMode,
  resolveCorpusFilePath,
  stripCorpusRuntimePrefix,
  type CorpusReadMode,
} from '../corpusPaths.js'
import { readJsonBody, sendError, sendJson } from './httpUtils.js'
import { reindexCorpus, runKarsacRequest } from './karsacRunner.js'

type CorpusEntitySummary = {
  id: string
  title: string
  type: string
  collection: string
  path: string
  source: 'collections' | 'planning' | 'adversary' | 'external'
  canonical?: string
  visibility?: string
  summary?: string
  aliases: string[]
  related: Record<string, string[]>
}

function loadJSON<T>(name: string): T {
  const p = resolve(INDEX_DIR, name)
  if (!existsSync(p)) {
    throw new Error(`Index file not found: ${p}`)
  }
  return JSON.parse(readFileSync(p, { encoding: 'utf-8' })) as T
}

function parseReadMode(value: string | null): CorpusReadMode {
  return value === 'planning' ? 'planning' : 'live'
}

function corpusSourceForEntity(entity: Pick<Entity, 'path' | 'source'>): 'collections' | 'planning' | 'adversary' | 'external' {
  if (entity.source === 'collections' || entity.source === 'planning' || entity.source === 'adversary') return entity.source
  const { source } = stripCorpusRuntimePrefix(entity.path)
  return source ?? 'external'
}

function summarizeEntity(entity: Entity, relatedIndex: RelatedIndex): CorpusEntitySummary {
  return {
    id: entity.id,
    title: entity.title,
    type: entity.type,
    collection: entity.collection,
    path: entity.path,
    source: corpusSourceForEntity(entity),
    canonical: entity.canonical,
    visibility: entity.visibility,
    summary: entity.summary,
    aliases: entity.aliases,
    related: relatedIndex[entity.id] ?? {},
  }
}

function findEntityById(id: string, entities: EntityMap): Entity | null {
  const exact = entities[id]
  if (exact) return exact
  const lower = id.toLowerCase()
  return Object.values(entities).find((entity) => entity.id.toLowerCase() === lower) ?? null
}

function loadEntityForMode(id: string, readMode: CorpusReadMode): Entity | null {
  const entities = loadJSON<EntityMap>('entities.json')
  const aliases = loadJSON<AliasMap>('aliases.json')
  const corpus = filterEntityIndexByReadMode(entities, aliases, readMode)
  return findEntityById(id, corpus.entities)
}

export async function handleCorpusApiRequest(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<boolean> {
  if (!req.url) return false

  const url = new URL(req.url, 'http://localhost')
  const pathname = url.pathname
  const canonicalPath = pathname.startsWith('/api/v1/corpus/')
    ? pathname.slice('/api'.length)
    : pathname
  if (!canonicalPath.startsWith('/v1/corpus/')) return false

  if (req.method === 'POST' && canonicalPath === '/v1/corpus/prose') {
    try {
      const body = await readJsonBody(req) as { mode?: string; entity?: string; sceneContext?: string; chapterId?: string; prompt?: string }
      const mode = body.mode === 'voice-lines' ? 'voice-lines' : 'prose'
      const entity = body.entity?.trim() ?? ''
      const sceneContext = body.sceneContext?.trim() ?? ''
      const chapterId = body.chapterId?.trim() ?? ''
      const userPrompt = body.prompt?.trim() ?? ''

      const entityPart = entity ? ` for ${entity}` : ''
      const scenePart = sceneContext ? ` in "${sceneContext}"` : ''
      const chapterPart = chapterId ? ` (${chapterId})` : ''

      let message: string
      if (mode === 'voice-lines') {
        message = `Generate voice lines and lines to inhabit${entityPart}${scenePart}${chapterPart}. Present them as a short list of distinct things the character might say or do, staying in their established voice and register. ${userPrompt}`
      } else {
        message = `Generate atmospheric prose${entityPart}${scenePart}${chapterPart}. Write in the Karsac campaign's terse, grounded, old-Norse-inflected register — short sentences, sensory detail, no purple prose. ${userPrompt}`
      }

      const result = await runKarsacRequest({ message, forceMode: 'ask' })
      sendJson(res, 200, { text: result.text, mode })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Prose generation failed.'
      sendError(res, 500, message, 'server_error')
    }
    return true
  }

  const readMode = parseReadMode(url.searchParams.get('mode'))

  if (req.method === 'POST' && canonicalPath === '/v1/corpus/ask') {
    try {
      const body = await readJsonBody(req) as { entityId?: string; question?: string }
      const entityId = body.entityId?.trim() ?? ''
      const question = body.question?.trim() ?? ''
      if (!question) {
        sendError(res, 400, 'Body must include a non-empty "question".', 'invalid_request_error')
        return true
      }

      const entity = entityId ? loadEntityForMode(entityId, readMode) : null
      if (entityId && !entity) {
        sendError(res, 404, `Corpus entity not found: ${entityId}`, 'not_found_error')
        return true
      }

      const message = [
        question,
        '',
        'Read-only UI context: answer using the existing corpus/retrieval path. Do not create proposals, do not promote anything, and do not write files.',
        entity ? 'Use the focus entity as an anchor, but include relevant connected corpus context.' : 'Search across the whole indexed corpus, including rules, mechanics, planning, and campaign files where relevant.',
        `Corpus read mode requested by UI: ${readMode}.`,
        entity ? `Focus entity: ${entity.title} (${entity.id}).` : '',
        entity ? `Entity type: ${entity.type}.` : '',
        entity ? `Entity source/path: ${entity.source ?? corpusSourceForEntity(entity)} / ${entity.path}.` : '',
        entity?.summary ? `Entity summary: ${entity.summary}` : '',
      ].filter(Boolean).join('\n')

      const result = await runKarsacRequest({ message, forceMode: 'ask' })
      sendJson(res, 200, {
        text: result.text,
        mode: readMode,
        profile: result.routeProfile,
        entityId: entity?.id ?? null,
        provider: 'local',
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Corpus ask failed.'
      sendError(res, 500, message, 'server_error')
    }
    return true
  }

  if (req.method === 'POST' && canonicalPath === '/v1/corpus/reindex') {
    try {
      const result = await reindexCorpus()
      sendJson(res, 200, { entities: result.entities, message: `Index rebuilt. ${result.entities} entities indexed.` })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Reindex failed.'
      sendError(res, 500, message, 'server_error')
    }
    return true
  }

  if (req.method === 'PATCH' && canonicalPath.startsWith('/v1/corpus/entities/')) {
    const id = decodeURIComponent(canonicalPath.slice('/v1/corpus/entities/'.length))
    try {
      const entities = loadJSON<EntityMap>('entities.json')
      const aliases = loadJSON<AliasMap>('aliases.json')
      const corpus = filterEntityIndexByReadMode(entities, aliases, readMode)
      const entity = findEntityById(id, corpus.entities)
      if (!entity) {
        sendError(res, 404, `Corpus entity not found: ${id}`, 'not_found_error')
        return true
      }
      const sourceRoots = { collections: COLLECTIONS_ROOT, planning: PLANNING_ROOT, adversary: ADVERSARY_CORPUS_ROOT } as const
      const contentPath = resolveCorpusFilePath(entity.path, sourceRoots)
      if (!existsSync(contentPath)) {
        sendError(res, 404, `Corpus file not found on disk: ${entity.path}`, 'not_found_error')
        return true
      }
      const body = await readJsonBody(req)
      if (!body || typeof body.related !== 'object' || Array.isArray(body.related)) {
        sendError(res, 400, 'Body must include a "related" object', 'invalid_request')
        return true
      }
      const raw = readFileSync(contentPath, { encoding: 'utf-8' })
      const parsed = matter(raw)
      parsed.data.related = body.related
      writeFileSync(contentPath, matter.stringify(parsed.content, parsed.data), { encoding: 'utf-8' })
      await reindexCorpus()
      sendJson(res, 200, { ok: true, id })
    } catch (err) {
      sendError(res, 500, String(err), 'server_error')
    }
    return true
  }

  if (req.method !== 'GET') {
    sendError(res, 405, 'Method not allowed.', 'invalid_request_error')
    return true
  }

  const query = url.searchParams.get('query')?.trim() ?? ''
  const typeFilter = url.searchParams.get('type')?.trim().toLowerCase() ?? ''
  const limitRaw = url.searchParams.get('limit')
  const limit = limitRaw ? Math.max(1, Number.parseInt(limitRaw, 10) || 1) : 1000

  try {
    const entities = loadJSON<EntityMap>('entities.json')
    const aliases = loadJSON<AliasMap>('aliases.json')
    const corpus = filterEntityIndexByReadMode(entities, aliases, readMode)
    const predicates = loadJSON<PredicateMap>('predicates.json')
    const relatedIndex = buildRelatedIndex(predicates.related_to)

    if (canonicalPath.startsWith('/v1/corpus/entities/')) {
      const id = decodeURIComponent(canonicalPath.slice('/v1/corpus/entities/'.length))
      const entity = findEntityById(id, corpus.entities)
      if (!entity) {
        sendError(res, 404, `Corpus entity not found: ${id}`, 'not_found_error')
        return true
      }

      const sourceRoots = {
        collections: COLLECTIONS_ROOT,
        planning: PLANNING_ROOT,
        adversary: ADVERSARY_CORPUS_ROOT,
      } as const
      const contentPath = resolveCorpusFilePath(entity.path, sourceRoots)
      if (!existsSync(contentPath)) {
        sendError(res, 404, `Corpus file not found on disk: ${entity.path}`, 'not_found_error')
        return true
      }

      sendJson(res, 200, {
        mode: readMode,
        entity: {
          ...summarizeEntity(entity, relatedIndex),
          visibleInMode: true,
          contentPath,
          content: readFileSync(contentPath, { encoding: 'utf-8' }),
        },
      })
      return true
    }

    let results = Object.values(corpus.entities)
    if (typeFilter) {
      results = results.filter((entity) => entity.type.toLowerCase() === typeFilter)
    }

    if (query) {
      const q = query.toLowerCase()
      results = results.filter((entity) =>
        entity.id.toLowerCase().includes(q) ||
        entity.title.toLowerCase().includes(q) ||
        entity.aliases.some((alias) => alias.toLowerCase().includes(q)),
      )
    }

    const summaries = results
      .sort((a, b) => a.title.localeCompare(b.title))
      .slice(0, limit)
      .map((entity) => ({
        ...summarizeEntity(entity, relatedIndex),
        visibleInMode: true,
      }))

    sendJson(res, 200, {
      mode: readMode,
      query,
      count: summaries.length,
      entities: summaries,
    })
    return true
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Corpus API request failed.'
    sendError(res, 500, message, 'server_error')
    return true
  }
}
