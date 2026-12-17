import { createElement, useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CHAPTER_SCENE_RELATIONSHIPS, PROPOSAL_TYPES, ProposalStatus, PROPOSAL_STATUS_VALUES, VALIDATION_STATUS_VALUES } from '@karsac/shared'
import type {
  ChapterBeat,
  ChapterBundle,
  ChapterFact,
  ChapterHandout,
  ChapterPlan,
  ChapterScene,
  ChapterSummary,
  LlmMode,
  ProposalSummary,
  ProposalType,
  ReadMode,
  WorldThread,
} from '@karsac/shared'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import {
  closeSession,
  createProposal,
  deleteProposal,
  fetchCampaignState,
  fetchChapterList,
  fetchChapterPlan,
  fetchChapterState,
  fetchCorpusEntities,
  fetchCorpusEntity,
  updateCorpusEntityRelated,
  reindexCorpus,
  fetchProposal,
  fetchProposals,
  fetchWorldThreads,
  generateProposal,
  generateChapterArtifactSuggestions,
  hideFact,
  materializeChapterPlan,
  markBeat,
  patchChapterPlan,
  postHandout,
  promoteProposal,
  previewSessionClose,
  revealFact,
  reviewProposal,
  aiReviewProposal,
  applyAiReviewRecommendation,
  askCorpus,
  saveChapterPlan,
  sealCompletedScenes,
  setChapterLock,
  setCheckpoint,
  setClock,
  setCurrentChapter,
  setCurrentSession,
  setSceneCompletion,
  setThreadStatus,
  unmarkBeat,
  unpostHandout,
  updateProposal,
} from './api'
import { ChapterCompositionWorkspace } from './ChapterCompositionWorkspace'
import { ProposalFormPage } from './ProposalFormPage'
import { RelatedEntityPicker } from './RelatedEntityPicker'
import { toBucketedRelated, fromBucketedRelated } from './relatedAdapter'

const sections = [
  { id: 'corpus', label: 'Corpus', path: '/corpus' },
  { id: 'proposals', label: 'Proposals', path: '/proposals' },
  { id: 'chapters', label: 'Chapters', path: '/chapters' },
  { id: 'tracker', label: 'Tracker', path: '/tracker' },
  { id: 'session', label: 'State', path: '/state' },
] as const

const DEFAULT_SECTION_PATH = '/corpus'
const READ_MODE_STORAGE_KEY = 'karsac-ui-read-mode'

type SectionId = (typeof sections)[number]['id']

type DraftChapterState = {
  draftId: string
  sourceChapterId: string
  chapterId: string
  title: string
  summary: string
  progress: NonNullable<ChapterBundle['progress']>
  facts: NonNullable<ChapterBundle['facts']>
  handouts: NonNullable<ChapterBundle['handouts']>
  beats: NonNullable<ChapterBundle['beats']>
  scenes: NonNullable<ChapterBundle['scenes']>
}

type ProposalCreateSeed = {
  initialType?: ProposalType
  initialTitle?: string
  initialSummary?: string
  contextBanner?: string
  related?: Record<string, string[]>
  corpusAnchorEntity?: string
}

function sectionFromPath(pathname: string): SectionId {
  if (pathname === '/session' || pathname.startsWith('/session/')) return 'session'
  const section = sections.find((entry) => pathname === entry.path || pathname.startsWith(`${entry.path}/`))
  return section?.id ?? 'corpus'
}

function typeClassName(type: string | undefined): string {
  return `entity-type ${typeTokenClass(type)}`
}

function typeTokenClass(type: string | undefined): string {
  const normalized = String(type || 'unknown').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return `type-${normalized || 'unknown'}`
}

function validationClassName(status: string | undefined): string {
  const normalized = String(status || 'unknown').trim().toLowerCase()
  return `chip chip-${normalized === 'warning' ? 'warn' : normalized}`
}

function typeGlyph(type: string | undefined): string {
  const normalized = String(type || '').trim().toLowerCase()
  if (normalized === 'chapter-outline') return 'CH'
  if (normalized === 'session-outline') return 'SS'
  if (normalized === 'state-update') return 'ST'
  if (normalized === 'adversary') return 'AD'
  if (normalized === 'concept') return 'CO'
  if (normalized === 'entity-card') return 'EC'
  if (normalized === 'encounter') return 'EN'
  if (normalized === 'force') return 'FO'
  if (normalized === 'handout') return 'HO'
  if (normalized === 'faction') return 'FA'
  if (normalized === 'mechanic') return 'ME'
  if (normalized === 'meta') return 'MT'
  if (normalized === 'monster') return 'MO'
  if (normalized === 'pc') return 'PC'
  if (normalized === 'rule') return 'RU'
  if (normalized === 'scene') return 'SC'
  if (normalized === 'place') return 'PL'
  if (normalized === 'item') return 'IT'
  if (normalized === 'clue') return 'CL'
  if (normalized === 'npc') return 'NP'
  return normalized.slice(0, 2).toUpperCase() || '??'
}

function sourceChipClassName(source: string | undefined): string {
  return source === 'planning' ? 'chip chip-source-planning' : 'chip chip-source-canon'
}

function entityCardClassName(source: string | undefined, type: string | undefined, active: boolean): string {
  return `entity-card ${source === 'planning' ? 'source-planning-card' : 'source-collections-card'} type-card-${typeTokenClass(type).replace(/^type-/, '')}${active ? ' active' : ''}`
}

function typeCardClassName(baseClassName: string, type: string | undefined): string {
  return `${baseClassName} type-card-${typeTokenClass(type).replace(/^type-/, '')}`
}

function proposalLifecycle(proposal: ProposalSummary): 'promoted' | 'reviewed' | 'proposed' | 'rejected' {
  if (proposal.status === ProposalStatus.PROMOTED) return 'promoted'
  if (proposal.status === ProposalStatus.REJECTED) return 'rejected'
  if (proposal.review?.reviewed || proposal.review?.review_status === 'approved') return 'reviewed'
  return 'proposed'
}

function proposalCardClassName(proposal: ProposalSummary, active: boolean): string {
  return `proposal-card status-${proposalLifecycle(proposal)} type-card-${typeTokenClass(proposal.proposalType).replace(/^type-/, '')}${active ? ' active' : ''}`
}

function proposalStatusClassName(proposal: ProposalSummary): string {
  return `chip chip-${proposalLifecycle(proposal)}`
}

function percentLabel(value: unknown): string {
  const number = Number(value)
  if (!Number.isFinite(number)) return '0%'
  return `${Math.max(0, Math.min(100, Math.round(number)))}%`
}

