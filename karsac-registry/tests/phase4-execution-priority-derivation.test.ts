/**
 * RFC-0007 Phase 4 — execution/priority are read-time derived views, not new
 * stored fields, over the already-existing played/playedAt/completed and
 * currentStatus fields (Contradictions #1, #2). No consumer wires these into
 * the API, index, or materialiser yet, so this test pins the pure derivation
 * functions directly rather than exercising any read path end-to-end.
 */
import { describe, expect, it } from 'vitest'
import { deriveBeatExecutionState, deriveExecutionState, deriveThreadPriority } from '../../packages/karsac-shared/src/index.js'

describe('deriveExecutionState (ChapterScene/subscene/encounter)', () => {
  it('is "played" when played is true', () => {
    expect(deriveExecutionState({ played: true })).toBe('played')
  })

  it('is "not_played" when played is false or absent', () => {
    expect(deriveExecutionState({ played: false })).toBe('not_played')
    expect(deriveExecutionState({})).toBe('not_played')
  })
})

describe('deriveBeatExecutionState (ChapterBeat)', () => {
  it('is "played" when completed is true', () => {
    expect(deriveBeatExecutionState({ completed: true })).toBe('played')
  })

  it('is "not_played" when completed is false or absent', () => {
    expect(deriveBeatExecutionState({ completed: false })).toBe('not_played')
    expect(deriveBeatExecutionState({})).toBe('not_played')
  })
})

describe('deriveThreadPriority (WorldThread.currentStatus)', () => {
  it.each(['hot', 'simmering', 'dormant', 'closed', 'abandoned'] as const)(
    'passes recognized status %s through unchanged',
    (status) => {
      expect(deriveThreadPriority(status)).toBe(status)
    }
  )

  it('falls back to "dormant" for an unrecognized status string', () => {
    expect(deriveThreadPriority('unknown-value')).toBe('dormant')
  })
})
