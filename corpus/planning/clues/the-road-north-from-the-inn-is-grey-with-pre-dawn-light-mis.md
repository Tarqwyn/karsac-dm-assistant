---
id: clue/scrap-of-cloth
proposal_type: clue
title: Scrap of Grey-Blue Cloth
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-07-04T16:27:05.613Z'
gateway_build: 'karsac-registry@1.0.0#2026-07-04T10:51:16.006Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  The road north from the inn is grey with pre-dawn light, mist low over the
  ditches on either side. Whoever came for the pack didn't come through the
  door.

  A gap in the fence behind the stable — old, but the boards there are freshly
  disturbed, moss scraped clean where a hand or knee pressed through. Footprints
  beyond it, two sets, careful and close together, heading away from the inn
  rather than toward it. They don't wander. Whoever left them knew exactly where
  they were going before they arrived.

  Caught on the broken edge of the fence board, a scrap of cloth — dark,
  well-made, a shade of grey-blue that doesn't belong to any local homespun. It
  matches nothing worn by the warriors at the hearth last night.

  (DM: DC 13 Survival or Investigation to read the footprints as moving with
  purpose, not searching — confirms this wasn't opportunistic. DC 12 Insight, if
  the party questions Oddvar, confirms he's shocked and frightened, not
  performing — he didn't know.)
route_profile: item-design
validation:
  status: warning
  issues:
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
  places: []
  npcs: &ref_0
    - npcs/oddvar
  items:
    - items/the-scroll-case
  scenes: []
  adversaries: []
  threads: []
  events: []
promote_target: corpus/planning/clues
summary: >-
  A scrap of unfamiliar grey-blue cloth found at the inn's stable fence,
  evidence the scroll-case theft was carried out by outsiders.
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-07-04T16:33:10.878Z'
  verdict: fail
  summary: >-
    1 registry ID(s) need fixing. The proposal is structurally sound and
    lore-consistent, but has one blocking validation failure: the NPC registry
    path for Oddvar is wrong. There is also a minor warning about the
    dm-only/player_safe visibility mismatch that needs DM sign-off before
    promotion.
  recommendations:
    - id: reg-fix-0
      severity: error
      type: metadata
      description: >-
        Registry fix: remove `places/the-wrong-inn` from related.places — no
        canonical match found in the entity index
      field: related.places
      value: null
      applied: true
    - id: fix-oddvar-npc-path
      severity: error
      description: >-
        The frontmatter NPC reference 'npcs/oddvar' is not present in the NPC
        registry, causing a hard validation failure. The canon file for Oddvar
        must be registered under the correct ID. Based on the canon entity
        provided, the file should be referenced as 'npcs/oddvar' — but if the
        registry uses a different slug (e.g. 'npcs/oddvar-innkeeper' or
        similar), the frontmatter must be updated to match the registered ID
        exactly. The DM must confirm the correct registry slug for Oddvar and
        update the related.npcs field accordingly.
      type: metadata
      field: related.npcs
      value: *ref_0
      applied: true
    - id: note-oddvar-registry-registration
      severity: error
      description: >-
        If 'npcs/oddvar' does not yet exist in the NPC registry at all (i.e.
        Oddvar has not been promoted to canon as an NPC file), this clue cannot
        be promoted until Oddvar's NPC file is created and registered first. The
        DM must ensure the Oddvar NPC entry is promoted to the canon corpus and
        appears in the registry before this clue is re-validated.
      type: note
      applied: true
    - id: warn-visibility-player-safe-in-dm-only
      severity: warning
      description: >-
        This proposal is marked dm-only in its frontmatter but contains a
        'player_safe' section. Before promotion, the DM should decide: (a) if
        the proposal should be reclassified as mixed visibility so the
        player_safe block can be surfaced to players, or (b) if it should remain
        dm-only and the player_safe section should be removed or folded into the
        dm_only block. As written, the player_safe section describes what the
        cloth looks and feels like — information the players would naturally
        observe — so reclassifying as mixed visibility is likely the correct
        resolution.
      type: note
      applied: true
    - id: player-safe-oddvar-reference
      severity: suggestion
      description: >-
        The player_safe section currently reads '…not anything worn by Oddvar or
        his patrons.' Mentioning Oddvar by name in a player-facing block is fine
        if the party already knows him, but if this clue is discovered before
        the party has been introduced to the innkeeper, his name will be
        meaningless or confusing at the table. Consider replacing the name with
        a description to keep the block self-contained.
      type: text_patch
      find: not anything worn by Oddvar or his patrons.
      replace: not anything worn by the innkeeper or his patrons.
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-07-04T16:33:51.071Z'
name: Scrap of Grey-Blue Cloth
type: clue
promoted_from: >-
  corpus/proposals/clues/the-road-north-from-the-inn-is-grey-with-pre-dawn-light-mis.proposed.md
promoted_at: '2026-07-04T16:33:52.943Z'
---

# Item: Scrap of Grey-Blue Cloth

## Physical Description

A small scrap of cloth, roughly rectangular, dark grey-blue, tightly woven. The edges are ragged, torn rather than cut. It does not match any local homespun.

## DM-Only — Narrative Significance

The cloth confirms the theft was carried out by outsiders unconnected to the inn's own traffic, entering and leaving by a hidden route rather than through the common room. It is the first physical evidence the party has that someone beyond Mathr's warriors is taking a direct interest in what they carry.

## player_safe

The cloth is dark grey-blue, tightly woven, torn rather than cut. It doesn't match any fabric the party has seen locally — not the warriors' gear, not anything worn by the innkeeper or his patrons.

## dm_only

This cloth belongs to whoever took the scroll case — not to Mathr's warriors, who wore no such colour at the hearth. Its origin is deliberately unidentified; do not name a faction or employer at this point. This is the same unresolved thread carried over from Chapter 1: someone took a specific interest in the scroll case before the party ever reached Halvash, and this scrap is evidence of continued interest, not a new answer. Reveal only that it belongs to outsiders with no connection to the inn's usual traffic — hold the "who" open for Valweg.

## How Players Encounter It

The players find the scrap of cloth caught on the broken edge of a fence board behind the stable, near where two sets of purposeful footprints lead away from the inn. DC 13 Survival or Investigation reads the footprints as moving with intent rather than searching — confirms this wasn't opportunistic. DC 12 Insight, if the party questions Oddvar, confirms his shock and fear are genuine — he didn't know.
