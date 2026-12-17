---
id: npcs/dugwebs-messenger
proposal_type: npc
title: Dugweb's Messenger
canonical: provisional
visibility: dm-only
status: promoted
created_at: '2026-08-04T14:12:00.000Z'
gateway_build: null
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  Unnamed role NPC for Chapter 4 Session 1, Scenes 5-6. King Dugweb's messenger,
  pursued by Valweg Operatives at the rope yard, carries the written charge
  (Handout 3). Deliberately unnamed by default; the table may name him if
  needed.
route_profile: npc-design
related:
  chapters:
    - chapters/the-city-that-agreed
  sessions: []
  factions:
    - factions/house-mathr
  places:
    - places/valweg
  npcs:
    - npcs/king-dugweb
  items: []
  scenes:
    - scenes/c4s1-05-the-rope-yard
    - scenes/c4s1-06-dugwebs-charge
  adversaries:
    - adversaries/valweg-operatives
  threads: []
  events: []
promote_target: corpus/planning/npcs
summary: >-
  King Dugweb's messenger, pursued at the rope yard in Scene 5, carrying the
  written charge delivered in Scene 6.
name: Dugweb's Messenger
type: npc
promoted_from: corpus/proposals/npcs/dugwebs-messenger.proposed.md
promoted_at: '2026-08-05T07:43:44.752Z'
---

# NPC: Dugweb's Messenger (Provisional — Unnamed Role NPC)

> **Cross-reference:** Sent by `npcs/king-dugweb` (canon). No new Dugweb
> entity is being introduced.

## Role

An agent of King Dugweb, sent ahead of his own arrival to observe Valweg
quietly. Discovered and pursued by Valweg Operatives in Scene 5; his fate
sets `dugweb_messenger_state` for the rest of the chapter.

## Physical Bearing

Travel-worn, deliberately unremarkable — trained to pass as an ordinary
traveller rather than to look capable. Under pursuit, he is fast and
resourceful rather than a fighter.

## What They Want

To survive and deliver his charge (Handout 3) to trustworthy hands. He is
not attached to the party specifically — any safe delivery satisfies his
task.

## What They Hide

That he already suspects the audience prepared for Dugweb's arrival has been
altered — he was sent partly to confirm this, and the pursuit itself is
confirmation.

## can_know

- The full content of Dugweb's written charge (Handout 3).
- That he has been followed and is being actively hunted.
- That the three-week clock to Dugweb's arrival is real and approaching.

## must_not_know

- Who specifically ordered the pursuit — he knows he's being hunted, not by
  whom or on whose authority.
- Anything about the Truthspeaker's disappearance or the twelve artefacts —
  his mission and the party's are independent threads that happen to
  intersect here.

## Dramatic Utility

Gives the rope-yard encounter a concrete stake beyond "combat happens" and
delivers clue graph step 4 regardless of whether he personally survives, via
the coat-lining contingency. His survival state is one of the session's four
tracked consequence variables (`dugweb_messenger_state`).

## player_safe

A stranger, clearly out of his depth in a fight, running for his life
through the rope yard with something worth protecting.

## dm_only

Keep unnamed unless the table specifically wants to carry him forward as a
recurring contact — several `dugweb_messenger_state` values (`alive_*`)
support that if the DM wants it, but nothing requires it.

## Lines to Inhabit

- Mid-chase, if the party intervene: "Don't — let them have me, just get this to someone who can read it!"
- If he survives and briefs the party: "Observe the Jarl, he said. I didn't expect to be doing it with someone's knife at my back."
- If cornered and desperate: "It's sewn into the lining. If I don't make it, cut the coat, not me."
