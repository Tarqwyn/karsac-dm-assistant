import { describe, it, expect } from 'vitest'
import { chunkWriteup, retrieveScenes, labelFromSlug } from '../src/player/playerScenes.js'
import { assemblePlayerPrompt } from '../src/player/playerRetrieval.js'

const para = (w: string, n: number) => Array.from({ length: n }, () => w).join(' ')
const idxOf = (texts: Record<string, string>) => ({ version: 1 as const, sha256: 'x', scenes: Object.entries(texts).map(([id, text]) => ({ id, label: id, text })) })
const emptyBundle = { manifest: {} as never, entities: [] }

describe('player scenes', () => {
  it('labels write-ups from their file slug', () => {
    expect(labelFromSlug('10-session-5-valweg-what-is-said-cannot-be-unsaid')).toBe('Session 5 (Valweg)')
  })
  it('chunks at paragraph boundaries into scenes of bounded size', () => {
    const text = Array.from({ length: 40 }, (_, i) => para(`w${i}`, 60)).join('\n')
    const scenes = chunkWriteup('01-session-1-halvash-x', text)
    expect(scenes.length).toBeGreaterThan(2)
    for (const s of scenes) expect(s.text.split(/\s+/).length).toBeLessThanOrEqual(700)
    expect(scenes.map(s => s.text).join('\n')).toBe(text)
  })
  it('retrieves the scene that contains a distinctive question word', () => {
    const idx = idxOf({ a: 'The roadblock stood across the north road. Soldiers waited.', b: 'A quiet harbour at dawn with gulls.' })
    expect(retrieveScenes('what happened at the roadblock on the north road', idx, [])[0].scene.id).toBe('a')
  })
  it('does not retrieve for unrelated questions', () => {
    const idx = idxOf({ a: 'The roadblock stood across the north road.' })
    expect(retrieveScenes('best pizza topping', idx, [])).toEqual([])
  })
  it('answers from scenes alone only when clearly relevant, otherwise misses (no model call)', () => {
    const filler = Object.fromEntries(Array.from({ length: 60 }, (_, i) => [`f${i}`, `Gulls circled harbour number${i} while sailors coiled rope.`]))
    const idx = idxOf({ a: 'The roadblock stood across the north road. Soldiers waited at the roadblock.', ...filler })
    expect(assemblePlayerPrompt('what is the weather like', emptyBundle, idx)).toBeNull()
    const p = assemblePlayerPrompt('what happened at the roadblock on the north road', emptyBundle, idx)
    expect(p).not.toBeNull()
    expect(p!.messages[0].content).toContain('SESSION WRITE-UP EXCERPTS')
  })
  it('behaves exactly as before when no scene index is supplied', () => {
    expect(assemblePlayerPrompt('what happened at the roadblock', emptyBundle)).toBeNull()
  })
})
