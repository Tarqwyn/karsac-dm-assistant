---
id: npc/ketil
proposal_type: npc
title: Ketil
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-07-17T00:00:00.000Z'
gateway_build: null
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  Welcomer NPC for the Karveld scene (Chapter 3, Scene 05, The Smoothed
  Settlement) — soft social redirect, non-combat, steers strangers away from
  pointed questions. Needed with lines to inhabit for table use.
route_profile: npc-design
related:
  chapters: []
  sessions: []
  factions: []
  places:
    - places/losweg
  npcs: &ref_0
    - npcs/jarl-mathr
  items: []
  scenes: []
  adversaries: []
  threads: []
  events: []
promote_target: corpus/planning/npcs
summary: 'Ketil, Karveld''s Welcomer — soft social redirect NPC, non-combat'
reviewed: true
review_status: approved
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-07-17T08:54:35.721Z'
  verdict: warn
  summary: >-
    The proposal is structurally sound and lore-consistent, but the three
    identical validation failures need resolving via a metadata field that
    explicitly maps "Jarl Mathr" to the canon entity. The cross-reference note
    in the body is correct in intent but the validator needs it surfaced in
    frontmatter. One minor table-usability suggestion is also included.
  recommendations:
    - id: fix-jarl-mathr-conflict-1
      severity: error
      description: >-
        The validator flags 'Jarl Mathr' three times because it finds a corpus
        entity match (npcs/jarl-mathr) but has no frontmatter confirmation that
        this is intentional — not a new entity. Adding a related.npcs metadata
        field that explicitly lists the canon ID tells the validator this
        reference is deliberate and resolves all three identical failures at
        once.
      type: metadata
      field: related.npcs
      value: *ref_0
      applied: true
    - id: fix-jarl-mathr-conflict-2
      severity: error
      description: >-
        The inline cross-reference note is written as a blockquote in the
        proposal body, which the validator does not parse as a machine-readable
        declaration. Replace the loose prose note with a tighter inline anchor
        so the intent is unambiguous in the text as well as in frontmatter.
      type: text_patch
      find: >-
        > **Cross-reference:** "Jarl Mathr" in this proposal refers to the canon
        entity `npcs/jarl-mathr`. No new Mathr entity is being introduced.
      replace: >-
        > **Cross-reference:** All mentions of "Jarl Mathr" in this proposal
        refer exclusively to the existing canon entity `npcs/jarl-mathr`. No new
        or duplicate Mathr entity is introduced here.
      applied: true
    - id: fix-jarl-mathr-conflict-3
      severity: error
      description: >-
        The third validator hit is in the dm_only section, where 'Jarl Mathr'
        appears without any local disambiguation. Adding the canon ID inline
        removes any remaining ambiguity for the validator and for any future DM
        reading the raw file.
      type: text_patch
      find: >-
        Optional flourish, not required lore, cut freely if too cute for a
        background NPC: Ketil genuinely doesn't remember being appointed, and
        nobody in Karveld finds this strange, including Ketil, which echoes Jarl
        Mathr's own "no antecedent recorded" genealogy problem in miniature.
      replace: >-
        Optional flourish, not required lore, cut freely if too cute for a
        background NPC: Ketil genuinely doesn't remember being appointed, and
        nobody in Karveld finds this strange, including Ketil, which echoes Jarl
        Mathr's (`npcs/jarl-mathr`) own "no antecedent recorded" genealogy
        problem in miniature.
      applied: true
    - id: suggest-karveld-canon-link
      severity: suggestion
      description: >-
        Karveld is mentioned throughout as Ketil's town but has no corresponding
        canon entity cited in related.places (if it exists). If a places/karveld
        file exists or is planned, add it to frontmatter so the file is
        discoverable when Karveld is searched. If Karveld is not yet canonised,
        this is a note for the DM to create that entry before promoting Ketil.
      type: note
      applied: true
    - id: suggest-player-safe-label
      severity: suggestion
      description: >-
        The 'player_safe' and 'dm_only' sections use informal headers rather
        than frontmatter fields, which may not be machine-parsed consistently.
        If the corpus schema supports a structured read_aloud or player_safe
        frontmatter key, move the player_safe text there so it can be surfaced
        automatically at the table without the DM having to locate it mid-scene.
      type: note
      applied: true
reviewed_at: '2026-07-17T08:54:55.193Z'
name: Ketil
type: npc
promoted_from: corpus/proposals/npcs/ketil.proposed.md
promoted_at: '2026-07-17T08:54:57.406Z'
---
# NPC: Ketil (Provisional — Welcomer of Karveld)

> **Cross-reference:** All mentions of "Jarl Mathr" in this proposal refer exclusively to the existing canon entity `npcs/jarl-mathr`. No new or duplicate Mathr entity is introduced here.

## Role

Karveld's appointed Welcomer — the town's soft social gatekeeper. Functions as a redirect figure, not confrontation. Not a combatant; if the party escalate to violence, this hands off to a contingency encounter with local enforcement instead.

## Physical Bearing

Middle-aged, dressed plainly and neatly, nothing about his features that lingers in memory, which suits him. Voice is perpetually warm in the professional-host register, deployed constantly rather than situationally. Redirects rather than refuses; never tells a party member no, simply has somewhere better for them to be. Smiles through everything, including moments where a smile doesn't fit, without seeming to notice the mismatch.

## What They Want

To keep Karveld's peace undisturbed. He experiences pointed questions from strangers as a vague, formless threat to the town's harmony, not as anything specific to hide.

## What They Hide

Nothing consciously, and that is the unsettling part of him. He isn't lying when he deflects; he genuinely doesn't have the answers to give, and doesn't notice the gap where they should be.

## can_know

- That he has held the Welcomer role for as long as anyone in town can recall.
- General, harmless pleasantries about Karveld: its produce, its well, generic local colour.
- An instinct, not a directive he could name or attribute to anyone, to steer strangers toward safe, approved topics.

## must_not_know

- Anything about Jarl Mathr's private habits: not sleeping, not eating with others, weeks absent from the hall. That knowledge belongs only to the unsmoothed local.
- The name Vishara, or any cosmological framing of what's happening to his own town.
- Anything about the bone disc, the manifest's significance, or the party's actual mission.

## Dramatic Utility

Provides soft-antagonist pressure without introducing violence or real danger, and gives the DM a concrete pacing mechanism (redirect after two pointed questions in one conversation) rather than an open-ended improv challenge. Optionally doubles as a thematic echo of Jarl Mathr's "no antecedent recorded" problem, noted below.

## player_safe

Ketil is Karveld's Welcomer: unfailingly pleasant, always present when a conversation gets pointed, always has somewhere else for the party to be. Has held the role for as long as anyone in town can recall, including himself.

## dm_only

Mechanical trigger: after the second pointed question inside a single conversation, a name, a date, a specific event, not general chat, Ketil finds a reason to join it within a minute.

Optional flourish, not required lore, cut freely if too cute for a background NPC: Ketil genuinely doesn't remember being appointed, and nobody in Karveld finds this strange, including Ketil, which echoes Jarl Mathr's (`npcs/jarl-mathr`) own "no antecedent recorded" genealogy problem in miniature.

## Lines to Inhabit

- "Now then, you'll want to see the well, everyone does, it's the prettiest thing in Karveld."
- If asked how long he's held the role: "Oh, a good while now. Longer than I'd have guessed, if you'd asked me to count."
- If pushed on who appointed him: "Someone must have, mustn't they. I expect it was very sensible at the time."
- Arriving to redirect: "I do hate to interrupt, but you simply must see the well, before the light goes."
