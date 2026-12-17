import { useEffect, useMemo, useRef, useState } from 'react'
import type React from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  closestCenter,
  type CollisionDetection,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  pointerWithin,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type {
  ChapterBundle,
  ChapterSummary,
  ChapterPlan,
  ChapterPlanBeat,
  ChapterPlanCheckpoint,
  ChapterPlanFact,
  ChapterPlanHandout,
  ChapterPlanScene,
  ChapterPlanSubscene,
  ChapterPlanTrigger,
  ProposalResolveItem,
  ProposalSummary,
  ThreadStatus,
  WorldThread,
  ProposalType,
} from '@karsac/shared'
import { CHAPTER_SCENE_RELATIONSHIPS } from '@karsac/shared'
import { createProposal, fetchProposal, generateProposal, generateBeatProse, generateProse, resolveProposals } from './api'
import { ProposalFormShell } from './ProposalFormShell'

type WorkspaceError = Error & { scaffold?: Record<string, unknown>; statusCode?: number }
type TriggerEvent = ChapterPlanTrigger['on']

const THREAD_STATUSES: ThreadStatus[] = ['dormant', 'simmering', 'hot', 'closed', 'abandoned']

type CorpusEntityStub = { id: string; type: string; title: string; source?: string; collection?: string }

type Props = {
  chapterId: string
  chapters: ChapterSummary[]
  onSelectChapter: (chapterId: string) => void
  chapterDetail: ChapterBundle | null
  chapterPlanData: { plan: ChapterPlan } | null
  chapterPlanError: unknown
  chapterPlanLoading: boolean
  proposals: ProposalSummary[]
  corpusEntities: CorpusEntityStub[]
  worldThreads: WorldThread[]
  notice: string
  error: string
  busy: boolean
  readMode?: 'live' | 'planning'
  onSave: (plan: ChapterPlan) => Promise<void>
  onMaterialize: (sceneIds: string[]) => Promise<void>
}

type CatalogFilter = 'all' | 'chapter-outline' | 'scene' | 'encounter' | 'npc' | 'place' | 'adversary' | 'item' | 'clue' | 'handout' | 'faction' | 'concept' | 'force'
type DragData =
  | { kind: 'scene'; sceneId: string }
  | { kind: 'subscene'; sceneId: string; subsceneId: string }
  | { kind: 'beat'; sceneId: string; scopeType: 'scene' | 'subscene' | 'encounter'; scopeId: string; beatId: string }
  | { kind: 'proposal'; proposalId: string; proposalType: string }
type Readiness = 'ready' | 'needs-review' | 'needs-promotion' | 'no-artifact'

const CATALOG_FILTERS: CatalogFilter[] = ['all', 'chapter-outline', 'scene', 'encounter', 'npc', 'place', 'adversary', 'item', 'clue', 'handout', 'faction', 'concept', 'force']
const JOIN_RELATIONSHIPS = CHAPTER_SCENE_RELATIONSHIPS.filter((rel) => rel.proposalType !== 'encounter')
const JOIN_RELATIONSHIP_TYPES = new Set(JOIN_RELATIONSHIPS.map((rel) => rel.proposalType))
const ARTIFACT_TYPES = new Set(['scene'])
const SUBSCENE_DROP_TYPES = new Set(['scene', 'encounter'])
const CHAPTER_SOURCE_TYPES = new Set(['chapter-outline'])

const atelierCollisionDetection: CollisionDetection = (args) => {
  const pointerCollisions = pointerWithin(args)
  return pointerCollisions.length > 0 ? pointerCollisions : closestCenter(args)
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

function joinLines(values: string[] | undefined): string {
  return (values ?? []).join('\n')
}

function splitLines(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((entry) => entry.trim())
    .filter(Boolean)
}

function proposalRefStatus(proposal: ProposalSummary | undefined, id?: string): 'promoted' | 'reviewed' | 'proposed' | 'missing' {
  if (!proposal) {
    // Corpus entity IDs (not prefixed proposals/) are canon — treat as promoted
    if (id && !id.startsWith('proposals/')) return 'promoted'
    return 'missing'
  }
  if (proposal.status === 'promoted') return 'promoted'
  if (proposal.review?.reviewed || proposal.review?.review_status === 'approved') return 'reviewed'
  return 'proposed'
}

function proposalStatusClass(status: string): string {
  return status === 'promoted'
    ? 'chip chip-promoted'
    : status === 'reviewed'
      ? 'chip chip-reviewed'
      : status === 'proposed'
        ? 'chip chip-proposed'
        : 'chip chip-missing'
}

function proposalValidationClass(status: string): string {
  const normalized = status === 'warning' ? 'warn' : status || 'warn'
  return `chip chip-${normalized}`
}

function proposalSlug(value: string): string {
  const parts = value.split('/').filter(Boolean)
  return parts[parts.length - 1] || value
}

function relationshipForSlot(slot: string): typeof CHAPTER_SCENE_RELATIONSHIPS[number] | undefined {
  return CHAPTER_SCENE_RELATIONSHIPS.find((r) => r.relatedKey === slot || r.planField === slot)
}

function clonePlan<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function handoutArtifactKey(sceneId: string, scopeId: string, handoutId: string): string {
  return `${sceneId}:${scopeId}:${handoutId}`
}

function collectHandoutArtifactRefs(plan: ChapterPlan): Record<string, string | null> {
  const refs: Record<string, string | null> = {}
  for (const scene of plan.scenes ?? []) {
    for (const handout of scene.handouts ?? []) {
      refs[handoutArtifactKey(scene.id, 'scene', handout.id)] = handout.artifactRef ?? null
    }
    for (const subscene of scene.subscenes ?? []) {
      for (const handout of subscene.handouts ?? []) {
        refs[handoutArtifactKey(scene.id, subscene.id, handout.id)] = handout.artifactRef ?? null
      }
    }
    for (const encounter of scene.encounters ?? []) {
      for (const handout of encounter.handouts ?? []) {
        refs[handoutArtifactKey(scene.id, encounter.id, handout.id)] = handout.artifactRef ?? null
      }
    }
  }
  return refs
}

function applyHandoutArtifactRefs(plan: ChapterPlan, refs: Record<string, string | null>): ChapterPlan {
  const next = clonePlan(plan)
  for (const scene of next.scenes ?? []) {
    for (const handout of scene.handouts ?? []) {
      const value = refs[handoutArtifactKey(scene.id, 'scene', handout.id)]
      if (value !== undefined) handout.artifactRef = value
    }
    for (const subscene of scene.subscenes ?? []) {
      for (const handout of subscene.handouts ?? []) {
        const value = refs[handoutArtifactKey(scene.id, subscene.id, handout.id)]
        if (value !== undefined) handout.artifactRef = value
      }
    }
    for (const encounter of scene.encounters ?? []) {
      for (const handout of encounter.handouts ?? []) {
        const value = refs[handoutArtifactKey(scene.id, encounter.id, handout.id)]
        if (value !== undefined) handout.artifactRef = value
      }
    }
  }
  return next
}

function inlineMarkdown(text: string, baseKey: string): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g
  let last = 0; let ki = 0
  let m: RegExpExecArray | null
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const raw = m[0]
    if (raw.startsWith('**')) parts.push(<strong key={`${baseKey}-b${ki++}`}>{raw.slice(2, -2)}</strong>)
    else if (raw.startsWith('*')) parts.push(<em key={`${baseKey}-i${ki++}`}>{raw.slice(1, -1)}</em>)
    else parts.push(<code key={`${baseKey}-c${ki++}`}>{raw.slice(1, -1)}</code>)
    last = m.index + raw.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function SimpleMarkdown({ text }: { text: string }): JSX.Element {
  const nodes: React.ReactNode[] = []
  const lines = text.split('\n')
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith('### ')) { nodes.push(<h3 key={i}>{line.slice(4)}</h3>); i++; continue }
    if (line.startsWith('## ')) { nodes.push(<h2 key={i}>{line.slice(3)}</h2>); i++; continue }
    if (line.startsWith('# ')) { nodes.push(<h1 key={i}>{line.slice(2)}</h1>); i++; continue }
    if (line.startsWith('> ')) { nodes.push(<blockquote key={i}>{inlineMarkdown(line.slice(2), String(i))}</blockquote>); i++; continue }
    if (line.match(/^[-*] /)) {
      const items: React.ReactNode[] = []
      while (i < lines.length && lines[i].match(/^[-*] /)) {
        items.push(<li key={i}>{inlineMarkdown(lines[i].slice(2), String(i))}</li>)
        i++
      }
      nodes.push(<ul key={`ul${i}`}>{items}</ul>)
      continue
    }
    if (line.match(/^\d+\. /)) {
      const items: React.ReactNode[] = []
      while (i < lines.length && lines[i].match(/^\d+\. /)) {
        items.push(<li key={i}>{inlineMarkdown(lines[i].replace(/^\d+\. /, ''), String(i))}</li>)
        i++
      }
      nodes.push(<ol key={`ol${i}`}>{items}</ol>)
      continue
    }
    if (line.trim() !== '') nodes.push(<p key={i}>{inlineMarkdown(line, String(i))}</p>)
    i++
  }
  return <>{nodes}</>
}

function nextSceneId(scenes: ChapterPlanScene[]): string {
  const next = scenes.length + 1
  return `scene-${next}`
}

function nextItemId(prefix: string, items: Array<{ id: string }>): string {
  let index = items.length + 1
  let candidate = `${prefix}-${index}`
  const used = new Set(items.map((item) => item.id))
  while (used.has(candidate)) {
    index += 1
    candidate = `${prefix}-${index}`
  }
  return candidate
}

function nextScopedItemId(scope: string, prefix: string, items: Array<{ id: string }>): string {
  const used = new Set(items.map((item) => item.id))
  let index = 1
  let candidate = `${scope}-${prefix}-${index}`
  while (used.has(candidate)) {
    index += 1
    candidate = `${scope}-${prefix}-${index}`
  }
  return candidate
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function extractSection(body: string, headings: string[]): string {
  for (const heading of headings) {
    const match = body.match(new RegExp(`(?:^|\\n)##\\s+${escapeRegExp(heading)}\\s*\\n([\\s\\S]*?)(?=\\n##\\s+|$)`, 'i'))
    if (match?.[1]) return match[1].trim()
  }
  return ''
}

function firstParagraph(text: string): string {
  return text
    .split(/\r?\n\r?\n/)
    .map((entry) => entry.trim())
    .find(Boolean) ?? ''
}

function extractBulletLines(section: string): string[] {
  return section
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-*]\s*/, '').trim())
    .filter(Boolean)
}

function parseEncounterProposalToSubscene(proposal: { body: string; frontmatter?: Record<string, unknown> | null }): Pick<ChapterPlanSubscene, 'label' | 'summary' | 'purpose' | 'location' | 'pressure' | 'choices' | 'clues' | 'failure' | 'exitState'> {
  const body = proposal.body
  const encounterType = firstParagraph(extractSection(body, ['Encounter Type']))
  const campaignPurpose = firstParagraph(extractSection(body, ['Campaign Purpose']))
  const storyBeat = firstParagraph(extractSection(body, ['Story Beat']))
  const pressure = firstParagraph(extractSection(body, ['Pressure']))
  const playerChoice = firstParagraph(extractSection(body, ['Player Choice']))
  const complication = firstParagraph(extractSection(body, ['Complication']))
  const consequence = firstParagraph(extractSection(body, ['Consequence']))
  const failForwardPath = firstParagraph(extractSection(body, ['Fail-Forward Path']))
  const cast = extractBulletLines(extractSection(body, ['Cast']))
  const pressureLadder = extractBulletLines(extractSection(body, ['Pressure Ladder']))
  const outcomes = extractBulletLines(extractSection(body, ['Outcomes']))
  const stateUpdates = extractBulletLines(extractSection(body, ['Suggested State Updates After Play']))

  const summary = campaignPurpose || storyBeat || encounterType || proposal.frontmatter?.title as string || ''
  const label = typeof proposal.frontmatter?.title === 'string' && proposal.frontmatter.title.trim()
    ? proposal.frontmatter.title.trim()
    : summary || 'Encounter'

  return {
    label,
    summary,
    purpose: campaignPurpose || storyBeat || encounterType || summary,
    location: firstParagraph(extractSection(body, ['Location'])),
    pressure: pressure || pressureLadder[0] || '',
    choices: playerChoice ? [playerChoice] : extractBulletLines(extractSection(body, ['Player Choices', 'Choices'])),
    clues: cast.slice(0, 3),
    failure: complication || consequence || failForwardPath || outcomes[0] || '',
    exitState: stateUpdates[0] || outcomes[outcomes.length - 1] || failForwardPath || '',
  }
}

function parseSceneProposalToSubscene(proposal: { body: string; frontmatter?: Record<string, unknown> | null }): Pick<ChapterPlanSubscene, 'label' | 'summary' | 'purpose' | 'location' | 'pressure' | 'choices' | 'clues' | 'failure' | 'exitState'> {
  const body = proposal.body
  const scenePurpose = firstParagraph(extractSection(body, ['Scene Purpose']))
  const openingImage = firstParagraph(extractSection(body, ['Opening Image']))
  const dramaticQuestion = firstParagraph(extractSection(body, ['Dramatic Question']))
  const escalation = firstParagraph(extractSection(body, ['Escalation']))
  const turn = firstParagraph(extractSection(body, ['Turn']))
  const exitState = firstParagraph(extractSection(body, ['Exit State']))

  const label = typeof proposal.frontmatter?.title === 'string' && proposal.frontmatter.title.trim()
    ? proposal.frontmatter.title.trim()
    : scenePurpose || openingImage || 'Scene'

  return {
    label,
    summary: scenePurpose || openingImage || dramaticQuestion || exitState || label,
    purpose: scenePurpose || dramaticQuestion || label,
    location: openingImage || '',
    pressure: dramaticQuestion || escalation || '',
    choices: [],
    clues: [],
    failure: turn || '',
    exitState,
  }
}

function appendUniqueRef(refs: string[] | undefined, proposalId: string): string[] {
  const current = refs ?? []
  return current.includes(proposalId) ? current : [...current, proposalId]
}

function appendRelationshipRef(scene: ChapterPlanScene, planField: keyof ChapterPlanScene, proposalId: string): void {
  switch (planField) {
    case 'npcs':
      scene.npcs = appendUniqueRef(scene.npcs, proposalId)
      return
    case 'places':
      scene.places = appendUniqueRef(scene.places, proposalId)
      return
    case 'adversaries':
      scene.adversaries = appendUniqueRef(scene.adversaries, proposalId)
      return
    case 'items':
      scene.items = appendUniqueRef(scene.items, proposalId)
      return
    case 'clueRefs':
      scene.clueRefs = appendUniqueRef(scene.clueRefs, proposalId)
      return
    case 'handoutRefs':
      scene.handoutRefs = appendUniqueRef(scene.handoutRefs, proposalId)
      return
    case 'factionRefs':
      scene.factionRefs = appendUniqueRef(scene.factionRefs, proposalId)
      return
    case 'encounterRefs':
      scene.encounterRefs = appendUniqueRef(scene.encounterRefs, proposalId)
      return
    case 'conceptRefs':
      scene.conceptRefs = appendUniqueRef(scene.conceptRefs, proposalId)
      return
    case 'forceRefs':
      scene.forceRefs = appendUniqueRef(scene.forceRefs, proposalId)
      return
    default:
      return
  }
}