function renderInlineMarkdown(text: string): Array<string | JSX.Element> | string {
  const segments: Array<string | JSX.Element> = []
  const pattern = /(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  let lastIndex = 0

  for (const match of text.matchAll(pattern)) {
    if ((match.index ?? 0) > lastIndex) {
      segments.push(text.slice(lastIndex, match.index))
    }

    const token = match[0]
    if (token.startsWith('**') || token.startsWith('__')) {
      segments.push(<strong key={`${match.index}-strong`}>{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('`')) {
      segments.push(<code key={`${match.index}-code`}>{token.slice(1, -1)}</code>)
    } else if (token.startsWith('[')) {
      const splitIndex = token.lastIndexOf('](')
      const label = token.slice(1, splitIndex)
      const href = token.slice(splitIndex + 2, -1)
      segments.push(
        <a key={`${match.index}-link`} href={href} target="_blank" rel="noreferrer">
          {label}
        </a>,
      )
    } else {
      segments.push(token)
    }

    lastIndex = (match.index ?? 0) + token.length
  }

  if (lastIndex < text.length) {
    segments.push(text.slice(lastIndex))
  }

  return segments.length ? segments : text
}

function isMarkdownTableSeparator(line: string | undefined): boolean {
  if (!line) return false
  const cells = line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|')
  return cells.length > 1 && cells.every((cell) => /^:?-{3,}:?$/.test(cell.trim()))
}

function markdownTableCells(line: string): string[] {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim())
}

function parseYamlMetadataRows(lines: string[]): Array<{ key: string; value: string }> {
  const rows: Array<{ key: string; value: string }> = []

  for (const line of lines) {
    const topLevel = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    const child = line.match(/^\s+([A-Za-z0-9_-]+):\s*(.*)$/)
    if (topLevel) {
      rows.push({ key: topLevel[1], value: topLevel[2] || '' })
    } else if (child && rows.length) {
      const prefix = rows[rows.length - 1].value ? `${rows[rows.length - 1].value}; ` : ''
      rows[rows.length - 1].value = `${prefix}${child[1]}: ${child[2]}`
    } else if (line.trim() && rows.length) {
      rows[rows.length - 1].value = `${rows[rows.length - 1].value} ${line.trim()}`.trim()
    }
  }

  return rows
}

function renderMarkdown(content: string | undefined): JSX.Element[] {
  const lines = String(content || '').replace(/\r\n/g, '\n').split('\n')
  const blocks: JSX.Element[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (!trimmed) {
      i += 1
      continue
    }

    if (trimmed.startsWith('```')) {
      const codeLines: string[] = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i += 1
      }
      if (i < lines.length) i += 1
      blocks.push(
        <pre key={`code-${blocks.length}`}>
          <code>{codeLines.join('\n')}</code>
        </pre>,
      )
      continue
    }

    if (/^#{1,6}\s+/.test(trimmed)) {
      const level = trimmed.match(/^#{1,6}/)?.[0].length ?? 1
      const text = trimmed.replace(/^#{1,6}\s+/, '')
      const tagName = `h${Math.min(level + 1, 6)}`
      blocks.push(createElement(tagName, { key: `heading-${blocks.length}` }, renderInlineMarkdown(text)))
      i += 1
      continue
    }

    if (trimmed === '---' && blocks.length === 0) {
      const frontmatterLines: string[] = []
      i += 1
      while (i < lines.length && lines[i].trim() !== '---') {
        frontmatterLines.push(lines[i])
        i += 1
      }
      if (i < lines.length && lines[i].trim() === '---') i += 1
      const rows = parseYamlMetadataRows(frontmatterLines)
      if (rows.length) {
        blocks.push(
          <table key={`metadata-${blocks.length}`} className="metadata-table">
            <tbody>
              {rows.map((row) => (
                <tr key={row.key}>
                  <th>{row.key}</th>
                  <td>{renderInlineMarkdown(row.value || 'n/a')}</td>
                </tr>
              ))}
            </tbody>
          </table>,
        )
      }
      continue
    }

    if (trimmed === '---' || trimmed === '***' || trimmed === '___') {
      blocks.push(<hr key={`hr-${blocks.length}`} />)
      i += 1
      continue
    }

    if (trimmed.includes('|') && isMarkdownTableSeparator(lines[i + 1])) {
      const headers = markdownTableCells(trimmed)
      const rows: string[][] = []
      i += 2
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim()) {
        rows.push(markdownTableCells(lines[i]))
        i += 1
      }
      blocks.push(
        <table key={`table-${blocks.length}`}>
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={index}>{renderInlineMarkdown(header)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {headers.map((_, cellIndex) => (
                  <td key={cellIndex}>{renderInlineMarkdown(row[cellIndex] || '')}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>,
      )
      continue
    }

    if (/^>\s?/.test(trimmed)) {
      const quoteLines: string[] = []
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i += 1
      }
      blocks.push(
        <blockquote key={`quote-${blocks.length}`}>
          {quoteLines.map((quoteLine, index) => (
            <p key={index}>{renderInlineMarkdown(quoteLine)}</p>
          ))}
        </blockquote>,
      )
      continue
    }

    if (/^([-*+]\s+|\d+\.\s+)/.test(trimmed)) {
      const ordered = /^\d+\.\s+/.test(trimmed)
      const items: string[] = []
      while (i < lines.length && /^([-*+]\s+|\d+\.\s+)/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^([-*+]\s+|\d+\.\s+)/, ''))
        i += 1
      }

      if (ordered) {
        blocks.push(
          <ol key={`list-${blocks.length}`}>
            {items.map((item, index) => (
              <li key={index}>{renderInlineMarkdown(item)}</li>
            ))}
          </ol>,
        )
      } else {
        blocks.push(
          <ul key={`list-${blocks.length}`}>
            {items.map((item, index) => (
              <li key={index}>{renderInlineMarkdown(item)}</li>
            ))}
          </ul>,
        )
      }
      continue
    }

    const paragraphLines = [trimmed]
    i += 1
    while (i < lines.length) {
      const next = lines[i].trim()
      if (!next) break
      if (/^#{1,6}\s+/.test(next) || /^>\s?/.test(next) || /^([-*+]\s+|\d+\.\s+)/.test(next) || next.startsWith('```')) break
      paragraphLines.push(next)
      i += 1
    }
    blocks.push(
      <p key={`p-${blocks.length}`}>
        {renderInlineMarkdown(paragraphLines.join(' '))}
      </p>,
    )
  }

  return blocks
}

function cloneJson<T>(value: T): T {
  return value == null ? value : JSON.parse(JSON.stringify(value)) as T
}

function nextChapterId(sourceChapterId: string): string {
  const match = String(sourceChapterId || '').match(/^chapter-(\d+)$/i)
  return `chapter-${match ? Number(match[1]) + 1 : 1}`
}

function createEmptyChapterDraft(sourceChapterId = ''): DraftChapterState {
  const chapterId = nextChapterId(sourceChapterId)
  return {
    draftId: `draft-${Date.now()}`,
    sourceChapterId,
    chapterId,
    title: '',
    summary: '',
    progress: {
      currentCheckpoint: {
        id: 'checkpoint-0',
        index: 0,
        label: 'Opening beat',
        pauseLabel: 'Soft pause only',
        pauseClass: null,
        recap: [],
      },
      checkpoints: [],
      coverage: {
        facts: { completed: 0, total: 0 },
        handouts: { completed: 0, total: 0 },
        beats: { completed: 0, total: 0 },
        percent: 0,
      },
    },
    facts: { id: `${chapterId}-facts`, type: 'chapter-facts', chapterId, facts: [] },
    handouts: { id: `${chapterId}-handouts`, type: 'chapter-handouts', chapterId, handouts: [] },
    beats: { id: `${chapterId}-beats`, type: 'chapter-beats', chapterId, beats: [] },
    scenes: { id: `${chapterId}-scenes`, type: 'chapter-scenes', chapterId, scenes: [] },
  }
}

function chapterBundleToDraft(bundle: ChapterBundle | undefined | null, sourceChapterId = ''): DraftChapterState {
  const draft = createEmptyChapterDraft(sourceChapterId || bundle?.chapterId || '')
  if (!bundle) return draft
  const chapterId = bundle.chapterId || draft.chapterId
  return {
    ...draft,
    sourceChapterId: sourceChapterId || bundle.chapterId || draft.sourceChapterId,
    chapterId,
    title: bundle.title || bundle.chapterId || draft.title,
    summary: bundle.summary || '',
    progress: cloneJson(bundle.progress) || draft.progress,
    facts: cloneJson(bundle.facts) || { ...draft.facts, chapterId },
    handouts: cloneJson(bundle.handouts) || { ...draft.handouts, chapterId },
    beats: cloneJson(bundle.beats) || { ...draft.beats, chapterId },
    scenes: cloneJson(bundle.scenes) || { ...draft.scenes, chapterId },
  }
}

function uniqueDraftId(prefix: string, existingIds: string[]): string {
  let counter = 1
  let candidate = `${prefix}-${counter}`
  while (existingIds.includes(candidate)) {
    counter += 1
    candidate = `${prefix}-${counter}`
  }
  return candidate
}

function downloadJson(filename: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

async function copyJsonToClipboard(data: unknown): Promise<void> {
  await navigator.clipboard.writeText(JSON.stringify(data, null, 2))
}

function exportJsonFile(filename: string, data: unknown): void {
  downloadJson(filename, data)
}

function currentMode(): ReadMode {
  const stored = window.localStorage.getItem(READ_MODE_STORAGE_KEY)
  return stored === 'planning' ? 'planning' : 'live'
}

function errorMessage(value: unknown, fallback: string): string {
  return value instanceof Error ? value.message : fallback
}

function errorWithIssues(value: unknown): string {
  if (!(value instanceof Error)) return 'Request failed.'
  const issues = (value as Error & { issues?: string[] }).issues
  if (!issues?.length) return value.message
  return `${value.message}\n${issues.map((issue) => `- ${issue}`).join('\n')}`
}

export default function App(): JSX.Element {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const queryClient = useQueryClient()
  const activeSection = sectionFromPath(location.pathname)
  const [readMode, setReadMode] = useState<ReadMode>(() => currentMode())
  const [query, setQuery] = useState('')
  const [entityType, setEntityType] = useState('all')
  const [expandedCorpusEntityIds, setExpandedCorpusEntityIds] = useState<string[]>([])
  const [expandedTrackerFactIds, setExpandedTrackerFactIds] = useState<string[]>([])
  const [expandedTrackerBeatIds, setExpandedTrackerBeatIds] = useState<string[]>([])
  const [proposalQuery, setProposalQuery] = useState('')
  const [selectedCorpusId, setSelectedCorpusId] = useState('')
  const [corpusEditRelated, setCorpusEditRelated] = useState<Record<string, string[]> | null>(null)
  const [corpusAskQuestion, setCorpusAskQuestion] = useState('')
  const [selectedProposalId, setSelectedProposalId] = useState('')
  const [selectedChapterId, setSelectedChapterId] = useState('')
  const [selectedChapterView, setSelectedChapterView] = useState<'overview' | 'facts' | 'handouts' | 'beats' | 'scenes'>('overview')
  const [chapterWorkspaceMode, setChapterWorkspaceMode] = useState<'state' | 'planning'>(() => (currentMode() === 'planning' ? 'planning' : 'state'))
  const [proposalFormMode, setProposalFormMode] = useState<'view' | 'create' | 'edit'>('view')
  const [proposalFormError, setProposalFormError] = useState('')
  const [proposalTypeFilter, setProposalTypeFilter] = useState('all')
  const [proposalStatusFilter, setProposalStatusFilter] = useState('all')
  const [proposalValidationFilter, setProposalValidationFilter] = useState('all')
  const [proposalActionError, setProposalActionError] = useState('')
  const [proposalForceReady, setProposalForceReady] = useState(false)
  const [proposalOverwriteReady, setProposalOverwriteReady] = useState(false)
  const [proposalCreateSeed, setProposalCreateSeed] = useState<ProposalCreateSeed | null>(null)
  const [trackerActionError, setTrackerActionError] = useState('')
  const [trackerBusyKey, setTrackerBusyKey] = useState('')
  const [trackerView, setTrackerView] = useState<'scene' | 'threads'>('scene')
  const [trackerSceneIndex, setTrackerSceneIndex] = useState(0)
  const [selectedTrackerSubsceneKey, setSelectedTrackerSubsceneKey] = useState('scene')
  const [trackerSessionDraft, setTrackerSessionDraft] = useState('')
  const [trackerReference, setTrackerReference] = useState<{ kind: 'proposal' | 'corpus'; id: string; label: string } | null>(null)
  const [sessionActionError, setSessionActionError] = useState('')
  const [sessionActionNotice, setSessionActionNotice] = useState('')
  const [sessionCloseConfirming, setSessionCloseConfirming] = useState(false)
  const [stateReviewDraft, setStateReviewDraft] = useState({
    title: '',
    tableSummary: '',
    stateChanges: '',
    dmNotes: '',
    nextSession: '',
  })
  const [chapterPlanNotice, setChapterPlanNotice] = useState('')
  const [chapterPlanActionError, setChapterPlanActionError] = useState('')
  const [chapterDraftView, setChapterDraftView] = useState<'overview' | 'facts' | 'handouts' | 'beats' | 'scenes'>('overview')
  const [chapterDraftSelection, setChapterDraftSelection] = useState({
    facts: '',
    handouts: '',
    beats: '',
    scenes: '',
  })
  const [chapterDraftState, setChapterDraftState] = useState<DraftChapterState>(() => createEmptyChapterDraft('chapter-3'))
  const [chapterDraftNotice, setChapterDraftNotice] = useState('')

  useEffect(() => {
    if (location.pathname === '/') {
      navigate(DEFAULT_SECTION_PATH, { replace: true })
    }
  }, [location.pathname, navigate])

  const contextRelationship = searchParams.get('relationship') ?? ''
  const contextualProposalType = useMemo((): ProposalType | undefined => {
    if (!contextRelationship) return undefined
    const rel = CHAPTER_SCENE_RELATIONSHIPS.find((r) => r.relatedKey === contextRelationship)
    if (!rel) return undefined
    return PROPOSAL_TYPES.includes(rel.proposalType as ProposalType) ? rel.proposalType as ProposalType : undefined
  }, [contextRelationship])

  const contextBanner = useMemo(() => {
    const chapter = searchParams.get('chapter')
    const segment = searchParams.get('segment')
    if (!chapter || !contextRelationship) return undefined
    return `Creating ${contextualProposalType ?? contextRelationship} for ${segment ? `segment ${segment} in ` : ''}chapter ${chapter}. After saving, you'll be returned to the chapter to attach this proposal.`
  }, [searchParams, contextRelationship, contextualProposalType])

  useEffect(() => {
    window.localStorage.setItem(READ_MODE_STORAGE_KEY, readMode)
  }, [readMode])

  useEffect(() => {
    if (activeSection === 'proposals' && contextRelationship) {
      setProposalFormMode('create')
      setProposalFormError('')
    }
  }, [activeSection, contextRelationship])

  useEffect(() => {
    if (activeSection === 'proposals' && proposalCreateSeed) {
      setProposalFormMode('create')
      setProposalFormError('')
    }
  }, [activeSection, proposalCreateSeed])

  useEffect(() => {
    if (activeSection !== 'proposals' && proposalCreateSeed) {
      setProposalCreateSeed(null)
    }
  }, [activeSection, proposalCreateSeed])

  useEffect(() => {
    if (activeSection === 'chapters' && searchParams.get('createdProposal')) {
      setChapterWorkspaceMode('planning')
    }
  }, [activeSection, searchParams])

  const subtitle = useMemo(() => {
    if (activeSection === 'corpus') {
      return readMode === 'planning'
        ? 'Planning mode exposes future chapter material explicitly.'
        : 'Live mode shows the current corpus surface only.'
    }
    if (activeSection === 'proposals') {
      return 'Review proposal drafts, inspect validation state, and promote approved work into the corpus.'
    }
    if (activeSection === 'chapters') {
      return chapterWorkspaceMode === 'planning'
        ? 'Assemble a chapter plan from proposal-backed inputs and chapter-local joins, then materialise it explicitly.'
        : 'Inspect chapter state, progress, and scene structure from the live service.'
    }
    if (activeSection === 'tracker') {
      return 'Run the live session from the state API: reveal facts, post handouts, mark beats, manage threads, checkpoint, and clock.'
    }
    return 'Close the live session explicitly and export a session summary back into corpus/state/.'
  }, [activeSection, chapterWorkspaceMode, readMode])

  const trackerMode: ReadMode = 'live'

  const campaignQuery = useQuery({
    queryKey: ['campaign-state', readMode],
    queryFn: () => fetchCampaignState(readMode),
  })

  const corpusListQuery = useQuery({
    queryKey: ['corpus', readMode],
    queryFn: () => fetchCorpusEntities(readMode),
    enabled: activeSection === 'corpus' || activeSection === 'chapters',
  })

  const reindexMutation = useMutation({
    mutationFn: reindexCorpus,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['corpus'] }),
  })

  const proposalListQuery = useQuery({
    queryKey: ['proposals', readMode],
    queryFn: () => fetchProposals(readMode),
    enabled: activeSection === 'proposals' || (activeSection === 'chapters' && chapterWorkspaceMode === 'planning'),
  })

  const chapterListQuery = useQuery({
    queryKey: ['chapters', readMode],
    queryFn: () => fetchChapterList(readMode),
    enabled: activeSection === 'chapters' || activeSection === 'tracker',
  })

  const worldThreadsQuery = useQuery({
    queryKey: ['world-threads', trackerMode],
    queryFn: () => fetchWorldThreads(trackerMode),
    enabled: activeSection === 'tracker' || (activeSection === 'chapters' && chapterWorkspaceMode === 'planning'),
  })

  const sessionClosePreviewQuery = useQuery({
    queryKey: ['session-close-preview', trackerMode, selectedChapterId],
    queryFn: () => previewSessionClose(trackerMode, selectedChapterId),
    enabled: activeSection === 'session',
  })

  const corpusEntities = corpusListQuery.data?.entities || []
  // Entity-cards are a disambiguation/routing layer, not primary content. Hide them
  // from the main corpus view and surface them via a click-through from their parent.
  const entityCards = useMemo(
    () => corpusEntities.filter((entity) => entity.type === 'entity-card'),
    [corpusEntities],
  )
  const cardByParentId = useMemo(() => {
    const map: Record<string, (typeof corpusEntities)[number]> = {}
    for (const card of entityCards) {
      map[card.id.replace(/^entity-cards\//, '')] = card
    }
    return map
  }, [entityCards])
  const mainEntities = useMemo(
    () => corpusEntities.filter((entity) => entity.type !== 'entity-card'),
    [corpusEntities],
  )
  const corpusById = useMemo(() => {
    const map: Record<string, (typeof corpusEntities)[number]> = {}
    for (const entity of corpusEntities) {
      map[entity.id] = entity
    }
    return map
  }, [corpusEntities])
  const proposals = proposalListQuery.data?.proposals || []
  const proposalById = useMemo(() => {
    const map: Record<string, (typeof proposals)[number]> = {}
    for (const proposal of proposals) {
      map[proposal.id] = proposal
    }
    return map
  }, [proposals])
  const proposalQueue = useMemo(() => proposals.filter((proposal) => proposalStatusFilter === 'all' ? true : proposal.status === proposalStatusFilter), [proposals, proposalStatusFilter])
  const chapters = chapterListQuery.data?.chapters || []

  useEffect(() => {
    if (activeSection !== 'corpus') return
    const ids = mainEntities.map((entity) => entity.id)
    // Cards are kept selectable (via click-through) even though they are hidden from the list.
    const allIds = corpusEntities.map((entity) => entity.id)
    if (!ids.length) {
      setSelectedCorpusId('')
      return
    }
    setSelectedCorpusId((current) => (allIds.includes(current) ? current : ids[0]))
  }, [activeSection, mainEntities, corpusEntities])

  useEffect(() => {
    if (activeSection !== 'proposals') return
    const ids = proposalQueue.map((proposal) => proposal.id)
    if (!ids.length) {
      setSelectedProposalId('')
      return
    }
    setSelectedProposalId((current) => (ids.includes(current) ? current : ids[0]))
  }, [activeSection, proposalQueue])

  useEffect(() => {
    setProposalForceReady(false)
    setProposalOverwriteReady(false)
  }, [selectedProposalId])

  useEffect(() => {
    if (activeSection !== 'chapters' && activeSection !== 'tracker' && activeSection !== 'session') return
    const chapterParam = searchParams.get('chapter')
    const currentChapter = chapters.find((chapter) => chapter.current)?.id
    const fallback = currentChapter || chapters[0]?.id || ''
    setSelectedChapterId((current) => {
      if (!fallback) return ''
      const ids = chapters.map((chapter) => chapter.id)
      if (chapterParam && ids.includes(chapterParam)) return chapterParam
      return ids.includes(current) ? current : fallback
    })
  }, [activeSection, chapters, searchParams])

  useEffect(() => {
    if (activeSection !== 'tracker') {
      setTrackerReference(null)
    }
  }, [activeSection])

  useEffect(() => {
    if (activeSection !== 'tracker') return
    setTrackerSessionDraft(campaignQuery.data?.currentSession != null ? String(campaignQuery.data.currentSession) : '')
  }, [activeSection, campaignQuery.data?.currentSession])

  useEffect(() => {
    if (activeSection !== 'chapters') return
    setChapterPlanNotice('')
    setChapterPlanActionError('')
  }, [activeSection, selectedChapterId, chapterWorkspaceMode])


  const corpusDetailQuery = useQuery({
    queryKey: ['corpus-detail', readMode, selectedCorpusId],
    queryFn: () => fetchCorpusEntity(selectedCorpusId, readMode),
    enabled: (activeSection === 'corpus' || activeSection === 'tracker') && Boolean(selectedCorpusId),
  })

  const proposalDetailQuery = useQuery({
    queryKey: ['proposal-detail', readMode, selectedProposalId],
    queryFn: () => fetchProposal(selectedProposalId, readMode),
    enabled: (activeSection === 'proposals' || activeSection === 'tracker') && Boolean(selectedProposalId),
    staleTime: 0,
  })

  const chapterDetailQuery = useQuery({
    queryKey: ['chapter-detail', activeSection === 'tracker' || activeSection === 'session' ? trackerMode : readMode, selectedChapterId],
    queryFn: () => fetchChapterState(selectedChapterId, activeSection === 'tracker' || activeSection === 'session' ? trackerMode : readMode),
    enabled: (activeSection === 'chapters' || activeSection === 'tracker' || activeSection === 'session') && Boolean(selectedChapterId),
  })

  const chapterPlanQuery = useQuery({
    queryKey: ['chapter-plan', selectedChapterId],
    queryFn: () => fetchChapterPlan(selectedChapterId),
    enabled: activeSection === 'chapters' && chapterWorkspaceMode === 'planning',
    retry: false,
    refetchOnWindowFocus: false,
  })

  const reviewMutation = useMutation({
    mutationFn: () => reviewProposal(selectedProposalId, readMode, { reviewed: true, review_status: 'approved' }),
    onSuccess: async () => {
      setProposalActionError('')
      setProposalForceReady(false)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['proposals', readMode] }),
        queryClient.invalidateQueries({ queryKey: ['proposal-detail', readMode, selectedProposalId] }),
      ])
    },
    onError: (error) => {
      setProposalActionError(errorMessage(error, 'Failed to review proposal.'))
    },
  })

  const aiReviewMutation = useMutation({
    mutationFn: () => aiReviewProposal(selectedProposalId, readMode),
    onSuccess: async (data) => {
      setProposalActionError('')
      queryClient.setQueryData(['proposal-detail', readMode, selectedProposalId], data)
      await queryClient.invalidateQueries({ queryKey: ['proposals', readMode] })
    },
    onError: (error) => {
      setProposalActionError(errorMessage(error, 'AI review failed.'))
    },
  })

  const applyRecMutation = useMutation({
    mutationFn: (recommendationIndex: number) =>
      applyAiReviewRecommendation(selectedProposalId, readMode, recommendationIndex),
    onSuccess: async (data) => {
      queryClient.setQueryData(['proposal-detail', readMode, selectedProposalId], data)
      await queryClient.invalidateQueries({ queryKey: ['proposals', readMode] })
    },
    onError: (error) => {
      setProposalActionError(errorMessage(error, 'Failed to apply recommendation.'))
    },
  })

  const promoteMutation = useMutation({
    mutationFn: ({ force, overwrite }: { force: boolean; overwrite: boolean }) =>
      promoteProposal(selectedProposalId, readMode, { force, overwrite }),
    onSuccess: async () => {
      setProposalActionError('')
      setProposalForceReady(false)
      setProposalOverwriteReady(false)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['proposals', readMode] }),
        queryClient.invalidateQueries({ queryKey: ['proposal-detail', readMode, selectedProposalId] }),
        queryClient.invalidateQueries({ queryKey: ['corpus', readMode] }),
      ])
    },
    onError: (error) => {
      if (error instanceof Error && /blocked by validation failures/i.test(error.message)) {
        setProposalForceReady(true)
      }
      setProposalActionError(errorWithIssues(error))
    },
  })

  function proposalContextFromUrl() {
    const chapter = searchParams.get('chapter') ?? undefined
    const segment = searchParams.get('segment') ?? undefined
    const relationship = searchParams.get('relationship') ?? undefined
    const parent = searchParams.get('parent') ?? undefined
    if (!chapter) return undefined
    const returnTo = `/chapters?chapter=${encodeURIComponent(chapter)}&segment=${encodeURIComponent(segment ?? '')}&relationship=${encodeURIComponent(relationship ?? '')}&parent=${encodeURIComponent(parent ?? '')}`
    return {
      chapterId: chapter,
      segmentId: segment,
      relationship,
      parentProposalId: parent,
      returnTo,
    }
  }

  function openTrackerReference(refId: string): void {
    const proposal = proposalById[refId]
    if (proposal || refId.startsWith('proposals/')) {
      setTrackerReference({ kind: 'proposal', id: refId, label: proposal?.title || refId })
      setSelectedProposalId(refId)
      return
    }

    const corpusEntity = corpusById[refId]
    setTrackerReference({ kind: 'corpus', id: refId, label: corpusEntity?.title || refId })
    setSelectedCorpusId(refId)
  }

  const generateMutation = useMutation({
    mutationFn: ({ type, prompt, llmMode }: { type: ProposalType; prompt: string; llmMode: LlmMode }) => {
      const context = proposalContextFromUrl()
      return generateProposal({ type, prompt, llmMode, context }, readMode)
    },
    onSuccess: (data) => {
      setProposalFormMode('view')
      setProposalFormError('')
      setSelectedProposalId(data.proposal.id)
      void queryClient.invalidateQueries({ queryKey: ['proposals', readMode] })
      if (data.returnTo) {
        void navigate(`${data.returnTo}&createdProposal=${encodeURIComponent(data.proposal.id)}`)
      }
    },
    onError: (error) => {
      setProposalFormError(errorMessage(error, 'Failed to generate proposal.'))
    },
  })

  const createMutation = useMutation({
    mutationFn: ({ type, title, summary, body, corpusAnchorEntity, visibility, tags, related }: { type: ProposalType; title: string; summary: string; body: string; corpusAnchorEntity?: string; visibility?: 'player-facing' | 'dm-only'; tags?: Record<string, string[]>; related?: Record<string, string[]> }) => {
      const context = proposalContextFromUrl()
      const mergedRelated = related && Object.keys(related).length ? related : proposalCreateSeed?.related
      return createProposal({
        type,
        title,
        summary,
        body,
        related: mergedRelated,
        corpusAnchorEntity: corpusAnchorEntity ?? proposalCreateSeed?.corpusAnchorEntity,
        visibility,
        tags,
        context,
      }, readMode)
    },
    onSuccess: (data) => {
      setProposalFormMode('view')
      setProposalFormError('')
      setProposalCreateSeed(null)
      setSelectedProposalId(data.proposal.id)
      void queryClient.invalidateQueries({ queryKey: ['proposals', readMode] })
      if (data.returnTo) {
        void navigate(`${data.returnTo}&createdProposal=${encodeURIComponent(data.proposal.id)}`)
      }
    },
    onError: (error) => {
      setProposalFormError(errorMessage(error, 'Failed to create proposal.'))
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ title, summary, body, related, visibility, tags }: { title: string; summary: string; body: string; related?: Record<string, string[]>; visibility?: 'player-facing' | 'dm-only'; tags?: Record<string, string[]> }) =>
      updateProposal(selectedProposalId, { title, summary, body, related, visibility, tags }, readMode),
    onSuccess: async () => {
      setProposalFormMode('view')
      setProposalFormError('')
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['proposals', readMode] }),
        queryClient.invalidateQueries({ queryKey: ['proposal-detail', readMode, selectedProposalId] }),
      ])
    },
    onError: (error) => {
      setProposalFormError(errorMessage(error, 'Failed to update proposal.'))
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteProposal(id, readMode),
    onSuccess: async (data) => {
      const nextProposalId = proposalQueue.find((proposal) => proposal.id !== data.id)?.id ?? ''
      setProposalActionError('')
      setProposalFormError('')
      setProposalFormMode('view')
      setProposalForceReady(false)
      setSelectedProposalId((current) => (current === data.id ? nextProposalId : current))
      queryClient.removeQueries({ queryKey: ['proposal-detail', readMode, data.id] })
      await queryClient.invalidateQueries({ queryKey: ['proposals', readMode] })
    },
    onError: (error) => {
      setProposalActionError(errorMessage(error, 'Failed to delete proposal.'))
    },
  })

  function requestProposalDelete(proposal: ProposalSummary): void {
    if (!window.confirm(`Delete proposal "${proposal.title}"? This removes the proposal file and cannot be undone from the UI.`)) return
    deleteMutation.mutate(proposal.id)
  }

  const chapterPlanSaveMutation = useMutation({
    mutationFn: (plan: ChapterPlan) => saveChapterPlan(selectedChapterId, plan as unknown as Record<string, unknown>),
    onSuccess: async () => {
      setChapterPlanActionError('')
      setChapterPlanNotice(`Saved ${selectedChapterId} plan.`)
      await queryClient.invalidateQueries({ queryKey: ['chapter-plan', selectedChapterId] })
    },
    onError: (error) => {
      setChapterPlanActionError(errorWithIssues(error))
    },
  })

  const chapterPlanMaterializeMutation = useMutation({
    mutationFn: (sceneIds: string[]) => materializeChapterPlan(selectedChapterId, { sceneIds }),
    onSuccess: async (result) => {
      setChapterPlanActionError('')
      const skipped = result.skippedLockedSceneIds ?? []
      setChapterPlanNotice(
        skipped.length > 0
          ? `Materialised ${selectedChapterId}. Already-played scene(s) kept as-is: ${skipped.join(', ')}.`
          : `Materialised ${selectedChapterId} into tracker-facing chapter state.`,
      )
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['chapter-plan', selectedChapterId] }),
        queryClient.invalidateQueries({ queryKey: ['chapter-detail', readMode, selectedChapterId] }),
        queryClient.invalidateQueries({ queryKey: ['chapter-detail', trackerMode, selectedChapterId] }),
        queryClient.invalidateQueries({ queryKey: ['chapters'] }),
      ])
    },
    onError: (error) => {
      setChapterPlanActionError(errorWithIssues(error))
    },
  })

  const corpusRelatedMutation = useMutation({
    mutationFn: (related: Record<string, string[]>) =>
      updateCorpusEntityRelated(selectedCorpusId, related, readMode),
    onSuccess: async () => {
      setCorpusEditRelated(null)
      await queryClient.invalidateQueries({ queryKey: ['corpus-detail', readMode, selectedCorpusId] })
      await queryClient.invalidateQueries({ queryKey: ['corpus', readMode] })
    },
  })

  const corpusAskMutation = useMutation({
    mutationFn: ({ entityId, question }: { entityId?: string; question: string }) =>
      askCorpus({ entityId, question, mode: readMode }),
  })

  const visibleEntities = mainEntities.filter((entity) => {
    const q = query.trim().toLowerCase()
    const matchesQuery = !q
      || [entity.id, entity.title, entity.type, entity.summary, ...(entity.aliases || [])].join(' ').toLowerCase().includes(q)
    const matchesType = entityType === 'all' || entity.type === entityType
    return matchesQuery && matchesType
  })

  function toggleCorpusEntityExpanded(entityId: string): void {
    setExpandedCorpusEntityIds((ids) => (
      ids.includes(entityId) ? ids.filter((id) => id !== entityId) : [...ids, entityId]
    ))
  }

  function toggleTrackerFactExpanded(factId: string): void {
    setExpandedTrackerFactIds((ids) => (
      ids.includes(factId) ? ids.filter((id) => id !== factId) : [...ids, factId]
    ))
  }

  function toggleTrackerBeatExpanded(beatId: string): void {
    setExpandedTrackerBeatIds((ids) => (
      ids.includes(beatId) ? ids.filter((id) => id !== beatId) : [...ids, beatId]
    ))
  }

  const corpusTypeCounts = mainEntities.reduce<Record<string, number>>((counts, entity) => {
    const type = entity.type || 'unknown'
    counts[type] = (counts[type] || 0) + 1
    return counts
  }, {})
  const corpusTypes = Object.keys(corpusTypeCounts).sort()

  const visibleProposals = proposalQueue.filter((proposal) => {
    const q = proposalQuery.trim().toLowerCase()
    if (q && ![proposal.id, proposal.title, proposal.proposalType, proposal.status, proposal.summary].join(' ').toLowerCase().includes(q)) return false
    if (proposalTypeFilter !== 'all' && proposal.proposalType !== proposalTypeFilter) return false
    if (proposalValidationFilter !== 'all' && proposal.validation.status !== proposalValidationFilter) return false
    return true
  })

  const proposalTypeCounts = proposalQueue.reduce<Record<string, number>>((counts, proposal) => {
    const type = proposal.proposalType || 'unknown'
    counts[type] = (counts[type] || 0) + 1
    return counts
  }, {})
  const proposalTypes = Object.keys(proposalTypeCounts).sort()

  const corpusDetail = corpusDetailQuery.data?.entity || null
  const proposalDetail = proposalDetailQuery.data?.proposal || null
  const proposalDetailLifecycle = proposalDetail ? proposalLifecycle(proposalDetail) : 'proposed'
  const proposalCanReview = Boolean(proposalDetail && proposalDetail.status !== ProposalStatus.PROMOTED && proposalDetail.status !== ProposalStatus.REJECTED && proposalDetailLifecycle !== 'reviewed')
  const proposalCanPromote = Boolean(proposalDetail && proposalDetail.status !== ProposalStatus.PROMOTED && proposalDetailLifecycle === 'reviewed' && proposalDetail.validation.status === 'pass')
  const proposalCanForcePromote = Boolean(proposalDetail && proposalDetail.status !== ProposalStatus.PROMOTED && proposalDetailLifecycle === 'reviewed' && proposalDetail.validation.status !== 'pass')
  const proposalCanEdit = Boolean(proposalDetail && proposalDetail.status !== ProposalStatus.PROMOTED)
  const chapterDetail = chapterDetailQuery.data || null
  const selectedChapterSummary = chapters.find((chapter) => chapter.id === selectedChapterId)
    || chapters.find((chapter) => chapter.current)
    || chapters[0]
    || null

  const chapterViews = [
    { id: 'overview', label: 'Overview' },
    { id: 'facts', label: 'Facts' },
    { id: 'handouts', label: 'Handouts' },
    { id: 'beats', label: 'Beats' },
    { id: 'scenes', label: 'Scenes' },
  ] as const

  const chapterFacts = chapterDetail?.facts?.facts || []
  const chapterHandouts = chapterDetail?.handouts?.handouts || []
  const chapterBeats = chapterDetail?.beats?.beats || []
  const chapterScenes = chapterDetail?.scenes?.scenes || []
  const sceneIsComplete = (scene: ChapterScene & Record<string, any>) =>
    scene.completed === true || scene.played === true || scene.materializationLocked === true
  const sceneIsSealed = (scene: ChapterScene & Record<string, any>) =>
    scene.played === true || scene.materializationLocked === true
  const chapterPlayedScenes = (chapterScenes as Array<ChapterScene & Record<string, any>>).filter(sceneIsComplete).length
  const chapterSealedScenes = (chapterScenes as Array<ChapterScene & Record<string, any>>).filter(sceneIsSealed).length
  const chapterPlayedLabel = `${chapterPlayedScenes}/${chapterScenes.length}`
  const chapterScenesComplete = chapterScenes.length > 0 && chapterPlayedScenes === chapterScenes.length
  const chapterScenesSealed = chapterScenes.length > 0 && chapterSealedScenes === chapterScenes.length
  const sessionReadyForCorpus = chapterScenesComplete && Boolean(selectedChapterSummary?.locked)
  const chapterArtifactSuggestions = chapterDetail?.artifactSuggestions || null
  const chapterCheckpoint = chapterDetail?.progress?.currentCheckpoint || null
  const trackerCoveragePercent = Number(chapterDetail?.progress?.coverage?.percent || 0)
  const trackerScenes = chapterScenes as Array<ChapterScene & Record<string, any>>
  const trackerSceneCount = trackerScenes.length
  const trackerSceneIndexBounded = trackerSceneCount > 0
    ? Math.max(0, Math.min(trackerSceneIndex, trackerSceneCount - 1))
    : 0
  const currentTrackerScene = trackerScenes[trackerSceneIndexBounded] || null
  const currentTrackerSceneCompleted = currentTrackerScene ? sceneIsComplete(currentTrackerScene) : false
  const currentTrackerSceneSealed = currentTrackerScene ? sceneIsSealed(currentTrackerScene) : false
  const currentTrackerSubscenes = Array.isArray(currentTrackerScene?.subscenes) ? currentTrackerScene.subscenes : []
  const currentTrackerEncounters = Array.isArray(currentTrackerScene?.encounters) ? currentTrackerScene.encounters : []
  const currentTrackerSceneBody = String((currentTrackerScene as { bodyMd?: string | null; notesMd?: string } | null)?.bodyMd || (currentTrackerScene as { bodyMd?: string | null; notesMd?: string } | null)?.notesMd || '')
  const currentSceneFacts = chapterFacts.filter((fact) => (fact as { scene?: string }).scene === currentTrackerScene?.id)
  const currentSceneHandouts = chapterHandouts.filter((handout) => (handout as { scene?: string }).scene === currentTrackerScene?.id)
  const currentSceneBeats = chapterBeats.filter((beat) => (beat as { scene?: string }).scene === currentTrackerScene?.id)
  const currentArtifactUnit = chapterArtifactSuggestions?.units?.find((unit) => unit.scopeType === 'scene' && unit.scopeId === currentTrackerScene?.id) || null
  const trackerSubsceneEntries = [
    ...currentTrackerSubscenes.map((subscene) => ({
      key: subscene.id,
      kind: 'subscene' as const,
      label: subscene.label || subscene.id,
      purpose: subscene.purpose || '',
      location: subscene.location || '',
      pressure: subscene.pressure || '',
      choices: Array.isArray(subscene.choices) ? subscene.choices : [],
      clues: Array.isArray(subscene.clues) ? subscene.clues : [],
      failure: subscene.failure || '',
      exitState: subscene.exitState || '',
      completed: !!subscene.completed,
      beats: Array.isArray(subscene.beats) ? subscene.beats : [],
      facts: Array.isArray(subscene.facts) ? subscene.facts : [],
      handouts: Array.isArray(subscene.handouts) ? subscene.handouts : [],
    })),
    ...currentTrackerEncounters.map((encounter) => ({
      key: encounter.id,
      kind: 'encounter' as const,
      label: encounter.label || encounter.id,
      purpose: encounter.purpose || '',
      location: encounter.location || '',
      pressure: encounter.pressure || '',
      choices: Array.isArray(encounter.choices) ? encounter.choices : [],
      clues: Array.isArray(encounter.clues) ? encounter.clues : [],
      failure: encounter.failure || '',
      exitState: encounter.exitState || '',
      completed: !!encounter.completed,
      beats: Array.isArray(encounter.beats) ? encounter.beats : [],
      facts: Array.isArray(encounter.facts) ? encounter.facts : [],
      handouts: Array.isArray(encounter.handouts) ? encounter.handouts : [],
    })),
  ]
  const activeTrackerSubsceneEntry = trackerSubsceneEntries.find((entry) => entry.key === selectedTrackerSubsceneKey) || null
  const trackerSubsceneScopedIds = new Set(trackerSubsceneEntries.flatMap((entry) => [...entry.beats, ...entry.facts, ...entry.handouts]))
  const activeTrackerBeats = activeTrackerSubsceneEntry
    ? currentSceneBeats.filter((beat) => activeTrackerSubsceneEntry.beats.includes(beat.id))
    : currentSceneBeats.filter((beat) => !trackerSubsceneScopedIds.has(beat.id))
  const activeTrackerFacts = activeTrackerSubsceneEntry
    ? currentSceneFacts.filter((fact) => activeTrackerSubsceneEntry.facts.includes(fact.id))
    : currentSceneFacts.filter((fact) => !trackerSubsceneScopedIds.has(fact.id))
  const activeTrackerHandouts = activeTrackerSubsceneEntry
    ? currentSceneHandouts.filter((handout) => activeTrackerSubsceneEntry.handouts.includes(handout.id))
    : currentSceneHandouts.filter((handout) => !trackerSubsceneScopedIds.has(handout.id))
  const activeTrackerClues = activeTrackerSubsceneEntry?.clues || []
  const currentSceneNpcs = Array.from(new Set([
    ...(currentTrackerScene?.npcs || []),
    ...(currentTrackerScene?.subscenes || []).flatMap((subscene) => (subscene.npcs || [])),
    ...(currentTrackerScene?.encounters || []).flatMap((encounter) => (encounter.npcs || [])),
  ]))
  const currentSceneAdversaries = Array.from(new Set([
    ...(currentTrackerScene?.adversaries || []),
    ...(currentTrackerScene?.subscenes || []).flatMap((subscene) => (subscene.adversaries || [])),
    ...(currentTrackerScene?.encounters || []).flatMap((encounter) => (encounter.adversaries || [])),
  ]))
  const chapterDraftFacts = chapterDraftState.facts?.facts || []
  const chapterDraftHandouts = chapterDraftState.handouts?.handouts || []
  const chapterDraftBeats = chapterDraftState.beats?.beats || []
  const chapterDraftScenes = chapterDraftState.scenes?.scenes || []
  const chapterDraftCheckpoint = chapterDraftState.progress?.currentCheckpoint || null
  const selectedDraftFact = chapterDraftFacts.find((fact) => fact.id === chapterDraftSelection.facts) || chapterDraftFacts[0] || null
  const selectedDraftHandout = chapterDraftHandouts.find((handout) => handout.id === chapterDraftSelection.handouts) || chapterDraftHandouts[0] || null
  const selectedDraftBeat = chapterDraftBeats.find((beat) => beat.id === chapterDraftSelection.beats) || chapterDraftBeats[0] || null
  const selectedDraftScene = chapterDraftScenes.find((scene) => scene.id === chapterDraftSelection.scenes) || chapterDraftScenes[0] || null
  const worldThreads = worldThreadsQuery.data?.threads || []
  const trackerOpenThreads = worldThreads.filter((thread) => thread.currentStatus !== 'closed' && thread.currentStatus !== 'abandoned')
  const trackerChapterId = selectedChapterId || selectedChapterSummary?.id || ''
  const activeTrackerChapterId = chapterDetail?.chapterId || trackerChapterId
  const trackerCheckpoints = trackerScenes
    .filter((scene) => Boolean(scene.checkpoint))
    .map((scene, index) => ({
      id: scene.checkpoint?.label || scene.id,
      index,
      label: scene.checkpoint?.label || scene.label || `Checkpoint ${index + 1}`,
      pauseLabel: scene.checkpoint?.pauseLabel ?? null,
      recap: [scene.label || scene.title || scene.id].filter(Boolean),
    }))

  useEffect(() => {
    setTrackerSceneIndex(0)
  }, [trackerChapterId])

  useEffect(() => {
    setSelectedTrackerSubsceneKey('scene')
  }, [trackerChapterId, currentTrackerScene?.id])

  async function invalidateStateQueries(chapterId = trackerChapterId): Promise<void> {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['campaign-state'] }),
      queryClient.invalidateQueries({ queryKey: ['chapters'] }),
      queryClient.invalidateQueries({ queryKey: ['chapter-detail'] }),
      queryClient.invalidateQueries({ queryKey: ['world-threads', trackerMode] }),
      queryClient.invalidateQueries({ queryKey: ['session-close-preview', trackerMode] }),
    ])
  }

  async function runTrackerAction(key: string, action: () => Promise<unknown>): Promise<void> {
    setTrackerBusyKey(key)
    setTrackerActionError('')
    try {
      await action()
      await invalidateStateQueries()
    } catch (error) {
      setTrackerActionError(errorMessage(error, 'Tracker action failed.'))
    } finally {
      setTrackerBusyKey('')
    }
  }

  function stepTrackerScene(delta: number): void {
    if (!trackerSceneCount) return
    setTrackerSceneIndex((current) => {
      const next = current + delta
      return Math.max(0, Math.min(trackerSceneCount - 1, next))
    })
  }

  function toggleTrackerViewCompletion(
    completed: boolean,
    scope: { subsceneId?: string; encounterId?: string } = {},
  ): void {
    if (!currentTrackerScene?.id) return
    void runTrackerAction(`${currentTrackerScene.id}-${scope.subsceneId || scope.encounterId || 'scene'}-${completed ? 'done' : 'open'}`, () =>
      setSceneCompletion(activeTrackerChapterId, {
        sceneId: currentTrackerScene.id,
        completed,
        subsceneId: scope.subsceneId,
        encounterId: scope.encounterId,
      }))
  }

  function suggestTrackerArtifacts(): void {
    if (!activeTrackerChapterId) return
    void runTrackerAction(`artifact-suggestions-${activeTrackerChapterId}`, () =>
      generateChapterArtifactSuggestions(activeTrackerChapterId, trackerMode, trackerScenes.map((scene) => scene.id)))
  }

  function sealTrackerScenes(): void {
    if (!activeTrackerChapterId || !chapterScenesComplete || chapterScenesSealed) return
    void runTrackerAction(`seal-scenes-${activeTrackerChapterId}`, () => sealCompletedScenes(activeTrackerChapterId))
  }

  function openStateReview(): void {
    if (!chapterScenesSealed) return
    navigate('/state')
  }

  function exportTrackerState(): void {
    if (!chapterDetail) return
    exportJsonFile(
      `${trackerChapterId || 'chapter'}.tracker-state.json`,
      {
        chapterId: trackerChapterId || null,
        chapter: chapterDetail,
        campaign: campaignQuery.data || null,
        session: campaignQuery.data?.currentSession ?? null,
        sceneIndex: trackerSceneIndexBounded,
        currentScene: currentTrackerScene,
        artifactSuggestions: currentArtifactUnit,
        currentCheckpoint: chapterDetail?.progress?.currentCheckpoint || null,
        currentSceneBody: currentTrackerSceneBody || '',
        currentSceneRefs: {
          npcs: currentSceneNpcs,
          adversaries: currentSceneAdversaries,
        },
      },
    )
  }

  function saveTrackerSession(): void {
    const trimmed = trackerSessionDraft.trim()
    const nextSession = trimmed === '' ? null : Number(trimmed)
    if (trimmed !== '' && (!Number.isInteger(nextSession) || nextSession < 0)) {
      setTrackerActionError('Session must be a non-negative whole number or blank.')
      return
    }
    void runTrackerAction('campaign-session', async () => {
      await setCurrentSession(nextSession, trackerMode)
      await invalidateStateQueries()
    })
  }

  async function handleSessionClose(): Promise<void> {
    setSessionActionError('')
    setSessionActionNotice('')
    try {
      const result = await closeSession(trackerMode, selectedChapterId, stateReviewDraft)
      setSessionActionNotice(`Published: ${result.pathsWritten.join(', ')}`)
      setSessionCloseConfirming(false)
      await invalidateStateQueries()
    } catch (error) {
      setSessionActionError(errorMessage(error, 'Session close failed.'))
    }
  }

  useEffect(() => {
    if (activeSection !== 'session' || !sessionClosePreviewQuery.data) return
    const summary = sessionClosePreviewQuery.data.summary
    setStateReviewDraft((current) => {
      if (current.title || current.tableSummary || current.stateChanges || current.dmNotes || current.nextSession) return current
      return {
        title: `Session ${summary.sessionId ?? 'unknown'} State Review - ${summary.chapterId}`,
        tableSummary: [
          `Chapter ${summary.chapterId} session ${summary.sessionId ?? 'unknown'} completed.`,
          `Clock ended at ${summary.clock.value}/${summary.clock.max}.`,
        ].join('\n'),
        stateChanges: [
          `Facts revealed: ${summary.coverage.facts.completed}/${summary.coverage.facts.total}`,
          `Handouts posted: ${summary.coverage.handouts.completed}/${summary.coverage.handouts.total}`,
          `Beats played: ${summary.coverage.beats.completed}/${summary.coverage.beats.total}`,
        ].join('\n'),
        dmNotes: summary.openThreads.length
          ? summary.openThreads.map((thread) => `${thread.name} (${thread.status})`).join('\n')
          : 'No open threads recorded.',
        nextSession: '',
      }
    })
  }, [activeSection, sessionClosePreviewQuery.data])

  function loadChapterDraftFromBundle(bundle: ChapterBundle | null, sourceChapterId = ''): void {
    setChapterDraftState(chapterBundleToDraft(bundle, sourceChapterId))
    setChapterDraftView('overview')
    setChapterDraftSelection({
      facts: bundle?.facts?.facts?.[0]?.id || '',
      handouts: bundle?.handouts?.handouts?.[0]?.id || '',
      beats: bundle?.beats?.beats?.[0]?.id || '',
      scenes: bundle?.scenes?.scenes?.[0]?.id || '',
    })
    setChapterDraftNotice('Loaded live chapter into an in-memory draft.')
    setChapterWorkspaceMode('planning')
    navigate('/chapters')
  }

  function createBlankChapterDraft(): void {
    const sourceChapterId = selectedChapterSummary?.id
      || chapterDetail?.chapterId
      || (campaignQuery.data?.currentChapter ? `chapter-${campaignQuery.data.currentChapter}` : 'chapter-3')
    setChapterDraftState(createEmptyChapterDraft(sourceChapterId))
    setChapterDraftView('overview')
    setChapterDraftSelection({ facts: '', handouts: '', beats: '', scenes: '' })
    setChapterDraftNotice('Created a new blank in-memory chapter draft.')
    setChapterWorkspaceMode('planning')
    navigate('/chapters')
  }

  function forkSelectedChapterIntoDraft(): void {
    const bundle = chapterDetail || null
    if (!bundle) return
    loadChapterDraftFromBundle(bundle, bundle.chapterId || selectedChapterSummary?.id || '')
    setChapterDraftNotice(`Forked ${bundle.chapterId || 'chapter'} into a draft.`)
    setChapterWorkspaceMode('planning')
  }

  function selectChapterDraftItem(kind: 'facts' | 'handouts' | 'beats' | 'scenes', id: string): void {
    setChapterDraftSelection((current) => ({ ...current, [kind]: id }))
  }

  function updateChapterDraftField(field: 'title' | 'summary', value: string): void {
    setChapterDraftState((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function updateChapterDraftId(value: string): void {
    setChapterDraftState((current) => {
      const chapterId = String(value || '').trim() || current.chapterId || 'chapter-draft'
      return {
        ...current,
        chapterId,
        facts: { ...current.facts, chapterId, id: `${chapterId}-facts` },
        handouts: { ...current.handouts, chapterId, id: `${chapterId}-handouts` },
        beats: { ...current.beats, chapterId, id: `${chapterId}-beats` },
        scenes: { ...current.scenes, chapterId, id: `${chapterId}-scenes` },
      }
    })
  }

  function updateChapterDraftCollection(
    collectionKey: 'facts' | 'handouts' | 'beats' | 'scenes',
    itemId: string,
    patch: Record<string, unknown>,
  ): void {
    setChapterDraftState((current) => {
      const next = cloneJson(current)
      const collection = next[collectionKey]
      const items = Array.isArray((collection as Record<string, unknown>)[collectionKey])
        ? ((collection as Record<string, unknown>)[collectionKey] as Array<Record<string, unknown>>)
        : []
      ;(collection as Record<string, unknown>)[collectionKey] = items.map((item) => (item.id === itemId ? { ...item, ...patch } : item))
      return next
    })
  }

  function appendChapterDraftItem(collectionKey: 'facts' | 'handouts' | 'beats' | 'scenes', defaults: Record<string, unknown>): void {
    setChapterDraftState((current) => {
      const next = cloneJson(current)
      const collection = next[collectionKey]
      const items = Array.isArray((collection as Record<string, unknown>)[collectionKey])
        ? ((collection as Record<string, unknown>)[collectionKey] as Array<Record<string, unknown>>)
        : []
      const existingIds = items.map((item) => String(item.id))
      const itemId = typeof defaults.id === 'string' ? defaults.id : uniqueDraftId(`${next.chapterId}-${collectionKey.slice(0, -1)}`, existingIds)
      const nextItem = { id: itemId, ...defaults }
      ;(collection as Record<string, unknown>).chapterId = next.chapterId
      ;(collection as Record<string, unknown>)[collectionKey] = [...items, nextItem]
      return next
    })
  }

  function removeChapterDraftItem(collectionKey: 'facts' | 'handouts' | 'beats' | 'scenes', itemId: string): void {
    setChapterDraftState((current) => {
      const next = cloneJson(current)
      const collection = next[collectionKey]
      const items = Array.isArray((collection as Record<string, unknown>)[collectionKey])
        ? ((collection as Record<string, unknown>)[collectionKey] as Array<Record<string, unknown>>)
        : []
      ;(collection as Record<string, unknown>)[collectionKey] = items.filter((item) => item.id !== itemId)
      return next
    })
  }

  function exportChapterDraft(): void {
    downloadJson(`${chapterDraftState.chapterId || 'chapter-draft'}.json`, chapterDraftState)
    setChapterDraftNotice('Exported draft JSON.')
  }

  async function copyChapterDraft(): Promise<void> {
    try {
      await copyJsonToClipboard(chapterDraftState)
      setChapterDraftNotice('Copied draft JSON to clipboard.')
    } catch {
      setChapterDraftNotice('Clipboard copy failed. Use Export draft JSON instead.')
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="tb-row">
          <div className="brand-stack">
            <div className="eyebrow">Karsac DM Assistant</div>
            <h1>Karsac UI</h1>
          </div>
          <nav className="mode-tabs">
            {sections.map((section) => (
              <button
                key={section.id}
                data-mode-tab={section.id}
                className={activeSection === section.id ? 'active' : ''}
                onClick={() => navigate(section.path)}
              >
                {section.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="tb-row tb-row-secondary">
          <div className="toolbar-chip">
            {activeSection === 'corpus'
              ? (readMode === 'planning' ? 'Planning corpus is visible' : 'Live corpus is visible')
              : activeSection === 'proposals'
                ? 'Proposals are reviewable in the current read mode'
                : activeSection === 'chapters'
                  ? 'Chapter state is loaded from the live service'
                  : activeSection === 'tracker'
                    ? 'Tracker is operating on live state only'
                    : 'State review publishes sealed live state back to corpus'}
          </div>
          <div className="mode-switch">
            <span className="mode-label">Read mode</span>
            <button className={readMode === 'live' ? 'active' : ''} onClick={() => setReadMode('live')}>
              Live
            </button>
            <button className={readMode === 'planning' ? 'active' : ''} onClick={() => setReadMode('planning')}>
              Planning
            </button>
          </div>
        </div>
      </header>

      <main className="layout">
        <nav className="sidebar">
          {sections.map((section) => (
            <button
              key={section.id}
              className={activeSection === section.id ? 'nav-item active' : 'nav-item'}
              onClick={() => navigate(section.path)}
            >
              {section.label}
            </button>
          ))}
        </nav>

        <section className="workspace">
          <div className="workspace-head">
            <div>
              <h2>{sections.find((section) => section.id === activeSection)?.label}</h2>
            </div>
            <div className="status-chip">{readMode.toUpperCase()}</div>
          </div>

          {activeSection === 'corpus' ? (
            <div className="panel">
              <p className="lede">{subtitle}</p>
              {(corpusListQuery.error || corpusDetailQuery.error || campaignQuery.error) && (
                <div className="error-card">
                  {errorMessage(corpusListQuery.error || corpusDetailQuery.error || campaignQuery.error, 'Failed to load corpus.')}
                </div>
              )}
              <div className="corpus-toolbar">
                <div className="corpus-type-filters" aria-label="Filter corpus entity types">
                  <button className={entityType === 'all' ? 'type-filter-pill active' : 'type-filter-pill'} onClick={() => setEntityType('all')}>
                    All <span>{mainEntities.length}</span>
                  </button>
                  {corpusTypes.map((type) => (
                    <button
                      key={type}
                      className={`${typeClassName(type)} type-filter-pill${entityType === type ? ' active' : ''}`}
                      onClick={() => setEntityType(type)}
                    >
                      {type} <span>{corpusTypeCounts[type]}</span>
                    </button>
                  ))}
                </div>
                <input
                  className="search-input corpus-search-input"
                  type="search"
                  placeholder="Search entities"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <button
                  className="reindex-btn"
                  type="button"
                  disabled={reindexMutation.isPending}
                  onClick={() => reindexMutation.mutate()}
                  title="Rebuild index from corpus files on disk"
                >
                  {reindexMutation.isPending ? 'Indexing…' : reindexMutation.isSuccess ? `✓ ${reindexMutation.data?.entities} entities` : 'Re-index'}
                </button>
              </div>
              <div className="corpus-ask-panel">
                <div className="corpus-ask-head">
                  <div>
                    <h4>Ask Corpus</h4>
                    <span>Read-only assistant search across the corpus.</span>
                  </div>
                  <div className="chip chip-source-planning">Local LLM</div>
                </div>
                <div className="corpus-ask-controls">
                  <textarea
                    value={corpusAskQuestion}
                    onChange={(event) => setCorpusAskQuestion(event.target.value)}
                    placeholder="Ask across the corpus."
                    rows={3}
                  />
                  <button
                    type="button"
                    className="action-btn"
                    disabled={corpusAskMutation.isPending || !corpusAskQuestion.trim()}
                    onClick={() => corpusAskMutation.mutate({ question: corpusAskQuestion.trim() })}
                  >
                    {corpusAskMutation.isPending ? 'Asking…' : 'Ask'}
                  </button>
                </div>
                {corpusAskMutation.error && (
                  <div className="error-card">{errorMessage(corpusAskMutation.error, 'Corpus ask failed.')}</div>
                )}
                {corpusAskMutation.data?.text && (
                  <div className="corpus-ask-answer">
                    {renderMarkdown(corpusAskMutation.data.text)}
                  </div>
                )}
              </div>
              <div className="corpus-grid">
                <div className="entity-list corpus-entity-list">
                  <div className="corpus-list-head">
                    <span>Corpus entities</span>
                    <span className="meta-pill">{corpusListQuery.isLoading ? 'Loading' : `${visibleEntities.length}/${mainEntities.length}`}</span>
                  </div>
                  {visibleEntities.length ? visibleEntities.map((entity) => {
                    const expanded = expandedCorpusEntityIds.includes(entity.id)
                    return (
                      <article
                        key={entity.id}
                        className={`${entityCardClassName(entity.source, entity.type, selectedCorpusId === entity.id)}${expanded ? ' expanded' : ''}`}
                      >
                        <div className="entity-card-top">
                          <button
                            type="button"
                            className="entity-card-select"
                            onClick={() => { setSelectedCorpusId(entity.id); setCorpusEditRelated(null) }}
                          >
                            <div>
                              <strong>{entity.title}</strong>
                              <div className="proposal-chip-row">
                                <span className="type-glyph" title={entity.type}>{typeGlyph(entity.type)}</span>
                                <span className={sourceChipClassName(entity.source)}>{entity.source}</span>
                              </div>
                            </div>
                          </button>
                          <button
                            type="button"
                            className="entity-disclosure-btn"
                            onClick={() => toggleCorpusEntityExpanded(entity.id)}
                            aria-expanded={expanded}
                            aria-label={`${expanded ? 'Collapse' : 'Expand'} ${entity.title}`}
                          >
                            <span aria-hidden="true">›</span>
                          </button>
                        </div>
                        {expanded ? (
                          <div className="entity-card-expanded">
                            <div className="entity-id">{entity.id}</div>
                            <div className="entity-summary">{entity.summary || 'No summary available.'}</div>
                          </div>
                        ) : null}
                      </article>
                    )
                  }) : (
                    <div className="placeholder-card">No corpus entities matched the current filters.</div>
                  )}
                </div>
                <div className="entity-detail corpus-detail">
                  {corpusDetail ? (
                    <>
                      <div className={`entity-detail-head type-card-${typeTokenClass(corpusDetail.type).replace(/^type-/, '')}`}>
                        <div>
                          <h3>{corpusDetail.title}</h3>
                          <div className={typeClassName(corpusDetail.type)}>{corpusDetail.type}</div>
                        </div>
                        <div className="corpus-detail-head-actions">
                          <div className="proposal-chip-row">
                            <div className="chip chip-subtle">{corpusDetail.canonical || 'unknown'}</div>
                            <div className={sourceChipClassName(corpusDetail.source)}>{corpusDetail.source}</div>
                          </div>
                        </div>
                      </div>
                      <div className="corpus-detail-meta">
                        <span><strong>Visibility</strong>{corpusDetail.visibility || 'n/a'}</span>
                        <span><strong>Path</strong>{corpusDetail.path}</span>
                        <span>
                          <strong>Related</strong>
                          {Object.entries(corpusDetail.related || {}).filter(([, value]) => Array.isArray(value) && value.length).map(([key]) => key).join(', ') || 'none'}
                          {corpusEditRelated === null && (
                            <button
                              type="button"
                              className="card-hint-link"
                              style={{ marginLeft: 8 }}
                              onClick={() => setCorpusEditRelated(toBucketedRelated(corpusDetail.related))}
                            >Edit →</button>
                          )}
                        </span>
                      </div>
                      {corpusEditRelated !== null && (
                        <div className="corpus-related-edit">
                          <RelatedEntityPicker
                            related={corpusEditRelated}
                            onChange={setCorpusEditRelated}
                            corpusEntities={corpusEntities}
                          />
                          <div className="corpus-related-edit-actions">
                            <button
                              type="button"
                              className="action-btn"
                              disabled={corpusRelatedMutation.isPending}
                              onClick={() => corpusRelatedMutation.mutate(fromBucketedRelated(corpusEditRelated))}
                            >{corpusRelatedMutation.isPending ? 'Saving…' : 'Save'}</button>
                            <button
                              type="button"
                              className="action-btn action-btn--ghost"
                              onClick={() => setCorpusEditRelated(null)}
                            >Cancel</button>
                          </div>
                          {corpusRelatedMutation.error && (
                            <div className="error-card">{String(corpusRelatedMutation.error)}</div>
                          )}
                        </div>
                      )}
                      {corpusDetail.type === 'entity-card' ? (
                        <div className="corpus-card-hint">
                          <span>Disambiguation entity-card — a routing aid, not primary content.</span>
                          <button
                            type="button"
                            className="card-hint-link"
                            onClick={() => setSelectedCorpusId(corpusDetail.id.replace(/^entity-cards\//, ''))}
                          >
                            View canonical entry →
                          </button>
                        </div>
                      ) : cardByParentId[corpusDetail.id] ? (
                        <div className="corpus-card-hint">
                          <span>Has an associated entity-card (disambiguation / search aliases).</span>
                          <button
                            type="button"
                            className="card-hint-link"
                            onClick={() => setSelectedCorpusId(cardByParentId[corpusDetail.id].id)}
                          >
                            View entity-card →
                          </button>
                        </div>
                      ) : null}
                      <div className="content-block markdown-block corpus-content-block">
                        {renderMarkdown(corpusDetail.content || 'No content loaded.')}
                      </div>
                    </>
                  ) : corpusDetailQuery.isLoading ? (
                    <div className="placeholder-card">Loading entity detail…</div>
                  ) : (
                    <div className="placeholder-card">Select an entity to inspect its corpus record.</div>
                  )}
                </div>
              </div>
            </div>
          ) : activeSection === 'proposals' ? (
            <div className="panel">
              <p className="lede">{subtitle}</p>
              <div className="meta-row">
                <span className="meta-pill">{proposalListQuery.isLoading ? 'Loading proposals' : `${visibleProposals.length} ${proposalStatusFilter === 'all' ? '' : proposalStatusFilter + ' '}proposals`}</span>
                <span className="meta-pill">{proposalDetail?.review?.review_status || 'pending review'}</span>
              </div>
              {(proposalListQuery.error || proposalDetailQuery.error || proposalActionError) && (
                <div className="error-card">
                  {proposalActionError || errorMessage(proposalListQuery.error || proposalDetailQuery.error, 'Failed to load proposals.')}
                </div>
              )}
              <div className="corpus-toolbar">
                <div className="corpus-type-filters proposal-type-filters" aria-label="Filter proposal types">
                  <button className={proposalTypeFilter === 'all' ? 'type-filter-pill active' : 'type-filter-pill'} onClick={() => setProposalTypeFilter('all')}>
                    All <span>{proposalQueue.length}</span>
                  </button>
                  {proposalTypes.map((type) => (
                    <button
                      key={type}
                      className={`${typeClassName(type)} type-filter-pill${proposalTypeFilter === type ? ' active' : ''}`}
                      onClick={() => setProposalTypeFilter(type)}
                    >
                      {type} <span>{proposalTypeCounts[type]}</span>
                    </button>
                  ))}
                </div>
                <input
                  className="search-input corpus-search-input"
                  type="search"
                  placeholder="Search proposals"
                  value={proposalQuery}
                  onChange={(event) => setProposalQuery(event.target.value)}
                />
                <select className="select" value={proposalStatusFilter} onChange={(e) => setProposalStatusFilter(e.target.value)}>
                  <option value="all">All statuses</option>
                  {PROPOSAL_STATUS_VALUES.map((status: string) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                <select className="select" value={proposalValidationFilter} onChange={(e) => setProposalValidationFilter(e.target.value)}>
                  <option value="all">All validation</option>
                  {VALIDATION_STATUS_VALUES.map((status: string) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                <button
                  className="action-btn"
                  onClick={() => { setProposalCreateSeed(null); setProposalFormMode('create'); setProposalFormError('') }}
                >
                  New proposal
                </button>
              </div>
              <div className="proposal-grid">
                <div className="proposal-list">
                  <div className="proposal-list-head">
                    <span>Proposals</span>
                    <span className="meta-pill">{proposalListQuery.isLoading ? 'Loading' : `${visibleProposals.length}/${proposalQueue.length}`}</span>
                  </div>
                  {visibleProposals.length ? visibleProposals.map((proposal) => (
                    <button
                      key={proposal.id}
                      className={proposalCardClassName(proposal, selectedProposalId === proposal.id)}
                      onClick={() => { setSelectedProposalId(proposal.id); setProposalFormMode('view') }}
                    >
                      <div className="entity-card-top">
                        <div>
                          <strong>{proposal.title}</strong>
                          <div className="proposal-chip-row">
                            <span className="type-glyph" title={proposal.proposalType}>{typeGlyph(proposal.proposalType)}</span>
                            <span className={proposalStatusClassName(proposal)}>{proposalLifecycle(proposal)}</span>
                            <span className={validationClassName(proposal.validation.status)}>{proposal.validation.status}</span>
                          </div>
                        </div>
                      </div>
                      <div className="entity-id">{proposal.id}</div>
                      <div className="entity-summary">{proposal.summary}</div>
                    </button>
                  )) : (
                    <div className="placeholder-card">No proposals matched the current filters.</div>
                  )}
                </div>
                <div className="entity-detail proposal-detail">
                  {proposalFormMode === 'create' ? (
                    <ProposalFormPage
                      mode="create"
                      isPending={createMutation.isPending || generateMutation.isPending}
                      error={proposalFormError}
                      initialType={contextualProposalType}
                      initialTitle={proposalCreateSeed?.initialTitle}
                      initialSummary={proposalCreateSeed?.initialSummary}
                      initialCorpusAnchorEntity={proposalCreateSeed?.corpusAnchorEntity}
                      contextBanner={proposalCreateSeed?.contextBanner || contextBanner}
                      corpusEntities={corpusEntities}
                      readMode={readMode}
                      onCancel={() => { setProposalFormMode('view'); setProposalCreateSeed(null) }}
                      onCreate={(type, title, summary, body, corpusAnchorEntity, visibility, tags, related) => createMutation.mutate({ type, title, summary, body, corpusAnchorEntity, visibility, tags, related })}
                      onGenerate={(type, prompt, llmMode) => generateMutation.mutate({ type, prompt, llmMode })}
                    />
                  ) : proposalFormMode === 'edit' && proposalDetail ? (
                    <ProposalFormPage
                      mode="edit"
                      proposal={proposalDetail}
                      isPending={updateMutation.isPending}
                      error={proposalFormError}
                      onCancel={() => setProposalFormMode('view')}
                      onSave={(title, summary, body, related, visibility, tags) => updateMutation.mutate({ title, summary, body, related, visibility, tags })}
                      corpusEntities={corpusEntities}
                      readMode={readMode}
                    />
                  ) : proposalDetail ? (
                    <>
                      <div className={`entity-detail-head type-card-${typeTokenClass(proposalDetail.proposalType).replace(/^type-/, '')}`}>
                        <div>
                          <h3>{proposalDetail.title}</h3>
                          <div className={typeClassName(proposalDetail.proposalType)}>{proposalDetail.proposalType}</div>
                        </div>
                        <div className="proposal-detail-head-actions">
                          <div className="proposal-chip-row">
                            <div className={proposalStatusClassName(proposalDetail)}>{proposalDetailLifecycle}</div>
                            <div className={validationClassName(proposalDetail.validation.status)}>{proposalDetail.validation.status}</div>
                          </div>
                          <div className="proposal-actions proposal-header-actions">
                            {proposalDetail.status !== ProposalStatus.PROMOTED && (
                              <button
                                className="action-btn ai-review-btn"
                                onClick={() => aiReviewMutation.mutate()}
                                disabled={aiReviewMutation.isPending}
                              >
                                {aiReviewMutation.isPending ? 'Reviewing…' : 'AI Review'}
                              </button>
                            )}
                            {proposalCanReview && (
                              <button className="action-btn" onClick={() => reviewMutation.mutate()} disabled={reviewMutation.isPending}>
                                Mark reviewed
                              </button>
                            )}
                            {proposalCanPromote && (
                              <button className="action-btn" onClick={() => promoteMutation.mutate({ force: false, overwrite: proposalOverwriteReady })} disabled={promoteMutation.isPending}>
                                Promote
                              </button>
                            )}
                            {(proposalForceReady || proposalCanForcePromote) && proposalCanEdit && (
                              <button className="action-btn" onClick={() => promoteMutation.mutate({ force: true, overwrite: proposalOverwriteReady })} disabled={promoteMutation.isPending}>
                                Force promote
                              </button>
                            )}
                            {proposalCanEdit && (
                              <label className="tracker-complete-toggle proposal-overwrite-toggle">
                                <input
                                  type="checkbox"
                                  checked={proposalOverwriteReady}
                                  onChange={(event) => setProposalOverwriteReady(event.target.checked)}
                                />
                                <span>Overwrite target</span>
                              </label>
                            )}
                            {proposalCanEdit && (
                              <button
                                className="action-btn"
                                onClick={() => { setProposalFormMode('edit'); setProposalFormError('') }}
                              >
                                Edit
                              </button>
                            )}
                            {proposalCanEdit && (
                              <button
                                className="action-btn danger-btn"
                                onClick={() => requestProposalDelete(proposalDetail)}
                                disabled={deleteMutation.isPending}
                              >
                                Delete
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="corpus-detail-meta proposal-detail-meta proposal-readiness-meta">
                        <span><strong>Status</strong>{proposalDetail.status}</span>
                        <span><strong>Review</strong>{proposalDetail.review.review_status}</span>
                        <span><strong>Promote target</strong>{proposalDetail.promoteTarget || 'n/a'}</span>
                        <span><strong>Validation</strong>{proposalDetail.validation.issues.length ? `${proposalDetail.validation.issues.length} issue(s)` : 'clean'}</span>
                      </div>
                      {aiReviewMutation.isPending && (
                        <div className="ai-review-pending">
                          <span className="ai-review-spinner" />
                          <span>Calling Sonnet — reading {Object.values(proposalDetail.related ?? {}).flat().length} related entities and checking validation failures…</span>
                        </div>
                      )}
                      {aiReviewMutation.isError && (
                        <div className="ai-review-error">
                          AI review failed: {aiReviewMutation.error instanceof Error ? aiReviewMutation.error.message : 'Unknown error'}
                        </div>
                      )}
                      {(() => {
                        try {
                        const aiReview = proposalDetail.frontmatter?.ai_review as {
                          model: string
                          reviewed_at: string
                          verdict: 'pass' | 'warn' | 'fail'
                          summary: string
                          recommendations: Array<{
                            id: string
                            severity: 'error' | 'warning' | 'suggestion'
                            description: string
                            type: 'text_patch' | 'metadata' | 'note'
                            find?: string
                            replace?: string
                            field?: string
                            applied: boolean
                          }>
                        } | undefined
                        if (!aiReview) return null
                        const verdictClass = aiReview.verdict === 'pass' ? 'ai-review-pass' : aiReview.verdict === 'fail' ? 'ai-review-fail' : 'ai-review-warn'
                        const severityIcon = (s: string) => s === 'error' ? '✖' : s === 'warning' ? '⚠' : '○'
                        const pending = aiReview.recommendations.filter(r => !r.applied)
                        const applied = aiReview.recommendations.filter(r => r.applied)
                        return (
                          <div className="ai-review-panel">
                            <div className="ai-review-head">
                              <span className={`ai-review-verdict ${verdictClass}`}>{aiReview.verdict.toUpperCase()}</span>
                              <span className="ai-review-summary">{aiReview.summary}</span>
                              <div className="ai-review-head-right">
                                {pending.length > 0 && <span className="ai-review-count">{pending.length} to apply</span>}
                                <span className="ai-review-meta">{aiReview.model} · {new Date(aiReview.reviewed_at).toLocaleDateString()}</span>
                              </div>
                            </div>
                            {aiReview.recommendations.length === 0 && (
                              <div className="ai-review-empty">No recommendations — proposal looks good.</div>
                            )}
                            {aiReview.recommendations.length > 0 && (
                              <ul className="ai-review-recs">
                                {aiReview.recommendations.map((rec, i) => (
                                  <li key={rec.id} className={`ai-review-rec ${rec.applied ? 'applied' : ''}`}>
                                    <span className={`rec-severity rec-${rec.severity}`}>{severityIcon(rec.severity)}</span>
                                    <div className="rec-body">
                                      <p className="rec-description">{rec.description}</p>
                                      {rec.type === 'text_patch' && rec.find && (
                                        <details className="rec-patch">
                                          <summary>View patch</summary>
                                          <div className="rec-patch-diff">
                                            <div className="patch-find"><span>−</span><code>{rec.find}</code></div>
                                            <div className="patch-replace"><span>+</span><code>{rec.replace ?? '(remove)'}</code></div>
                                          </div>
                                        </details>
                                      )}
                                    </div>
                                    {rec.applied ? (
                                      <span className="rec-applied-chip">Done</span>
                                    ) : (
                                      <button
                                        className="rec-apply-btn"
                                        onClick={() => applyRecMutation.mutate(i)}
                                        disabled={applyRecMutation.isPending}
                                      >
                                        {rec.type === 'note' ? 'Mark done' : 'Apply'}
                                      </button>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}
                            {applied.length > 0 && applied.length === aiReview.recommendations.length && (
                              <div className="ai-review-all-applied">All recommendations addressed — ready to mark reviewed.</div>
                            )}
                          </div>
                        )
                        } catch (e) {
                          console.error('AI review render error', e)
                          return null
                        }
                      })()}
                      <div className="content-block markdown-block proposal-body-block">
                        {renderMarkdown(proposalDetail.body || 'No proposal body loaded.')}
                      </div>
                      {proposalDetail.validation.issues.length > 0 && (
                        <div className="content-block markdown-block proposal-validation-block">
                          {renderMarkdown(`## Validation\n${proposalDetail.validation.issues.map((issue) => `- ${issue}`).join('\n')}`)}
                        </div>
                      )}
                      <details className="proposal-diagnostics">
                        <summary>Diagnostics</summary>
                        <div className="corpus-detail-meta proposal-detail-meta proposal-diagnostics-meta">
                          <span><strong>Source prompt</strong>{proposalDetail.sourcePrompt || 'n/a'}</span>
                          <span><strong>Path</strong>{proposalDetail.path}</span>
                        </div>
                        <div className="content-block markdown-block proposal-frontmatter-block">
                          <h4>Frontmatter</h4>
                          <pre><code>{JSON.stringify(proposalDetail.frontmatter || {}, null, 2)}</code></pre>
                        </div>
                      </details>
                    </>
                  ) : proposalDetailQuery.isLoading ? (
                    <div className="placeholder-card">Loading proposal detail…</div>
                  ) : (
                    <div className="placeholder-card">Select a proposal to review or promote it.</div>
                  )}
                </div>
              </div>
            </div>
          ) : activeSection === 'chapters' ? (
            <div className="panel">
              <p className="lede">{subtitle}</p>
              <div className="meta-row">
                <span className="meta-pill">{chapterListQuery.isLoading ? 'Loading chapters' : `${chapters.length} chapters`}</span>
                <span className="meta-pill">{chapterDetail?.chapterId || 'No chapter selected'}</span>
                <span className="meta-pill">{chapterDetail?.progress?.currentCheckpoint?.label || 'No checkpoint'}</span>
                <span className="meta-pill">{percentLabel(chapterDetail?.progress?.coverage?.percent)}</span>
              </div>
              {(chapterListQuery.error || chapterDetailQuery.error || chapterPlanActionError || (chapterWorkspaceMode === 'planning' && worldThreadsQuery.error)) && (
                <div className="error-card">
                  {chapterPlanActionError || errorMessage(chapterListQuery.error || chapterDetailQuery.error || worldThreadsQuery.error, 'Failed to load chapters.')}
                </div>
              )}
              <div className="chapter-workspace-switch">
                <button
                  className={chapterWorkspaceMode === 'state' ? 'chapter-tab active' : 'chapter-tab'}
                  onClick={() => setChapterWorkspaceMode('state')}
                >
                  Live State
                </button>
                <button
                  className={chapterWorkspaceMode === 'planning' ? 'chapter-tab active' : 'chapter-tab'}
                  onClick={() => setChapterWorkspaceMode('planning')}
                >
                  Composition Plan
                </button>
              </div>
              {chapterWorkspaceMode === 'planning' ? (
                <div className="chapter-planning-workspace">
                  <ChapterCompositionWorkspace
                    chapterId={selectedChapterId}
                    chapters={chapters}
                    onSelectChapter={setSelectedChapterId}
                    chapterDetail={chapterDetail}
                    chapterPlanData={chapterPlanQuery.data ?? null}
                    chapterPlanError={chapterPlanQuery.error}
                    chapterPlanLoading={chapterPlanQuery.isLoading}
                    proposals={proposals}
                    corpusEntities={mainEntities}
                    worldThreads={worldThreads}
                    notice={chapterPlanNotice}
                    error={chapterPlanActionError}
                    busy={chapterPlanSaveMutation.isPending || chapterPlanMaterializeMutation.isPending}
                    readMode={readMode}
                    onSave={async (plan) => {
                      setChapterPlanNotice('')
                      await chapterPlanSaveMutation.mutateAsync(plan)
                    }}
                    onMaterialize={async (sceneIds) => {
                      setChapterPlanNotice('')
                      await chapterPlanMaterializeMutation.mutateAsync(sceneIds)
                    }}
                  />
                </div>
              ) : (
              <div className="chapter-grid">
                <div className="chapter-list">
                  <div className="chapter-list-head">
                    <span>Chapters</span>
                    <span className="meta-pill">{chapterListQuery.isLoading ? 'Loading' : `${chapters.length}`}</span>
                  </div>
                  {chapters.length ? chapters.map((chapter) => (
                    <button
                      key={chapter.id}
                      className={`${typeCardClassName('chapter-card', 'chapter')}${selectedChapterId === chapter.id ? ' active' : ''}`}
                      onClick={() => {
                        setSelectedChapterId(chapter.id)
                        setSelectedChapterView('overview')
                      }}
                    >
                      <div className="entity-card-top">
                        <div>
                          <strong>{chapter.id.replace('chapter-', 'Chapter ')}</strong>
                          <div className="proposal-chip-row">
                            <span className="type-glyph" title="chapter">{typeGlyph('chapter')}</span>
                            <span className={chapter.current ? 'status-chip' : 'status-chip subtle'}>
                              {chapter.current ? 'current' : 'reference'}
                            </span>
                            <span className={chapter.locked ? 'status-chip subtle' : 'status-chip'}>
                              {chapter.locked ? 'locked' : 'editable'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="entity-summary">
                        {chapter.current ? 'Active campaign chapter.' : chapter.locked ? 'Locked chapter state.' : 'Available for planning and review.'}
                      </div>
                    </button>
                  )) : (
                    <div className="placeholder-card">No chapters are available.</div>
                  )}
                </div>
                <div className="entity-detail chapter-workspace-detail">
                  {chapterDetail || selectedChapterSummary ? (
                    <>
                      <div className="entity-detail-head type-card-chapter chapter-detail-head">
                        <div>
                          <h3>{chapterDetail?.chapterId || selectedChapterSummary?.id || 'Chapter workspace'}</h3>
                          <div className={typeClassName('chapter')}>chapter</div>
                        </div>
                        <div className="proposal-detail-head-actions">
                          <div className="proposal-chip-row">
                            <div className={selectedChapterSummary?.current ? 'status-chip' : 'status-chip subtle'}>
                              {selectedChapterSummary?.current ? 'Current' : 'Reference'}
                            </div>
                            <div className={selectedChapterSummary?.locked ? 'status-chip subtle' : 'status-chip'}>
                              {selectedChapterSummary?.locked ? 'Locked' : 'Editable'}
                            </div>
                          </div>
                          <div className={chapterCheckpoint ? 'status-chip' : 'status-chip subtle'}>
                            {chapterCheckpoint?.label || 'No checkpoint'}
                          </div>
                        </div>
                      </div>
                      <div className="corpus-detail-meta chapter-detail-meta">
                        <span><strong>Mode</strong>{chapterWorkspaceMode === 'planning' ? 'Composition plan' : 'Live state'}</span>
                        <span><strong>Chapter</strong>{chapterDetail?.chapterId || selectedChapterSummary?.id || 'n/a'}</span>
                        <span><strong>Coverage</strong>{percentLabel(chapterDetail?.progress?.coverage?.percent)}</span>
                        <span><strong>Checkpoint</strong>{chapterCheckpoint?.label || 'none'}</span>
                      </div>
                      <div className="chapter-tab-row">
                            {chapterViews.map((view) => (
                              <button
                                key={view.id}
                                className={selectedChapterView === view.id ? 'chapter-tab active' : 'chapter-tab'}
                                onClick={() => setSelectedChapterView(view.id)}
                              >
                                {view.label}
                              </button>
                            ))}
                      </div>
                      {selectedChapterView === 'facts' ? (
                        <div className="chapter-lane">
                          {chapterFacts.length ? chapterFacts.map((fact: ChapterFact) => (
                            <div key={fact.id} className="chapter-drill-card type-card-fact">
                              <div className="chapter-drill-head">
                                <strong>{renderInlineMarkdown((fact as { label?: string; desc?: string }).label || (fact as { label?: string; desc?: string }).desc || fact.id)}</strong>
                                <span className={fact.revealed ? 'status-chip' : 'status-chip subtle'}>
                                  {fact.revealed ? 'Revealed' : 'Hidden'}
                                </span>
                              </div>
                              <div className="chapter-drill-meta">{fact.knowledgeStatus || 'unknown'}</div>
                              {fact.id !== ((fact as { label?: string; desc?: string }).label || (fact as { label?: string; desc?: string }).desc || fact.id) ? (
                                <div className="chapter-drill-meta">{fact.id}</div>
                              ) : null}
                            </div>
                          )) : <div className="placeholder-card">No facts are defined for this chapter.</div>}
                        </div>
                          ) : selectedChapterView === 'handouts' ? (
                        <div className="chapter-lane">
                          {chapterHandouts.length ? chapterHandouts.map((handout: ChapterHandout) => (
                            <div key={handout.id} className="chapter-drill-card type-card-handout">
                              <div className="chapter-drill-head">
                                <strong>{handout.label || handout.id}</strong>
                                <span className={handout.posted ? 'status-chip' : 'status-chip subtle'}>
                                  {handout.posted ? 'Posted' : 'Unposted'}
                                </span>
                              </div>
                              <div className="chapter-drill-meta">{handout.desc || handout.source || 'No description available.'}</div>
                              {handout.artifactRef ? <div className="chapter-drill-meta">Linked: {handout.artifactRef}</div> : null}
                            </div>
                          )) : <div className="placeholder-card">No handouts are defined for this chapter.</div>}
                        </div>
                          ) : selectedChapterView === 'beats' ? (
                        <div className="chapter-lane">
                          {chapterBeats.length ? chapterBeats.map((beat: ChapterBeat) => (
                            <div key={beat.id} className="chapter-drill-card type-card-beat">
                              <div className="chapter-drill-head">
                                <strong>{renderInlineMarkdown(beat.label || beat.id)}</strong>
                                <span className={beat.completed ? 'status-chip' : 'status-chip subtle'}>
                                  {beat.completed ? 'Complete' : 'Pending'}
                                </span>
                              </div>
                              <div className="chapter-drill-meta">{renderInlineMarkdown(beat.desc || 'No description available.')}</div>
                              {beat.prose && <div className="chapter-drill-body">{renderMarkdown(beat.prose)}</div>}
                            </div>
                          )) : <div className="placeholder-card">No beats are defined for this chapter.</div>}
                        </div>
                          ) : selectedChapterView === 'scenes' ? (
                        <div className="chapter-lane">
                          {chapterScenes.length ? chapterScenes.map((scene: ChapterScene) => (
                            <div key={scene.id} className={typeCardClassName('chapter-scene-card', scene.kind || 'scene')}>
                              <div className="chapter-scene-meta">{scene.kind || 'scene'} · {scene.id}</div>
                              <strong>{scene.label || scene.title || scene.id}</strong>
                              <div>{scene.summary || 'No summary available.'}</div>
                              <div className="chapter-scene-actions">
                                {scene.kind === 'thread' ? 'Thread scene' : scene.kind === 'support' ? 'Support scene' : 'Core scene'}
                              </div>
                            </div>
                          )) : <div className="placeholder-card">No scenes are defined for this chapter.</div>}
                        </div>
                          ) : (
                        <>
                          <div className="corpus-detail-meta chapter-detail-meta">
                            <span><strong>Facts</strong>{chapterFacts.length}</span>
                            <span><strong>Handouts</strong>{chapterHandouts.length}</span>
                            <span><strong>Beats</strong>{chapterBeats.length}</span>
                            <span><strong>Scenes</strong>{chapterScenes.length}</span>
                          </div>
                          <div className="chapter-progress">
                            <div className="chapter-progress-head">
                              <span>Coverage</span>
                              <strong>{percentLabel(chapterDetail?.progress?.coverage?.percent)}</strong>
                            </div>
                            <div className="chapter-progress-bar">
                              <div className="chapter-progress-fill" style={{ width: percentLabel(chapterDetail?.progress?.coverage?.percent) }} />
                            </div>
                            <div className="chapter-progress-grid">
                              <div className="chapter-progress-item">
                                <span>Facts</span>
                                <strong>{chapterDetail?.progress?.coverage?.facts?.completed || 0}/{chapterDetail?.progress?.coverage?.facts?.total || 0}</strong>
                              </div>
                              <div className="chapter-progress-item">
                                <span>Handouts</span>
                                <strong>{chapterDetail?.progress?.coverage?.handouts?.completed || 0}/{chapterDetail?.progress?.coverage?.handouts?.total || 0}</strong>
                              </div>
                              <div className="chapter-progress-item">
                                <span>Beats</span>
                                <strong>{chapterDetail?.progress?.coverage?.beats?.completed || 0}/{chapterDetail?.progress?.coverage?.beats?.total || 0}</strong>
                              </div>
                              <div className="chapter-progress-item">
                                <span>Checkpoint</span>
                                <strong>{chapterDetail?.progress?.currentCheckpoint?.index ?? 0}</strong>
                              </div>
                            </div>
                          </div>
                          <div className="content-block markdown-block">
                            <h4>Checkpoint recap</h4>
                            {(chapterCheckpoint?.recap || []).length ? (
                              <ul>
                                {(chapterCheckpoint?.recap || []).map((line, index) => (
                                  <li key={index}>{line}</li>
                                ))}
                              </ul>
                            ) : (
                              <p>No checkpoint recap is available.</p>
                            )}
                          </div>
                          <div className="content-block markdown-block">
                            <h4>Scene index</h4>
                            <div className="chapter-scene-grid">
                              {chapterScenes.map((scene: ChapterScene) => (
                                <div key={scene.id} className={typeCardClassName('chapter-scene-card', scene.kind || 'scene')}>
                                  <div className="chapter-scene-meta">{scene.kind || 'scene'} · {scene.id}</div>
                                  <strong>{scene.label || scene.title || scene.id}</strong>
                                  <div>{scene.summary || 'No summary available.'}</div>
                                  {scene.checkpoint && (
                                    <div className="tracker-chip-row">
                                      <span className="status-chip">Checkpoint</span>
                                      <span className="status-chip subtle">{scene.checkpoint.label || scene.label || 'Session break'}</span>
                                    </div>
                                  )}
                                  <div className="chapter-scene-actions">
                                    {scene.kind === 'thread' ? 'Thread scene' : scene.kind === 'support' ? 'Support scene' : 'Core scene'}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </>
                  ) : chapterDetailQuery.isLoading ? (
                    <div className="placeholder-card">Loading chapter detail…</div>
                  ) : (
                    <div className="placeholder-card">Select a chapter to inspect its state bundle.</div>
                  )}
                </div>
              </div>
              )}
            </div>
          ) : activeSection === 'tracker' ? (
            <div className="panel">
              <p className="lede">{subtitle}</p>
              {readMode === 'planning' && (
                <div className="placeholder-card">Tracker always operates on live state. The global mode toggle does not expose planning content here.</div>
              )}
              {(campaignQuery.error || chapterListQuery.error || chapterDetailQuery.error || worldThreadsQuery.error || trackerActionError) && (
                <div className="error-card">
                  {trackerActionError || errorMessage(campaignQuery.error || chapterListQuery.error || chapterDetailQuery.error || worldThreadsQuery.error, 'Failed to load tracker data.')}
                </div>
              )}
              <div className="tracker-shell">
                <div className="tracker-session-box">
                  <div className="tracker-session-head">
                    <div>
                      <div className="workspace-kicker">Live tracker</div>
                      <h3>{chapterDetail?.chapterId || selectedChapterSummary?.id || 'Chapter workspace'}</h3>
                      <div className={typeClassName('chapter')}>chapter</div>
                    </div>
                    <div className="tracker-session-meta">
                      <span className="status-chip">{percentLabel(trackerCoveragePercent)}</span>
                      <span className={selectedChapterSummary?.current ? 'status-chip' : 'status-chip subtle'}>
                        {selectedChapterSummary?.current ? 'Current chapter' : 'Reference chapter'}
                      </span>
                      <span className={selectedChapterSummary?.locked ? 'status-chip subtle' : 'status-chip'}>
                        {selectedChapterSummary?.locked ? 'Locked' : 'Editable'}
                      </span>
                      <button className="chapter-mini-btn" disabled={!chapterDetail} onClick={exportTrackerState}>
                        Export JSON
                      </button>
                    </div>
                  </div>
                  <div className="tracker-session-grid">
                    <div><span>Chapter</span><strong>{campaignQuery.data?.currentChapter ?? 'n/a'}</strong></div>
                    <div className="tracker-session-edit">
                      <span>Session</span>
                      <div className="tracker-session-edit-row">
                        <input
                          className="tracker-session-input"
                          inputMode="numeric"
                          value={trackerSessionDraft}
                          onChange={(event) => setTrackerSessionDraft(event.target.value)}
                          placeholder="n/a"
                        />
                        <button className="chapter-mini-btn" disabled={trackerBusyKey !== ''} onClick={saveTrackerSession}>
                          Save
                        </button>
                      </div>
                    </div>
                    <div><span>Checkpoint</span><strong>{chapterCheckpoint?.label || 'n/a'}</strong></div>
                    <div><span>Clock</span><strong>{campaignQuery.data?.clock ? `${campaignQuery.data.clock.value}/${campaignQuery.data.clock.max ?? 16}` : 'n/a'}</strong></div>
                    <div><span>Open threads</span><strong>{trackerOpenThreads.length}</strong></div>
                    <div><span>Coverage</span><strong>{percentLabel(trackerCoveragePercent)}</strong></div>
                    <div className="tracker-session-seal-cell">
                      <span>Scenes complete</span>
                      <strong>{chapterPlayedLabel}</strong>
                      <div className="tracker-session-seal-actions">
                        <button
                          className="chapter-mini-btn"
                          disabled={trackerBusyKey !== '' || !chapterScenesComplete || chapterScenesSealed}
                          onClick={sealTrackerScenes}
                        >
                          {chapterScenesSealed ? 'Sealed' : 'Seal'}
                        </button>
                        <button
                          className="chapter-mini-btn"
                          disabled={!chapterScenesSealed}
                          onClick={openStateReview}
                        >
                          State
                        </button>
                      </div>
                    </div>
                  </div>
                  {chapterDetail?.progress?.currentCheckpoint?.recap?.length ? (
                    <div className="tracker-recap">
                      {chapterDetail.progress.currentCheckpoint.recap.map((line, index) => (
                        <div key={index} className="tracker-recap-item">{line}</div>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="tracker-control-bar">
                  <label className="tracker-select-field">
                    <span>Tracker chapter</span>
                    <select value={trackerChapterId} onChange={(event) => setSelectedChapterId(event.target.value)}>
                      {chapters.map((chapter) => (
                        <option key={chapter.id} value={chapter.id}>
                          {chapter.id.replace('chapter-', 'Chapter ')}
                          {chapter.current ? ' · current' : chapter.locked ? ' · locked' : ''}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="tracker-status-group">
                    <span className={selectedChapterSummary?.current ? 'status-chip' : 'status-chip subtle'}>
                      {selectedChapterSummary?.current ? 'Current chapter' : 'Not current'}
                    </span>
                    <span className={selectedChapterSummary?.locked ? 'status-chip subtle' : 'status-chip'}>
                      {selectedChapterSummary?.locked ? 'Session locked' : 'Session unlocked'}
                    </span>
                    <span className={chapterScenesComplete ? 'status-chip' : 'status-chip subtle'}>
                      Complete {chapterPlayedLabel}
                    </span>
                    <span className={sessionReadyForCorpus ? 'status-chip' : 'status-chip subtle'}>
                      {sessionReadyForCorpus ? 'Ready for corpus' : 'Not ready for corpus'}
                    </span>
                  </div>
                  <div className="chapter-action-row">
                    <button
                      className="chapter-mini-btn"
                      disabled={trackerBusyKey !== '' || !trackerChapterId}
                      onClick={() => void runTrackerAction(`chapter-${trackerChapterId}`, () => setCurrentChapter(trackerChapterId, false, trackerMode))}
                    >
                      Switch current
                    </button>
                    <button
                      className="chapter-mini-btn"
                      disabled={trackerBusyKey !== '' || !trackerChapterId}
                      onClick={() => void runTrackerAction(`lock-${trackerChapterId}`, () => setChapterLock(trackerChapterId, !selectedChapterSummary?.locked, trackerMode))}
                    >
                      {selectedChapterSummary?.locked ? 'Unlock chapter' : 'Lock chapter'}
                    </button>
                  </div>
                </div>

                <div className="chapter-tab-row tracker-tab-row">
                  <button className={trackerView === 'scene' ? 'chapter-tab active' : 'chapter-tab'} onClick={() => setTrackerView('scene')}>Scene</button>
                  <button className={trackerView === 'threads' ? 'chapter-tab active' : 'chapter-tab'} onClick={() => setTrackerView('threads')}>Threads</button>
                </div>

                {trackerView === 'scene' ? (
                  <div className="tracker-scene-layout">
                    <div className="tracker-scene-rail">
                      <div className="tracker-scene-pager">
                        <button className="chapter-mini-btn" disabled={trackerSceneIndexBounded === 0} onClick={() => stepTrackerScene(-1)}>Prev</button>
                        <div className="tracker-scene-pager-meta">
                          <span className="status-chip">{trackerSceneCount ? `${trackerSceneIndexBounded + 1}/${trackerSceneCount}` : '0/0'}</span>
                          <span className="status-chip subtle">{currentTrackerScene?.kind || 'scene'}</span>
                          <span className={currentTrackerSceneCompleted ? 'status-chip' : 'status-chip subtle'}>
                            {currentTrackerSceneCompleted ? 'Complete' : 'Open'}
                          </span>
                        </div>
                        <button className="chapter-mini-btn" disabled={trackerSceneIndexBounded >= trackerSceneCount - 1} onClick={() => stepTrackerScene(1)}>Next</button>
                      </div>

                      <div className="tracker-card tracker-scene-main">
                        {currentTrackerScene ? (
                          <>
                            <div className="tracker-card-head">
                              <h4>Current scene</h4>
                              <label className="tracker-complete-toggle">
                                <input
                                  type="checkbox"
                                  checked={currentTrackerSceneCompleted}
                                  disabled={trackerBusyKey !== '' || currentTrackerSceneSealed}
                                  onChange={(event) => toggleTrackerViewCompletion(event.target.checked)}
                                />
                                <span>{currentTrackerSceneCompleted ? 'Completed' : 'Mark complete'}</span>
                              </label>
                            </div>
                            <div className="entity-detail-head">
                              <div>
                                <div className="workspace-kicker">{currentTrackerScene.kind || 'scene'} · {currentTrackerScene.id}</div>
                                <h3>{currentTrackerScene.label || currentTrackerScene.title || currentTrackerScene.id}</h3>
                                <div className={typeClassName('scene')}>scene</div>
                                <div className="tracker-chip-row">
                                  {currentTrackerScene.materializationLocked ? (
                                    <span className="status-chip">Played lock</span>
                                  ) : null}
                                  {currentTrackerScene.checkpoint ? (
                                    <span className="status-chip">Checkpoint</span>
                                  ) : (
                                    <span className="status-chip subtle">No checkpoint</span>
                                  )}
                                </div>
                              </div>
                              <div className="status-chip">{currentTrackerScene.order ?? trackerSceneIndexBounded + 1}</div>
                            </div>
                            <div className="tracker-scene-artifact">
                              <div className="tracker-scene-block">
                                <strong>Summary</strong>
                                <div className="tracker-scene-markdown">
                                  {renderMarkdown(currentTrackerScene.summary || 'No summary available.')}
                                </div>
                              </div>
                              {currentTrackerSceneBody ? (
                                <div className="tracker-scene-block">
                                  <strong>Scene body</strong>
                                  <div className="tracker-scene-notes">
                                    {renderMarkdown(currentTrackerSceneBody)}
                                  </div>
                                </div>
                              ) : null}
                              <div className="tracker-scene-block">
                                <strong>Table artefacts</strong>
                                <div className="chapter-action-row">
                                  <button
                                    className="chapter-mini-btn"
                                    disabled={trackerBusyKey !== '' || !activeTrackerChapterId}
                                    onClick={() => suggestTrackerArtifacts()}
                                  >
                                    Suggest artefacts
                                  </button>
                                  <span className="status-chip subtle">
                                    {chapterArtifactSuggestions ? `v${chapterArtifactSuggestions.version}` : 'none generated'}
                                  </span>
                                </div>
                              {currentArtifactUnit?.suggestions?.length ? (
                                <div className="tracker-list">
                                    {currentArtifactUnit.suggestions.map((suggestion, index) => (
                                      <div key={`${currentArtifactUnit.id}-${index}`} className="tracker-list-item">
                                        <div className="tracker-check-main">
                                          <strong>{suggestion.label}</strong>
                                          <span className={`status-chip status-chip-${suggestion.priority}`}>{suggestion.kind}</span>
                                        </div>
                                        <div className="tracker-scene-ref"><strong>Use</strong><span>{suggestion.tableUse}</span></div>
                                        <div className="tracker-scene-ref"><strong>Why</strong><span>{suggestion.reason}</span></div>
                                        <div className="tracker-scene-ref"><strong>Prompt</strong><span>{suggestion.prompt}</span></div>
                                        {suggestion.negativePrompt ? <div className="tracker-scene-ref"><strong>Not</strong><span>{suggestion.negativePrompt}</span></div> : null}
                                      </div>
                                    ))}
                                  </div>
                              ) : (
                                <p className="tracker-scene-note">No artefact suggestion cached for this scene yet.</p>
                              )}
                            </div>
                              <div className="tracker-scene-refs">
                                {currentSceneNpcs.length ? <div className="tracker-scene-ref"><strong>NPCs</strong><span>{currentSceneNpcs.join(', ')}</span></div> : null}
                                {currentSceneAdversaries.length ? <div className="tracker-scene-ref"><strong>Adversaries</strong><span>{currentSceneAdversaries.join(', ')}</span></div> : null}
                                {Array.isArray(currentTrackerScene.places) && currentTrackerScene.places.length ? <div className="tracker-scene-ref"><strong>Places</strong><span>{currentTrackerScene.places.join(', ')}</span></div> : null}
                                {Array.isArray(currentTrackerScene.items) && currentTrackerScene.items.length ? <div className="tracker-scene-ref"><strong>Items</strong><span>{currentTrackerScene.items.join(', ')}</span></div> : null}
                                {Array.isArray(currentTrackerScene.clueRefs) && currentTrackerScene.clueRefs.length ? <div className="tracker-scene-ref"><strong>Clue refs</strong><span>{currentTrackerScene.clueRefs.join(', ')}</span></div> : null}
                                {Array.isArray(currentTrackerScene.handoutRefs) && currentTrackerScene.handoutRefs.length ? <div className="tracker-scene-ref"><strong>Handout refs</strong><span>{currentTrackerScene.handoutRefs.join(', ')}</span></div> : null}
                                {Array.isArray(currentTrackerScene.factionRefs) && currentTrackerScene.factionRefs.length ? <div className="tracker-scene-ref"><strong>Faction refs</strong><span>{currentTrackerScene.factionRefs.join(', ')}</span></div> : null}
                              </div>
                            </div>
                          </>
                        ) : (
                          <div className="placeholder-card">Select a chapter to inspect its scene track.</div>
                        )}
                      </div>

                      <div className="tracker-scene-strip">
                        {trackerScenes.map((scene, index) => (
                          <button
                            key={scene.id}
                            className={index === trackerSceneIndexBounded ? 'tracker-scene-dot active' : 'tracker-scene-dot'}
                            onClick={() => setTrackerSceneIndex(index)}
                          >
                            {index + 1}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="tracker-scene-sidebar">
                      <div className="tracker-card">
                        <div className="tracker-card-head">
                          <h4>Checkpoints</h4>
                          <span className="status-chip subtle">{trackerCheckpoints.length}</span>
                        </div>
                        <div className="tracker-chip-row">
                          {trackerCheckpoints.map((checkpoint) => (
                            <button
                              key={checkpoint.id || checkpoint.index}
                              className={chapterDetail?.progress?.currentCheckpoint?.index === checkpoint.index ? 'action-btn active' : 'action-btn'}
                              disabled={trackerBusyKey !== ''}
                              onClick={() => void runTrackerAction(`checkpoint-${checkpoint.index}`, () => setCheckpoint(activeTrackerChapterId, checkpoint.index ?? 0, trackerMode))}
                            >
                              {checkpoint.label || `Checkpoint ${checkpoint.index ?? 0}`}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="tracker-card tracker-subscene-focus">
                        <div className="tracker-card-head">
                          <h4>Subscene focus</h4>
                          <span className="status-chip subtle">{trackerSubsceneEntries.length} sub / {trackerSubsceneEntries.filter((entry) => entry.completed).length} done</span>
                        </div>
                        <div className="tracker-chip-row tracker-subscene-tabs">
                          <button
                            type="button"
                            className={selectedTrackerSubsceneKey === 'scene' ? 'action-btn active' : 'action-btn'}
                            onClick={() => setSelectedTrackerSubsceneKey('scene')}
                          >
                            Scene
                          </button>
                          {trackerSubsceneEntries.map((entry) => (
                            <button
                              key={entry.key}
                              type="button"
                              className={selectedTrackerSubsceneKey === entry.key ? 'action-btn active' : 'action-btn'}
                              onClick={() => setSelectedTrackerSubsceneKey(entry.key)}
                            >
                              {entry.label}
                              <span className={entry.completed ? 'status-chip' : 'status-chip subtle'}>{entry.completed ? '✓' : entry.kind === 'encounter' ? 'enc' : 'open'}</span>
                            </button>
                          ))}
                        </div>

                        {activeTrackerSubsceneEntry ? (
                          <div className="tracker-scene-block tracker-subscene-detail">
                            <div className="tracker-card-head">
                              <h5>{activeTrackerSubsceneEntry.label}</h5>
                              <label className="tracker-complete-toggle">
                                <input
                                  type="checkbox"
                                  checked={activeTrackerSubsceneEntry.completed}
                                  disabled={trackerBusyKey !== '' || currentTrackerSceneSealed}
                                  onChange={(event) => toggleTrackerViewCompletion(event.target.checked, activeTrackerSubsceneEntry.kind === 'encounter' ? { encounterId: activeTrackerSubsceneEntry.key } : { subsceneId: activeTrackerSubsceneEntry.key })}
                                />
                                <span>{activeTrackerSubsceneEntry.completed ? 'Completed' : 'Mark complete'}</span>
                              </label>
                            </div>
                            {activeTrackerSubsceneEntry.purpose ? <div className="tracker-scene-ref"><strong>Purpose</strong><span>{renderInlineMarkdown(activeTrackerSubsceneEntry.purpose)}</span></div> : null}
                            {activeTrackerSubsceneEntry.location ? <div className="tracker-scene-ref"><strong>Location</strong><span>{renderInlineMarkdown(activeTrackerSubsceneEntry.location)}</span></div> : null}
                            {activeTrackerSubsceneEntry.pressure ? <div className="tracker-scene-ref"><strong>Pressure</strong><span>{renderInlineMarkdown(activeTrackerSubsceneEntry.pressure)}</span></div> : null}
                            {activeTrackerSubsceneEntry.choices.length ? (
                              <div className="tracker-scene-ref">
                                <strong>Choices</strong>
                                <ul className="tracker-scene-ref-list">
                                  {activeTrackerSubsceneEntry.choices.map((choice, index) => (
                                    <li key={`choice-${index}`}>{renderInlineMarkdown(choice)}</li>
                                  ))}
                                </ul>
                              </div>
                            ) : null}
                            {activeTrackerSubsceneEntry.failure ? <div className="tracker-scene-ref"><strong>Failure</strong><span>{renderInlineMarkdown(activeTrackerSubsceneEntry.failure)}</span></div> : null}
                            {activeTrackerSubsceneEntry.exitState ? <div className="tracker-scene-ref"><strong>Exit state</strong><span>{renderInlineMarkdown(activeTrackerSubsceneEntry.exitState)}</span></div> : null}
                          </div>
                        ) : (
                          <div className="placeholder-card">Scene-direct items not scoped to a subscene or encounter.</div>
                        )}
                      </div>

                      <div className="tracker-card type-card-beat">
                        <div className="tracker-card-head">
                          <h4>Beats</h4>
                          <span className="status-chip subtle">{activeTrackerBeats.length}</span>
                        </div>
                        {activeTrackerBeats.length ? (
                          <div className="tracker-list">
                            {activeTrackerBeats.map((beat) => {
                              const beatLabel = beat.label || beat.id
                              const beatProse = (beat as { prose?: string }).prose
                              const beatSourceRef = (beat as { sourceRef?: string | null }).sourceRef
                              const beatExpanded = expandedTrackerBeatIds.includes(beat.id)
                              return (
                                <div key={beat.id} className={`tracker-list-item tracker-list-item-stack tracker-check-item${beatExpanded ? ' expanded' : ''}`}>
                                  <div className="tracker-check-row">
                                    <label className="tracker-check-main">
                                      <input
                                        type="checkbox"
                                        checked={!!beat.completed}
                                        disabled={trackerBusyKey !== '' || currentTrackerSceneSealed}
                                        onChange={(event) => void runTrackerAction(`beat-${beat.id}`, () => (event.target.checked ? markBeat(activeTrackerChapterId, beat.id, trackerMode) : unmarkBeat(activeTrackerChapterId, beat.id, trackerMode)))}
                                      />
                                      <span>{renderInlineMarkdown(beatLabel)}</span>
                                    </label>
                                    {beatProse || beatSourceRef ? (
                                      <button
                                        type="button"
                                        className="entity-disclosure-btn"
                                        onClick={() => toggleTrackerBeatExpanded(beat.id)}
                                        aria-expanded={beatExpanded}
                                        aria-label={`${beatExpanded ? 'Collapse' : 'Expand'} beat`}
                                      >
                                        <span aria-hidden="true">›</span>
                                      </button>
                                    ) : null}
                                  </div>
                                  {beatExpanded ? (
                                    <div className="tracker-item-body">
                                      {beatProse ? renderMarkdown(beatProse) : null}
                                      {beatSourceRef ? (
                                        <button type="button" className="chapter-mini-btn" onClick={() => openTrackerReference(beatSourceRef)}>View full text</button>
                                      ) : null}
                                    </div>
                                  ) : null}
                                  <div className={beat.completed ? 'status-chip' : 'status-chip subtle'}>{beat.completed ? 'Played' : 'Pending'}</div>
                                </div>
                              )
                            })}
                          </div>
                        ) : <div className="placeholder-card">No beats in this focus.</div>}
                      </div>

                      <div className="tracker-card">
                        <div className="tracker-card-head">
                          <h4>Clues</h4>
                          <span className="status-chip subtle">{activeTrackerClues.length}</span>
                        </div>
                        {activeTrackerClues.length ? (
                          <div className="tracker-list">
                            {activeTrackerClues.map((clue, index) => (
                              <div key={`${activeTrackerSubsceneEntry?.key || 'scene'}-clue-${index}`} className="tracker-list-item">
                                {renderInlineMarkdown(clue)}
                              </div>
                            ))}
                          </div>
                        ) : <div className="placeholder-card">No clues recorded for this focus.</div>}
                      </div>

                      <div className="tracker-card type-card-fact">
                        <div className="tracker-card-head">
                          <h4>Facts</h4>
                          <span className="status-chip subtle">{activeTrackerFacts.length}</span>
                        </div>
                        {activeTrackerFacts.length ? (
                          <div className="tracker-list">
                            {activeTrackerFacts.map((fact) => {
                              const factLabel = (fact as { label?: string; desc?: string }).label || (fact as { label?: string; desc?: string }).desc || fact.id
                              const factDesc = (fact as { desc?: string }).desc
                              const factSourceRef = (fact as { sourceRef?: string | null }).sourceRef
                              const factExpanded = expandedTrackerFactIds.includes(fact.id)
                              return (
                                <div key={fact.id} className={`tracker-list-item tracker-list-item-stack tracker-check-item${factExpanded ? ' expanded' : ''}`}>
                                  <div className="tracker-check-row">
                                    <label className="tracker-check-main">
                                      <input
                                        type="checkbox"
                                        checked={!!fact.revealed}
                                        disabled={trackerBusyKey !== '' || currentTrackerSceneSealed}
                                        onChange={(event) => void runTrackerAction(`fact-${fact.id}`, () => (event.target.checked ? revealFact(activeTrackerChapterId, fact.id, trackerMode) : hideFact(activeTrackerChapterId, fact.id, trackerMode)))}
                                      />
                                      <span>{renderInlineMarkdown(factLabel)}</span>
                                    </label>
                                    {(factDesc && factDesc !== factLabel) || factSourceRef ? (
                                      <button
                                        type="button"
                                        className="entity-disclosure-btn"
                                        onClick={() => toggleTrackerFactExpanded(fact.id)}
                                        aria-expanded={factExpanded}
                                        aria-label={`${factExpanded ? 'Collapse' : 'Expand'} fact`}
                                      >
                                        <span aria-hidden="true">›</span>
                                      </button>
                                    ) : null}
                                  </div>
                                  {factExpanded ? (
                                    <div className="tracker-item-body">
                                      {factDesc && factDesc !== factLabel ? renderInlineMarkdown(factDesc) : null}
                                      {factSourceRef ? (
                                        <button type="button" className="chapter-mini-btn" onClick={() => openTrackerReference(factSourceRef)}>View full text</button>
                                      ) : null}
                                    </div>
                                  ) : null}
                                  <div className={fact.revealed ? 'status-chip' : 'status-chip subtle'}>{fact.revealed ? 'Revealed' : 'Hidden'}</div>
                                </div>
                              )
                            })}
                          </div>
                        ) : <div className="placeholder-card">No facts in this scene.</div>}
                      </div>

                      <div className="tracker-card type-card-handout">
                        <div className="tracker-card-head">
                          <h4>Handouts</h4>
                          <span className="status-chip subtle">{activeTrackerHandouts.length}</span>
                        </div>
                        {activeTrackerHandouts.length ? (
                          <div className="tracker-list">
                            {activeTrackerHandouts.map((handout) => (
                              <div key={handout.id} className="tracker-list-item tracker-check-item">
                                <label className="tracker-check-main">
                                  <input
                                    type="checkbox"
                                    checked={!!handout.posted}
                                    disabled={trackerBusyKey !== '' || currentTrackerSceneSealed}
                                    onChange={(event) => void runTrackerAction(`handout-${handout.id}`, () => (event.target.checked ? postHandout(activeTrackerChapterId, handout.id, trackerMode) : unpostHandout(activeTrackerChapterId, handout.id, trackerMode)))}
                                  />
                                  <span>{handout.label || handout.id}</span>
                                </label>
                                <div className="tracker-list-item-meta">
                                  <div className={handout.posted ? 'status-chip' : 'status-chip subtle'}>{handout.posted ? 'Posted' : 'Unposted'}</div>
                                  {handout.artifactRef ? (
                                    <div className="tracker-scene-ref"><strong>Linked</strong><span>{handout.artifactRef}</span></div>
                                  ) : null}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : <div className="placeholder-card">No handouts in this scene.</div>}
                      </div>

                      <div className="tracker-card">
                        <div className="tracker-card-head">
                          <h4>NPCs and adversaries</h4>
                          <span className="status-chip subtle">{currentSceneNpcs.length + currentSceneAdversaries.length}</span>
                        </div>
                        <div className="tracker-chip-row tracker-reference-row">
                          {currentSceneNpcs.map((npc) => {
                            const entity = corpusById[npc]
                            const title = entity?.title || npc.split('/').pop() || npc
                            return (
                              <button
                                key={npc}
                                type="button"
                                className="tracker-reference-pill tracker-reference-pill--npc"
                                title={`Open ${title}`}
                                onClick={() => openTrackerReference(npc)}
                              >
                                <span className="tracker-reference-pill-title">{title}</span>
                                <span className="tracker-reference-pill-id">{npc}</span>
                              </button>
                            )
                          })}
                          {currentSceneAdversaries.map((adversary) => {
                            const proposal = proposalById[adversary]
                            const title = proposal?.title || adversary.split('/').pop() || adversary
                            return (
                              <button
                                key={adversary}
                                type="button"
                                className="tracker-reference-pill tracker-reference-pill--adversary"
                                title={`Open ${title}`}
                                onClick={() => openTrackerReference(adversary)}
                              >
                                <span className="tracker-reference-pill-title">{title}</span>
                                <span className="tracker-reference-pill-id">{adversary}</span>
                              </button>
                            )
                          })}
                          {!currentSceneNpcs.length && !currentSceneAdversaries.length ? <div className="placeholder-card">No NPCs or adversaries scoped to this scene.</div> : null}
                        </div>
                      </div>

                      <div className="tracker-card">
                        <div className="tracker-card-head">
                          <h4>Reference inspector</h4>
                          <span className="status-chip subtle">{trackerReference ? trackerReference.kind : 'none'}</span>
                        </div>
                        {trackerReference ? (
                          trackerReference.kind === 'proposal' ? (
                            proposalDetailQuery.data?.proposal ? (
                              <>
                                <div className="tracker-reference-meta">
                                  <strong>{proposalDetailQuery.data.proposal.title}</strong>
                                  <span>{proposalDetailQuery.data.proposal.id}</span>
                                </div>
                                <div className="tracker-reference-actions">
                                  <button className="chapter-mini-btn" type="button" onClick={() => { setSelectedProposalId(trackerReference.id); navigate('/proposals') }}>Open proposal</button>
                                  <button className="chapter-mini-btn" type="button" onClick={() => setTrackerReference(null)}>Clear</button>
                                </div>
                                <div className="content-block markdown-block tracker-reference-block">
                                  {renderMarkdown(proposalDetailQuery.data.proposal.body || proposalDetailQuery.data.proposal.summary || 'No proposal body loaded.')}
                                </div>
                              </>
                            ) : (
                              <div className="placeholder-card">Loading proposal detail…</div>
                            )
                          ) : corpusDetailQuery.data?.entity ? (
                            <>
                              <div className="tracker-reference-meta">
                                <strong>{corpusDetailQuery.data.entity.title}</strong>
                                <span>{corpusDetailQuery.data.entity.id}</span>
                              </div>
                              <div className="tracker-reference-actions">
                                <button className="chapter-mini-btn" type="button" onClick={() => { setSelectedCorpusId(trackerReference.id); navigate('/corpus') }}>Open corpus entry</button>
                                <button className="chapter-mini-btn" type="button" onClick={() => setTrackerReference(null)}>Clear</button>
                              </div>
                              <div className="content-block markdown-block tracker-reference-block">
                                {renderMarkdown(corpusDetailQuery.data.entity.content || corpusDetailQuery.data.entity.summary || 'No entity content loaded.')}
                              </div>
                            </>
                          ) : (
                            <div className="placeholder-card">Loading corpus detail…</div>
                          )
                        ) : (
                          <div className="placeholder-card">Click an NPC or adversary pill to inspect its record.</div>
                        )}
                      </div>

                      <div className="tracker-card">
                        <div className="tracker-card-head">
                          <h4>Chapter state</h4>
                          <span className="status-chip">{trackerOpenThreads.length} open threads</span>
                        </div>
                        <div className="tracker-session-grid compact">
                          <div><span>Current chapter</span><strong>{chapterDetail?.chapterId || 'n/a'}</strong></div>
                          <div><span>Checkpoint</span><strong>{chapterCheckpoint?.label || 'n/a'}</strong></div>
                          <div><span>Scene</span><strong>{trackerSceneCount ? trackerSceneIndexBounded + 1 : 0}</strong></div>
                          <div><span>Facts</span><strong>{currentSceneFacts.length}</strong></div>
                          <div><span>Handouts</span><strong>{currentSceneHandouts.length}</strong></div>
                          <div><span>Beats</span><strong>{currentSceneBeats.length}</strong></div>
                        </div>
                        <div className="proposal-actions tracker-clock-actions">
                          <button
                            className="action-btn"
                            disabled={trackerBusyKey !== '' || !campaignQuery.data?.clock}
                            onClick={() => void runTrackerAction('clock-down', () => setClock((Number(campaignQuery.data?.clock?.value) || 0) - 1, trackerMode))}
                          >
                            Clock -1
                          </button>
                          <button
                            className="action-btn"
                            disabled={trackerBusyKey !== '' || !campaignQuery.data?.clock}
                            onClick={() => void runTrackerAction('clock-up', () => setClock((Number(campaignQuery.data?.clock?.value) || 0) + 1, trackerMode))}
                          >
                            Clock +1
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : trackerView === 'threads' ? (
                  <div className="tracker-thread-board">
                    {[
                      { key: 'hot', label: 'Hot', desc: 'Active right now' },
                      { key: 'simmering', label: 'Simmering', desc: 'Live but waiting' },
                      { key: 'dormant', label: 'Dormant', desc: 'Sleeping until triggered' },
                      { key: 'closed', label: 'Closed', desc: 'Resolved' },
                      { key: 'abandoned', label: 'Abandoned', desc: 'No longer in play' },
                    ].map((lane) => {
                      const inLane = worldThreads.filter((thread) => thread.currentStatus === lane.key)
                      if (!inLane.length && lane.key !== 'hot' && lane.key !== 'simmering') return null
                      return (
                        <div key={lane.key} className={`tracker-thread-lane lane-${lane.key}`}>
                          <div className="tracker-thread-lane-head">
                            <span className="lane-title">{lane.label}</span>
                            <span className="lane-count">{inLane.length}</span>
                            <span className="lane-desc">{lane.desc}</span>
                          </div>
                          <div className="tracker-thread-cards">
                            {inLane.length ? inLane.map((thread: WorldThread) => (
                              <div key={thread.id} className={`tracker-thread-card status-${thread.currentStatus}`}>
                                <div className="tracker-thread-card-head">
                                  <strong>{thread.name || thread.id}</strong>
                                  <span className="status-chip subtle">{thread.currentStatus}</span>
                                </div>
                                <p>{thread.summary || 'No summary available.'}</p>
                                <div className="proposal-actions tracker-thread-actions">
                                  {['hot', 'simmering', 'dormant', 'closed', 'abandoned'].map((status) => (
                                    <button
                                      key={status}
                                      className={thread.currentStatus === status ? 'action-btn active' : 'action-btn'}
                                      disabled={trackerBusyKey !== ''}
                                      onClick={() => void runTrackerAction(`thread-${thread.id}-${status}`, () => setThreadStatus(activeTrackerChapterId, thread.id, status, trackerMode))}
                                    >
                                      {status}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )) : <div className="lane-empty">None right now.</div>}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="tracker-scenes-view">
                    {chapterScenes.length ? chapterScenes.map((scene) => (
                      <div key={scene.id} className="chapter-scene-card chapter-scene-card-large">
                        <div className="chapter-scene-meta">{scene.kind || 'scene'} · {scene.order ?? 0}</div>
                        <h4>{scene.label || scene.title || scene.id}</h4>
                        <p>{scene.summary || 'No summary available.'}</p>
                        <div className="chapter-scene-actions">
                          <button className="chapter-mini-btn" onClick={() => setTrackerView('scene')}>Back to scene</button>
                        </div>
                      </div>
                    )) : <div className="placeholder-card">No scenes are loaded for this chapter yet.</div>}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="panel">
              <p className="lede">{subtitle}</p>
              {readMode === 'planning' && (
                <div className="placeholder-card">State publish always exports the live state summary, regardless of the global read mode toggle.</div>
              )}
              <div className="meta-row">
                <span className="meta-pill">{sessionClosePreviewQuery.isLoading ? 'Preparing summary' : `Chapter ${sessionClosePreviewQuery.data?.summary.chapterId || 'n/a'}`}</span>
                <span className="meta-pill">{sessionClosePreviewQuery.data?.summary.sessionId != null ? `Session ${sessionClosePreviewQuery.data.summary.sessionId}` : 'Session unknown'}</span>
                <span className="meta-pill">{sessionClosePreviewQuery.data ? `${sessionClosePreviewQuery.data.summary.coverage.percent}% coverage` : 'No coverage yet'}</span>
                <span className={chapterScenesSealed ? 'meta-pill' : 'meta-pill muted'}>{chapterScenesSealed ? 'Sealed' : 'Seal tracker first'}</span>
              </div>
              {(sessionClosePreviewQuery.error || sessionActionError) && (
                <div className="error-card">
                  {sessionActionError || errorMessage(sessionClosePreviewQuery.error, 'Failed to prepare session close summary.')}
                </div>
              )}
              {sessionActionNotice && (
                <div className="placeholder-card">{sessionActionNotice}</div>
              )}
              {sessionClosePreviewQuery.data ? (
                <>
                  <div className="detail-grid">
                    <div><span>Chapter</span><strong>{sessionClosePreviewQuery.data.summary.chapterId}</strong></div>
                    <div><span>Session</span><strong>{sessionClosePreviewQuery.data.summary.sessionId ?? 'unknown'}</strong></div>
                    <div><span>Clock</span><strong>{sessionClosePreviewQuery.data.summary.clock.value}/{sessionClosePreviewQuery.data.summary.clock.max}</strong></div>
                    <div><span>Open threads</span><strong>{sessionClosePreviewQuery.data.summary.openThreads.length}</strong></div>
                  </div>
                  <div className="state-review-form">
                    <label className="chapter-draft-field chapter-draft-field-wide">
                      <span>Title</span>
                      <input value={stateReviewDraft.title} onChange={(event) => setStateReviewDraft((draft) => ({ ...draft, title: event.target.value }))} />
                    </label>
                    <label className="chapter-draft-field chapter-draft-field-wide">
                      <span>Table summary</span>
                      <textarea rows={5} value={stateReviewDraft.tableSummary} onChange={(event) => setStateReviewDraft((draft) => ({ ...draft, tableSummary: event.target.value }))} />
                    </label>
                    <label className="chapter-draft-field chapter-draft-field-wide">
                      <span>State changes</span>
                      <textarea rows={5} value={stateReviewDraft.stateChanges} onChange={(event) => setStateReviewDraft((draft) => ({ ...draft, stateChanges: event.target.value }))} />
                    </label>
                    <label className="chapter-draft-field chapter-draft-field-wide">
                      <span>DM notes</span>
                      <textarea rows={5} value={stateReviewDraft.dmNotes} onChange={(event) => setStateReviewDraft((draft) => ({ ...draft, dmNotes: event.target.value }))} />
                    </label>
                    <label className="chapter-draft-field chapter-draft-field-wide">
                      <span>Next session</span>
                      <textarea rows={4} value={stateReviewDraft.nextSession} onChange={(event) => setStateReviewDraft((draft) => ({ ...draft, nextSession: event.target.value }))} />
                    </label>
                    <div className="tracker-section markdown-block">
                      <h4>Publish targets</h4>
                      <ul>
                        {sessionClosePreviewQuery.data.summary.exportPaths.map((path) => (
                          <li key={path}>{path}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="proposal-actions">
                    {!sessionCloseConfirming ? (
                      <button className="action-btn" disabled={trackerBusyKey !== '' || !chapterScenesSealed} onClick={() => setSessionCloseConfirming(true)}>
                        {sessionClosePreviewQuery.data.summary.published ? 'Republish' : 'Publish'}
                      </button>
                    ) : (
                      <>
                        <button className="action-btn active" disabled={trackerBusyKey !== '' || !chapterScenesSealed} onClick={() => void handleSessionClose()}>
                          {sessionClosePreviewQuery.data.summary.published ? 'Confirm Republish' : 'Confirm Publish'}
                        </button>
                        <button className="action-btn" disabled={trackerBusyKey !== ''} onClick={() => setSessionCloseConfirming(false)}>
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <div className="placeholder-card">No session close summary is available yet.</div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
