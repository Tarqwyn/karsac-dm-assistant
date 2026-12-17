import { describe, it, expect } from 'vitest'
import { deriveAliases, addSurnameAliases } from '../src/player/playerBundle.js'
import { retrievePlayerMatches } from '../src/player/playerRetrieval.js'
import type { PlayerEntity } from '../src/player/playerBundle.js'

const ent = (id: string, type: string, title: string, content = ''): PlayerEntity =>
  ({ id, type, title, aliases: deriveAliases(title, []), content: content || title })

describe('player alias derivation', () => {
  it('keeps a three-letter name when only "The" is dropped (The Maw -> Maw)', () => {
    expect(deriveAliases('The Maw', [])).toContain('Maw')
  })
  it('does not use honorifics as aliases', () => {
    expect(deriveAliases('Jarl Mathr', [])).not.toContain('Jarl')
    expect(deriveAliases('Elder Maren', [])).not.toContain('Elder')
  })
  it('adds a unique last name for people, including honorific + single name', () => {
    const es = [ent('npcs/a', 'npc', 'King Dugweb'), ent('npcs/b', 'npc', 'Pell Duvash'), ent('places/x', 'place', 'Old Harbour Tower')]
    addSurnameAliases(es)
    expect(es[0].aliases).toContain('Dugweb')
    expect(es[1].aliases).toContain('Duvash')
    expect(es[2].aliases).not.toContain('Tower')
  })
  it('does not add a last name shared by several people (house names)', () => {
    const es = [ent('npcs/a', 'npc', 'Halvor Vane'), ent('npcs/b', 'npc', 'Kjald Vane')]
    addSurnameAliases(es)
    expect(es[0].aliases).not.toContain('Vane')
    expect(es[1].aliases).not.toContain('Vane')
  })
  it('retrieves a person by last name alone', () => {
    const es = [ent('npcs/a', 'npc', 'King Dugweb'), ent('places/maw', 'place', 'The Maw')]
    addSurnameAliases(es)
    const bundle = { manifest: {} as never, entities: es }
    expect(retrievePlayerMatches('who is Dugweb?', bundle).map(m => m.entity.id)).toEqual(['npcs/a'])
    expect(retrievePlayerMatches('what is in the Maw', bundle).map(m => m.entity.id)).toEqual(['places/maw'])
  })
})