function removeRelationshipRef(scene: ChapterPlanScene, planField: keyof ChapterPlanScene, proposalId: string): void {
  switch (planField) {
    case 'npcs':
      scene.npcs = (scene.npcs ?? []).filter((id) => id !== proposalId)
      return
    case 'places':
      scene.places = (scene.places ?? []).filter((id) => id !== proposalId)
      return
    case 'adversaries':
      scene.adversaries = (scene.adversaries ?? []).filter((id) => id !== proposalId)
      return
    case 'items':
      scene.items = (scene.items ?? []).filter((id) => id !== proposalId)
      return
    case 'clueRefs':
      scene.clueRefs = (scene.clueRefs ?? []).filter((id) => id !== proposalId)
      return
    case 'handoutRefs':
      scene.handoutRefs = (scene.handoutRefs ?? []).filter((id) => id !== proposalId)
      return
    case 'factionRefs':
      scene.factionRefs = (scene.factionRefs ?? []).filter((id) => id !== proposalId)
      return
    case 'encounterRefs':
      scene.encounterRefs = (scene.encounterRefs ?? []).filter((id) => id !== proposalId)
      return
    case 'conceptRefs':
      scene.conceptRefs = (scene.conceptRefs ?? []).filter((id) => id !== proposalId)
      return
    case 'forceRefs':
      scene.forceRefs = (scene.forceRefs ?? []).filter((id) => id !== proposalId)
      return
    default:
      return
  }
}

function glyphForType(type: string): string {
  if (type === 'scene') return 'Sc'
  if (type === 'chapter-outline') return 'Ch'
  if (type === 'encounter') return 'En'
  if (type === 'npc') return 'NPC'
  if (type === 'place') return 'Pl'
  if (type === 'adversary') return 'Adv'
  if (type === 'item') return 'It'
  if (type === 'clue') return 'Cl'
  if (type === 'handout') return 'Ho'
  if (type === 'faction') return 'Fa'
  return type.slice(0, 2).toUpperCase()
}

function typeTokenClass(type: string | undefined): string {
  const normalized = String(type || 'unknown').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return `type-${normalized || 'unknown'}`
}

function typeCardClassName(baseClassName: string, type: string | undefined): string {
  return `${baseClassName} type-card-${typeTokenClass(type).replace(/^type-/, '')}`
}

function readinessClass(readiness: Readiness): string {
  if (readiness === 'ready') return 'readiness readiness-ready'
  if (readiness === 'needs-review') return 'readiness readiness-review'
  if (readiness === 'needs-promotion') return 'readiness readiness-promotion'
  return 'readiness readiness-empty'
}

function readinessLabel(readiness: Readiness): string {
  if (readiness === 'ready') return 'Ready'
  if (readiness === 'needs-review') return 'Needs review'
  if (readiness === 'needs-promotion') return 'Needs promotion'
  return 'No artifact'
}

function DroppableZone({
  id,
  accepts,
  activeProposalType,
  children,
}: {
  id: string
  accepts: Set<string>
  activeProposalType: string
  children: React.ReactNode
}): JSX.Element {
  const { isOver, setNodeRef } = useDroppable({ id })
  const active = Boolean(activeProposalType && accepts.has(activeProposalType))
  return (
    <div ref={setNodeRef} className={`atelier-drop-zone ${active ? 'can-drop' : ''} ${isOver && active ? 'over' : ''}`}>
      {children}
    </div>
  )
}

function ProposalCard({ proposal }: { proposal: ProposalSummary }): JSX.Element {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `proposal:${proposal.id}`,
    data: { kind: 'proposal', proposalId: proposal.id, proposalType: proposal.proposalType } satisfies DragData,
  })
  const status = proposalRefStatus(proposal)
  const style = transform ? { transform: CSS.Translate.toString(transform) } : undefined
  return (
    <div
      ref={setNodeRef}
      className={`${typeCardClassName('atelier-prop-card', proposal.proposalType)} prop-${status} ${isDragging ? 'dragging' : ''}`}
      style={style}
      {...attributes}
      {...listeners}
    >
      <div className="atelier-prop-glyph">{glyphForType(proposal.proposalType)}</div>
      <div className="atelier-prop-main">
        <strong>{proposal.title}</strong>
        <span className="entity-id">{proposal.id}</span>
        <span>{proposal.summary || 'No summary.'}</span>
      </div>
      <div className="atelier-prop-status">
        <span className={proposalStatusClass(status)}>{status}</span>
        <span className={proposalValidationClass(proposal.validation.status)}>
          {proposal.validation.status}{proposal.validation.issues.length ? ` ${proposal.validation.issues.length}` : ''}
        </span>
      </div>
    </div>
  )
}

function SortableSceneCard({
  scene,
  locked = false,
  children,
}: {
  scene: ChapterPlanScene
  locked?: boolean
  children: React.ReactNode
}): JSX.Element {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: `scene:${scene.id}`,
    data: { kind: 'scene', sceneId: scene.id } satisfies DragData,
    disabled: locked,
  })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }
  return (
    <article ref={setNodeRef} className={`${typeCardClassName('atelier-scene-card', scene.kind)}${locked ? ' locked' : ''} ${isDragging ? 'dragging' : ''}`} style={style}>
      <button className="atelier-drag-handle" type="button" disabled={locked} {...attributes} {...listeners} aria-label={`Reorder ${scene.label}`}>
        ::
      </button>
      {children}
    </article>
  )
}

function SortableSubsceneCard({
  sceneId,
  subscene,
  children,
}: {
  sceneId: string
  subscene: ChapterPlanSubscene
  children: React.ReactNode
}): JSX.Element {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: `subscene:${sceneId}:${subscene.id}`,
    data: { kind: 'subscene', sceneId, subsceneId: subscene.id } satisfies DragData,
  })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }
  return (
    <article ref={setNodeRef} className={`${typeCardClassName('atelier-subscene-card', 'scene')} ${isDragging ? 'dragging' : ''}`} style={style}>
      <button className="atelier-subscene-drag-handle" type="button" {...attributes} {...listeners} aria-label={`Reorder ${subscene.label}`}>
        ::
      </button>
      <div className="chapter-subscene-body">{children}</div>
    </article>
  )
}

function SortableBeatCard({
  sceneId,
  scopeType,
  scopeId,
  beat,
  children,
}: {
  sceneId: string
  scopeType: 'scene' | 'subscene' | 'encounter'
  scopeId: string
  beat: ChapterPlanBeat
  children: React.ReactNode
}): JSX.Element {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: `beat:${sceneId}:${scopeType}:${scopeId}:${beat.id}`,
    data: { kind: 'beat', sceneId, scopeType, scopeId, beatId: beat.id } satisfies DragData,
  })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }
  return (
    <article ref={setNodeRef} className={`${typeCardClassName('atelier-beat-card', 'beat')} ${isDragging ? 'dragging' : ''}`} style={style}>
      <button className="atelier-beat-drag-handle" type="button" {...attributes} {...listeners} aria-label={`Reorder ${beat.label}`}>
        ::
      </button>
      <div className="chapter-beat-body">{children}</div>
    </article>
  )
}

function errorScaffold(error: unknown, chapterId: string): ChapterPlan {
  const candidate = (error as WorkspaceError | null)?.scaffold
  if (candidate && typeof candidate === 'object') {
    return candidate as ChapterPlan
  }
  return createPlanScaffold(chapterId)
}

function errorMessage(value: unknown, fallback: string): string {
  return value instanceof Error ? value.message : fallback
}

