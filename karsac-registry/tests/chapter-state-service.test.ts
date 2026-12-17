import { afterEach, describe, expect, it } from 'vitest'
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'fs'
import { join } from 'path'
import { tmpdir } from 'os'
import { createStateService, StateServiceError } from '../src/state/service.js'

function writeJson(root: string, relativePath: string, data: unknown): void {
  const fullPath = join(root, relativePath)
  mkdirSync(join(fullPath, '..'), { recursive: true })
  writeFileSync(fullPath, JSON.stringify(data, null, 2) + '\n', 'utf8')
}

function readJson(root: string, relativePath: string): any {
  return JSON.parse(readFileSync(join(root, relativePath), 'utf8'))
}

function makeStateFixture(): string {
  const root = mkdtempSync(join(tmpdir(), 'karsac-state-'))

  writeJson(root, 'campaign-state.json', {
    id: 'campaign-state',
    type: 'campaign-state',
    campaign: 'karsac',
    currentSession: 2,
    currentChapter: 2,
    currentScene: null,
    currentLocation: null,
    clock: { value: 0, max: 16, tiers: { low: '0-3', medium: '4-6', high: '7-9', critical: '10-16' }, meaning: 'test' },
    progress: { session: 2, step: 0, steps: 8 },
    storageKey: 'karsac.campaign.v1',
    source: 'test',
    importStatus: 'test',
    uiStateIgnored: [],
  })

  writeJson(root, 'party-state.json', {
    id: 'party-state',
    type: 'party-state',
    campaign: 'karsac',
    currentParty: ['korvann'],
    partyLevel: 3,
    partySize: 1,
    source: 'test',
    importStatus: 'test',
    characters: [
      {
        id: 'korvann',
        name: 'Korvann',
        class: 'Ranger',
        status: 'present',
        wound: 'wound',
        karsac: 'karsac',
        crow: null,
        namNote: null,
        dmNote: null,
        threads: [
          { hot: true, text: 'Korvann has finally seen the original geometry.' },
        ],
        npcs: [],
      },
    ],
  })

  writeJson(root, 'world-threads.json', {
    id: 'world-threads',
    type: 'world-threads',
    campaign: 'karsac',
    source: 'test',
    importStatus: 'test',
    statusLabels: {
      hot: 'Hot',
      simmering: 'Simmering',
      dormant: 'Dormant',
      closed: 'Closed',
      abandoned: 'Abandoned',
    },
    threads: [
      {
        id: 'mathr-arithmetic',
        name: 'Mathr arithmetic',
        type: 'world',
        origin: 'ch2',
        defaultStatus: 'dormant',
        currentStatus: 'dormant',
        summary: 'summary',
        players: [],
        npcs: [],
        pokeWhen: 'poke',
        closesWhen: 'close',
        autoTriggers: [],
      },
    ],
  })

  writeJson(root, 'player-knowledge.json', {
    id: 'player-knowledge',
    type: 'player-knowledge',
    campaign: 'karsac',
    scope: 'party',
    chapterBasis: 'chapter-2',
    knownFacts: [],
    postedHandouts: [],
    knownBeats: [],
    activeThreads: [],
    unresolvedQuestions: [],
    notYetRevealed: ['mathr-no-antecedent'],
    source: ['test'],
    importStatus: 'derived',
  })

  writeJson(root, 'chapters/chapter-2/facts.json', {
    id: 'chapter-2-facts',
    type: 'chapter-facts',
    campaign: 'karsac',
    chapterId: 'chapter-2',
    source: 'test',
    importStatus: 'test',
    facts: [
      {
        id: 'mathr-no-antecedent',
        label: 'Mathr without antecedent',
        scene: 'records',
        desc: 'No record before sixty years ago.',
        knowledgeStatus: 'available',
        revealed: false,
        type: 'chapter-fact',
        chapter: 'chapter-2',
        source: 'test',
        importStatus: 'test',
      },
    ],
  })

  writeJson(root, 'chapters/chapter-2/handouts.json', {
    id: 'chapter-2-handouts',
    type: 'chapter-handouts',
    campaign: 'karsac',
    chapterId: 'chapter-2',
    source: 'test',
    importStatus: 'test',
    handouts: [
      {
        id: 'H12',
        label: 'Aeorian Note',
        scene: 'maw',
        desc: 'A note referencing Ashvein.',
        posted: false,
        visibility: 'player-facing-when-posted',
        type: 'chapter-handout',
        chapter: 'chapter-2',
        source: 'test',
        importStatus: 'test',
      },
    ],
  })

  writeJson(root, 'chapters/chapter-2/beats.json', {
    id: 'chapter-2-beats',
    type: 'chapter-beats',
    campaign: 'karsac',
    chapterId: 'chapter-2',
    source: 'test',
    importStatus: 'test',
    beats: [
      {
        id: 'ambient-forgetting',
        label: 'Ambient forgetting',
        scene: 'ambient',
        desc: 'The flag is at half mast and no one knows why.',
        completed: true,
        type: 'chapter-beat',
        chapter: 'chapter-2',
        source: 'test',
        importStatus: 'test',
      },
    ],
  })

  writeJson(root, 'chapters/chapter-2/triggers.json', {
    id: 'chapter-2-triggers',
    type: 'chapter-triggers',
    campaign: 'karsac',
    chapterId: 'chapter-2',
    source: 'test',
    importStatus: 'test',
    triggers: [
      {
        on: 'fact',
        id: 'mathr-no-antecedent',
        threadId: 'mathr-arithmetic',
        setStatus: 'hot',
      },
      {
        on: 'handout',
        id: 'H12',
        threadId: 'mathr-arithmetic',
        setStatus: 'simmering',
      },
      {
        on: 'beat',
        id: 'ambient-forgetting',
        threadId: 'mathr-arithmetic',
        setStatus: 'simmering',
      },
    ],
  })

  writeJson(root, 'chapters/chapter-2/progress.json', {
    id: 'chapter-2-progress',
    type: 'chapter-progress',
    campaign: 'karsac',
    chapterId: 'chapter-2',
    source: 'test',
    importStatus: 'test',
    currentCheckpoint: {
      id: 'checkpoint-0',
      index: 0,
      label: 'Prelude',
      pauseLabel: 'None',
      pauseClass: null,
      recap: [],
    },
    checkpoints: [
      {
        id: 'checkpoint-0',
        index: 0,
        label: 'Prelude',
        pauseLabel: 'None',
        pauseClass: null,
        recap: [],
      },
      {
        id: 'checkpoint-1',
        index: 1,
        label: 'Arrival',
        pauseLabel: 'Pause',
        pauseClass: 'pause',
        recap: ['recap'],
      },
    ],
    coverage: {
      facts: { completed: 0, total: 1 },
      handouts: { completed: 0, total: 1 },
      beats: { completed: 1, total: 1 },
      percent: 33,
    },
  })

  writeJson(root, 'chapters/chapter-2/scenes.json', {
    id: 'chapter-2-scenes',
    type: 'chapter-scenes',
    campaign: 'karsac',
    chapterId: 'chapter-2',
    source: 'test',
    importStatus: 'test',
    scenes: [],
  })

  writeJson(root, 'chapters/chapter-3/facts.json', {
    id: 'chapter-3-facts',
    type: 'chapter-facts',
    campaign: 'karsac',
    chapterId: 'chapter-3',
    source: 'test',
    importStatus: 'test',
    facts: [],
  })

  writeJson(root, 'chapters/chapter-3/handouts.json', {
    id: 'chapter-3-handouts',
    type: 'chapter-handouts',
    campaign: 'karsac',
    chapterId: 'chapter-3',
    source: 'test',
    importStatus: 'test',
    handouts: [],
  })

  writeJson(root, 'chapters/chapter-3/beats.json', {
    id: 'chapter-3-beats',
    type: 'chapter-beats',
    campaign: 'karsac',
    chapterId: 'chapter-3',
    source: 'test',
    importStatus: 'test',
    beats: [],
  })

  writeJson(root, 'chapters/chapter-3/progress.json', {
    id: 'chapter-3-progress',
    type: 'chapter-progress',
    campaign: 'karsac',
    chapterId: 'chapter-3',
    source: 'test',
    importStatus: 'test',
    currentCheckpoint: {
      id: 'checkpoint-0',
      index: 0,
      label: 'Prelude',
      pauseLabel: 'None',
      pauseClass: null,
      recap: [],
    },
    checkpoints: [
      {
        id: 'checkpoint-0',
        index: 0,
        label: 'Prelude',
        pauseLabel: 'None',
        pauseClass: null,
        recap: [],
      },
    ],
    coverage: {
      facts: { completed: 0, total: 0 },
      handouts: { completed: 0, total: 0 },
      beats: { completed: 0, total: 0 },
      percent: 0,
    },
  })

  writeJson(root, 'chapters/chapter-3/scenes.json', {
    id: 'chapter-3-scenes',
    type: 'chapter-scenes',
    campaign: 'karsac',
    chapterId: 'chapter-3',
    source: 'test',
    importStatus: 'test',
    scenes: [],
  })

  mkdirSync(join(root, 'proposals', 'scenes'), { recursive: true })
  writeFileSync(join(root, 'proposals', 'scenes', 'greybacks-departure.proposed.md'), `---
id: proposals/scenes/greybacks-departure
proposal_type: scene
title: Greyback's Departure
status: promoted
canonical: provisional
visibility: dm-only
review_status: approved
promote_target: corpus/planning/scenes
---

# Greyback's Departure
`, 'utf8')

  mkdirSync(join(root, 'proposals', 'npcs'), { recursive: true })
  writeFileSync(join(root, 'proposals', 'npcs', 'brynja.proposed.md'), `---
id: proposals/npcs/brynja
proposal_type: npc
title: Brynja
status: promoted
canonical: provisional
visibility: dm-only
review_status: approved
promote_target: corpus/planning/npcs
---

# Brynja
`, 'utf8')

  mkdirSync(join(root, 'proposals', 'places'), { recursive: true })
  writeFileSync(join(root, 'proposals', 'places', 'torweg-harbour.proposed.md'), `---
id: proposals/places/torweg-harbour
proposal_type: place
title: Torweg Harbour
status: proposed
canonical: provisional
visibility: dm-only
review_status: approved
promote_target: corpus/planning/places
---

# Torweg Harbour
`, 'utf8')

  mkdirSync(join(root, 'proposals', 'adversaries'), { recursive: true })
  writeFileSync(join(root, 'proposals', 'adversaries', 'ledger-keeper.proposed.md'), `---
id: proposals/ledger-keeper
proposal_type: adversary
title: The Ledger-Keeper
status: promoted
canonical: provisional
visibility: dm-only
review_status: approved
promote_target: corpus/planning/adversaries
---

# The Ledger-Keeper
`, 'utf8')

  mkdirSync(join(root, 'proposals', 'items'), { recursive: true })
  writeFileSync(join(root, 'proposals', 'items', 'mathr-token.proposed.md'), `---
id: proposals/mathr-token
proposal_type: item
title: Mathr Token
status: proposed
canonical: provisional
visibility: dm-only
review_status: approved
promote_target: corpus/planning/items
---

# Mathr Token
`, 'utf8')

  mkdirSync(join(root, 'proposals', 'clues'), { recursive: true })
  writeFileSync(join(root, 'proposals', 'clues', 'hidden-ledger.proposed.md'), `---
id: proposals/clues/hidden-ledger
proposal_type: clue
title: Hidden Ledger
status: promoted
canonical: provisional
visibility: dm-only
review_status: approved
promote_target: corpus/planning/clues
---

# Hidden Ledger
`, 'utf8')

  mkdirSync(join(root, 'proposals', 'handouts'), { recursive: true })
  writeFileSync(join(root, 'proposals', 'handouts', 'mathr-note.proposed.md'), `---
id: proposals/handouts/mathr-note
proposal_type: handout
title: Mathr Note
status: promoted
canonical: provisional
visibility: dm-only
review_status: approved
promote_target: corpus/planning/handouts
---

# Mathr Note
`, 'utf8')

  mkdirSync(join(root, 'proposals', 'factions'), { recursive: true })
  writeFileSync(join(root, 'proposals', 'factions', 'mathr-cell.proposed.md'), `---
id: proposals/factions/mathr-cell
proposal_type: faction
title: Mathr Cell
status: proposed
canonical: provisional
visibility: dm-only
review_status: approved
promote_target: corpus/planning/factions
---

# Mathr Cell
`, 'utf8')

  return root
}

