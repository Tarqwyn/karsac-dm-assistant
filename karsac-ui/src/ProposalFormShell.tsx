import { useEffect, useState } from 'react'
import type React from 'react'
import { PROPOSAL_TYPES } from '@karsac/shared'
import type { CorpusEntitySummary, LlmMode, ProposalDetail, ProposalType, ReadMode } from '@karsac/shared'
import { fetchCorpusEntities } from './api'
import { RelatedEntityPicker } from './RelatedEntityPicker'
import { PredicateTagPicker } from './PredicateTagPicker'
import { toBucketedRelated, fromBucketedRelated } from './relatedAdapter'

export interface ProposalCreateShellProps {
  mode: 'create'
  onCancel: () => void
  onCreate: (
    type: ProposalType,
    title: string,
    summary: string,
    body: string,
    corpusAnchorEntity?: string,
    visibility?: 'player-facing' | 'dm-only',
    tags?: Record<string, string[]>,
    related?: Record<string, string[]>,
  ) => void
  onGenerate: (type: ProposalType, prompt: string, llmMode: LlmMode) => void
  isPending: boolean
  error: string
  initialType?: ProposalType
  initialTitle?: string
  initialSummary?: string
  initialCorpusAnchorEntity?: string
  contextBanner?: string
  corpusEntities?: Pick<CorpusEntitySummary, 'id' | 'type' | 'title' | 'summary' | 'source' | 'collection'>[]
  readMode?: ReadMode
}

export interface ProposalEditShellProps {
  mode: 'edit'
  proposal: ProposalDetail
  onCancel: () => void
  onSave: (
    title: string,
    summary: string,
    body: string,
    related?: Record<string, string[]>,
    visibility?: 'player-facing' | 'dm-only',
    tags?: Record<string, string[]>,
  ) => void
  isPending: boolean
  error: string
  corpusEntities?: { id: string; type?: string; title?: string; summary?: string }[]
}

export type ProposalFormShellProps = ProposalCreateShellProps | ProposalEditShellProps

function initialRelated(proposal: ProposalDetail): Record<string, string[]> {
  return toBucketedRelated(proposal.frontmatter.related as Record<string, string[]> | undefined)
}

function initialVisibility(proposal: ProposalDetail): 'player-facing' | 'dm-only' {
  return proposal.frontmatter.visibility === 'player-facing' ? 'player-facing' : 'dm-only'
}

function initialTags(proposal: ProposalDetail): Record<string, string[]> {
  const raw = proposal.frontmatter.tags
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const result: Record<string, string[]> = {}
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (Array.isArray(value) && value.every((v) => typeof v === 'string')) {
      result[key] = value
    }
  }
  return result
}

