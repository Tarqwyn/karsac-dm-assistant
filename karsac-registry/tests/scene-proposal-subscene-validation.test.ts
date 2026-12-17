import { describe, it, expect } from 'vitest'
import { extractProposedSubscenes } from '../src/proposals/sceneSubsceneStructure.js'
import { validateProposalContent } from '../src/proposals/proposalValidator.js'
import { getProposalFolder, getPromoteTarget } from '../src/proposals/proposalContractsLoader.js'
import type { ProposalFrontmatter } from '../src/proposals/proposalTypes.js'

const ENRICHED_SCENE_BODY = `
# Scene 1 — After the Four

## Scene Purpose

Give the party room to absorb the previous fight.

## Scene Spine

### Subscene 1.1 — Breath After Violence

**Summary:** The party secure the site, tend wounds and decide what to do.

**Order:** 1

**Purpose:** Change the register from combat to uneasy investigation.

**Location:** The road and broken verge where the fight ended.

**Pressure:** The party do not know whether more shadow-stalkers are nearby.

**Choices:**

- Tend the wounded before searching the site.
- Question a surviving shadow-stalker.

**Clues:**

- Their equipment is Yngondi, but one object was wrapped separately.

**Failure:** The scene does not block if the party rush on.

**Exit State:** The immediate danger is contained.

#### Beats

1. Let the silence after combat land.
2. Ask who tends the fallen and who watches the road.

#### Facts

- The four adversaries are Yngondi shadow-stalkers.

#### Handouts

- Optional: Bone Passage Mark image or physical prop.

### Subscene 1.2 — Permission, Not Belonging

**Summary:** Examination of the bone disc shows it is a carried authority.

**Order:** 2

**Purpose:** Establish the bone mark as a passage token.

**Location:** The same roadside site.

**Pressure:** The obvious conclusion is that the mark belongs to the shadow-walkers.

**Choices:**

- Compare the disc with known symbols.

**Clues:**

- It is not worn, displayed or incorporated into Yngondi equipment.

**Failure:** A mistaken conclusion is allowed to stand.

**Exit State:** The party know the shadow-walkers were moving under another power's permission.

#### Beats

1. Draw attention to how the disc was stored.

#### Facts

- The bone passage marks do not belong to the shadow-walkers.

#### Handouts

- Bone Passage Mark.
`.trim()

const LIGHTWEIGHT_SCENE_BODY = `
# Scene 2 — A Quiet Crossing

## Scene Purpose

Let the party rest.

## Scene Spine

### Subscene 2.1 — Fording the Stream

**Order:** 1

### Subscene 2.2 — First Watch

**Order:** 2
`.trim()

function makeFrontmatter(overrides: Partial<ProposalFrontmatter> = {}): ProposalFrontmatter {
  return {
    id: 'proposals/test-scene',
    proposal_type: 'scene',
    title: 'Test Scene',
    status: 'proposed',
    canonical: 'provisional',
    visibility: 'dm-only',
    created_at: new Date().toISOString(),
    source_prompt: 'A test prompt describing a scene with subscenes.',
    route_profile: 'state',
    validation: { status: 'pass', issues: [] },
    related: { chapters: [], sessions: [], factions: [], places: [], npcs: [], items: [] },
    promote_target: 'corpus/planning/scenes',
    summary: 'A test scene summary that is long enough to pass validation checks.',
    ...overrides,
  }
}

describe('extractProposedSubscenes', () => {
  it('parses a fully enriched multi-subscene scene body', () => {
    const subscenes = extractProposedSubscenes(ENRICHED_SCENE_BODY)
    expect(subscenes).toHaveLength(2)

    expect(subscenes[0]).toMatchObject({
      id: 'subscene-1-1',
      label: 'Breath After Violence',
      order: 1,
      purpose: 'Change the register from combat to uneasy investigation.',
      location: 'The road and broken verge where the fight ended.',
    })
    expect(subscenes[0].choices).toHaveLength(2)
    expect(subscenes[0].clues).toHaveLength(1)
    expect(subscenes[0].beats).toHaveLength(2)
    expect(subscenes[0].facts).toHaveLength(1)
    expect(subscenes[0].handouts).toHaveLength(1)

    expect(subscenes[1]).toMatchObject({ id: 'subscene-1-2', label: 'Permission, Not Belonging', order: 2 })
  })

  it('parses a lightweight scene body with only id/label/order', () => {
    const subscenes = extractProposedSubscenes(LIGHTWEIGHT_SCENE_BODY)
    expect(subscenes).toHaveLength(2)
    expect(subscenes[0]).toMatchObject({ id: 'subscene-2-1', label: 'Fording the Stream', order: 1 })
    expect(subscenes[0].purpose).toBeUndefined()
    expect(subscenes[0].beats).toBeUndefined()
    expect(subscenes[1]).toMatchObject({ id: 'subscene-2-2', label: 'First Watch', order: 2 })
  })

  it('returns an empty array for a scene body with no subscenes', () => {
    expect(extractProposedSubscenes('# Scene 3 — No Subscenes\n\nJust prose.')).toEqual([])
  })
})

describe('validateProposalContent — scene proposal subscenes', () => {
  it('passes a fully enriched multi-subscene scene proposal', () => {
    const result = validateProposalContent(makeFrontmatter(), ENRICHED_SCENE_BODY, 'scene')
    expect(result.status).not.toBe('fail')
  })

  it('passes a lightweight scene proposal with minimal subscene fields', () => {
    const result = validateProposalContent(makeFrontmatter(), LIGHTWEIGHT_SCENE_BODY, 'scene')
    expect(result.status).not.toBe('fail')
  })

  it('fails on duplicate subscene ids', () => {
    const duplicateBody = LIGHTWEIGHT_SCENE_BODY.replace('Subscene 2.2', 'Subscene 2.1')
    const result = validateProposalContent(makeFrontmatter(), duplicateBody, 'scene')
    expect(result.status).toBe('fail')
    expect(result.issues.some((issue) => issue.includes('duplicate subscene id'))).toBe(true)
  })

  it('warns on duplicate subscene order values', () => {
    const duplicateOrderBody = LIGHTWEIGHT_SCENE_BODY.replace('**Order:** 2', '**Order:** 1')
    const result = validateProposalContent(makeFrontmatter(), duplicateOrderBody, 'scene')
    expect(result.issues.some((issue) => issue.includes('duplicate subscene order'))).toBe(true)
  })
})

describe('fact/beat proposal types', () => {
  it('resolve folder and promote target from proposal-contracts.yaml', () => {
    expect(getProposalFolder('fact')).toBe('facts')
    expect(getPromoteTarget('fact')).toBe('corpus/planning/facts')
    expect(getProposalFolder('beat')).toBe('beats')
    expect(getPromoteTarget('beat')).toBe('corpus/planning/beats')
  })

  it('validate as generic proposals with no type-specific failures', () => {
    const factBody = '# Fact: The Bone Mark\n\nThis fact is tracked for the table and is long enough to pass the body-length check.'
    const result = validateProposalContent(
      makeFrontmatter({ proposal_type: 'fact', promote_target: 'corpus/planning/facts' }),
      factBody,
      'fact',
    )
    expect(result.status).not.toBe('fail')
  })
})
