/**
 * isDmSectionTitle/filterPlayerContent previously required an exact-match
 * heading title ("DM-Only", "Secrets", "Future", "Spoilers"), so the
 * corpus-wide "## DM-Only Notes" convention silently failed to gate — that
 * content leaked straight into player-mode prompts. This pins the
 * prefix-match fix so headings like "DM-Only Notes" or "Future Growth
 * (DM-Only)" are recognized, while unrelated headings are not.
 */
import { describe, expect, it } from 'vitest'
import { filterPlayerContent, isDmSectionTitle } from '../src/ask'

describe('isDmSectionTitle', () => {
  it('matches exact known titles', () => {
    expect(isDmSectionTitle('DM-Only')).toBe(true)
    expect(isDmSectionTitle('DM Only')).toBe(true)
    expect(isDmSectionTitle('Secrets')).toBe(true)
    expect(isDmSectionTitle('Future')).toBe(true)
    expect(isDmSectionTitle('Spoilers')).toBe(true)
  })

  it('matches the DM-Only Notes convention used across the adversary corpus', () => {
    expect(isDmSectionTitle('DM-Only Notes')).toBe(true)
    expect(isDmSectionTitle('Future Growth (DM-Only)')).toBe(true)
  })

  it('does not match unrelated headings, including near-miss prefixes', () => {
    expect(isDmSectionTitle('Overview')).toBe(false)
    expect(isDmSectionTitle('Secretary\'s Notes')).toBe(false)
  })
})

describe('filterPlayerContent', () => {
  it('strips a "## DM-Only Notes" section from player-mode content', () => {
    const content = [
      '## Overview',
      'Public description.',
      '',
      '## DM-Only Notes',
      'Secret motive and stat block internals.',
      '',
      '## Tactics',
      'More public content.',
    ].join('\n')

    const filtered = filterPlayerContent(content)
    expect(filtered).toContain('Public description.')
    expect(filtered).toContain('More public content.')
    expect(filtered).not.toContain('Secret motive')
  })
})
