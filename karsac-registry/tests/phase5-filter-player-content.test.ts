/**
 * RFC-0007 Phase 5 audit finding: filterPlayerContent()'s recognized-heading
 * regex didn't match the `## dm_only` / `## player_safe` snake_case headings
 * produced by the proposal-promotion pipeline, so promoted planning files
 * using that template leaked DM-only content in player mode. This pins the
 * fix (isDmSectionTitle now also accepts an underscore separator).
 */
import { describe, expect, it } from 'vitest'
import { filterPlayerContent, isDmSectionTitle } from '../src/ask.js'

describe('isDmSectionTitle', () => {
  it('recognizes DM-Only in space, hyphen, and underscore forms', () => {
    expect(isDmSectionTitle('DM-Only')).toBe(true)
    expect(isDmSectionTitle('DM Only')).toBe(true)
    expect(isDmSectionTitle('dm_only')).toBe(true)
    expect(isDmSectionTitle('DMOnly')).toBe(true)
  })

  it('does not recognize player_safe as a DM section', () => {
    expect(isDmSectionTitle('player_safe')).toBe(false)
  })
})

describe('filterPlayerContent', () => {
  it('strips a snake_case dm_only section', () => {
    const content = [
      '## player_safe',
      '',
      'Found on the ground.',
      '',
      '## dm_only',
      '',
      'Secretly means something else.',
    ].join('\n')

    const result = filterPlayerContent(content)
    expect(result).toContain('Found on the ground.')
    expect(result).not.toContain('Secretly means something else.')
  })

  it('strips YAML frontmatter, including a spoiler summary field, before any heading is reached', () => {
    const content = [
      '---',
      'id: events/example',
      'visibility: mixed',
      'summary: "The reveal: the token is Mathr\'s, not Vane\'s."',
      '---',
      '',
      '# Example',
      '',
      '## Overview',
      '',
      'Player-safe scene description.',
    ].join('\n')

    const result = filterPlayerContent(content)
    expect(result).not.toContain('summary:')
    expect(result).not.toContain("token is Mathr's")
    expect(result).toContain('Player-safe scene description.')
  })
})