export function ProposalFormShell(props: ProposalFormShellProps) {
  const isEdit = props.mode === 'edit'
  const initialType = !isEdit ? (props as ProposalCreateShellProps).initialType : undefined
  const initialTitle = !isEdit ? (props as ProposalCreateShellProps).initialTitle : undefined
  const initialSummary = !isEdit ? (props as ProposalCreateShellProps).initialSummary : undefined
  const initialCorpusAnchorEntity = !isEdit ? (props as ProposalCreateShellProps).initialCorpusAnchorEntity : undefined
  const corpusEntities = !isEdit ? (props as ProposalCreateShellProps).corpusEntities ?? [] : []
  const readMode = !isEdit ? (props as ProposalCreateShellProps).readMode ?? 'live' : 'live'

  const [authMethod, setAuthMethod] = useState<'manual' | 'ai'>('manual')
  const [proposalType, setProposalType] = useState<ProposalType>(
    isEdit
      ? (props as ProposalEditShellProps).proposal.proposalType as ProposalType
      : (initialType ?? 'npc'),
  )
  const [title, setTitle] = useState(isEdit ? (props as ProposalEditShellProps).proposal.title : (initialTitle ?? ''))
  const [summary, setSummary] = useState(isEdit ? (props as ProposalEditShellProps).proposal.summary : (initialSummary ?? ''))
  const [body, setBody] = useState(isEdit ? (props as ProposalEditShellProps).proposal.body : '')
  const [bodyTouched, setBodyTouched] = useState(false)
  const [related, setRelated] = useState<Record<string, string[]>>(isEdit ? initialRelated((props as ProposalEditShellProps).proposal) : {})
  const [visibility, setVisibility] = useState<'player-facing' | 'dm-only'>(
    isEdit ? initialVisibility((props as ProposalEditShellProps).proposal) : 'dm-only',
  )
  const [tags, setTags] = useState<Record<string, string[]>>(isEdit ? initialTags((props as ProposalEditShellProps).proposal) : {})
  const [corpusAnchorEntity, setCorpusAnchorEntity] = useState(initialCorpusAnchorEntity ?? '')
  const [baseSearch, setBaseSearch] = useState('')
  const [prompt, setPrompt] = useState('')
  const [llmMode, setLlmMode] = useState<LlmMode>(() => (localStorage.getItem('karsac-llm-mode') === 'edge' ? 'edge' : 'local'))
  const [fetchedCorpusEntities, setFetchedCorpusEntities] = useState<Pick<CorpusEntitySummary, 'id' | 'type' | 'title' | 'summary' | 'source' | 'collection'>[]>([])
  const baseCorpusEntities = corpusEntities.length > 0 ? corpusEntities : fetchedCorpusEntities
  const baseCollectionEntities = baseCorpusEntities.filter((entity) => entity.source !== 'planning')
  const selectedBase = baseCollectionEntities.find((entity) => entity.id === corpusAnchorEntity)
  const baseMatches = baseSearch.trim().toLowerCase()
  const basePickerVisible = !isEdit && authMethod === 'manual' && (proposalType === 'npc' || proposalType === 'adversary')
  const filteredBases = basePickerVisible
    ? baseCollectionEntities
      .filter((entity) => entity.id !== corpusAnchorEntity)
      .filter((entity) => {
        if (!baseMatches) return true
        return (
          entity.id.toLowerCase().includes(baseMatches) ||
          (entity.title ?? '').toLowerCase().includes(baseMatches) ||
          (entity.summary ?? '').toLowerCase().includes(baseMatches) ||
          (entity.type ?? '').toLowerCase().includes(baseMatches) ||
          (entity.collection ?? '').toLowerCase().includes(baseMatches)
        )
      })
      .slice(0, 12)
    : []

  useEffect(() => {
    if (initialType) {
      setProposalType(initialType)
    }
  }, [initialType])

  useEffect(() => {
    if (isEdit) return
    if (initialTitle !== undefined) setTitle(initialTitle)
    if (initialSummary !== undefined) setSummary(initialSummary)
  }, [isEdit, initialTitle, initialSummary])

  function buildOutlineBody(base: Pick<CorpusEntitySummary, 'id' | 'type' | 'title' | 'summary' | 'collection'> | undefined, nextTitle: string): string {
    const titleLine = nextTitle.trim() || base?.title || 'Untitled proposal'
    const baseLines = base
      ? [
          '## Base Corpus Seed',
          '',
          `- Source: \`${base.id}\``,
          `- Title: ${base.title}`,
          `- Type: ${base.type}`,
          `- Collection: ${base.collection}`,
          `- Summary: ${base.summary || 'No summary available.'}`,
          '',
          '## Excerpt',
          '',
          '- Add the strongest details from the source entry here.',
        ]
      : [
          '## Base Corpus Seed',
          '',
          '- Choose a collection entry first.',
        ]

    const structureLines = proposalType === 'npc'
      ? [
          '',
          '## Schema Outline',
          '',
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
          '## Role',
          '',
          '- What role does this person play?',
          '',
          '## Physical Bearing',
          '',
          '- What stands out on sight?',
          '',
          '## What They Want',
          '',
          '- What do they want right now?',
          '',
          '## What They Hide',
          '',
          '- What are they concealing?',
          '',
          '## can_know',
          '',
          '- What may they safely know?',
          '',
          '## must_not_know',
          '',
          '- What must they never know?',
          '',
          '## Lines to Inhabit',
          '',
          '- What do they sound like?',
          '',
          '## Dramatic Utility',
          '',
          '- What scene pressure do they create?',
          '',
          '## player_safe',
          '',
          '- What can the players safely perceive?',
          '',
          '## dm_only',
          '',
          '- What is only for the DM?',
        ]
      : [
          '',
          '## Schema Outline',
          '',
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
          '## Doctrine',
          '',
          '- What is this adversary for?',
          '',
          '## Doctrine Under Pressure',
          '',
          '- What does it do when cornered?',
          '',
          '## Behavioural Stages',
          '',
          '- Stage 1, Stage 2, Stage 3.',
          '',
          '## Tactical Notes',
          '',
          '- How does it survive contact with the party?',
          '',
          '## Doctrine-Expressive Mechanics',
          '',
          '- What mechanics express the doctrine?',
          '',
          '## Stat Block',
          '',
          '- Stat block or mechanical chassis.',
          '',
          '## Variant Options',
          '',
          '- Alternate loadouts or variants.',
          '',
          '## Player-Safe Description',
          '',
          '- What can the players notice?',
          '',
          '## DM-Only Notes',
          '',
          '- Hidden truth or handling notes.',
        ]

    return [`# ${titleLine}`, '', ...baseLines, ...structureLines].join('\n')
  }

  useEffect(() => {
    if (isEdit || authMethod !== 'manual') return
    let cancelled = false
    if (corpusEntities.length > 0) return
    void fetchCorpusEntities(readMode)
      .then((response) => {
        if (cancelled) return
        setFetchedCorpusEntities(response.entities)
      })
      .catch(() => {
        if (cancelled) return
        setFetchedCorpusEntities([])
      })
    return () => {
      cancelled = true
    }
  }, [authMethod, corpusEntities.length, isEdit, readMode])

  useEffect(() => {
    if (isEdit) return
    if (proposalType !== 'npc' && proposalType !== 'adversary') {
      setCorpusAnchorEntity('')
      setBaseSearch('')
      setBody('')
      setBodyTouched(false)
      return
    }
    setCorpusAnchorEntity(initialCorpusAnchorEntity ?? '')
  }, [isEdit, proposalType, initialCorpusAnchorEntity])

  useEffect(() => {
    if (isEdit) return
    if (!selectedBase) return
    if (!title.trim() && selectedBase.title) setTitle(selectedBase.title)
    if (!summary.trim() && selectedBase.summary) setSummary(selectedBase.summary)
    if (!bodyTouched) {
      setBody(buildOutlineBody(selectedBase, selectedBase.title))
    }
  }, [isEdit, selectedBase, bodyTouched, proposalType])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (isEdit) {
      const ep = props as ProposalEditShellProps
      ep.onSave(title, summary, body, fromBucketedRelated(related), visibility, tags)
    } else {
      const cp = props as ProposalCreateShellProps
      if (authMethod === 'ai') {
        localStorage.setItem('karsac-llm-mode', llmMode)
        cp.onGenerate(proposalType, prompt, llmMode)
      } else {
        cp.onCreate(proposalType, title, summary, body, corpusAnchorEntity || undefined, visibility, tags, fromBucketedRelated(related))
      }
    }
  }

  return (
    <form className="proposal-form" onSubmit={handleSubmit}>
      <div className="proposal-form-head">
        <h4>{isEdit ? 'Edit proposal' : 'New proposal'}</h4>
        <button type="button" className="action-btn" onClick={props.onCancel}>
          Cancel
        </button>
      </div>

      {!isEdit && (props as ProposalCreateShellProps).contextBanner && (
        <div className="placeholder-card">{(props as ProposalCreateShellProps).contextBanner}</div>
      )}

      {props.error && (
        <div className="error-card">{props.error}</div>
      )}

      {!isEdit && (
        <div className="proposal-form-row">
          <label>
            <span>Method</span>
            <select value={authMethod} onChange={(e) => setAuthMethod(e.target.value as 'manual' | 'ai')}>
              <option value="manual">Hand-authored</option>
              <option value="ai">AI-assisted</option>
            </select>
          </label>
        </div>
      )}

      {!isEdit && (
        <div className="proposal-form-row">
          <label>
            <span>Type</span>
            <select
              value={proposalType}
              onChange={(e) => setProposalType(e.target.value as ProposalType)}
            >
              {PROPOSAL_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>
        </div>
      )}

      <div className="proposal-form-row">
          <label>
            <span>Visibility</span>
            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as 'player-facing' | 'dm-only')}
            >
              <option value="dm-only">DM-only</option>
              <option value="player-facing">Player-facing</option>
            </select>
          </label>
        </div>

      <div className="proposal-form-row proposal-form-row--related">
          <label><span>Tags</span></label>
          <PredicateTagPicker
            tags={tags}
            onChange={setTags}
            corpusEntities={isEdit ? (props as ProposalEditShellProps).corpusEntities ?? [] : baseCollectionEntities}
          />
        </div>

      {!isEdit && authMethod === 'ai' ? (
        <>
          <div className="proposal-form-row">
            <label>
              <span>LLM</span>
              <select value={llmMode} onChange={(e) => setLlmMode(e.target.value as LlmMode)}>
                <option value="local">Local</option>
                <option value="edge">Edge</option>
              </select>
            </label>
          </div>
          <div className="proposal-form-row">
            <label>
              <span>Prompt</span>
              <textarea
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what to generate..."
                required
              />
            </label>
          </div>
        </>
      ) : (
        <>
          <div className="proposal-form-row">
            <label>
              <span>Title</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Proposal title"
                required
              />
            </label>
          </div>
          <div className="proposal-form-row">
            <label>
              <span>Summary</span>
              <input
                type="text"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Brief summary (optional)"
              />
            </label>
          </div>
          {basePickerVisible && (
            <div className="proposal-form-row proposal-form-row--base">
              <label><span>Base corpus</span></label>
              <div className="related-picker">
                <div className="related-picker-linked">
                  {selectedBase ? (
                    <span className="related-chip">
                      <span className="related-chip-key">{selectedBase.type ?? 'base'}</span>
                      <span className="related-chip-id">{selectedBase.title}</span>
                      <button
                        type="button"
                        className="related-chip-remove"
                        onClick={() => setCorpusAnchorEntity('')}
                        title={`Clear ${selectedBase.title}`}
                      >×</button>
                    </span>
                  ) : (
                    <span className="related-picker-empty">Choose a collection entry to seed this proposal.</span>
                  )}
                </div>
                <div className="related-picker-search-row">
                  <input
                    type="text"
                    className="related-picker-input"
                    placeholder="Search collection corpus entries…"
                    value={baseSearch}
                    onChange={(event) => setBaseSearch(event.target.value)}
                  />
                </div>
                {filteredBases.length > 0 && (
                  <ul className="related-picker-results">
                    {filteredBases.map((entity) => (
                      <li key={entity.id}>
                        <button
                          type="button"
                          className="related-picker-result-btn"
                          onClick={() => {
                            setCorpusAnchorEntity(entity.id)
                            setBaseSearch('')
                          }}
                        >
                          <span className="related-result-type">{entity.type ?? '?'}</span>
                          <span className="related-result-title">{entity.title ?? entity.id.split('/').pop()}</span>
                          <span className="related-result-id">{entity.collection ? `${entity.collection} · ` : ''}{entity.id}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
          {!isEdit && authMethod === 'manual' && (proposalType === 'npc' || proposalType === 'adversary') && (
            <div className="proposal-form-row">
              <label>
                <span>Outline</span>
                <textarea
                  rows={18}
                  value={body}
                  onChange={(event) => {
                    setBody(event.target.value)
                    setBodyTouched(true)
                  }}
                  placeholder="Choose a base corpus entry to generate a schema outline."
                />
              </label>
            </div>
          )}
          {isEdit && (
            <div className="proposal-form-row">
              <label>
                <span>Body</span>
                <textarea
                  rows={14}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Proposal body (Markdown)"
                />
              </label>
            </div>
          )}
          <div className="proposal-form-row proposal-form-row--related">
            <label><span>Related entities</span></label>
            <RelatedEntityPicker
              related={related}
              onChange={setRelated}
              corpusEntities={isEdit ? (props as ProposalEditShellProps).corpusEntities ?? [] : baseCollectionEntities}
            />
          </div>
        </>
      )}

      <div className="proposal-form-actions">
        <button type="submit" className="action-btn" disabled={props.isPending}>
          {props.isPending
            ? isEdit ? 'Saving...' : authMethod === 'ai' ? 'Generating...' : 'Creating...'
            : isEdit ? 'Save' : authMethod === 'ai' ? 'Generate' : (selectedBase ? 'Create from base' : 'Create')}
        </button>
      </div>
    </form>
  )
}
