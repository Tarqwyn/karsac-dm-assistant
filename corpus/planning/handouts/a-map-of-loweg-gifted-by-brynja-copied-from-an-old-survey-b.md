---
id: handout/a-map-of-loweg-gifted-by-brynja-copied-from-an-old-survey-b
proposal_type: handout
title: 'Brynja''s Map of the North Road '
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-07-04T13:12:48.551Z'
gateway_build: 'karsac-registry@1.0.0#2026-07-04T10:51:16.006Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  A map of loweg gifted by brynja Copied from an old survey, but the roads
  haven't moved and neither have the fords. It'll serve you better than
  guesswork. Keep it dry.
route_profile: item-design
validation:
  status: fail
  issues:
    - >-
      FAIL: Canonical item state change: proposal implies a new state for
      "Ashvein" without corpus-established support.
    - >-
      WARN: visibility/content mismatch: dm-only proposal contains a player_safe
      section and should be reviewed before promotion.
repair_log:
  pruned_sections: []
  auto_repairs: []
  false_positives_suppressed: []
related:
  chapters: []
  sessions: []
  factions: []
  places:
    - places/losweg
    - places/bay-of-whales
    - places/valweg
    - places/kroshonok
    - places/isle-of-mist
  npcs:
    - npcs/brynja-thorgrimsdotter
  items: []
  scenes: []
  adversaries: []
  threads: []
  events: []
promote_target: corpus/planning/handouts
summary: Törweg toward Valweg requires a map
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-07-04T13:18:58.094Z'
  verdict: fail
  summary: >-
    1 registry ID(s) need fixing. The proposal introduces "Ashvein" as a named
    entity with an implied state change, but this term appears nowhere in the
    canon entities provided and has no corpus-established support. Additionally,
    the dm-only handout contains a player_safe section which creates a
    visibility/content mismatch that needs review before promotion.
  recommendations:
    - id: reg-fix-0
      severity: error
      type: metadata
      description: >-
        Registry fix: remove `entity-cards/places/torweg` from related.places —
        no canonical match found in the entity index
      field: related.places
      value: null
      applied: true
    - id: rec-01
      severity: error
      type: note
      description: >-
        The validation failure flags a canonical item state change for 'Ashvein'
        — but the word 'Ashvein' does not appear anywhere in the proposal body
        as written. This strongly suggests the proposal was generated from or
        associated with a source document that references 'Ashvein' (possibly as
        an item, location, or NPC), and that reference was either stripped out
        or belongs to a companion file. The DM must: (1) identify what 'Ashvein'
        refers to in the broader corpus, (2) determine whether this handout
        implies a new state for it (e.g. if the Loweg Survey Map reveals,
        transfers, or alters something called Ashvein), and (3) either add
        explicit in-body text that acknowledges the existing canon state of
        Ashvein, or remove/revise the content that triggers the state change.
        This cannot be resolved by a text patch until the DM clarifies the
        Ashvein connection.
      applied: true
    - id: rec-02
      severity: error
      type: note
      description: >-
        The proposal body uses 'Loweg' throughout (e.g. 'A map of Loweg',
        'routes through Loweg') but the canon corpus consistently uses 'Lösweg'
        for the nation and its sub-regions (Törweg, Valweg, Kroshonok). 'Loweg'
        is not a recognised canonical place name. If this is intended to refer
        to Lösweg or a sub-region of it, every instance must be corrected to the
        canon spelling. If 'Loweg' is a deliberate new place name, it requires a
        corpus entry before this handout can reference it — which would itself
        be a new canonical item requiring support.
      applied: true
    - id: rec-03
      severity: warning
      type: text_patch
      description: >-
        The Physical Description section uses 'Provisional:' as an inline label
        mid-paragraph, which is an authoring artefact and not table-ready prose.
        It should be integrated naturally or removed.
      find: >-
        Provisional: The map appears aged, with some discoloration along the
        edges.
      replace: 'The map appears aged, with some discoloration along the edges.'
      applied: true
    - id: rec-04
      severity: warning
      type: note
      description: >-
        Visibility/content mismatch: this handout is marked dm-only in its
        metadata but contains an explicit '## player_safe' section with content
        intended to be read aloud or handed to players. Before promotion, the DM
        must decide: (a) if this is a dm-only file, the player_safe section
        should be extracted into a separate player-facing handout file, or (b)
        if this is a mixed-visibility file, the top-level visibility flag must
        be updated to 'mixed' and the corpus visibility conventions followed for
        split-section files.
      applied: true
    - id: rec-05
      severity: warning
      type: note
      description: >-
        The dm_only section states 'This is a copy of an older survey
        commissioned by Brynja.' Canon establishes Brynja Thorgrimsdotter as
        head of the Törweg council — not a surveyor or historical commissioner
        of cartographic records. While this is not an outright contradiction
        (council heads can commission surveys), the claim that she commissioned
        the original survey should be verified against any Brynja-related canon
        files for consistency, particularly given her stated knowledge state and
        the 41-year timeline of her council service.
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-07-04T13:20:08.022Z'
name: 'Brynja''s Map of the North Road '
type: handout
promoted_from: >-
  corpus/proposals/handouts/a-map-of-loweg-gifted-by-brynja-copied-from-an-old-survey-b.proposed.md
promoted_at: '2026-07-04T13:20:10.962Z'
---
# Item: Brynja's Map of the North Road 

## Physical Description

A map of Loweg. The material is not specified but implied to be durable enough for surveying. Roads and fords are depicted, indicating it's a survey of existing routes. It has been copied from an older document. Its size and shape are not specified. The map appears aged, with some discoloration along the edges.

## DM-Only — Narrative Significance

The map provides accurate information about the established routes through Loweg, bypassing the need for potentially dangerous or time-consuming guesswork when traveling. This allows players to navigate more efficiently and avoid unexpected obstacles. It subtly suggests a history of surveying and cartography in this region.

## player_safe

The map depicts roads and fords within Loweg. The lines representing these features are clear, but the paper shows signs of age. It feels relatively sturdy.

## dm_only

This is a copy of an older survey commissioned by Brynja. The original surveyor was likely employed to chart safe passage routes through Loweg for trade or military purposes. Finding this map proves that Brynja has access to (or control over) historical records and resources. Reveal the map when players are planning travel through Loweg, particularly if they express uncertainty about the best route or are considering a dangerous shortcut.

## How Players Encounter It

Brynja gifts the map to the party, emphasizing its importance for safe passage through Loweg and instructing them to "Keep it dry."