function parseSceneSpine(body: string): Array<{
  label: string
  summary: string
  purpose: string
  location: string
  pressure: string
  choices: string[]
  clues: string[]
  failure: string
  exitState: string
}> {
  const spineStart = body.search(/^##\s+Scene Spine\s*$/im)
  if (spineStart < 0) return []
  const spineBody = body.slice(spineStart)
  const nextSection = spineBody.slice(1).search(/^##\s+/m)
  const section = nextSection >= 0 ? spineBody.slice(0, nextSection + 1) : spineBody
  const scenes: Array<{ heading: string; lines: string[] }> = []
  for (const line of section.split('\n')) {
    const heading = line.match(/^###\s+(.+?)\s*$/)
    if (heading) {
      scenes.push({ heading: heading[1].trim(), lines: [] })
      continue
    }
    scenes[scenes.length - 1]?.lines.push(line)
  }

  const fieldPattern = /^[-*]?\s*(?:\*\*)?([A-Za-z][A-Za-z /'-]*?)(?:\*\*)?:\s*(.*)$/

  return scenes.map((scene) => {
    const label = scene.heading.replace(/^Scene\s+\d+\s+[—-]\s+/i, '').trim() || scene.heading

    const fields: Record<string, string[]> = {}
    let currentField: string | null = null
    for (const rawLine of scene.lines) {
      const line = rawLine.trim()
      if (!line) continue
      const match = line.match(fieldPattern)
      if (match) {
        currentField = match[1].trim()
        const value = match[2].trim()
        fields[currentField] = value ? [value] : []
        continue
      }
      if (currentField) {
        fields[currentField].push(line.replace(/^[-*]\s*/, '').trim())
      }
    }

    const getField = (field: string): string => (fields[field] ?? []).join(' ').trim()
    const getListField = (field: string): string[] => {
      const raw = getField(field)
      if (!raw) return []
      if (fields[field]?.length > 1) {
        return fields[field].map((entry) => entry.trim()).filter(Boolean)
      }
      if (/\n/.test(raw)) {
        return raw
          .split(/\r?\n/)
          .map((entry) => entry.replace(/^[-*]\s*/, '').trim())
          .filter(Boolean)
      }
      if (raw.includes(',') || raw.includes(';')) {
        return raw
          .split(/[,;]\s*/)
          .map((entry) => entry.trim())
          .filter(Boolean)
      }
      return [raw]
    }

    const summary = [getField('Purpose'), getField('Exit State')]
      .filter(Boolean)
      .join(' ')
      || scene.lines
        .map((line) => line.replace(/^[-*]\s*/, '').trim())
        .filter(Boolean)
        .slice(0, 3)
        .join(' ')

    return {
      label,
      summary,
      purpose: getField('Purpose'),
      location: getField('Location'),
      pressure: getField('Pressure'),
      choices: getListField('Choices'),
      clues: getListField('Clues'),
      failure: getField('Failure'),
      exitState: getField('Exit State'),
    }
  }).filter((scene) => scene.label)
}

function extractSceneSpineFromProposal(proposal: { body: string; frontmatter?: Record<string, unknown> | null }): Array<{
  label: string
  summary: string
  purpose: string
  location: string
  pressure: string
  choices: string[]
  clues: string[]
  failure: string
  exitState: string
}> {
  const structured = proposal.frontmatter?.structured_outline
  if (structured && typeof structured === 'object' && Array.isArray((structured as { sceneSpine?: unknown[] }).sceneSpine)) {
    return ((structured as { sceneSpine: Array<Record<string, unknown>> }).sceneSpine ?? []).map((scene) => ({
      label: typeof scene.name === 'string' ? scene.name : '',
      summary: typeof scene.exitState === 'string'
        ? [typeof scene.purpose === 'string' ? scene.purpose : '', scene.exitState].filter(Boolean).join(' ')
        : (typeof scene.purpose === 'string' ? scene.purpose : ''),
      purpose: typeof scene.purpose === 'string' ? scene.purpose : '',
      location: typeof scene.location === 'string' ? scene.location : '',
      pressure: typeof scene.pressure === 'string' ? scene.pressure : '',
      choices: Array.isArray(scene.choices) ? scene.choices.filter((entry): entry is string => typeof entry === 'string') : [],
      clues: Array.isArray(scene.clues) ? scene.clues.filter((entry): entry is string => typeof entry === 'string') : [],
      failure: typeof scene.failure === 'string' ? scene.failure : '',
      exitState: typeof scene.exitState === 'string' ? scene.exitState : '',
    })).filter((scene) => scene.label)
  }
  return parseSceneSpine(proposal.body)
}

export function ChapterCompositionWorkspace({
  chapterId,
  chapters,
  onSelectChapter,
  chapterDetail,
  chapterPlanData,
  chapterPlanError,
  chapterPlanLoading,
  proposals,
  corpusEntities,
  worldThreads,
  notice,
  error,
  busy,
  onSave,
  onMaterialize,
}: Props): JSX.Element {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const urlSegment = searchParams.get('segment') ?? ''
  const urlRelationship = searchParams.get('relationship') ?? ''
  const urlCreatedProposal = searchParams.get('createdProposal') ?? ''
  const urlParent = searchParams.get('parent') ?? ''

  const [plan, setPlan] = useState<ChapterPlan>(() => createPlanScaffold(chapterId))
  const planRef = useRef<ChapterPlan>(createPlanScaffold(chapterId))
  const [selectedSceneId, setSelectedSceneId] = useState('')
  const [materializeSceneIds, setMaterializeSceneIds] = useState<Set<string>>(new Set())
  const dirtyRef = useRef(false)
  const prevChapterIdRef = useRef(chapterId)
  const materializeSelectionInitializedRef = useRef(false)
  const [expandedSceneIds, setExpandedSceneIds] = useState<Set<string>>(new Set())
  const [expandedSubsceneIds, setExpandedSubsceneIds] = useState<Set<string>>(new Set())
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all')
  const [enrolOpen, setEnrolOpen] = useState(false)
  const [enrolQuery, setEnrolQuery] = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerType, setDrawerType] = useState<ProposalType>('npc')
  const [drawerError, setDrawerError] = useState('')
  const [drawerPending, setDrawerPending] = useState(false)
  const [localProposals, setLocalProposals] = useState<ProposalSummary[]>([])
  const [dirty, setDirty] = useState(false)
  const [saveState, setSaveState] = useState<'idle' | 'saved' | 'issues'>('idle')
  const [artifactBody, setArtifactBody] = useState<Record<string, string>>({})
  const [artifactOpen, setArtifactOpen] = useState<Set<string>>(new Set())
  const [artifactLoading, setArtifactLoading] = useState<string | null>(null)
  const [joinPicker, setJoinPicker] = useState<{ sceneId: string; planField: keyof ChapterPlanScene; proposalType: string; label: string } | null>(null)
  const [joinPickerQuery, setJoinPickerQuery] = useState('')
  const [validationIssues, setValidationIssues] = useState<string[]>([])
  const [beatProse, setBeatProse] = useState<Record<string, string>>({})
  const [beatProseGenerating, setBeatProseGenerating] = useState<string | null>(null)
  const [activeProposalType, setActiveProposalType] = useState('')
  const [activeProposalId, setActiveProposalId] = useState('')
  const [resolvedRelations, setResolvedRelations] = useState<ProposalResolveItem[]>([])
  const [generatingSceneId, setGeneratingSceneId] = useState('')
  const [sceneCandidates, setSceneCandidates] = useState<Record<string, string[]>>({})
  const [handoutArtifactRefs, setHandoutArtifactRefs] = useState<Record<string, string | null>>({})
  const handoutArtifactRefsRef = useRef<Record<string, string | null>>({})
  const [workshopOpen, setWorkshopOpen] = useState(false)
  const [workshopMode, setWorkshopMode] = useState<'prose' | 'voice-lines'>('voice-lines')
  const [workshopEntity, setWorkshopEntity] = useState('')
  const [workshopPrompt, setWorkshopPrompt] = useState('')
  const [workshopResult, setWorkshopResult] = useState('')
  const [workshopPending, setWorkshopPending] = useState(false)
  const [workshopError, setWorkshopError] = useState('')
  const [workshopCopied, setWorkshopCopied] = useState(false)

  useEffect(() => {
    const chapterChanged = prevChapterIdRef.current !== chapterId
    if (chapterChanged) {
      prevChapterIdRef.current = chapterId
      dirtyRef.current = false
      materializeSelectionInitializedRef.current = false
      setBeatProse({})
      setBeatProseGenerating(null)
    }
    if (chapterPlanData?.plan) {
      if (chapterChanged || !dirtyRef.current) {
        setPlan(chapterPlanData.plan)
        planRef.current = chapterPlanData.plan
        const refs = collectHandoutArtifactRefs(chapterPlanData.plan)
        handoutArtifactRefsRef.current = refs
        setHandoutArtifactRefs(refs)
        dirtyRef.current = false
        setDirty(false)
        setSaveState('idle')
        setValidationIssues([])
      }
      if (chapterChanged || !materializeSelectionInitializedRef.current) {
        setMaterializeSceneIds(new Set(chapterPlanData.plan.scenes.filter((scene) => Boolean(scene.artifactRef)).map((scene) => scene.id)))
        materializeSelectionInitializedRef.current = true
        setSelectedSceneId((current) => {
          if (urlSegment && chapterPlanData.plan.scenes.some((s) => s.id === urlSegment)) return urlSegment
          return current || chapterPlanData.plan.scenes[0]?.id || ''
        })
      }
      return
    }
    if ((chapterPlanError as WorkspaceError | null)?.statusCode === 404) {
      const scaffold = errorScaffold(chapterPlanError, chapterId)
      setPlan(scaffold)
      planRef.current = scaffold
      const refs = collectHandoutArtifactRefs(scaffold)
      handoutArtifactRefsRef.current = refs
      setHandoutArtifactRefs(refs)
      dirtyRef.current = false
      setDirty(false)
      setMaterializeSceneIds(new Set(scaffold.scenes.filter((scene) => Boolean(scene.artifactRef)).map((scene) => scene.id)))
      materializeSelectionInitializedRef.current = true
      setSelectedSceneId(scaffold.scenes[0]?.id || '')
      setBeatProse({})
      setBeatProseGenerating(null)
      return
    }
    const scaffold = createPlanScaffold(chapterId)
    setPlan(scaffold)
    planRef.current = scaffold
    handoutArtifactRefsRef.current = {}
    setHandoutArtifactRefs({})
    dirtyRef.current = false
    setDirty(false)
    setMaterializeSceneIds(new Set())
    materializeSelectionInitializedRef.current = false
    setSelectedSceneId('')
    setBeatProse({})
    setBeatProseGenerating(null)
  }, [chapterId, chapterPlanData, chapterPlanError, urlSegment])

  const playedSceneIds = useMemo(() => {
    const scenes = Array.isArray(chapterDetail?.scenes?.scenes) ? chapterDetail.scenes.scenes : []
    return new Set(
      scenes
        .filter((scene) => scene.played === true || scene.materializationLocked === true || scene.completed === true)
        .map((scene) => scene.id),
    )
  }, [chapterDetail])

  useEffect(() => {
    if (playedSceneIds.size === 0) return
    setMaterializeSceneIds((current) => {
      const next = new Set(current)
      for (const sceneId of playedSceneIds) next.delete(sceneId)
      return next.size === current.size ? current : next
    })
    setExpandedSceneIds((current) => {
      const next = new Set(current)
      for (const sceneId of playedSceneIds) next.delete(sceneId)
      return next.size === current.size ? current : next
    })
  }, [playedSceneIds])

  const allProposals = useMemo(() => {
    const merged = new Map(proposals.map((proposal) => [proposal.id, proposal]))
    for (const proposal of localProposals) merged.set(proposal.id, proposal)
    return Array.from(merged.values())
  }, [localProposals, proposals])
  const proposalMap = useMemo(() => new Map(allProposals.map((proposal) => [proposal.id, proposal])), [allProposals])
  const corpusByType = useMemo(() => {
    const map: Record<string, CorpusEntityStub[]> = {}
    for (const e of corpusEntities) {
      if (!map[e.type]) map[e.type] = []
      map[e.type].push(e)
    }
    return map
  }, [corpusEntities])
  const sceneProposals = useMemo(() => allProposals.filter((proposal) => proposal.proposalType === 'scene'), [allProposals])
  const encounterProposals = useMemo(() => allProposals.filter((proposal) => proposal.proposalType === 'encounter'), [allProposals])
  const npcProposals = useMemo(() => allProposals.filter((proposal) => proposal.proposalType === 'npc'), [allProposals])
  const placeProposals = useMemo(() => allProposals.filter((proposal) => proposal.proposalType === 'place'), [allProposals])
  const adversaryProposals = useMemo(() => allProposals.filter((proposal) => proposal.proposalType === 'adversary'), [allProposals])
  const itemProposals = useMemo(() => allProposals.filter((proposal) => proposal.proposalType === 'item'), [allProposals])
  const clueProposals = useMemo(() => allProposals.filter((proposal) => proposal.proposalType === 'clue'), [allProposals])
  const handoutRefProposals = useMemo(() => allProposals.filter((proposal) => proposal.proposalType === 'handout'), [allProposals])
  const beatRefProposals = useMemo(() => allProposals.filter((proposal) => proposal.proposalType === 'beat'), [allProposals])
  const factRefProposals = useMemo(() => allProposals.filter((proposal) => proposal.proposalType === 'fact'), [allProposals])
  const factionProposals = useMemo(() => allProposals.filter((proposal) => proposal.proposalType === 'faction'), [allProposals])
  const assignedArtifactIds = useMemo(
    () => new Set([
      ...plan.scenes.flatMap((scene) => scene.artifactRef ? [scene.artifactRef] : []),
      ...plan.scenes.flatMap((scene) => scene.encounterRefs ?? []),
    ]),
    [plan.scenes],
  )
  const availableSceneProposals = useMemo(
    () => sceneProposals.filter((proposal) => !assignedArtifactIds.has(proposal.id)),
    [assignedArtifactIds, sceneProposals],
  )
  const availableEncounterProposals = useMemo(
    () => encounterProposals.filter((proposal) => !assignedArtifactIds.has(proposal.id)),
    [assignedArtifactIds, encounterProposals],
  )
  const selectedScene = plan.scenes.find((scene) => scene.id === selectedSceneId) || plan.scenes[0] || null
  const selectedArtifact = selectedScene?.artifactRef ? proposalMap.get(selectedScene.artifactRef) : undefined

  const artifactRelatedIds = useMemo(() => {
    if (!selectedArtifact) return []
    return CHAPTER_SCENE_RELATIONSHIPS.flatMap((rel) => selectedArtifact.related?.[rel.relatedKey] ?? [])
  }, [selectedArtifact])

  useEffect(() => {
    if (!artifactRelatedIds.length) {
      setResolvedRelations([])
      return
    }
    let cancelled = false
    resolveProposals(artifactRelatedIds).then((result) => {
      if (!cancelled) setResolvedRelations(result.items)
    }).catch(() => { /* resolver failure is non-fatal */ })
    return () => { cancelled = true }
  }, [artifactRelatedIds])

  const unresolvedArtifactRelations = useMemo(() => {
    if (!selectedArtifact || !selectedScene) return []
    return CHAPTER_SCENE_RELATIONSHIPS.flatMap((rel) => {
      const related = selectedArtifact.related?.[rel.relatedKey] ?? []
      if (!related.length) return []
      const sceneField = selectedScene[rel.planField]
      const attached = new Set(Array.isArray(sceneField) ? (sceneField as string[]) : [])
      return related
        .filter((rawId) => {
          const resolved = resolvedRelations.find((item) => item.queryId === rawId)
          if (!resolved || resolved.state === 'missing' || resolved.state === 'ambiguous') return true
          return !attached.has(resolved.id)
        })
        .map((rawId) => {
          const resolved = resolvedRelations.find((item) => item.queryId === rawId)
          return {
            slot: rel.relatedKey,
            planField: rel.planField,
            rawId,
            resolvedId: resolved && (resolved.state === 'proposal' || resolved.state === 'promoted') ? resolved.id : rawId,
            title: resolved?.title ?? rawId,
            proposalType: rel.proposalType,
            state: resolved?.state ?? 'missing',
          }
        })
    })
  }, [resolvedRelations, selectedArtifact, selectedScene])

  const unresolvedRefs = useMemo(() => {
    const refs = plan.scenes.flatMap((scene) => [
      scene.artifactRef,
      ...(scene.npcs ?? []),
      ...(scene.places ?? []),
      ...(scene.adversaries ?? []),
      ...(scene.items ?? []),
      ...(scene.clueRefs ?? []),
      ...(scene.handoutRefs ?? []),
      ...(scene.factionRefs ?? []),
      ...(scene.encounterRefs ?? []),
    ].filter((value): value is string => Boolean(value)))
    return refs.filter((proposalId) => proposalRefStatus(proposalMap.get(proposalId), proposalId) !== 'promoted')
  }, [plan.scenes, proposalMap])

  const pendingAttach = useMemo(() => {
    if (!urlCreatedProposal || !urlRelationship || !urlSegment) return null
    const rel = relationshipForSlot(urlRelationship)
    if (!rel) return null
    const scene = plan.scenes.find((s) => s.id === urlSegment)
    if (!scene) return null
    const current = scene[rel.planField]
    if (Array.isArray(current) && (current as string[]).includes(urlCreatedProposal)) return null
    return { proposalId: urlCreatedProposal, planField: rel.planField, sceneId: urlSegment, label: rel.label }
  }, [urlCreatedProposal, urlRelationship, urlSegment, plan.scenes])

  const workingSet = plan.workingSet ?? []
  const workingSetProposals = useMemo(
    () => workingSet.map((id) => proposalMap.get(id)).filter((proposal): proposal is ProposalSummary => Boolean(proposal)),
    [proposalMap, workingSet],
  )
  const catalogProposals = useMemo(
    () => workingSetProposals.filter((proposal) => {
      if (catalogFilter !== 'all' && proposal.proposalType !== catalogFilter) return false
      if (ARTIFACT_TYPES.has(proposal.proposalType) && assignedArtifactIds.has(proposal.id)) return false
      return true
    }),
    [catalogFilter, workingSetProposals, assignedArtifactIds],
  )
  const enrolCandidates = useMemo(() => {
    const query = enrolQuery.trim().toLowerCase()
    return allProposals.filter((proposal) => {
      if (workingSet.includes(proposal.id)) return false
      if (!query) return true
      return `${proposal.title} ${proposal.id} ${proposal.proposalType}`.toLowerCase().includes(query)
    })
  }, [allProposals, enrolQuery, workingSet])
  const selectedChapter = chapters.find((chapter) => chapter.id === chapterId)
  const readOnly = selectedChapter?.locked === true
  const readySceneCount = useMemo(
    () => plan.scenes.filter((scene) => sceneReadiness(scene).state === 'ready').length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [plan.scenes, proposalMap],
  )
  const beatCount = useMemo(() => plan.scenes.reduce((total, scene) => (
    total
      + scene.beats.length
      + scene.subscenes.reduce((subTotal, subscene) => subTotal + subscene.beats.length, 0)
      + scene.encounters.reduce((encTotal, encounter) => encTotal + encounter.beats.length, 0)
  ), 0), [plan.scenes])
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  function updatePlan(mutator: (current: ChapterPlan) => ChapterPlan): void {
    setPlan((current) => {
      const next = mutator(clonePlan(current))
      planRef.current = next
      return next
    })
    dirtyRef.current = true
    setDirty(true)
    setSaveState('idle')
  }

  function updateScene(sceneId: string, mutator: (scene: ChapterPlanScene) => void): void {
    updatePlan((current) => {
      const scene = current.scenes.find((entry) => entry.id === sceneId)
      if (scene) mutator(scene)
      return current
    })
  }

  function updateSceneCheckpoint(sceneId: string, patch: Partial<NonNullable<ChapterPlanScene['checkpoint']>> | null): void {
    updateScene(sceneId, (scene) => {
      scene.checkpoint = patch ? { ...(scene.checkpoint ?? {}), ...patch } : null
    })
  }

  function ensureWorkingSet(proposalId: string): void {
    updatePlan((current) => {
      current.workingSet = appendUniqueRef(current.workingSet, proposalId)
      return current
    })
  }

  function sceneRefs(scene: ChapterPlanScene): Array<{ label: string; proposalId: string; status: ReturnType<typeof proposalRefStatus> }> {
    const refs: Array<{ label: string; proposalId: string; status: ReturnType<typeof proposalRefStatus> }> = []
    if (scene.artifactRef) {
      refs.push({ label: 'Artifact', proposalId: scene.artifactRef, status: proposalRefStatus(proposalMap.get(scene.artifactRef), scene.artifactRef) })
    }
    for (const rel of CHAPTER_SCENE_RELATIONSHIPS) {
      const values = scene[rel.planField]
      if (!Array.isArray(values)) continue
      for (const proposalId of values as string[]) {
        refs.push({ label: rel.label, proposalId, status: proposalRefStatus(proposalMap.get(proposalId), proposalId) })
      }
    }
    return refs
  }

  function sceneReadiness(scene: ChapterPlanScene): { state: Readiness; refs: ReturnType<typeof sceneRefs> } {
    const refs = sceneRefs(scene)
    if (!scene.artifactRef) return { state: 'no-artifact', refs }
    if (refs.some((ref) => ref.status === 'proposed' || ref.status === 'missing')) return { state: 'needs-review', refs }
    if (refs.some((ref) => ref.status === 'reviewed')) return { state: 'needs-promotion', refs }
    return { state: 'ready', refs }
  }

  function toggleExpanded(sceneId: string): void {
    setExpandedSceneIds((current) => {
      const next = new Set(current)
      if (next.has(sceneId)) next.delete(sceneId)
      else next.add(sceneId)
      return next
    })
  }

  function toggleSubsceneCollapsed(sceneId: string, subsceneId: string): void {
    setExpandedSubsceneIds((current) => {
      const key = `${sceneId}:${subsceneId}`
      const next = new Set(current)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  async function resolveRelatedIds(proposal: ProposalSummary | undefined, relation: typeof CHAPTER_SCENE_RELATIONSHIPS[number]): Promise<string[]> {
    const rawIds = proposal?.related?.[relation.relatedKey] ?? []
    if (!rawIds.length) return []
    try {
      const result = await resolveProposals(rawIds)
      const resolved = new Set<string>()
      for (const item of result.items) {
        if ((item.state === 'proposal' || item.state === 'promoted') && item.proposalType === relation.proposalType) {
          // Proposal or promoted planning entity — use resolved id
          resolved.add(item.id)
        } else if (item.state === 'missing') {
          // Corpus entity ID (e.g. places/törweg) — pass through if prefix matches type
          const qid = item.queryId ?? item.id
          if (qid.startsWith(`${relation.proposalType}/`) || qid.startsWith(`${relation.relatedKey}/`)) {
            resolved.add(qid)
          }
        }
      }
      return [...resolved]
    } catch {
      return []
    }
  }

  async function applyJoinsFromProposal(proposal: ProposalSummary, sceneId: string): Promise<void> {
    const relatedEntries = await Promise.all(
      CHAPTER_SCENE_RELATIONSHIPS.map(async (relation) => [relation.planField, await resolveRelatedIds(proposal, relation)] as const),
    )
    updateScene(sceneId, (scene) => {
      for (const [planField, ids] of relatedEntries) {
        if (!ids.length) continue
        const key = planField as keyof ChapterPlanScene
        const current = scene[key]
        const existing = Array.isArray(current) ? (current as string[]) : []
        const merged = [...new Set([...existing, ...ids])]
        ;(scene as Record<string, unknown>)[key as string] = merged
      }
    })
  }

  async function addSegment(proposal?: ProposalSummary): Promise<void> {
    const sceneId = nextSceneId(plan.scenes)
    const relatedEntries = await Promise.all(
      CHAPTER_SCENE_RELATIONSHIPS.map(async (relation) => [relation.planField, await resolveRelatedIds(proposal, relation)] as const),
    )
    const related = Object.fromEntries(relatedEntries) as Record<string, string[]>
    updatePlan((current) => {
      current.scenes.push({
        id: sceneId,
        label: proposal?.title || `Segment ${current.scenes.length + 1}`,
        kind: current.scenes.length === 0 ? 'opening' : 'middle',
        order: (current.scenes[current.scenes.length - 1]?.order ?? 0) + 10,
        summary: proposal?.summary || '',
        artifactRef: proposal?.id || null,
        checkpoint: null,
        npcs: related.npcs ?? [],
        places: related.places ?? [],
        adversaries: related.adversaries ?? [],
        items: related.items ?? [],
        clueRefs: related.clueRefs ?? [],
        handoutRefs: related.handoutRefs ?? [],
        factionRefs: related.factionRefs ?? [],
        encounterRefs: related.encounterRefs ?? [],
        subscenes: [],
        encounters: [],
        beats: [],
        facts: [],
        handouts: [],
        triggers: [],
      })
      return current
    })
    setSelectedSceneId(sceneId)
    setMaterializeSceneIds((current) => new Set(current).add(sceneId))
  }

  function addBlankSegment(): void {
    const sceneId = nextSceneId(plan.scenes)
    updatePlan((current) => {
      current.scenes.push({
        id: sceneId,
        label: `Segment ${current.scenes.length + 1}`,
        kind: current.scenes.length === 0 ? 'opening' : 'middle',
        order: (current.scenes[current.scenes.length - 1]?.order ?? 0) + 10,
        summary: '',
        artifactRef: null,
        checkpoint: null,
        npcs: [],
        places: [],
        adversaries: [],
        items: [],
        clueRefs: [],
        handoutRefs: [],
        factionRefs: [],
        encounterRefs: [],
        subscenes: [],
        encounters: [],
        beats: [],
        facts: [],
        handouts: [],
        triggers: [],
      })
      return current
    })
    setSelectedSceneId(sceneId)
    setExpandedSceneIds((current) => new Set(current).add(sceneId))
    setMaterializeSceneIds((current) => new Set(current).add(sceneId))
  }

  async function importChapterOutline(proposal: ProposalSummary): Promise<void> {
    try {
      const detail = await fetchProposal(proposal.id, 'planning')
      const outlineScenes = extractSceneSpineFromProposal(detail.proposal as { body: string; frontmatter?: Record<string, unknown> | null })
      const scenesToAdd = outlineScenes.length > 0
        ? outlineScenes
        : [{ label: proposal.title, summary: proposal.summary || 'Chapter outline dropped from the working set.' }]
      let firstCreatedSceneId = ''

      updatePlan((current) => {
        const startIndex = current.scenes.length
        for (const [index, outlineScene] of scenesToAdd.entries()) {
          const sceneId = nextSceneId(current.scenes)
          if (!firstCreatedSceneId) firstCreatedSceneId = sceneId
          const subsceneId = nextScopedItemId(sceneId, 'subscene', [])
          current.scenes.push({
            id: sceneId,
            label: outlineScene.label,
            kind: startIndex + index === 0 ? 'opening' : index === scenesToAdd.length - 1 ? 'closing' : 'middle',
            order: (current.scenes[current.scenes.length - 1]?.order ?? 0) + 10,
            summary: outlineScene.summary,
            artifactRef: null,
            checkpoint: null,
            npcs: [],
            places: [],
            adversaries: [],
            items: [],
            clueRefs: [],
            handoutRefs: [],
            factionRefs: [],
            subscenes: [{
              id: subsceneId,
              label: outlineScene.label,
              summary: outlineScene.summary,
              order: 10,
              purpose: outlineScene.purpose,
              location: outlineScene.location,
              pressure: outlineScene.pressure,
              choices: outlineScene.choices,
              clues: outlineScene.clues,
              failure: outlineScene.failure,
              exitState: outlineScene.exitState,
              beats: [],
              facts: [],
              handouts: [],
            }],
            encounters: [],
            beats: [],
            facts: [],
            handouts: [],
            triggers: [],
          })
        }
        current.workingSet = appendUniqueRef(current.workingSet, proposal.id)
        return current
      })
      if (firstCreatedSceneId) {
        setSelectedSceneId(firstCreatedSceneId)
        setExpandedSceneIds((current) => new Set(current).add(firstCreatedSceneId))
        setMaterializeSceneIds((current) => new Set(current).add(firstCreatedSceneId))
      }
    } catch (err) {
      setValidationIssues((current) => [...current, errorMessage(err, `Failed to import ${proposal.title}.`)])
      setSaveState('issues')
    }
  }

  async function applySceneArtifactToScene(sceneId: string, proposal: ProposalSummary): Promise<void> {
    try {
      const detail = await fetchProposal(proposal.id, 'planning')
      const outlineScenes = extractSceneSpineFromProposal(detail.proposal as { body: string; frontmatter?: Record<string, unknown> | null })
      const sceneSubscenes = outlineScenes.length > 0
        ? outlineScenes.map((entry, index) => ({
            id: `${sceneId}-subscene-${index + 1}`,
            label: entry.label,
            summary: entry.summary,
            order: (index + 1) * 10,
            purpose: entry.purpose,
            location: entry.location,
            pressure: entry.pressure,
            choices: entry.choices,
            clues: entry.clues,
            failure: entry.failure,
            exitState: entry.exitState,
            beats: [],
            facts: [],
            handouts: [],
          }))
        : []

      updateScene(sceneId, (scene) => {
        scene.artifactRef = proposal.id
        scene.label = scene.label || proposal.title
        scene.summary = scene.summary || proposal.summary || ''
        if (sceneSubscenes.length > 0) {
          scene.subscenes = sceneSubscenes
        }
      })
      ensureWorkingSet(proposal.id)
      void applyJoinsFromProposal(proposal, sceneId)
    } catch (err) {
      setValidationIssues((current) => [...current, errorMessage(err, `Failed to attach ${proposal.title}.`)])
      setSaveState('issues')
    }
  }

  async function applyProposalToSubsceneList(sceneId: string, proposal: ProposalSummary): Promise<void> {
    try {
      const detail = await fetchProposal(proposal.id, 'planning')
      const sourceProposal = detail.proposal as { body: string; frontmatter?: Record<string, unknown> | null }
      const subsceneSource = proposal.proposalType === 'scene'
        ? parseSceneProposalToSubscene(sourceProposal)
        : parseEncounterProposalToSubscene(sourceProposal)
      updateScene(sceneId, (scene) => {
        scene.subscenes = [
          ...scene.subscenes,
          {
            id: nextScopedItemId(scene.id, 'subscene', scene.subscenes),
            order: (scene.subscenes[scene.subscenes.length - 1]?.order ?? 0) + 10,
            beats: [],
            facts: [],
            handouts: [],
            ...subsceneSource,
          },
        ]
      })
      ensureWorkingSet(proposal.id)
      void applyJoinsFromProposal(proposal, sceneId)
    } catch (err) {
      setValidationIssues((current) => [...current, errorMessage(err, `Failed to attach ${proposal.title}.`)])
      setSaveState('issues')
    }
  }

  async function attachPendingProposal(): Promise<void> {
    if (!pendingAttach) return
    const updated = clonePlan(plan)
    const scene = updated.scenes.find((s) => s.id === pendingAttach.sceneId)
    if (!scene) return
    appendRelationshipRef(scene, pendingAttach.planField, pendingAttach.proposalId)
    await onSave(updated)
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.delete('createdProposal')
      next.delete('relationship')
      next.delete('parent')
      return next
    }, { replace: true })
  }

  function attachRelationshipToSelected(planField: keyof ChapterPlanScene, proposalId: string): void {
    if (!selectedScene) return
    updateScene(selectedScene.id, (scene) => {
      appendRelationshipRef(scene, planField, proposalId)
    })
  }

  function removeScene(sceneId: string): void {
    updatePlan((current) => {
      current.scenes = current.scenes.filter((scene) => scene.id !== sceneId)
      current.checkpoints = current.checkpoints.map((checkpoint) => ({
        ...checkpoint,
        sceneIds: checkpoint.sceneIds.filter((id) => id !== sceneId),
      }))
      current.threads = current.threads.map((thread) => ({
        ...thread,
        cueSceneIds: (thread.cueSceneIds ?? []).filter((id) => id !== sceneId),
      }))
      return current
    })
    setMaterializeSceneIds((current) => {
      const next = new Set(current)
      next.delete(sceneId)
      return next
    })
    if (selectedSceneId === sceneId) {
      setSelectedSceneId(plan.scenes.find((scene) => scene.id !== sceneId)?.id || '')
    }
  }

  function toggleMaterializeScene(sceneId: string): void {
    if (playedSceneIds.has(sceneId)) return
    setMaterializeSceneIds((current) => {
      const next = new Set(current)
      if (next.has(sceneId)) next.delete(sceneId)
      else next.add(sceneId)
      return next
    })
  }

  function moveScene(sceneId: string, direction: -1 | 1): void {
    updatePlan((current) => {
      const index = current.scenes.findIndex((scene) => scene.id === sceneId)
      const nextIndex = index + direction
      if (index < 0 || nextIndex < 0 || nextIndex >= current.scenes.length) return current
      const [scene] = current.scenes.splice(index, 1)
      current.scenes.splice(nextIndex, 0, scene)
      current.scenes = current.scenes.map((entry, sceneIndex) => ({ ...entry, order: (sceneIndex + 1) * 10 }))
      return current
    })
  }

  async function toggleArtifactBody(sceneId: string, artifactRef: string): Promise<void> {
    if (artifactOpen.has(sceneId)) {
      setArtifactOpen((prev) => { const next = new Set(prev); next.delete(sceneId); return next })
      return
    }
    setArtifactOpen((prev) => new Set([...prev, sceneId]))
    if (artifactBody[sceneId] !== undefined) return
    setArtifactLoading(sceneId)
    try {
      const detail = await fetchProposal(artifactRef, 'planning')
      setArtifactBody((prev) => ({ ...prev, [sceneId]: detail.proposal?.body ?? '' }))
    } catch {
      setArtifactBody((prev) => ({ ...prev, [sceneId]: '(Could not load artifact body)' }))
    } finally {
      setArtifactLoading(null)
    }
  }

  async function generateBeatProseForBeat(scene: ChapterPlanScene, beat: ChapterPlanBeat, scope?: ChapterPlanSubscene): Promise<void> {
    const key = `${scene.id}:${scope?.id ?? 'scene'}:${beat.id}`
    if (beatProseGenerating) return
    setBeatProseGenerating(key)
    try {
      const scenes = [{
        id: scene.id,
        label: scene.label,
        summary: scene.summary,
        artifactRef: scene.artifactRef,
        npcs: scene.npcs,
        places: scene.places,
        adversaries: scene.adversaries,
        items: scene.items,
        clueRefs: scene.clueRefs,
        handoutRefs: scene.handoutRefs,
        factionRefs: scene.factionRefs,
        subscenes: scene.subscenes.map((entry) => ({
          id: entry.id,
          label: entry.label,
          summary: entry.summary,
          order: entry.order,
          purpose: entry.purpose,
          location: entry.location,
          pressure: entry.pressure,
          choices: entry.choices,
          clues: entry.clues,
          failure: entry.failure,
          exitState: entry.exitState,
          beats: entry.beats,
          facts: entry.facts,
          handouts: entry.handouts,
        })),
        encounters: scene.encounters.map((entry) => ({
          id: entry.id,
          label: entry.label,
          summary: entry.summary,
          order: entry.order,
          purpose: entry.purpose,
          location: entry.location,
          pressure: entry.pressure,
          choices: entry.choices,
          clues: entry.clues,
          failure: entry.failure,
          exitState: entry.exitState,
          beats: entry.beats,
          facts: entry.facts,
          handouts: entry.handouts,
        })),
        facts: scope ? scope.facts : scene.facts,
        handouts: scope ? scope.handouts : scene.handouts,
        beats: scope ? scope.beats : scene.beats,
      }]
      const result = await generateBeatProse(chapterId, { scenes, sceneId: scene.id, beatId: beat.id, subsceneId: scope?.id })
      if (scope) {
        updateSubsceneNestedItem(scene.id, scope.id, 'beats', beat.id, { prose: result.text } as Partial<ChapterPlanBeat>)
      } else {
        updateNestedItem(scene.id, 'beats', beat.id, { prose: result.text } as Partial<ChapterPlanBeat>)
      }
      setBeatProse((current) => ({ ...current, [key]: result.text }))
    } catch (err) {
      setBeatProse((current) => ({ ...current, [key]: `Error: ${err instanceof Error ? err.message : String(err)}` }))
    } finally {
      setBeatProseGenerating(null)
    }
  }

  function updateBeatProse(sceneId: string, beatId: string, prose: string, scope?: ChapterPlanSubscene): void {
    const patch = { prose } as Partial<ChapterPlanBeat>
    if (scope) {
      updateSubsceneNestedItem(sceneId, scope.id, 'beats', beatId, patch)
    } else {
      updateNestedItem(sceneId, 'beats', beatId, patch)
    }
    const key = `${sceneId}:${scope?.id ?? 'scene'}:${beatId}`
    setBeatProse((current) => ({ ...current, [key]: prose }))
  }

  function addBeat(sceneId: string): void {
    updateScene(sceneId, (scene) => {
      scene.beats.push({ id: nextScopedItemId(scene.id, 'beat', scene.beats), label: 'New beat', desc: '' })
    })
  }

  function addFact(sceneId: string): void {
    updateScene(sceneId, (scene) => {
      scene.facts.push({ id: nextScopedItemId(scene.id, 'fact', scene.facts), label: 'New fact', desc: '' })
    })
  }

  function addHandout(sceneId: string): void {
    updateScene(sceneId, (scene) => {
      scene.handouts.push({ id: nextScopedItemId(scene.id, 'handout', scene.handouts), label: 'New handout', desc: '', artifactRef: null })
    })
  }

  function linkBeat(sceneId: string, proposalId: string, subsceneId?: string): void {
    const proposal = proposalMap.get(proposalId)
    if (!proposal) return
    let newId = ''
    updateScene(sceneId, (scene) => {
      const target = subsceneId ? scene.subscenes.find((subscene) => subscene.id === subsceneId) : scene
      if (!target) return
      newId = nextScopedItemId(target.id, 'beat', target.beats)
      target.beats.push({ id: newId, label: proposal.title, desc: proposal.summary || '', sourceRef: proposal.id })
    })
    if (newId) void loadLinkedBeatProse(sceneId, subsceneId, newId, proposal)
  }

  function linkFact(sceneId: string, proposalId: string, subsceneId?: string): void {
    const proposal = proposalMap.get(proposalId)
    if (!proposal) return
    updateScene(sceneId, (scene) => {
      const target = subsceneId ? scene.subscenes.find((subscene) => subscene.id === subsceneId) : scene
      if (!target) return
      const newId = nextScopedItemId(target.id, 'fact', target.facts)
      target.facts.push({ id: newId, label: proposal.title, desc: proposal.summary || '', sourceRef: proposal.id })
    })
  }

  async function loadLinkedBeatProse(sceneId: string, subsceneId: string | undefined, beatId: string, proposal: ProposalSummary): Promise<void> {
    try {
      const detail = await fetchProposal(proposal.id, 'planning')
      const prose = detail.proposal?.body ?? ''
      if (!prose) return
      if (subsceneId) {
        updateSubsceneNestedItem(sceneId, subsceneId, 'beats', beatId, { prose })
      } else {
        updateNestedItem(sceneId, 'beats', beatId, { prose })
      }
    } catch {
      // leave prose empty; DM can write or generate it manually
    }
  }

  function addSubscene(sceneId: string): void {
    updateScene(sceneId, (scene) => {
      scene.subscenes.push({
        id: nextScopedItemId(scene.id, 'subscene', scene.subscenes),
        label: 'New subscene',
        summary: '',
        order: (scene.subscenes[scene.subscenes.length - 1]?.order ?? 0) + 10,
        purpose: '',
        location: '',
        pressure: '',
        choices: [],
        clues: [],
        failure: '',
        exitState: '',
        beats: [],
        facts: [],
        handouts: [],
      })
    })
  }

  function updateSubscene(sceneId: string, subsceneId: string, patch: Partial<ChapterPlanSubscene>): void {
    updateScene(sceneId, (scene) => {
      scene.subscenes = scene.subscenes.map((subscene) => (subscene.id === subsceneId ? { ...subscene, ...patch } : subscene))
    })
  }

  function removeSubscene(sceneId: string, subsceneId: string): void {
    updateScene(sceneId, (scene) => {
      scene.subscenes = scene.subscenes.filter((subscene) => subscene.id !== subsceneId)
    })
    setExpandedSubsceneIds((current) => {
      const next = new Set(current)
      next.delete(`${sceneId}:${subsceneId}`)
      return next
    })
  }

  function reorderSubscenes(sceneId: string, oldSubsceneId: string, newSubsceneId: string): void {
    updateScene(sceneId, (scene) => {
      const oldIndex = scene.subscenes.findIndex((subscene) => subscene.id === oldSubsceneId)
      const newIndex = scene.subscenes.findIndex((subscene) => subscene.id === newSubsceneId)
      if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) return
      scene.subscenes = arrayMove(scene.subscenes, oldIndex, newIndex).map((subscene, index) => ({
        ...subscene,
        order: (index + 1) * 10,
      }))
    })
  }

  function reorderBeats(
    sceneId: string,
    scopeType: 'scene' | 'subscene' | 'encounter',
    scopeId: string,
    oldBeatId: string,
    newBeatId: string,
  ): void {
    updateScene(sceneId, (scene) => {
      const reorder = (beats: ChapterPlanBeat[]): ChapterPlanBeat[] => {
        const oldIndex = beats.findIndex((beat) => beat.id === oldBeatId)
        const newIndex = beats.findIndex((beat) => beat.id === newBeatId)
        if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) return beats
        return arrayMove(beats, oldIndex, newIndex)
      }

      if (scopeType === 'scene') {
        scene.beats = reorder(scene.beats)
        return
      }
      if (scopeType === 'subscene') {
        scene.subscenes = scene.subscenes.map((subscene) => {
          if (subscene.id !== scopeId) return subscene
          return { ...subscene, beats: reorder(subscene.beats) }
        })
        return
      }
      scene.encounters = scene.encounters.map((encounter) => {
        if (encounter.id !== scopeId) return encounter
        return { ...encounter, beats: reorder(encounter.beats) }
      })
    })
  }

  function updateSubsceneNestedItem<T extends ChapterPlanBeat | ChapterPlanFact | ChapterPlanHandout>(
    sceneId: string,
    subsceneId: string,
    key: 'beats' | 'facts' | 'handouts',
    itemId: string,
    patch: Partial<T>,
  ): void {
    updateScene(sceneId, (scene) => {
      scene.subscenes = scene.subscenes.map((subscene) => {
        if (subscene.id !== subsceneId) return subscene
        return {
          ...subscene,
          [key]: subscene[key].map((item) => (item.id === itemId ? { ...item, ...patch } : item)),
        } as ChapterPlanSubscene
      })
    })
  }

  function removeSubsceneNestedItem(sceneId: string, subsceneId: string, key: 'beats' | 'facts' | 'handouts', itemId: string): void {
    updateScene(sceneId, (scene) => {
      scene.subscenes = scene.subscenes.map((subscene) => {
        if (subscene.id !== subsceneId) return subscene
        return {
          ...subscene,
          [key]: subscene[key].filter((item) => item.id !== itemId),
        } as ChapterPlanSubscene
      })
    })
  }

  function addSubsceneItem(sceneId: string, subsceneId: string, key: 'beats' | 'facts' | 'handouts'): void {
    updateScene(sceneId, (scene) => {
      scene.subscenes = scene.subscenes.map((subscene) => {
        if (subscene.id !== subsceneId) return subscene
        if (key === 'beats') {
          return { ...subscene, beats: [...subscene.beats, { id: nextScopedItemId(subscene.id, 'beat', subscene.beats), label: 'New beat', desc: '' }] }
        }
        if (key === 'facts') {
          return { ...subscene, facts: [...subscene.facts, { id: nextScopedItemId(subscene.id, 'fact', subscene.facts), label: 'New fact', desc: '' }] }
        }
        return { ...subscene, handouts: [...subscene.handouts, { id: nextScopedItemId(subscene.id, 'handout', subscene.handouts), label: 'New handout', desc: '', artifactRef: null }] }
      })
    })
  }

  function addEncounter(sceneId: string): void {
    let newSubsceneId = ''
    updateScene(sceneId, (scene) => {
      newSubsceneId = nextScopedItemId(scene.id, 'subscene', scene.subscenes)
      scene.subscenes.push({
        id: newSubsceneId,
        label: 'New encounter',
        summary: '',
        order: (scene.subscenes[scene.subscenes.length - 1]?.order ?? 0) + 10,
        purpose: '',
        location: '',
        pressure: '',
        choices: [],
        clues: [],
        failure: '',
        exitState: '',
        beats: [],
        facts: [],
        handouts: [],
      })
    })
    if (newSubsceneId) {
      setExpandedSubsceneIds((current) => new Set(current).add(`${sceneId}:${newSubsceneId}`))
    }
  }

  function updateEncounter(sceneId: string, encounterId: string, patch: Partial<ChapterPlanSubscene>): void {
    updateScene(sceneId, (scene) => {
      scene.encounters = scene.encounters.map((encounter) => (encounter.id === encounterId ? { ...encounter, ...patch } : encounter))
    })
  }

  function removeEncounter(sceneId: string, encounterId: string): void {
    updateScene(sceneId, (scene) => {
      scene.encounters = scene.encounters.filter((encounter) => encounter.id !== encounterId)
    })
  }

  function updateEncounterNestedItem<T extends ChapterPlanBeat | ChapterPlanFact | ChapterPlanHandout>(
    sceneId: string,
    encounterId: string,
    key: 'beats' | 'facts' | 'handouts',
    itemId: string,
    patch: Partial<T>,
  ): void {
    updateScene(sceneId, (scene) => {
      scene.encounters = scene.encounters.map((encounter) => {
        if (encounter.id !== encounterId) return encounter
        return {
          ...encounter,
          [key]: encounter[key].map((item) => (item.id === itemId ? { ...item, ...patch } : item)),
        } as ChapterPlanSubscene
      })
    })
  }

  function removeEncounterNestedItem(sceneId: string, encounterId: string, key: 'beats' | 'facts' | 'handouts', itemId: string): void {
    updateScene(sceneId, (scene) => {
      scene.encounters = scene.encounters.map((encounter) => {
        if (encounter.id !== encounterId) return encounter
        return {
          ...encounter,
          [key]: encounter[key].filter((item) => item.id !== itemId),
        } as ChapterPlanSubscene
      })
    })
  }

  function addEncounterItem(sceneId: string, encounterId: string, key: 'beats' | 'facts' | 'handouts'): void {
    updateScene(sceneId, (scene) => {
      scene.encounters = scene.encounters.map((encounter) => {
        if (encounter.id !== encounterId) return encounter
        if (key === 'beats') {
          return { ...encounter, beats: [...encounter.beats, { id: nextScopedItemId(encounter.id, 'beat', encounter.beats), label: 'New beat', desc: '' }] }
        }
        if (key === 'facts') {
          return { ...encounter, facts: [...encounter.facts, { id: nextScopedItemId(encounter.id, 'fact', encounter.facts), label: 'New fact', desc: '' }] }
        }
        return { ...encounter, handouts: [...encounter.handouts, { id: nextScopedItemId(encounter.id, 'handout', encounter.handouts), label: 'New handout', desc: '', artifactRef: null }] }
      })
    })
  }

  function updateNestedItem<T extends ChapterPlanBeat | ChapterPlanFact | ChapterPlanHandout>(
    sceneId: string,
    key: 'beats' | 'facts' | 'handouts',
    itemId: string,
    patch: Partial<T>,
  ): void {
    updateScene(sceneId, (scene) => {
      scene[key] = scene[key].map((item) => (item.id === itemId ? { ...item, ...patch } : item)) as ChapterPlanScene[typeof key]
      if (typeof patch.id === 'string' && patch.id !== itemId) {
        const eventType: TriggerEvent = key === 'beats' ? 'beat' : key === 'facts' ? 'fact' : 'handout'
        scene.triggers = (scene.triggers ?? []).map((trigger) => (
          trigger.on === eventType && trigger.id === itemId ? { ...trigger, id: patch.id as string } : trigger
        ))
      }
    })
  }

  function removeNestedItem(sceneId: string, key: 'beats' | 'facts' | 'handouts', itemId: string): void {
    updateScene(sceneId, (scene) => {
      scene[key] = scene[key].filter((item) => item.id !== itemId) as ChapterPlanScene[typeof key]
      const eventType: TriggerEvent = key === 'beats' ? 'beat' : key === 'facts' ? 'fact' : 'handout'
      scene.triggers = (scene.triggers ?? []).filter((trigger) => !(trigger.on === eventType && trigger.id === itemId))
    })
  }

  function triggerTargets(scene: ChapterPlanScene, on: TriggerEvent): Array<{ id: string; label: string }> {
    if (on === 'beat') return scene.beats
    if (on === 'fact') return scene.facts
    return scene.handouts
  }

  function addTrigger(): void {
    if (!selectedScene || !plan.threads.length) return
    const firstTarget = selectedScene.beats[0]
      ? { on: 'beat' as const, id: selectedScene.beats[0].id }
      : selectedScene.facts[0]
        ? { on: 'fact' as const, id: selectedScene.facts[0].id }
        : selectedScene.handouts[0]
          ? { on: 'handout' as const, id: selectedScene.handouts[0].id }
          : null
    if (!firstTarget) return
    updateScene(selectedScene.id, (scene) => {
      scene.triggers = [
        ...(scene.triggers ?? []),
        {
          ...firstTarget,
          threadId: plan.threads[0].threadId,
          setStatus: 'simmering',
        },
      ]
    })
  }

  function updateTrigger(index: number, patch: Partial<ChapterPlanTrigger>): void {
    if (!selectedScene) return
    updateScene(selectedScene.id, (scene) => {
      scene.triggers = scene.triggers ?? []
      const current = scene.triggers[index]
      if (!current) return
      const next = { ...current, ...patch }
      if (patch.on && patch.on !== current.on) {
        next.id = triggerTargets(scene, patch.on)[0]?.id || ''
      }
      scene.triggers[index] = next
    })
  }

  function removeTrigger(index: number): void {
    if (!selectedScene) return
    updateScene(selectedScene.id, (scene) => {
      scene.triggers = scene.triggers ?? []
      scene.triggers.splice(index, 1)
    })
  }

  function addThread(): void {
    updatePlan((current) => {
      current.threads.push({
        threadId: worldThreads[0]?.id || 'thread-id',
        hook: '',
        cueSceneIds: selectedScene ? [selectedScene.id] : [],
      })
      return current
    })
  }

  function addCheckpoint(): void {
    updatePlan((current) => {
      current.checkpoints.push({
        id: nextItemId('checkpoint', current.checkpoints),
        index: current.checkpoints.length,
        label: `Checkpoint ${current.checkpoints.length + 1}`,
        sceneIds: selectedScene ? [selectedScene.id] : [],
        pauseLabel: null,
      })
      return current
    })
  }

  async function handleSave(): Promise<void> {
    setValidationIssues([])
    try {
      await onSave(applyHandoutArtifactRefs(planRef.current, handoutArtifactRefsRef.current))
      dirtyRef.current = false
      setDirty(false)
      setSaveState('saved')
    } catch (err) {
      const issues = (err as Error & { issues?: string[] })?.issues ?? []
      setValidationIssues(issues)
      setSaveState('issues')
      throw err
    }
  }

  function handleDragStart(event: DragStartEvent): void {
    const data = event.active.data.current as DragData | undefined
    setActiveProposalType(data?.kind === 'proposal' ? data.proposalType : '')
    setActiveProposalId(data?.kind === 'proposal' ? data.proposalId : '')
  }

  function handleDragEnd(event: DragEndEvent): void {
    setActiveProposalType('')
    setActiveProposalId('')
    const activeData = event.active.data.current as DragData | undefined
    if (!activeData || !event.over) return
    if (activeData.kind === 'scene') {
      const oldIndex = plan.scenes.findIndex((scene) => `scene:${scene.id}` === event.active.id)
      const newIndex = plan.scenes.findIndex((scene) => `scene:${scene.id}` === event.over?.id)
      if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) return
      updatePlan((current) => {
        current.scenes = arrayMove(current.scenes, oldIndex, newIndex).map((scene, index) => ({ ...scene, order: (index + 1) * 10 }))
        return current
      })
      return
    }
    if (activeData.kind === 'subscene') {
      const overId = String(event.over.id)
      const [overKind, overSceneId] = overId.split(':')
      if (overKind !== 'subscene' || overSceneId !== activeData.sceneId) return
      const [, activeSceneId, activeSubsceneId] = String(event.active.id).split(':')
      const targetSubsceneId = overId.split(':')[2]
      if (activeSceneId !== activeData.sceneId || !targetSubsceneId) return
      reorderSubscenes(activeData.sceneId, activeSubsceneId, targetSubsceneId)
      return
    }
    if (activeData.kind === 'beat') {
      const overId = String(event.over.id)
      const parts = overId.split(':')
      if (parts[0] !== 'beat') return
      const [, overSceneId, overScopeType, overScopeId, targetBeatId] = parts
      if (overSceneId !== activeData.sceneId || overScopeType !== activeData.scopeType || overScopeId !== activeData.scopeId || !targetBeatId) return
      reorderBeats(activeData.sceneId, activeData.scopeType, activeData.scopeId, activeData.beatId, targetBeatId)
      return
    }

    const overId = String(event.over.id)
    const [zone, sceneId] = overId.split(':')
    const proposal = proposalMap.get(activeData.proposalId)
    if (!proposal || !sceneId) return
    if (zone === 'chapter-outline' && CHAPTER_SOURCE_TYPES.has(proposal.proposalType)) {
      void importChapterOutline(proposal)
      return
    }
    if (zone === 'artifact' && proposal.proposalType === 'scene') {
      void applySceneArtifactToScene(sceneId, proposal)
      return
    }
    if (zone === 'subscenes' && SUBSCENE_DROP_TYPES.has(proposal.proposalType)) {
      void applyProposalToSubsceneList(sceneId, proposal)
      return
    }
    if (zone === 'joins' && JOIN_RELATIONSHIP_TYPES.has(proposal.proposalType)) {
      const rel = CHAPTER_SCENE_RELATIONSHIPS.find((entry) => entry.proposalType === proposal.proposalType)
      if (!rel) return
      updateScene(sceneId, (scene) => appendRelationshipRef(scene, rel.planField, proposal.id))
      ensureWorkingSet(proposal.id)
    }
  }

  async function createDrawerProposal(type: ProposalType, title: string, summary: string, body: string, corpusAnchorEntity?: string, visibility?: 'player-facing' | 'dm-only', tags?: Record<string, string[]>, related?: Record<string, string[]>): Promise<void> {
    setDrawerPending(true)
    setDrawerError('')
    try {
      const result = await createProposal({ type, title, summary, body, corpusAnchorEntity, visibility, tags, related }, 'planning')
      setLocalProposals((current) => [...current, result.proposal])
      ensureWorkingSet(result.proposal.id)
      setDrawerOpen(false)
    } catch (err) {
      setDrawerError(errorMessage(err, 'Failed to create proposal.'))
    } finally {
      setDrawerPending(false)
    }
  }

  async function generateSceneForSlot(scene: ChapterPlanScene): Promise<void> {
    if (generatingSceneId) return
    setGeneratingSceneId(scene.id)
    try {
      const prompt = [
        scene.label,
        scene.summary ? `Context: ${scene.summary}` : '',
        `Chapter: ${chapterId}`,
      ].filter(Boolean).join('. ')
      const result = await generateProposal({ type: 'scene', prompt }, 'planning')
      setLocalProposals((current) => [...current, result.proposal])
      ensureWorkingSet(result.proposal.id)
      setSceneCandidates((current) => ({
        ...current,
        [scene.id]: [...(current[scene.id] ?? []), result.proposal.id],
      }))
    } catch (err) {
      setValidationIssues((current) => [...current, errorMessage(err, `Failed to generate scene for ${scene.label}.`)])
      setSaveState('issues')
    } finally {
      setGeneratingSceneId('')
    }
  }

  function slotSceneCandidate(sceneId: string, proposalId: string): void {
    updateScene(sceneId, (entry) => { entry.artifactRef = proposalId })
    setSceneCandidates((current) => {
      const remaining = (current[sceneId] ?? []).filter((id) => id !== proposalId)
      if (!remaining.length) {
        const next = { ...current }
        delete next[sceneId]
        return next
      }
      return { ...current, [sceneId]: remaining }
    })
  }

  async function handleWorkshopGenerate(): Promise<void> {
    if (!workshopPrompt.trim() && !workshopEntity.trim()) return
    setWorkshopPending(true)
    setWorkshopError('')
    setWorkshopResult('')
    try {
      const result = await generateProse({
        mode: workshopMode,
        entity: workshopEntity || undefined,
        sceneContext: selectedScene?.label || undefined,
        chapterId,
        prompt: workshopPrompt,
      })
      setWorkshopResult(result.text)
    } catch (err) {
      setWorkshopError(err instanceof Error ? err.message : 'Generation failed.')
    } finally {
      setWorkshopPending(false)
    }
  }

  async function generateDrawerProposal(type: ProposalType, prompt: string): Promise<void> {
    setDrawerPending(true)
    setDrawerError('')
    try {
      const result = await generateProposal({ type, prompt }, 'planning')
      setLocalProposals((current) => [...current, result.proposal])
      ensureWorkingSet(result.proposal.id)
      setDrawerOpen(false)
    } catch (err) {
      setDrawerError(errorMessage(err, 'Failed to generate proposal.'))
    } finally {
      setDrawerPending(false)
    }
  }

  const pickerScene = joinPicker ? plan.scenes.find((s) => s.id === joinPicker.sceneId) : null
  const pickerExisting: string[] = joinPicker && pickerScene && Array.isArray(pickerScene[joinPicker.planField])
    ? pickerScene[joinPicker.planField] as string[]
    : []
  const pickerQ = joinPickerQuery.toLowerCase()
  const pickerCorpus = joinPicker
    ? (corpusByType[joinPicker.proposalType] ?? []).filter((e) =>
        e.source !== 'collections' &&
        !pickerExisting.includes(e.id) &&
        (!pickerQ || e.title.toLowerCase().includes(pickerQ) || e.id.toLowerCase().includes(pickerQ)))
    : []
  const pickerCollections = joinPicker
    ? corpusEntities.filter((e) =>
        e.source === 'collections' &&
        !pickerExisting.includes(e.id) &&
        e.type === joinPicker.proposalType &&
        (!pickerQ || e.title.toLowerCase().includes(pickerQ) || e.id.toLowerCase().includes(pickerQ) || e.type.toLowerCase().includes(pickerQ) || (e.collection ?? '').toLowerCase().includes(pickerQ)))
    : []
  const pickerProposals = joinPicker
    ? allProposals.filter((p) =>
        p.proposalType === joinPicker.proposalType &&
        !pickerExisting.includes(p.id) &&
        (!pickerQ || p.title.toLowerCase().includes(pickerQ) || p.id.toLowerCase().includes(pickerQ)))
    : []

  return (
    <>
    <DndContext
      sensors={sensors}
      collisionDetection={atelierCollisionDetection}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => {
        setActiveProposalType('')
        setActiveProposalId('')
      }}
    >
      <div className="atelier composition-shell">
        <div className="atelier-header">
          <div>
            <div className="workspace-kicker">Chapter Composition</div>
            <h3>{plan.title}</h3>
            <p className="chapter-draft-meta">Working set catalog, scene rail, joins, and materialisation gate.</p>
          </div>
          <div className="atelier-header-actions">
            <select className="atelier-chapter-select" value={chapterId} onChange={(event) => onSelectChapter(event.target.value)}>
              {chapters.map((chapter) => (
                <option key={chapter.id} value={chapter.id}>
                  {chapter.id.replace(/^chapter-/, 'Chapter ')}{chapter.locked ? ' (locked)' : ''}{chapter.current ? ' (current)' : ''}
                </option>
              ))}
            </select>
            <button
              className={`atelier-workshop-toggle${workshopOpen ? ' active' : ''}`}
              onClick={() => setWorkshopOpen((open) => !open)}
              title="Toggle prose and voice-lines workshop"
            >
              Workshop
            </button>
            <button className="atelier-save-btn" disabled={busy || readOnly} onClick={() => void handleSave()}>
              {saveState === 'saved' ? 'Saved' : saveState === 'issues' ? `${validationIssues.length} issue(s)` : dirty ? 'Save plan' : 'Saved'}
            </button>
            <button className="atelier-materialise-btn" disabled={busy || readOnly || dirty || validationIssues.length > 0 || materializeSceneIds.size === 0} onClick={() => void onMaterialize(Array.from(materializeSceneIds))}>
              Materialise selected →
            </button>
          </div>
        </div>

        {(notice || error) && <div className={error ? 'error-card' : 'placeholder-card'}>{error || notice}</div>}
        {readOnly && <div className="placeholder-card">This chapter is locked. You can inspect the plan but cannot save or materialise changes.</div>}
        {validationIssues.length > 0 && (
          <div className="composition-validation-callout">
            <strong>Plan validation issues</strong>
            <ul>{validationIssues.map((issue) => <li key={issue}>{issue}</li>)}</ul>
          </div>
        )}

        {pendingAttach && (
          <div className="composition-attach-banner">
            <span>Ready to attach <strong>{pendingAttach.proposalId}</strong> to {pendingAttach.label} in segment <strong>{pendingAttach.sceneId}</strong>.</span>
            <button className="chapter-mini-btn" disabled={busy || readOnly} onClick={() => void attachPendingProposal()}>Attach</button>
            <button className="chapter-mini-btn" onClick={() => setSearchParams((prev) => {
              const next = new URLSearchParams(prev)
              next.delete('createdProposal')
              next.delete('relationship')
              next.delete('parent')
              return next
            }, { replace: true })}>Dismiss</button>
          </div>
        )}

        {chapterPlanLoading ? (
          <div className="placeholder-card">Loading chapter plan...</div>
        ) : (
          <div className="atelier-grid">
            <aside className="atelier-catalog">
              <div className="atelier-catalog-head">
                <div>
                  <span className="workspace-kicker">Working set</span>
                  <strong>{workingSet.length} enrolled</strong>
                </div>
                <button
                  className="atelier-new-btn"
                  disabled={readOnly}
                  onClick={() => {
                    setDrawerType(catalogFilter !== 'all' ? catalogFilter as ProposalType : 'npc')
                    setDrawerOpen(true)
                  }}
                >
                  + New
                </button>
              </div>
              <div className="atelier-tabs">
                {CATALOG_FILTERS.map((filter) => (
                  <button key={filter} className={`${filter !== 'all' ? typeTokenClass(filter) : ''}${catalogFilter === filter ? ' active' : ''}`} onClick={() => setCatalogFilter(filter)}>
                    {filter}
                  </button>
                ))}
              </div>
              <div className="atelier-prop-list">
                {catalogProposals.length ? catalogProposals.map((proposal) => <ProposalCard key={proposal.id} proposal={proposal} />) : (
                  <div className="placeholder-card">No enrolled proposals for this filter. Enrol from corpus or create one inline.</div>
                )}
              </div>
              <button className="atelier-enrol-btn" disabled={readOnly} onClick={() => setEnrolOpen(true)}>+ Enrol from corpus</button>
            </aside>

            <main className="atelier-canvas">
              <div className="atelier-title-row">
                <label className="chapter-draft-field">
                  <span>Chapter title</span>
                  <input disabled={readOnly} value={plan.title} onChange={(event) => updatePlan((current) => ({ ...current, title: event.target.value }))} />
                </label>
                <div className="atelier-stats">
                  <span>{plan.scenes.length} scenes</span>
                  <span>{beatCount} beats</span>
                  <span>{readySceneCount} ready</span>
                </div>
              </div>
              <div className="chapter-draft-field chapter-draft-field-wide">
                <span>Plan notes</span>
                <textarea
                  className="chapter-markdown-editor"
                  disabled={readOnly}
                  rows={5}
                  value={plan.notes || ''}
                  onChange={(event) => updatePlan((current) => ({ ...current, notes: event.target.value }))}
                  placeholder="Markdown notes for the chapter"
                />
                {plan.notes?.trim() ? (
                  <div className="chapter-markdown-preview">
                    <SimpleMarkdown text={plan.notes} />
                  </div>
                ) : (
                  <div className="placeholder-card">Markdown preview appears here once you add notes.</div>
                )}
              </div>
              <div className="atelier-materialize-selection">
                <span>{materializeSceneIds.size} scene{materializeSceneIds.size === 1 ? '' : 's'} selected for tracker materialisation</span>
                <div className="chapter-action-row">
                  <button className="chapter-mini-btn" disabled={readOnly || plan.scenes.length === 0} onClick={() => setMaterializeSceneIds(new Set(plan.scenes.filter((scene) => !playedSceneIds.has(scene.id)).map((scene) => scene.id)))}>
                    Select all
                  </button>
                  <button className="chapter-mini-btn" disabled={readOnly || materializeSceneIds.size === 0} onClick={() => setMaterializeSceneIds(new Set())}>
                    Clear
                  </button>
                </div>
              </div>
              <div className="atelier-rail-head">
                <h4>Scene rail</h4>
                <button className="atelier-add-scene-btn" disabled={readOnly} onClick={addBlankSegment}>Add blank segment</button>
              </div>
              <DroppableZone id="chapter-outline:rail" accepts={CHAPTER_SOURCE_TYPES} activeProposalType={activeProposalType}>
                <div className="atelier-zone-title">Chapter outline drop zone</div>
                <span>Drop a chapter-outline proposal here to append its Scene Spine as blank segments.</span>
              </DroppableZone>
              <SortableContext items={plan.scenes.map((scene) => `scene:${scene.id}`)} strategy={verticalListSortingStrategy}>
                <div className="atelier-scene-rail">
                  {plan.scenes.length ? plan.scenes.map((scene) => {
                    const readiness = sceneReadiness(scene)
                    const expanded = expandedSceneIds.has(scene.id)
                    const artifact = scene.artifactRef ? proposalMap.get(scene.artifactRef) : undefined
                    const sceneLocked = playedSceneIds.has(scene.id)
                    return (
                      <SortableSceneCard key={scene.id} scene={scene} locked={sceneLocked}>
                        <div className={`atelier-scene-content${sceneLocked ? ' locked' : ''}`} onClick={() => { if (!sceneLocked) setSelectedSceneId(scene.id) }}>
                          <div className="atelier-scene-top">
                            <div>
                              <span className="status-chip subtle">{scene.kind}</span>
                              <h4>{scene.label}</h4>
                              <span className="entity-id">{scene.id}</span>
                            </div>
                            <div className="atelier-scene-actions">
                              <label className="atelier-scene-select">
                                <input
                                  type="checkbox"
                                  disabled={readOnly || sceneLocked}
                                  checked={materializeSceneIds.has(scene.id)}
                                  onClick={(event) => event.stopPropagation()}
                                  onChange={() => toggleMaterializeScene(scene.id)}
                                />
                                <span>Tracker</span>
                              </label>
                              <span className={readinessClass(readiness.state)}>{readinessLabel(readiness.state)}</span>
                              <span className={scene.checkpoint ? 'status-chip' : 'status-chip subtle'}>
                                {scene.checkpoint ? 'Checkpoint' : 'No checkpoint'}
                              </span>
                              <button className="chapter-mini-btn" disabled={sceneLocked} onClick={(event) => { event.stopPropagation(); toggleExpanded(scene.id) }}>
                                {expanded ? 'Collapse' : 'Expand'}
                              </button>
                              <button className="chapter-mini-btn" disabled={readOnly || sceneLocked} onClick={(event) => { event.stopPropagation(); removeScene(scene.id) }}>
                                Remove
                              </button>
                            </div>
                          </div>
                          <p>{scene.summary || 'No segment summary yet.'}</p>

                          {expanded && (
                            <div className="atelier-scene-expanded">
                              <div className="chapter-draft-grid">
                                <label className="chapter-draft-field">
                                  <span>Label</span>
                                  <input disabled={readOnly} value={scene.label} onChange={(event) => updateScene(scene.id, (entry) => { entry.label = event.target.value })} />
                                </label>
                                <label className="chapter-draft-field">
                                  <span>Kind</span>
                                  <select disabled={readOnly} value={scene.kind} onChange={(event) => updateScene(scene.id, (entry) => { entry.kind = event.target.value })}>
                                    <option value="opening">opening</option>
                                    <option value="prelude">prelude</option>
                                    <option value="middle">middle</option>
                                    <option value="escalation">escalation</option>
                                    <option value="climax">climax</option>
                                    <option value="interlude">interlude</option>
                                    <option value="closing">closing</option>
                                    <option value="optional">optional</option>
                                  </select>
                                </label>
                                <label className="chapter-draft-field chapter-draft-field-wide">
                                  <span>Summary</span>
                                  <textarea disabled={readOnly} rows={3} value={scene.summary} onChange={(event) => updateScene(scene.id, (entry) => { entry.summary = event.target.value })} />
                                </label>
                                <div className="chapter-draft-field chapter-draft-field-wide">
                                  <span>Checkpoint</span>
                                  <label className="tracker-complete-toggle">
                                    <input
                                      type="checkbox"
                                      disabled={readOnly}
                                      checked={Boolean(scene.checkpoint)}
                                      onChange={(event) => updateSceneCheckpoint(scene.id, event.target.checked ? {
                                        label: scene.checkpoint?.label || scene.label || '',
                                        pauseLabel: scene.checkpoint?.pauseLabel ?? null,
                                      } : null)}
                                    />
                                    <span>Session break</span>
                                  </label>
                                  {scene.checkpoint && (
                                    <div className="chapter-scope-fields">
                                      <label className="chapter-draft-field">
                                        <span>Label</span>
                                        <input
                                          disabled={readOnly}
                                          value={scene.checkpoint.label || ''}
                                          onChange={(event) => updateSceneCheckpoint(scene.id, { label: event.target.value })}
                                          placeholder="Checkpoint label"
                                        />
                                      </label>
                                      <label className="chapter-draft-field">
                                        <span>Pause note</span>
                                        <input
                                          disabled={readOnly}
                                          value={scene.checkpoint.pauseLabel || ''}
                                          onChange={(event) => updateSceneCheckpoint(scene.id, { pauseLabel: event.target.value || null })}
                                          placeholder="What should the DM remember"
                                        />
                                      </label>
                                    </div>
                                  )}
                                </div>
                              </div>

                              <DroppableZone id={`artifact:${scene.id}`} accepts={ARTIFACT_TYPES} activeProposalType={activeProposalType}>
                                <div className="atelier-zone-title">Artifact</div>
                                {artifact ? (
                                  <div className="composition-selected-ref">
                                    <span>{artifact.title}</span>
                                    <span className={proposalStatusClass(proposalRefStatus(artifact))}>{proposalRefStatus(artifact)}</span>
                                    <button
                                      className="chapter-mini-btn"
                                      disabled={readOnly || Boolean(generatingSceneId)}
                                      onClick={() => void generateSceneForSlot(scene)}
                                    >
                                      {generatingSceneId === scene.id ? 'Generating…' : 'Generate alternative'}
                                    </button>
                                  </div>
                                ) : (
                                  <div className="atelier-artifact-empty">
                                    <span>Drop a scene or encounter here, or</span>
                                    <button
                                      className="chapter-mini-btn"
                                      disabled={readOnly || Boolean(generatingSceneId)}
                                      onClick={() => void generateSceneForSlot(scene)}
                                    >
                                      {generatingSceneId === scene.id ? 'Generating…' : 'Generate scene'}
                                    </button>
                                  </div>
                                )}
                                {(sceneCandidates[scene.id]?.length ?? 0) > 0 && (
                                  <div className="atelier-scene-candidates">
                                    <span className="atelier-zone-title">Candidates — pick one to slot</span>
                                    {(sceneCandidates[scene.id] ?? []).map((proposalId) => {
                                      const candidate = proposalMap.get(proposalId)
                                      return (
                                        <div key={proposalId} className="atelier-candidate-row">
                                          <div className="atelier-candidate-meta">
                                            <strong>{candidate?.title ?? proposalId}</strong>
                                            <span className="entity-id">{proposalId}</span>
                                          </div>
                                          <button
                                            className="chapter-mini-btn"
                                            disabled={readOnly}
                                            onClick={() => slotSceneCandidate(scene.id, proposalId)}
                                          >
                                            Use this
                                          </button>
                                        </div>
                                      )
                                    })}
                                  </div>
                                )}
                              </DroppableZone>

                              {scene.artifactRef && (
                                <div className="atelier-artifact-reader">
                                  <button
                                    className="chapter-mini-btn atelier-artifact-toggle"
                                    onClick={() => void toggleArtifactBody(scene.id, scene.artifactRef!)}
                                  >
                                    {artifactOpen.has(scene.id) ? '▲ Hide artifact' : '▼ Read artifact'}
                                    {artifactLoading === scene.id && ' …'}
                                  </button>
                                  {artifactOpen.has(scene.id) && (
                                    <div className="atelier-artifact-body">
                                      {artifactBody[scene.id] !== undefined
                                        ? <SimpleMarkdown text={artifactBody[scene.id]} />
                                        : <em>Loading…</em>}
                                    </div>
                                  )}
                                </div>
                              )}

                              <DroppableZone id={`joins:${scene.id}`} accepts={JOIN_RELATIONSHIP_TYPES} activeProposalType={activeProposalType}>
                                <div className="atelier-zone-title">Joins drop zone</div>
                                <div className="atelier-join-list">
                                  {JOIN_RELATIONSHIPS.map((rel) => {
                                    const values = Array.isArray(scene[rel.planField]) ? scene[rel.planField] as string[] : []
                                    return (
                                      <div key={rel.planField} className="atelier-join-group">
                                        <div className="atelier-join-group-head">
                                          <strong>{rel.label}</strong>
                                          {!readOnly && (
                                            <button
                                              className="chapter-mini-btn"
                                              title={`Add ${rel.label} from corpus`}
                                              onClick={() => {
                                                setJoinPicker({ sceneId: scene.id, planField: rel.planField, proposalType: rel.proposalType, label: rel.label })
                                                setJoinPickerQuery('')
                                              }}
                                            >+ corpus</button>
                                          )}
                                        </div>
                                        {values.length ? values.map((proposalId) => {
                                          const proposal = proposalMap.get(proposalId)
                                          const status = proposalRefStatus(proposal, proposalId)
                                          return (
                                            <span key={proposalId} className={typeCardClassName('atelier-join-pill', proposal?.proposalType ?? rel.proposalType)}>
                                              {proposal?.title ?? proposalId}
                                              <span className="entity-id">{proposalId}</span>
                                              <span className={proposalStatusClass(status)}>{status}</span>
                                              <button disabled={readOnly} onClick={() => updateScene(scene.id, (entry) => removeRelationshipRef(entry, rel.planField, proposalId))}>x</button>
                                            </span>
                                          )
                                        }) : <em>None</em>}
                                      </div>
                                    )
                                  })}
                                </div>
                              </DroppableZone>

                              <div className="atelier-readiness-detail">
                                <strong>Readiness detail</strong>
                                {readiness.refs.length ? readiness.refs.map((ref) => (
                                  <span key={`${ref.label}:${ref.proposalId}`}>
                                    {ref.label}: <code>{ref.proposalId}</code> <span className={proposalStatusClass(ref.status)}>{ref.status}</span>
                                  </span>
                                )) : <span>No proposal references yet.</span>}
                              </div>

                              <div className="atelier-local-items">
                                <div className="chapter-drill-head">
                                  <h4>Scene beats</h4>
                                  <button disabled={readOnly} className="chapter-mini-btn" onClick={() => addBeat(scene.id)}>Add beat</button>
                                  <select
                                    disabled={readOnly}
                                    value=""
                                    onChange={(event) => { if (event.target.value) linkBeat(scene.id, event.target.value) }}
                                  >
                                    <option value="">Link existing beat…</option>
                                    {beatRefProposals.map((proposal) => (
                                      <option key={proposal.id} value={proposal.id}>{proposal.title} ({proposal.id})</option>
                                    ))}
                                  </select>
                                </div>
                                {scene.beats.length === 0 && (
                                  <div className="placeholder-card">No beats are defined for this scene.</div>
                                )}
                                <SortableContext items={scene.beats.map((beat) => `beat:${scene.id}:scene:scene:${beat.id}`)} strategy={verticalListSortingStrategy}>
                                  {scene.beats.map((beat) => {
                                    const proseKey = `${scene.id}:scene:${beat.id}`
                                    const prose = beat.prose ?? beatProse[proseKey] ?? ''
                                    const isGenerating = beatProseGenerating === proseKey
                                    return (
                                      <SortableBeatCard key={beat.id} sceneId={scene.id} scopeType="scene" scopeId="scene" beat={beat}>
                                        <>
                                          <div className="beat-row">
                                            <input disabled={readOnly} value={beat.label} onChange={(event) => updateNestedItem(scene.id, 'beats', beat.id, { label: event.target.value })} />
                                            <span className="entity-id">{beat.id}</span>
                                            {beat.sourceRef && <span className="entity-id" title={beat.sourceRef}>linked</span>}
                                            <button
                                              className="chapter-mini-btn beat-prose-btn"
                                              disabled={!!beatProseGenerating}
                                              title="Generate prose for this beat"
                                              onClick={() => void generateBeatProseForBeat(scene, beat)}
                                            >{isGenerating ? '…' : '✦'}</button>
                                            <button
                                              className="chapter-mini-btn"
                                              title="Add or edit beat prose"
                                              disabled={readOnly}
                                              onClick={() => updateBeatProse(scene.id, beat.id, prose)}
                                            >
                                              {prose ? 'Edit prose' : 'Add prose'}
                                            </button>
                                            {prose && (
                                              <button
                                                className="chapter-mini-btn"
                                                title="Clear beat prose"
                                                disabled={readOnly}
                                                onClick={() => updateBeatProse(scene.id, beat.id, '')}
                                              >
                                                Clear
                                              </button>
                                            )}
                                            <button disabled={readOnly} className="chapter-mini-btn" onClick={() => removeNestedItem(scene.id, 'beats', beat.id)}>Remove</button>
                                          </div>
                                          {isGenerating && !prose && (
                                            <div className="beat-prose-generating">Generating prose…</div>
                                          )}
                                          <div className="beat-prose-output">
                                            <textarea
                                              className="beat-prose-editor"
                                              rows={4}
                                              disabled={readOnly}
                                              value={prose}
                                              placeholder="Write the beat prose here."
                                              onChange={(event) => updateBeatProse(scene.id, beat.id, event.target.value)}
                                            />
                                            {prose ? (
                                              <button
                                                className="chapter-mini-btn"
                                                onClick={() => setBeatProse((c) => { const n = { ...c }; delete n[proseKey]; return n })}
                                              >Dismiss</button>
                                            ) : null}
                                          </div>
                                        </>
                                      </SortableBeatCard>
                                    )
                                  })}
                                </SortableContext>
                              </div>

                              <div className="atelier-local-items">
                                <div className="chapter-drill-head">
                                  <h4>Scene handouts</h4>
                                  <button disabled={readOnly} className="chapter-mini-btn" onClick={() => addHandout(scene.id)}>Add handout</button>
                                </div>
                                {scene.handouts.length === 0 && (
                                  <div className="placeholder-card">No handouts are defined for this scene.</div>
                                )}
                                {scene.handouts.map((handout) => (
                                  <div key={handout.id} className="chapter-drill-card type-card-handout">
                                    <div className="beat-row">
                                      <input disabled={readOnly} value={handout.label} onChange={(event) => updateNestedItem(scene.id, 'handouts', handout.id, { label: event.target.value })} />
                                      <span className="entity-id">{handout.id}</span>
                                      <button disabled={readOnly} className="chapter-mini-btn" onClick={() => removeNestedItem(scene.id, 'handouts', handout.id)}>Remove</button>
                                    </div>
                                    <div className="chapter-drill-meta-row">
                                      <label className="chapter-draft-field">
                                        <span>Linked handout</span>
                                        {(() => {
                                          const linked = handout.artifactRef ? proposalMap.get(handout.artifactRef) : undefined
                                          const options = linked || !handout.artifactRef
                                            ? handoutRefProposals
                                            : [...handoutRefProposals, { id: handout.artifactRef, title: linked?.title || handout.artifactRef, proposalType: 'handout' } as ProposalSummary]
                                          const optionKey = handoutArtifactKey(scene.id, 'scene', handout.id)
                                          return (
                                                  <select
                                                    disabled={readOnly}
                                                    value={handout.artifactRef ?? ''}
                                                    onChange={(event) => {
                                                      const next = event.target.value || null
                                                      handoutArtifactRefsRef.current = {
                                                        ...handoutArtifactRefsRef.current,
                                                        [optionKey]: next,
                                                      }
                                                      setHandoutArtifactRefs((current) => ({ ...current, [optionKey]: next }))
                                                      const nextProposal = next ? proposalMap.get(next) : undefined
                                                      updateNestedItem(scene.id, 'handouts', handout.id, { artifactRef: next, ...(nextProposal ? { label: nextProposal.title } : {}) })
                                                    }}
                                                  >
                                              <option value="">Not linked</option>
                                              {options.map((proposal) => (
                                                <option key={proposal.id} value={proposal.id}>
                                                  {proposal.title} ({proposal.id})
                                                </option>
                                              ))}
                                            </select>
                                          )
                                        })()}
                                      </label>
                                      {handout.artifactRef ? (
                                        <span className="status-chip subtle">
                                          {proposalMap.get(handout.artifactRef)?.title || handout.artifactRef}
                                        </span>
                                      ) : (
                                        <span className="status-chip subtle">No linked proposal</span>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {validationIssues.filter((issue) => issue.includes(scene.id)).map((issue) => (
                                <div key={issue} className="composition-validation-callout">{issue}</div>
                              ))}

                              <DroppableZone id={`subscenes:${scene.id}`} accepts={SUBSCENE_DROP_TYPES} activeProposalType={activeProposalType}>
                                <div className="atelier-local-items">
                                  <div className="chapter-drill-head"><h4>Subscenes</h4><button disabled={readOnly} className="chapter-mini-btn" onClick={() => addSubscene(scene.id)}>Add subscene</button></div>
                                  {scene.subscenes.length === 0 && (
                                    <div className="atelier-artifact-empty">
                                      <span>Drop a scene or encounter here, or</span>
                                      <button disabled={readOnly} className="chapter-mini-btn" onClick={() => addSubscene(scene.id)}>Add subscene</button>
                                    </div>
                                  )}
                                  <SortableContext items={scene.subscenes.map((subscene) => `subscene:${scene.id}:${subscene.id}`)} strategy={verticalListSortingStrategy}>
                                    {scene.subscenes.map((subscene) => {
                                      const subsceneKey = `${scene.id}:${subscene.id}`
                                      const isExpanded = expandedSubsceneIds.has(subsceneKey)
                                      return (
                                        <SortableSubsceneCard key={subscene.id} sceneId={scene.id} subscene={subscene}>
                                          <>
                                            <div className="beat-row">
                                                <input disabled={readOnly} value={subscene.label} onChange={(event) => updateSubscene(scene.id, subscene.id, { label: event.target.value })} />
                                                <span className="entity-id">{subscene.id}</span>
                                                <button
                                                  disabled={readOnly}
                                                  className="chapter-mini-btn chapter-subscene-toggle"
                                                  title={isExpanded ? 'Collapse subscene' : 'Expand subscene'}
                                                  onClick={() => toggleSubsceneCollapsed(scene.id, subscene.id)}
                                                >
                                                  {isExpanded ? '▾' : '▸'}
                                                </button>
                                                <button disabled={readOnly} className="chapter-mini-btn" onClick={() => removeSubscene(scene.id, subscene.id)}>Remove</button>
                                              </div>
                                              {isExpanded ? (
                                                <>
                                                  <div className="chapter-scope-fields">
                                            <label className="chapter-draft-field chapter-draft-field-wide">
                                              <span>Purpose</span>
                                              <textarea
                                                rows={1}
                                                disabled={readOnly}
                                                value={subscene.purpose}
                                                onChange={(event) => updateSubscene(scene.id, subscene.id, { purpose: event.target.value })}
                                                placeholder="What this subscene is doing"
                                              />
                                            </label>
                                            <label className="chapter-draft-field">
                                              <span>Location</span>
                                              <textarea
                                                rows={1}
                                                disabled={readOnly}
                                                value={subscene.location}
                                                onChange={(event) => updateSubscene(scene.id, subscene.id, { location: event.target.value })}
                                                placeholder="Where this happens"
                                              />
                                            </label>
                                            <label className="chapter-draft-field">
                                              <span>Pressure</span>
                                              <textarea
                                                rows={1}
                                                disabled={readOnly}
                                                value={subscene.pressure}
                                                onChange={(event) => updateSubscene(scene.id, subscene.id, { pressure: event.target.value })}
                                                placeholder="What makes this difficult"
                                              />
                                            </label>
                                            <label className="chapter-draft-field chapter-draft-field-wide">
                                              <span>Choices</span>
                                              <textarea
                                                rows={2}
                                                disabled={readOnly}
                                                value={joinLines(subscene.choices)}
                                                onChange={(event) => updateSubscene(scene.id, subscene.id, { choices: splitLines(event.target.value) })}
                                                placeholder="One choice per line"
                                              />
                                            </label>
                                            <label className="chapter-draft-field chapter-draft-field-wide">
                                              <span>Clues</span>
                                              <textarea
                                                rows={2}
                                                disabled={readOnly}
                                                value={joinLines(subscene.clues)}
                                                onChange={(event) => updateSubscene(scene.id, subscene.id, { clues: splitLines(event.target.value) })}
                                                placeholder="One clue per line"
                                              />
                                            </label>
                                            <label className="chapter-draft-field chapter-draft-field-wide">
                                              <span>Failure</span>
                                              <textarea
                                                rows={1}
                                                disabled={readOnly}
                                                value={subscene.failure}
                                                onChange={(event) => updateSubscene(scene.id, subscene.id, { failure: event.target.value })}
                                                placeholder="What goes wrong if this is handled badly"
                                              />
                                            </label>
                                            <label className="chapter-draft-field chapter-draft-field-wide">
                                                <span>Exit state</span>
                                                <textarea
                                                  rows={1}
                                                  disabled={readOnly}
                                                  value={subscene.exitState}
                                                onChange={(event) => updateSubscene(scene.id, subscene.id, { exitState: event.target.value })}
                                                placeholder="What should be true when this ends"
                                              />
                                            </label>
                                                  </div>
                                                  <div className="chapter-drill-head">
                                                    <h5>Subscene beats</h5>
                                                    <button disabled={readOnly} className="chapter-mini-btn" onClick={() => addSubsceneItem(scene.id, subscene.id, 'beats')}>Add beat</button>
                                                    <select
                                                      disabled={readOnly}
                                                      value=""
                                                      onChange={(event) => { if (event.target.value) linkBeat(scene.id, event.target.value, subscene.id) }}
                                                    >
                                                      <option value="">Link existing beat…</option>
                                                      {beatRefProposals.map((proposal) => (
                                                        <option key={proposal.id} value={proposal.id}>{proposal.title} ({proposal.id})</option>
                                                      ))}
                                                    </select>
                                                  </div>
                                                  {subscene.beats.length === 0 && (
                                                    <div className="placeholder-card">No beats are defined for this subscene.</div>
                                                  )}
                                                  <SortableContext items={subscene.beats.map((beat) => `beat:${scene.id}:subscene:${subscene.id}:${beat.id}`)} strategy={verticalListSortingStrategy}>
                                                    {subscene.beats.map((beat) => {
                                                      const proseKey = `${scene.id}:${subscene.id}:${beat.id}`
                                                      const prose = beat.prose ?? beatProse[proseKey] ?? ''
                                                      const isGenerating = beatProseGenerating === proseKey
                                                      return (
                                                        <SortableBeatCard key={beat.id} sceneId={scene.id} scopeType="subscene" scopeId={subscene.id} beat={beat}>
                                                          <>
                                                            <div className="beat-row">
                                                              <input disabled={readOnly} value={beat.label} onChange={(event) => updateSubsceneNestedItem(scene.id, subscene.id, 'beats', beat.id, { label: event.target.value })} />
                                                              <span className="entity-id">{beat.id}</span>
                                                              {beat.sourceRef && <span className="entity-id" title={beat.sourceRef}>linked</span>}
                                                              <button
                                                                className="chapter-mini-btn beat-prose-btn"
                                                                disabled={!!beatProseGenerating}
                                                                title="Generate prose for this beat"
                                                                onClick={() => void generateBeatProseForBeat(scene, beat, subscene)}
                                                              >{isGenerating ? '…' : '✦'}</button>
                                                              <button
                                                                className="chapter-mini-btn"
                                                                title="Add or edit beat prose"
                                                                disabled={readOnly}
                                                                onClick={() => updateBeatProse(scene.id, beat.id, prose, subscene)}
                                                              >
                                                                {prose ? 'Edit prose' : 'Add prose'}
                                                              </button>
                                                              {prose && (
                                                                <button
                                                                  className="chapter-mini-btn"
                                                                  title="Clear beat prose"
                                                                  disabled={readOnly}
                                                                  onClick={() => updateBeatProse(scene.id, beat.id, '', subscene)}
                                                                >
                                                                  Clear
                                                                </button>
                                                              )}
                                                              <button disabled={readOnly} className="chapter-mini-btn" onClick={() => removeSubsceneNestedItem(scene.id, subscene.id, 'beats', beat.id)}>Remove</button>
                                                            </div>
                                                            {isGenerating && !prose && (
                                                              <div className="beat-prose-generating">Generating prose…</div>
                                                            )}
                                                            <div className="beat-prose-output">
                                                              <textarea
                                                                className="beat-prose-editor"
                                                                rows={4}
                                                                disabled={readOnly}
                                                                value={prose}
                                                                placeholder="Write the beat prose here."
                                                                onChange={(event) => updateBeatProse(scene.id, beat.id, event.target.value, subscene)}
                                                              />
                                                              {prose ? (
                                                                <button
                                                                  className="chapter-mini-btn"
                                                                  onClick={() => setBeatProse((c) => { const n = { ...c }; delete n[proseKey]; return n })}
                                                                >Dismiss</button>
                                                              ) : null}
                                                            </div>
                                                          </>
                                                        </SortableBeatCard>
                                                      )
                                                    })}
                                                  </SortableContext>
                                                  <div className="chapter-drill-head">
                                                    <h5>Subscene facts</h5>
                                                    <button disabled={readOnly} className="chapter-mini-btn" onClick={() => addSubsceneItem(scene.id, subscene.id, 'facts')}>Add fact</button>
                                                    <select
                                                      disabled={readOnly}
                                                      value=""
                                                      onChange={(event) => { if (event.target.value) linkFact(scene.id, event.target.value, subscene.id) }}
                                                    >
                                                      <option value="">Link existing fact…</option>
                                                      {factRefProposals.map((proposal) => (
                                                        <option key={proposal.id} value={proposal.id}>{proposal.title} ({proposal.id})</option>
                                                      ))}
                                                    </select>
                                                  </div>
                                                  {subscene.facts.map((fact) => (
                                                    <div key={fact.id} className="chapter-drill-card type-card-fact">
                                                      <input disabled={readOnly} value={fact.label} onChange={(event) => updateSubsceneNestedItem(scene.id, subscene.id, 'facts', fact.id, { label: event.target.value })} />
                                                      <span className="entity-id">{fact.id}</span>
                                                      {fact.sourceRef && <span className="entity-id" title={fact.sourceRef}>linked</span>}
                                                      <button disabled={readOnly} className="chapter-mini-btn" onClick={() => removeSubsceneNestedItem(scene.id, subscene.id, 'facts', fact.id)}>Remove</button>
                                                    </div>
                                                  ))}
                                                  <div className="chapter-drill-head">
                                                    <h5>Subscene handouts</h5>
                                                    <button disabled={readOnly} className="chapter-mini-btn" onClick={() => addSubsceneItem(scene.id, subscene.id, 'handouts')}>Add handout</button>
                                                  </div>
                                                  {subscene.handouts.map((handout) => (
                                                    <div key={handout.id} className="chapter-drill-card type-card-handout">
                                                      <div className="beat-row">
                                                        <input disabled={readOnly} value={handout.label} onChange={(event) => updateSubsceneNestedItem(scene.id, subscene.id, 'handouts', handout.id, { label: event.target.value })} />
                                                        <span className="entity-id">{handout.id}</span>
                                                        <button disabled={readOnly} className="chapter-mini-btn" onClick={() => removeSubsceneNestedItem(scene.id, subscene.id, 'handouts', handout.id)}>Remove</button>
                                                      </div>
                                                      <div className="chapter-drill-meta-row">
                                                        <label className="chapter-draft-field">
                                                          <span>Linked handout</span>
                                                          {(() => {
                                                            const linked = handout.artifactRef ? proposalMap.get(handout.artifactRef) : undefined
                                                            const options = linked || !handout.artifactRef
                                                              ? handoutRefProposals
                                                              : [...handoutRefProposals, { id: handout.artifactRef, title: linked?.title || handout.artifactRef, proposalType: 'handout' } as ProposalSummary]
                                                            const optionKey = handoutArtifactKey(scene.id, subscene.id, handout.id)
                                                            return (
                                                              <select
                                                                disabled={readOnly}
                                                                value={handout.artifactRef ?? ''}
                                                                onChange={(event) => {
                                                                  const next = event.target.value || null
                                                                  handoutArtifactRefsRef.current = {
                                                                    ...handoutArtifactRefsRef.current,
                                                                    [optionKey]: next,
                                                                  }
                                                                  setHandoutArtifactRefs((current) => ({ ...current, [optionKey]: next }))
                                                                  const nextProposal = next ? proposalMap.get(next) : undefined
                                                                  updateSubsceneNestedItem(scene.id, subscene.id, 'handouts', handout.id, { artifactRef: next, ...(nextProposal ? { label: nextProposal.title } : {}) })
                                                                }}
                                                              >
                                                                <option value="">Not linked</option>
                                                                {options.map((proposal) => (
                                                                  <option key={proposal.id} value={proposal.id}>
                                                                    {proposal.title} ({proposal.id})
                                                                  </option>
                                                                ))}
                                                              </select>
                                                            )
                                                          })()}
                                                        </label>
                                                        {handout.artifactRef ? (
                                                          <span className="status-chip subtle">
                                                            {proposalMap.get(handout.artifactRef)?.title || handout.artifactRef}
                                                          </span>
                                                        ) : (
                                                          <span className="status-chip subtle">No linked proposal</span>
                                                        )}
                                                      </div>
                                                    </div>
                                                  ))}
                                                </>
                                              ) : (
                                                <div className="chapter-subscene-preview">
                                                  <span>{subscene.purpose || 'No purpose yet.'}</span>
                                                  <span>{subscene.location || 'No location yet.'}</span>
                                                  <span>{subscene.exitState || 'No exit state yet.'}</span>
                                                </div>
                                              )}
                                          </>
                                        </SortableSubsceneCard>
                                      )
                                    })}
                                  </SortableContext>
                                </div>
                              </DroppableZone>
                            </div>
                          )}
                        </div>
                      </SortableSceneCard>
                    )
                  }) : <div className="placeholder-card">No segments yet. Add a blank segment or drop in scene proposals after enrolling them.</div>}
                </div>
              </SortableContext>
            </main>

            {workshopOpen && (
              <aside className="atelier-workshop">
                <div className="atelier-workshop-head">
                  <span className="workspace-kicker">Workshop</span>
                  <button className="chapter-mini-btn" onClick={() => setWorkshopOpen(false)}>✕</button>
                </div>
                <div className="atelier-workshop-controls">
                  <div className="atelier-workshop-mode">
                    <button
                      className={`type-filter-pill${workshopMode === 'voice-lines' ? ' active' : ''}`}
                      onClick={() => setWorkshopMode('voice-lines')}
                    >
                      Voice lines
                    </button>
                    <button
                      className={`type-filter-pill${workshopMode === 'prose' ? ' active' : ''}`}
                      onClick={() => setWorkshopMode('prose')}
                    >
                      Prose
                    </button>
                  </div>
                  <label className="chapter-draft-field">
                    <span>Entity / NPC</span>
                    <input
                      value={workshopEntity}
                      onChange={(event) => setWorkshopEntity(event.target.value)}
                      placeholder="e.g. The Truthspeaker"
                    />
                  </label>
                  {selectedScene && (
                    <div className="atelier-workshop-scene-hint">
                      Scene context: <strong>{selectedScene.label}</strong>
                    </div>
                  )}
                  <label className="chapter-draft-field">
                    <span>Additional instructions</span>
                    <textarea
                      rows={4}
                      value={workshopPrompt}
                      onChange={(event) => setWorkshopPrompt(event.target.value)}
                      placeholder={workshopMode === 'voice-lines'
                        ? 'e.g. He has just turned on Mathr. Formal cadence, no open threats.'
                        : 'e.g. The moment the party enters the Maw. Focus on sound and cold.'}
                    />
                  </label>
                  <button
                    className="atelier-workshop-generate-btn"
                    disabled={workshopPending || (!workshopPrompt.trim() && !workshopEntity.trim())}
                    onClick={() => void handleWorkshopGenerate()}
                  >
                    {workshopPending ? 'Generating…' : 'Generate'}
                  </button>
                  {workshopError && <div className="error-card">{workshopError}</div>}
                </div>
                {workshopResult && (
                  <div className="atelier-workshop-output">
                    <div className="atelier-workshop-output-head">
                      <span>Output</span>
                      <button
                        className="chapter-mini-btn"
                        onClick={() => {
                          void navigator.clipboard.writeText(workshopResult)
                          setWorkshopCopied(true)
                          setTimeout(() => setWorkshopCopied(false), 2000)
                        }}
                      >
                        {workshopCopied ? 'Copied' : 'Copy'}
                      </button>
                      <button className="chapter-mini-btn" onClick={() => setWorkshopResult('')}>Clear</button>
                    </div>
                    <div className="atelier-workshop-output-body">{workshopResult}</div>
                  </div>
                )}
              </aside>
            )}
          </div>
        )}

        {enrolOpen && (
          <div className="atelier-modal-backdrop">
            <div className="atelier-modal">
              <div className="chapter-drill-head">
                <h4>Enrol from sources</h4>
                <div style={{ display: 'flex', gap: 6 }}>
                  {enrolCandidates.length > 0 && (
                    <button
                      className="chapter-mini-btn"
                      disabled={readOnly}
                      onClick={() => {
                        for (const proposal of enrolCandidates) ensureWorkingSet(proposal.id)
                      }}
                    >Enrol all ({enrolCandidates.length})</button>
                  )}
                  <button className="chapter-mini-btn" onClick={() => setEnrolOpen(false)}>Close</button>
                </div>
              </div>
              <input className="search-input" value={enrolQuery} onChange={(event) => setEnrolQuery(event.target.value)} placeholder="Search proposals, corpus entries, or collections" />
              <div className="atelier-enrol-list">
                {enrolCandidates.map((proposal) => (
                  <div key={proposal.id} className="composition-ref-card">
                    <div><strong>{proposal.title}</strong></div>
                    <div className="composition-ref-actions">
                      <span className="status-chip subtle">{proposal.proposalType}</span>
                      <span className={proposalStatusClass(proposalRefStatus(proposal))}>{proposalRefStatus(proposal)}</span>
                      <button className="chapter-mini-btn" disabled={readOnly} onClick={() => ensureWorkingSet(proposal.id)}>Enrol</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {drawerOpen && (
          <div className="atelier-drawer">
            <ProposalFormShell
              mode="create"
              initialType={drawerType}
              isPending={drawerPending}
              error={drawerError}
              contextBanner={`Creating a ${drawerType} proposal for ${chapterId}. It will be enrolled in this chapter working set.`}
              corpusEntities={corpusEntities}
              readMode={readMode}
              onCancel={() => setDrawerOpen(false)}
              onCreate={(type, title, summary, body, corpusAnchorEntity, visibility, tags, related) => void createDrawerProposal(type, title, summary, body, corpusAnchorEntity, visibility, tags, related)}
              onGenerate={(type, prompt) => void generateDrawerProposal(type, prompt)}
            />
          </div>
        )}
      </div>
      <DragOverlay>
        {activeProposalId ? (
          <div className={typeCardClassName('atelier-prop-card atelier-drag-overlay', proposalMap.get(activeProposalId)?.proposalType ?? '')}>
            <div className="atelier-prop-glyph">{glyphForType(proposalMap.get(activeProposalId)?.proposalType ?? '')}</div>
            <div className="atelier-prop-main">
              <strong>{proposalMap.get(activeProposalId)?.title ?? activeProposalId}</strong>
              <span className="entity-id">{activeProposalId}</span>
              <span>{proposalMap.get(activeProposalId)?.summary || 'Dragging proposal.'}</span>
            </div>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>

    {joinPicker && (
      <div className="atelier-modal-backdrop" onClick={() => setJoinPicker(null)}>
          <div className="atelier-modal join-picker-modal" onClick={(e) => e.stopPropagation()}>
            <div className="chapter-drill-head">
              <h4>Add {joinPicker.label}</h4>
              <button className="chapter-mini-btn" onClick={() => setJoinPicker(null)}>✕</button>
            </div>
          <input
            className="join-picker-search"
            autoFocus
            placeholder={`Search ${joinPicker.label.toLowerCase()}…`}
            value={joinPickerQuery}
            onChange={(e) => setJoinPickerQuery(e.target.value)}
          />
          <div className="join-picker-results">
            {pickerCorpus.length > 0 && (
              <>
                <div className="join-picker-section">Corpus</div>
                {pickerCorpus.map((entity) => (
                  <button key={entity.id} className="join-picker-row"
                    onClick={() => updateScene(joinPicker.sceneId, (entry) => appendRelationshipRef(entry, joinPicker.planField, entity.id))}>
                    <span>{entity.title}</span>
                    <span className="entity-id">{entity.id}</span>
                  </button>
                ))}
              </>
            )}
            {pickerCollections.length > 0 && (
              <>
                <div className="join-picker-section">Collections</div>
                {pickerCollections.map((entity) => (
                  <button key={entity.id} className="join-picker-row"
                    onClick={() => updateScene(joinPicker.sceneId, (entry) => appendRelationshipRef(entry, joinPicker.planField, entity.id))}>
                    <span>{entity.title}</span>
                    <span className="entity-id">{entity.collection ? `${entity.collection} · ${entity.id}` : entity.id}</span>
                  </button>
                ))}
              </>
            )}
            {pickerProposals.length > 0 && (
              <>
                <div className="join-picker-section">Proposals</div>
                {pickerProposals.map((proposal) => (
                  <button key={proposal.id} className="join-picker-row"
                    onClick={() => updateScene(joinPicker.sceneId, (entry) => appendRelationshipRef(entry, joinPicker.planField, proposal.id))}>
                    <span>{proposal.title}</span>
                    <span className="entity-id">{proposal.id}</span>
                  </button>
                ))}
              </>
            )}
            {pickerCorpus.length === 0 && pickerCollections.length === 0 && pickerProposals.length === 0 && (
              <div className="join-picker-empty">
                {pickerQ ? `No ${joinPicker.label.toLowerCase()} matching "${joinPickerQuery}"` : `No ${joinPicker.label.toLowerCase()} available`}
              </div>
            )}
          </div>
        </div>
      </div>
    )}
    </>
  )

}