const cleanupRoots: string[] = []

afterEach(() => {
  while (cleanupRoots.length > 0) {
    const root = cleanupRoots.pop()
    if (root) rmSync(root, { recursive: true, force: true })
  }
})

describe('state service', () => {
  it('reveals a fact, refreshes derived state, and appends a state log entry', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    const result = service.revealFact('chapter-2', 'mathr-no-antecedent')

    expect(result.fact.id).toBe('mathr-no-antecedent')
    expect(result.fact.knowledgeStatus).toBe('revealed')
    expect(result.fact.revealed).toBe(true)
    expect(result.worldThreads.threads[0]?.currentStatus).toBe('hot')
    expect(result.playerKnowledge.knownFacts).toEqual(['mathr-no-antecedent'])
    expect(result.playerKnowledge.knownBeats).toEqual(['ambient-forgetting'])
    expect(result.playerKnowledge.activeThreads).toEqual([
      { id: 'mathr-arithmetic', name: 'Mathr arithmetic', status: 'hot' },
    ])

    const facts = readJson(root, 'chapters/chapter-2/facts.json')
    expect(facts.facts[0].revealed).toBe(true)

    const playerKnowledge = readJson(root, 'player-knowledge.json')
    expect(playerKnowledge.knownFacts).toEqual(['mathr-no-antecedent'])

    const logLines = readFileSync(join(root, 'state-log.ndjson'), 'utf8').trim().split('\n')
    expect(logLines).toHaveLength(1)
    const event = JSON.parse(logLines[0] ?? '{}')
    expect(event.action).toBe('fact.reveal')
    expect(event.chapterId).toBe('chapter-2')
    expect(event.targetId).toBe('mathr-no-antecedent')
  })

  it('can hide a revealed fact and roll derived knowledge back', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.revealFact('chapter-2', 'mathr-no-antecedent')
    const result = service.hideFact('chapter-2', 'mathr-no-antecedent')

    expect(result.fact.knowledgeStatus).toBe('available')
    expect(result.fact.revealed).toBe(false)
    expect(result.playerKnowledge.knownFacts).toEqual([])
    expect(result.playerKnowledge.notYetRevealed).toEqual(['mathr-no-antecedent'])

    const logLines = readFileSync(join(root, 'state-log.ndjson'), 'utf8').trim().split('\n')
    expect(logLines).toHaveLength(2)
    const lastEvent = JSON.parse(logLines[1] ?? '{}')
    expect(lastEvent.action).toBe('fact.hide')
  })

  it('throws a not-found error for an unknown fact id', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    expect(() => service.revealFact('chapter-2', 'missing-fact')).toThrowError(StateServiceError)
    expect(() => service.revealFact('chapter-2', 'missing-fact')).toThrow('Unknown fact "missing-fact"')
  })

  it('posts a handout, refreshes player knowledge, and updates coverage', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    const result = service.postHandout('chapter-2', 'H12')

    expect(result.handout.id).toBe('H12')
    expect(result.handout.posted).toBe(true)
    expect(result.playerKnowledge.postedHandouts).toEqual(['H12'])

    const progress = readJson(root, 'chapters/chapter-2/progress.json')
    expect(progress.coverage.handouts).toEqual({ completed: 1, total: 1 })
  })

  it('marks a beat complete and keeps derived beat knowledge in sync', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.unmarkBeat('chapter-2', 'ambient-forgetting')
    const result = service.markBeat('chapter-2', 'ambient-forgetting')

    expect(result.beat.id).toBe('ambient-forgetting')
    expect(result.beat.completed).toBe(true)
    expect(result.playerKnowledge.knownBeats).toEqual(['ambient-forgetting'])
  })

  it('falls back to an empty party state when party-state.json is absent', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    rmSync(join(root, 'party-state.json'))
    const service = createStateService(root)

    const result = service.revealFact('chapter-2', 'mathr-no-antecedent')

    expect(result.fact.revealed).toBe(true)
    expect(result.playerKnowledge.knownFacts).toEqual(['mathr-no-antecedent'])
    expect(result.playerKnowledge.unresolvedQuestions).toEqual([])
  })

  it('sets a thread status directly and keeps the manual choice through derived refresh', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    const result = service.setThreadStatus('chapter-2', 'mathr-arithmetic', 'closed')

    expect(result.thread).toEqual({ id: 'mathr-arithmetic', currentStatus: 'closed' })
    expect(result.worldThreads.threads[0]?.currentStatus).toBe('closed')

    const factResult = service.revealFact('chapter-2', 'mathr-no-antecedent')
    expect(factResult.worldThreads.threads[0]?.currentStatus).toBe('closed')

    const threads = readJson(root, 'world-threads.json')
    expect(threads.threads[0].currentStatus).toBe('closed')
  })

  it('sets the current checkpoint and updates campaign progress mirror', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    const result = service.setCheckpoint('chapter-2', 1)

    expect(result.progress.currentCheckpoint.index).toBe(1)
    expect(result.progress.currentCheckpoint.label).toBe('Arrival')

    const campaign = readJson(root, 'campaign-state.json')
    expect(campaign.progress.step).toBe(1)
  })

  it('locks and unlocks a chapter without changing the campaign pointer', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    const locked = service.setChapterLock('chapter-2', true)
    expect(locked.campaign.lockedChapters).toContain('chapter-2')
    expect(locked.campaign.currentChapter).toBe(2)

    const unlocked = service.setChapterLock('chapter-2', false)
    expect(unlocked.campaign.lockedChapters).not.toContain('chapter-2')
  })

  it('switches to another chapter and locks the current chapter when requested', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    const result = service.setCurrentChapter('chapter-3', true)

    expect(result.campaign.currentChapter).toBe(3)
    expect(result.chapter.chapterId).toBe('chapter-3')
    expect(result.chapterList.find((entry) => entry.id === 'chapter-2')?.locked).toBe(true)
    expect(result.chapterList.find((entry) => entry.id === 'chapter-3')?.current).toBe(true)

    const campaign = readJson(root, 'campaign-state.json')
    expect(campaign.currentChapter).toBe(3)
    expect(campaign.lockedChapters).toContain('chapter-2')
  })

  it('sets the clock value in campaign state', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    const result = service.setClock(7)

    expect(result.clock.value).toBe(7)

    const campaign = readJson(root, 'campaign-state.json')
    expect(campaign.clock.value).toBe(7)
  })

  it('previews and closes a session export, writing summary files and appending the log', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    const preview = service.previewSessionClose()
    expect(preview.summary.chapterId).toBe('chapter-2')
    expect(preview.summary.exportPaths).toEqual([
      'corpus/state/session-close/session-2-chapter-2.summary.json',
      'corpus/state/session-close/session-2-chapter-2.summary.md',
    ])

    const result = service.closeSession()
    expect(result.pathsWritten).toEqual(preview.summary.exportPaths)
    expect(result.logEntry.action).toBe('session.close')

    const summaryJson = readJson(root, 'session-close/session-2-chapter-2.summary.json')
    expect(summaryJson.chapterId).toBe('chapter-2')
    expect(summaryJson.coverage.percent).toBe(33)

    const markdown = readFileSync(join(root, 'session-close/session-2-chapter-2.summary.md'), 'utf8')
    expect(markdown).toContain('# Session Close Summary')

    const logLines = readFileSync(join(root, 'state-log.ndjson'), 'utf8').trim().split('\n')
    const event = JSON.parse(logLines[0] ?? '{}')
    expect(event.action).toBe('session.close')
    expect(event.targetId).toBe('session-2-chapter-2')
  })

  it('writes and reads a chapter plan with annotated proposal reference status', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'The Weight of Witness',
      notes: 'Chapter notes',
      scenes: [
        {
          id: 'scene-1',
          label: 'The Greyback Departure',
          kind: 'opening',
          order: 10,
          summary: 'Set the departure tone.',
          artifactRef: 'proposals/scenes/greybacks-departure',
          npcs: ['proposals/npcs/brynja'],
          places: ['proposals/places/torweg-harbour'],
          adversaries: ['proposals/ledger-keeper'],
          items: ['proposals/mathr-token'],
          clueRefs: ['proposals/clues/hidden-ledger'],
          handoutRefs: ['proposals/handouts/mathr-note'],
          factionRefs: ['proposals/factions/mathr-cell'],
          beats: [{ id: 'beat-departure', label: 'Departure', desc: 'The ship leaves.', prose: 'A cold wind takes the deck.' }],
          facts: [{ id: 'fact-mathr', label: 'Mathr named', desc: 'The name Mathr appears.' }],
          handouts: [{ id: 'handout-note', label: 'Mathr Note', desc: 'A folded note.' }],
          triggers: [{ on: 'fact', id: 'fact-mathr', threadId: 'mathr-arithmetic', setStatus: 'hot' }],
        },
      ],
      threads: [{ threadId: 'mathr-arithmetic', hook: 'Mathr pressure builds.', cueSceneIds: ['scene-1'] }],
      checkpoints: [{ id: 'cp-opening', index: 0, label: 'Opening', sceneIds: ['scene-1'], pauseLabel: null }],
    })

    const result = service.readChapterPlan('chapter-3')

    expect(result.plan.id).toBe('chapter-3-plan')
    expect(result.plan.type).toBe('chapter-plan')
    expect(result.referenceStatuses).toEqual(expect.arrayContaining([
      expect.objectContaining({ proposalId: 'proposals/scenes/greybacks-departure', status: 'promoted' }),
      expect.objectContaining({ proposalId: 'proposals/npcs/brynja', status: 'promoted' }),
      expect.objectContaining({ proposalId: 'proposals/places/torweg-harbour', status: 'reviewed' }),
      expect.objectContaining({ proposalId: 'proposals/ledger-keeper', status: 'promoted' }),
      expect.objectContaining({ proposalId: 'proposals/mathr-token', status: 'reviewed' }),
      expect.objectContaining({ proposalId: 'proposals/clues/hidden-ledger', status: 'promoted' }),
      expect.objectContaining({ proposalId: 'proposals/handouts/mathr-note', status: 'promoted' }),
      expect.objectContaining({ proposalId: 'proposals/factions/mathr-cell', status: 'reviewed' }),
    ]))
    expect(result.plan.scenes[0]?.subscenes[0]?.beats[0]?.prose).toBe('A cold wind takes the deck.')
  })

  it('treats canonical corpus references as promoted for materialisation', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Canonical refs',
      scenes: [
        {
          id: 'scene-1',
          label: 'Corpus-backed scene',
          kind: 'opening',
          order: 10,
          summary: '',
          npcs: ['npcs/erik-mathr'],
          places: ['places/torweg'],
          adversaries: [],
          items: ['items/mathr-token'],
          clueRefs: [],
          handoutRefs: [],
          factionRefs: [],
          beats: [{ id: 'scene-1-beat-1', label: 'Beat', desc: '', prose: 'The road feels watched.' }],
          facts: [],
          handouts: [],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [],
    })

    const result = service.readChapterPlan('chapter-3')
    expect(result.referenceStatuses).toEqual(expect.arrayContaining([
      expect.objectContaining({ proposalId: 'npcs/erik-mathr', status: 'promoted' }),
      expect.objectContaining({ proposalId: 'places/torweg', status: 'promoted' }),
      expect.objectContaining({ proposalId: 'items/mathr-token', status: 'promoted' }),
    ]))
  })

  it('auto-expands flat scene content into nested subscenes and encounters on read', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Auto expand',
      scenes: [
        {
          id: 'scene-1',
          label: 'Flat scene',
          kind: 'opening',
          order: 10,
          summary: 'A flat scene that still needs structure.',
          artifactRef: null,
          npcs: [],
          places: [],
          adversaries: [],
          items: [],
          clueRefs: [],
          handoutRefs: [],
          factionRefs: [],
          encounterRefs: ['proposals/the-dawn-pack-thieves'],
          beats: [
            { id: 'scene-1-beat-1', label: 'Arrival', desc: 'Arrive at the edge.', prose: 'Arrive.' },
            { id: 'scene-1-beat-2', label: 'Pressure', desc: 'The pressure rises.', prose: 'Pressure.' },
          ],
          facts: [{ id: 'scene-1-fact-1', label: 'Clue', desc: 'A clue.' }],
          handouts: [{ id: 'scene-1-handout-1', label: 'Note', desc: 'A note.' }],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [],
    })

    const result = service.readChapterPlan('chapter-3')
    const scene = result.plan.scenes[0]

    expect(scene?.beats).toEqual([])
    expect(scene?.facts).toEqual([])
    expect(scene?.handouts).toEqual([])
    expect(scene?.subscenes).toHaveLength(2)
    expect(scene?.subscenes[0]?.beats[0]?.id).toBe('scene-1-beat-1')
    expect(scene?.subscenes[0]?.facts[0]?.id).toBe('scene-1-fact-1')
    expect(scene?.subscenes[0]?.handouts[0]?.id).toBe('scene-1-subscene-1-handout-1')
    expect(scene?.subscenes[0]?.purpose).toBe('Arrive at the edge.')
    expect(scene?.subscenes[0]?.location).toBe('A flat scene that still needs structure.')
    expect(scene?.encounters).toHaveLength(1)
    expect(scene?.encounters[0]?.id).toBe('scene-1-encounter-1')
    expect(scene?.encounters[0]?.label).toBe('The Dawn Pack Thieves')
  })

  it('seeds workingSet from plan references on read without writing the file', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    writeJson(root, 'chapters/chapter-3/plan.json', {
      id: 'chapter-3-plan',
      type: 'chapter-plan',
      campaign: 'karsac',
      chapterId: 'chapter-3',
      source: 'authored',
      importStatus: 'live',
      title: 'Seeded Plan',
      scenes: [
        {
          id: 'scene-1',
          label: 'Seeded scene',
          kind: 'opening',
          order: 10,
          summary: '',
          artifactRef: 'proposals/scenes/greybacks-departure',
          npcs: ['proposals/npcs/brynja'],
          places: [],
          adversaries: [],
          items: [],
          clueRefs: [],
          handoutRefs: [],
          factionRefs: [],
          beats: [{ id: 'beat-departure', label: 'Departure', desc: 'The ship leaves.', prose: 'A cold wind takes the deck.' }],
          facts: [],
          handouts: [],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [],
    })

    const result = service.readChapterPlan('chapter-3')
    const persisted = readJson(root, 'chapters/chapter-3/plan.json')

    expect(result.plan.workingSet).toEqual([
      'proposals/scenes/greybacks-departure',
      'proposals/npcs/brynja',
    ])
    expect(persisted.workingSet).toBeUndefined()
  })

  it('materialises subscenes alongside scene-level content', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Subscene chapter',
      scenes: [
        {
          id: 'scene-1',
          label: 'Outer scene',
          kind: 'opening',
          order: 10,
          summary: 'A scene with nested beats.',
          npcs: [],
          places: [],
          adversaries: [],
          items: [],
          clueRefs: [],
          handoutRefs: [],
          factionRefs: [],
          beats: [],
          facts: [],
          handouts: [],
          subscenes: [
            {
              id: 'scene-1-subscene-1',
              label: 'Inner scope',
              summary: 'A more focused moment.',
              order: 10,
              purpose: 'Create a contained exchange.',
              location: 'A cramped room off the road.',
              pressure: 'The room is too small for comfort.',
              choices: ['Push for answers', 'Wait and watch'],
              clues: ['A cracked cup sits on the table.'],
              failure: 'The room turns hostile.',
              exitState: 'The party leaves with one clear lead.',
              beats: [{ id: 'scene-1-subscene-1-beat-1', label: 'Inner beat', desc: 'Inside the subscene.' }],
              facts: [{ id: 'scene-1-subscene-1-fact-1', label: 'Inner fact', desc: 'Scoped to the subscene.' }],
              handouts: [{ id: 'scene-1-subscene-1-handout-1', label: 'Inner handout', desc: 'Scoped to the subscene.' }],
            },
          ],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [],
    })

    const result = service.materializeChapterPlan('chapter-3')

    expect(result.bundle.scenes?.scenes?.[0]?.subscenes?.[0]?.beats).toEqual(['scene-1-subscene-1-beat-1'])
    expect(result.bundle.beats?.beats?.map((beat: { id: string }) => beat.id)).toContain('scene-1-subscene-1-beat-1')
    expect(result.bundle.facts?.facts?.map((fact: { id: string }) => fact.id)).toContain('scene-1-subscene-1-fact-1')
    expect(result.bundle.handouts?.handouts?.map((handout: { id: string }) => handout.id)).toContain('scene-1-subscene-1-handout-1')
  })

  it('persists workingSet and ignores it during materialisation', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Working Set Plan',
      workingSet: ['proposals/scenes/greybacks-departure', 'proposals/npcs/brynja'],
      scenes: [
        {
          id: 'scene-1',
          label: 'The Greyback Departure',
          kind: 'opening',
          order: 10,
          summary: 'Set the departure tone.',
          artifactRef: 'proposals/scenes/greybacks-departure',
          npcs: [],
          places: [],
          adversaries: [],
          items: [],
          clueRefs: [],
          handoutRefs: [],
          factionRefs: [],
          beats: [{ id: 'beat-departure', label: 'Departure', desc: 'The ship leaves.', prose: 'A cold wind takes the deck.' }],
          facts: [],
          handouts: [],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [],
    })

    const result = service.readChapterPlan('chapter-3')
    const materialized = service.materializeChapterPlan('chapter-3')

    expect(result.plan.workingSet).toEqual(['proposals/scenes/greybacks-departure', 'proposals/npcs/brynja'])
    expect(materialized.bundle.scenes?.scenes[0]?.notesMd).toContain('Artifact: `proposals/scenes/greybacks-departure`')
  })

  it('materialises a chapter plan into tracker-facing state files when all refs are promoted', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'The Weight of Witness',
      scenes: [
        {
          id: 'scene-1',
          label: 'The Greyback Departure',
          kind: 'opening',
          order: 10,
          summary: 'Set the departure tone.',
          artifactRef: 'proposals/scenes/greybacks-departure',
          npcs: ['proposals/npcs/brynja'],
          places: [],
          adversaries: ['proposals/ledger-keeper'],
          items: [],
          clueRefs: ['proposals/clues/hidden-ledger'],
          handoutRefs: ['proposals/handouts/mathr-note'],
          factionRefs: [],
          beats: [{ id: 'beat-departure', label: 'Departure', desc: 'The ship leaves.', prose: 'A cold wind takes the deck.' }],
          facts: [{ id: 'fact-mathr', label: 'Mathr named', desc: 'The name Mathr appears.' }],
          handouts: [{ id: 'handout-note', label: 'Mathr Note', desc: 'A folded note.' }],
          triggers: [{ on: 'fact', id: 'fact-mathr', threadId: 'mathr-arithmetic', setStatus: 'hot' }],
        },
      ],
      threads: [{ threadId: 'mathr-arithmetic', hook: 'Mathr pressure builds.', cueSceneIds: ['scene-1'] }],
      checkpoints: [{ id: 'cp-opening', index: 0, label: 'Opening', sceneIds: ['scene-1'], pauseLabel: null }],
    })

    const result = service.materializeChapterPlan('chapter-3')

    expect(result.bundle.chapterId).toBe('chapter-3')
    expect(result.bundle.facts?.facts[0]?.revealed).toBe(false)
    expect(result.bundle.beats?.beats[0]?.completed).toBe(false)
    expect(result.bundle.beats?.beats[0]?.prose).toBe('A cold wind takes the deck.')
    expect(result.bundle.progress?.currentCheckpoint?.id).toBe('cp-opening')
    expect(result.writtenFiles).toContain('corpus/state/chapters/chapter-3/facts.json')
    expect(result.bundle.scenes?.scenes[0]?.notesMd).toContain('Adversaries: `proposals/ledger-keeper`')
    expect(result.bundle.scenes?.scenes[0]?.notesMd).toContain('Clue refs: `proposals/clues/hidden-ledger`')
    expect(result.bundle.scenes?.scenes[0]?.notesMd).toContain('Handout refs: `proposals/handouts/mathr-note`')
    expect(result.bundle.triggers?.triggers).toEqual([
      { on: 'fact', id: 'fact-mathr', threadId: 'mathr-arithmetic', setStatus: 'hot' },
    ])

    const revealResult = service.revealFact('chapter-3', 'fact-mathr')
    expect(revealResult.worldThreads.threads.find((thread: { id: string }) => thread.id === 'mathr-arithmetic')?.currentStatus).toBe('hot')
  })

  it('materialises only selected scenes when sceneIds are provided', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Partial materialisation',
      scenes: [
        {
          id: 'scene-1',
          label: 'Selected scene',
          kind: 'opening',
          order: 10,
          summary: 'This scene should materialise.',
          artifactRef: 'proposals/scenes/greybacks-departure',
          npcs: [],
          places: [],
          adversaries: [],
          items: [],
          clueRefs: [],
          handoutRefs: [],
          factionRefs: [],
          beats: [{ id: 'beat-selected', label: 'Selected beat', desc: 'Kept in tracker.' }],
          facts: [],
          handouts: [],
          triggers: [],
        },
        {
          id: 'scene-2',
          label: 'Unselected scene',
          kind: 'middle',
          order: 20,
          summary: 'This scene should stay in the plan only.',
          artifactRef: 'proposals/scenes/greybacks-departure',
          npcs: [],
          places: [],
          adversaries: [],
          items: [],
          clueRefs: [],
          handoutRefs: [],
          factionRefs: [],
          beats: [{ id: 'beat-unselected', label: 'Unselected beat', desc: 'Should not materialise.' }],
          facts: [],
          handouts: [],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [
        { id: 'cp-1', index: 0, label: 'Opening', sceneIds: ['scene-1', 'scene-2'], pauseLabel: null },
      ],
    })

    const result = service.materializeChapterPlan('chapter-3', { sceneIds: ['scene-1'] })

    expect(result.bundle.scenes?.scenes.map((scene: { id: string }) => scene.id)).toEqual(['scene-1'])
    expect(result.bundle.beats?.beats.map((beat: { id: string }) => beat.id)).toEqual(['beat-selected'])
    expect(result.bundle.progress?.checkpoints?.[0]?.recap).toEqual(['Selected scene'])
  })

  it('allows rematerialisation of a completed-but-unsealed tracker scene', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Completed but unsealed chapter',
      scenes: [
        {
          id: 'scene-1',
          label: 'Checked-off scene',
          kind: 'opening',
          order: 10,
          summary: 'This scene will be checked complete without being sealed.',
          artifactRef: 'proposals/scenes/greybacks-departure',
          beats: [],
          facts: [],
          handouts: [],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [],
    })

    service.materializeChapterPlan('chapter-3')
    const completed = service.setSceneCompletion('chapter-3', 'scene-1', true)

    expect(completed.scenes?.scenes[0]?.completed).toBe(true)
    expect(completed.scenes?.scenes[0]?.played).toBeUndefined()
    expect(completed.scenes?.scenes[0]?.materializationLocked).toBeUndefined()

    // A bare tracker checkbox is not the same as a genuine seal — it must not
    // block rematerialisation of the scene.
    const rematerialized = service.materializeChapterPlan('chapter-3', { sceneIds: ['scene-1'] })
    expect(rematerialized.bundle.scenes?.scenes[0]?.id).toBe('scene-1')
  })

  it('blocks rematerialisation of a scene that has actually been sealed', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Played lock chapter',
      scenes: [
        {
          id: 'scene-1',
          label: 'Played scene',
          kind: 'opening',
          order: 10,
          summary: 'This scene will be played.',
          artifactRef: 'proposals/scenes/greybacks-departure',
          beats: [],
          facts: [],
          handouts: [],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [],
    })

    service.materializeChapterPlan('chapter-3')
    service.setSceneCompletion('chapter-3', 'scene-1', true)
    service.sealCompletedScenes('chapter-3')

    try {
      service.materializeChapterPlan('chapter-3', { sceneIds: ['scene-1'] })
      throw new Error('Expected sealed scene materialisation to fail.')
    } catch (error) {
      expect(error).toBeInstanceOf(StateServiceError)
      expect((error as StateServiceError).statusCode).toBe(409)
      expect((error as StateServiceError).issues).toContain(
        'scene-1 is locked after play and cannot be rematerialised.',
      )
    }
  })

  it('seals completed scenes for immutable session summary state', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Seal chapter',
      scenes: [
        {
          id: 'scene-1',
          label: 'First scene',
          kind: 'opening',
          order: 10,
          summary: 'This scene will be sealed.',
          artifactRef: 'proposals/scenes/greybacks-departure',
          beats: [{ id: 'seal-beat', label: 'Seal beat', desc: 'A beat to seal.' }],
          facts: [{ id: 'seal-fact', label: 'Seal fact', desc: 'A fact to seal.' }],
          handouts: [{ id: 'seal-handout', label: 'Seal handout', desc: 'A handout to seal.' }],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [],
    })

    const materialized = service.materializeChapterPlan('chapter-3')
    const factId = materialized.bundle.facts?.facts[0]?.id
    const handoutId = materialized.bundle.handouts?.handouts[0]?.id
    const beatId = materialized.bundle.beats?.beats[0]?.id
    expect(factId).toEqual(expect.any(String))
    expect(handoutId).toEqual(expect.any(String))
    expect(beatId).toEqual(expect.any(String))

    service.revealFact('chapter-3', factId!)
    service.postHandout('chapter-3', handoutId!)
    service.markBeat('chapter-3', beatId!)
    service.setSceneCompletion('chapter-3', 'scene-1', true)
    const sealed = service.sealCompletedScenes('chapter-3')
    const scene = sealed.scenes?.scenes[0]

    expect(scene?.completed).toBe(true)
    expect(scene?.played).toBe(true)
    expect(scene?.playedAt).toEqual(expect.any(String))
    expect(scene?.materializationLocked).toBe(true)

    try {
      service.setSceneCompletion('chapter-3', 'scene-1', false)
      throw new Error('Expected sealed scene mutation to fail.')
    } catch (error) {
      expect(error).toBeInstanceOf(StateServiceError)
      expect((error as StateServiceError).statusCode).toBe(409)
      expect((error as StateServiceError).issues).toContain('scene-1 is sealed for session summary.')
    }

    for (const [label, action, issue] of [
      ['fact', () => service.hideFact('chapter-3', factId!), `${factId} is sealed for session summary.`],
      ['handout', () => service.unpostHandout('chapter-3', handoutId!), `${handoutId} is sealed for session summary.`],
      ['beat', () => service.unmarkBeat('chapter-3', beatId!), `${beatId} is sealed for session summary.`],
    ] as const) {
      try {
        action()
        throw new Error(`Expected sealed ${label} mutation to fail.`)
      } catch (error) {
        expect(error).toBeInstanceOf(StateServiceError)
        expect((error as StateServiceError).statusCode).toBe(409)
        expect((error as StateServiceError).issues).toContain(issue)
      }
    }
  })

  it('only seals scenes at or before the current checkpoint, leaving future scenes rematerialisable', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Checkpoint-scoped seal chapter',
      scenes: [
        {
          id: 'scene-1',
          label: 'Reached scene',
          kind: 'opening',
          order: 10,
          summary: 'The party has actually played this scene.',
          artifactRef: 'proposals/scenes/greybacks-departure',
          beats: [],
          facts: [],
          handouts: [],
          triggers: [],
        },
        {
          id: 'scene-2',
          label: 'Unreached scene',
          kind: 'encounter',
          order: 20,
          summary: 'The party has not reached this scene yet.',
          artifactRef: 'proposals/scenes/greybacks-departure',
          beats: [],
          facts: [],
          handouts: [],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [{ id: 'checkpoint-scene-1', index: 0, label: 'Reached scene', sceneIds: ['scene-1'] }],
    })

    service.materializeChapterPlan('chapter-3')
    // Both scenes are checked off in the tracker, but only scene-1 is actually at the current checkpoint.
    service.setSceneCompletion('chapter-3', 'scene-1', true)
    service.setSceneCompletion('chapter-3', 'scene-2', true)

    const sealed = service.sealCompletedScenes('chapter-3')
    const scenesById = new Map(sealed.scenes?.scenes.map((scene) => [scene.id, scene]))

    expect(scenesById.get('scene-1')?.played).toBe(true)
    expect(scenesById.get('scene-1')?.materializationLocked).toBe(true)
    expect(scenesById.get('scene-2')?.played).toBeUndefined()
    expect(scenesById.get('scene-2')?.materializationLocked).toBeUndefined()

    const rematerialized = service.materializeChapterPlan('chapter-3', { sceneIds: ['scene-2'] })
    expect(rematerialized.bundle.scenes?.scenes.find((scene) => scene.id === 'scene-2')?.id).toBe('scene-2')
  })

  it('materialising a subset of scenes preserves tracked state for scenes outside the selection', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Additive materialize chapter',
      scenes: [
        {
          id: 'scene-1',
          label: 'First scene',
          kind: 'opening',
          order: 10,
          summary: 'The opening scene.',
          beats: [{ id: 'beat-1', label: 'Beat one', desc: 'A beat.' }],
          facts: [{ id: 'fact-1', label: 'Fact one', desc: 'A fact.' }],
          handouts: [{ id: 'handout-1', label: 'Handout one', desc: 'A handout.' }],
          triggers: [],
        },
        {
          id: 'scene-2',
          label: 'Second scene',
          kind: 'middle',
          order: 20,
          summary: 'A middle scene.',
          beats: [],
          facts: [],
          handouts: [],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [{ id: 'cp-1', index: 0, label: 'First', sceneIds: ['scene-1'] }],
    })

    const firstMaterialize = service.materializeChapterPlan('chapter-3')
    const factId = firstMaterialize.bundle.facts?.facts.find((fact) => fact.scene === 'scene-1')?.id
    const handoutId = firstMaterialize.bundle.handouts?.handouts.find((handout) => handout.scene === 'scene-1')?.id
    const beatId = firstMaterialize.bundle.beats?.beats.find((beat) => beat.scene === 'scene-1')?.id

    service.revealFact('chapter-3', factId!)
    service.postHandout('chapter-3', handoutId!)
    service.markBeat('chapter-3', beatId!)
    service.setSceneCompletion('chapter-3', 'scene-1', true)
    const sealed = service.sealCompletedScenes('chapter-3')
    expect(sealed.scenes?.scenes.find((scene) => scene.id === 'scene-1')?.played).toBe(true)

    // Author a new scene into the plan, as if adding to an already-partially-played chapter.
    service.writeChapterPlan('chapter-3', {
      title: 'Additive materialize chapter',
      scenes: [
        {
          id: 'scene-1',
          label: 'First scene',
          kind: 'opening',
          order: 10,
          summary: 'The opening scene.',
          beats: [{ id: 'beat-1', label: 'Beat one', desc: 'A beat.' }],
          facts: [{ id: 'fact-1', label: 'Fact one', desc: 'A fact.' }],
          handouts: [{ id: 'handout-1', label: 'Handout one', desc: 'A handout.' }],
          triggers: [],
        },
        {
          id: 'scene-2',
          label: 'Second scene',
          kind: 'middle',
          order: 20,
          summary: 'A middle scene.',
          beats: [],
          facts: [],
          handouts: [],
          triggers: [],
        },
        {
          id: 'scene-3',
          label: 'New scene',
          kind: 'middle',
          order: 30,
          summary: 'A newly authored scene.',
          beats: [],
          facts: [],
          handouts: [],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [{ id: 'cp-1', index: 0, label: 'First', sceneIds: ['scene-1'] }],
    })

    const result = service.materializeChapterPlan('chapter-3', { sceneIds: ['scene-3'] })

    expect(result.skippedLockedSceneIds).toEqual([])
    expect(result.bundle.scenes?.scenes.map((scene) => scene.id).sort()).toEqual(['scene-1', 'scene-2', 'scene-3'])
    const scene1 = result.bundle.scenes?.scenes.find((scene) => scene.id === 'scene-1')
    expect(scene1?.played).toBe(true)
    expect(scene1?.materializationLocked).toBe(true)
    expect(result.bundle.facts?.facts.find((fact) => fact.id === factId)?.revealed).toBe(true)
    expect(result.bundle.handouts?.handouts.find((handout) => handout.id === handoutId)?.posted).toBe(true)
    expect(result.bundle.beats?.beats.find((beat) => beat.id === beatId)?.completed).toBe(true)
    expect(result.bundle.progress?.currentCheckpoint?.id).toBe('cp-1')
  })

  it('materialising every scene again silently skips already-sealed scenes instead of blocking the whole request', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Full replan chapter',
      scenes: [
        {
          id: 'scene-1',
          label: 'First scene',
          kind: 'opening',
          order: 10,
          summary: 'The opening scene.',
          beats: [],
          facts: [],
          handouts: [],
          triggers: [],
        },
        {
          id: 'scene-2',
          label: 'Second scene',
          kind: 'middle',
          order: 20,
          summary: 'A middle scene.',
          beats: [],
          facts: [],
          handouts: [],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [{ id: 'cp-1', index: 0, label: 'First', sceneIds: ['scene-1'] }],
    })

    service.materializeChapterPlan('chapter-3')
    service.setSceneCompletion('chapter-3', 'scene-1', true)
    service.sealCompletedScenes('chapter-3')

    const result = service.materializeChapterPlan('chapter-3')
    expect(result.skippedLockedSceneIds).toEqual(['scene-1'])
    const scene1 = result.bundle.scenes?.scenes.find((scene) => scene.id === 'scene-1')
    expect(scene1?.played).toBe(true)
    expect(scene1?.materializationLocked).toBe(true)
  })

  it('preserves sourceRef provenance on linked beats and facts through materialize', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'Linked beat/fact chapter',
      scenes: [
        {
          id: 'scene-1',
          label: 'First scene',
          kind: 'opening',
          order: 10,
          summary: 'The opening scene.',
          beats: [{ id: 'scene-1-beat-1', label: 'Linked beat', desc: 'A linked beat', sourceRef: 'beats/some-beat' }],
          facts: [{ id: 'scene-1-fact-1', label: 'Linked fact', desc: 'A linked fact', sourceRef: 'facts/some-fact' }],
          handouts: [],
          triggers: [],
        },
      ],
      threads: [],
      checkpoints: [],
    })

    const result = service.materializeChapterPlan('chapter-3')
    const { plan } = service.readChapterPlan('chapter-3')
    const scene = plan.scenes.find((entry) => entry.id === 'scene-1')
    const allBeats = [...scene!.beats, ...scene!.subscenes.flatMap((subscene) => subscene.beats)]
    const allFacts = [...scene!.facts, ...scene!.subscenes.flatMap((subscene) => subscene.facts)]
    expect(allBeats.find((beat) => beat.id === 'scene-1-beat-1')?.sourceRef).toBe('beats/some-beat')
    expect(allFacts.find((fact) => fact.id === 'scene-1-fact-1')?.sourceRef).toBe('facts/some-fact')
    expect(result.bundle.facts?.facts.length).toBeGreaterThan(0)
  })

  it('rejects duplicate item ids and triggers that do not target the same segment', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    try {
      service.writeChapterPlan('chapter-3', {
        title: 'Invalid trigger plan',
        scenes: [
          {
            id: 'scene-1',
            label: 'First',
            kind: 'opening',
            order: 10,
            summary: '',
            beats: [],
            facts: [{ id: 'shared-id', label: 'First fact' }, { id: 'shared-id', label: 'Duplicate fact' }],
            handouts: [],
            triggers: [{ on: 'fact', id: 'other-fact', threadId: 'mathr-arithmetic', setStatus: 'hot' }],
          },
          {
            id: 'scene-2',
            label: 'Second',
            kind: 'middle',
            order: 20,
            summary: '',
            beats: [],
            facts: [{ id: 'other-fact', label: 'Other fact' }],
            handouts: [],
            triggers: [],
          },
        ],
        threads: [{ threadId: 'mathr-arithmetic', hook: '', cueSceneIds: [] }],
        checkpoints: [],
      })
      throw new Error('Expected invalid trigger plan to fail.')
    } catch (error) {
      expect(error).toBeInstanceOf(StateServiceError)
      expect((error as StateServiceError).issues).toEqual(expect.arrayContaining([
        'scene-1 trigger fact:other-fact must reference a fact in the same segment.',
      ]))
    }
  })

  it('allows the same short fact id in a scene and a nested subscene', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    const result = service.writeChapterPlan('chapter-3', {
      title: 'Scoped facts',
      scenes: [
        {
          id: 'scene-1',
          label: 'First',
          kind: 'opening',
          order: 10,
          summary: '',
          beats: [],
          facts: [{ id: 'fact-1', label: 'Scene fact' }],
          handouts: [],
          subscenes: [
            {
              id: 'scene-1-subscene-1',
              label: 'Inner',
              summary: '',
              order: 10,
              purpose: '',
              location: '',
              pressure: '',
              choices: [],
              clues: [],
              failure: '',
              exitState: '',
              beats: [],
              facts: [{ id: 'fact-1', label: 'Nested fact' }],
              handouts: [],
            },
          ],
          encounters: [],
          triggers: [],
        },
      ],
      threads: [{ threadId: 'mathr-arithmetic', hook: '', cueSceneIds: [] }],
      checkpoints: [],
    })

    expect(result.plan.scenes[0]?.facts[0]?.id).toBe('fact-1')
    expect(result.plan.scenes[0]?.subscenes[0]?.facts[0]?.id).toBe('fact-1')
  })

  it('rejects triggers for plan threads that are absent from world thread state', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    try {
      service.writeChapterPlan('chapter-3', {
        title: 'Unknown world thread plan',
        scenes: [
          {
            id: 'scene-1',
            label: 'First',
            kind: 'opening',
            order: 10,
            summary: '',
            beats: [],
            facts: [{ id: 'fact-mathr', label: 'Mathr named' }],
            handouts: [],
            triggers: [{ on: 'fact', id: 'fact-mathr', threadId: 'missing-world-thread', setStatus: 'hot' }],
          },
        ],
        threads: [{ threadId: 'missing-world-thread', hook: '', cueSceneIds: [] }],
        checkpoints: [],
      })
      throw new Error('Expected missing world thread plan to fail.')
    } catch (error) {
      expect(error).toBeInstanceOf(StateServiceError)
      expect((error as StateServiceError).issues).toContain(
        'scene-1 trigger fact:fact-mathr references unknown world thread "missing-world-thread".',
      )
    }
  })

  it('rejects materialisation when the plan still references unpromoted artifacts', () => {
    const root = makeStateFixture()
    cleanupRoots.push(root)
    const service = createStateService(root)

    service.writeChapterPlan('chapter-3', {
      title: 'The Weight of Witness',
      scenes: [
        {
          id: 'scene-1',
          label: 'The Greyback Departure',
          kind: 'opening',
          order: 10,
          summary: 'Set the departure tone.',
          artifactRef: 'proposals/scenes/greybacks-departure',
          npcs: [],
          places: [],
          adversaries: [],
          items: ['proposals/mathr-token'],
          clueRefs: ['proposals/clues/hidden-ledger'],
          handoutRefs: ['proposals/handouts/mathr-note'],
          factionRefs: ['proposals/factions/mathr-cell'],
          beats: [],
          facts: [],
          handouts: [],
        },
      ],
      threads: [],
      checkpoints: [],
    })

    try {
      service.materializeChapterPlan('chapter-3')
      throw new Error('Expected materialisation to fail.')
    } catch (error) {
      expect(error).toBeInstanceOf(StateServiceError)
      expect((error as StateServiceError).statusCode).toBe(409)
      expect((error as StateServiceError).issues).toContain(
        'scene-1 items reference proposals/mathr-token is reviewed, not promoted.',
      )
      expect((error as StateServiceError).issues).toContain(
        'scene-1 factionRefs reference proposals/factions/mathr-cell is reviewed, not promoted.',
      )
    }
  })
})
