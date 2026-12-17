---
id: npcs/skuli
proposal_type: npc
title: Skuli
status: promoted
canonical: provisional
visibility: dm-only
source_prompt: >-
  The roadside traveller for Chapter 3, Scene 6 (The Helpful Local / The Unseen
  Listener) — a genuinely warm, chatty stranger who shares the party's fire,
  extracts their origin, destination, and general cargo through ordinary-seeming
  conversation, and is gone by dawn. He is a minor, unwitting link in Jarl
  Mathr's information network, not a trained agent — paid for something he
  believed was unrelated, and unaware of who ultimately receives what he passes
  on.
route_profile: npc-design
related:
  chapters: []
  sessions: []
  factions: []
  places:
    - places/the-road-north
  npcs: &ref_0
    - npcs/jarl-mathr
  items: []
  events: []
promote_target: corpus/planning/npcs
summary: >-
  Skuli, a wandering traveller who shares the party's campfire and is gone by
  dawn — an unwitting, low-level link in Jarl Mathr's information network, not a
  trained agent.
reviewed: true
review_status: approved
tags: {}
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-07-17T13:46:51.020Z'
  verdict: warn
  summary: >-
    The two validation failures are both triggered by the same underlying issue:
    the validator flagged "Jarl Mathr" appearing twice in the proposal body
    without a clear disambiguation marker at the point of each occurrence. The
    proposal has already added a cross-reference block at the top, but the
    validator requires the conflict to be explicitly resolved per-instance. The
    fixes below address both occurrences. No lore contradictions were found;
    Skuli is well-constructed and consistent with the canon Jarl Mathr entity.
  recommendations:
    - id: fix-mathr-ref-1
      severity: error
      description: >-
        First validation failure: 'Jarl Mathr' in the must_not_know section is
        flagged as a character conflict. Annotate the reference inline so the
        validator can resolve it unambiguously to npcs/jarl-mathr without
        relying solely on the top-level cross-reference block.
      type: text_patch
      find: >-
        Anything about Jarl Mathr specifically — he has never heard the name and
        should not recognise it if a player says it aloud.
      replace: >-
        Anything about Jarl Mathr (`npcs/jarl-mathr`) specifically — he has
        never heard the name and should not recognise it if a player says it
        aloud.
      applied: true
    - id: fix-mathr-ref-2
      severity: error
      description: >-
        Second validation failure: 'Jarl Mathr' in the dm_only section is
        flagged as a second character conflict. Annotate this occurrence inline
        as well so both instances are unambiguously resolved to npcs/jarl-mathr.
      type: text_patch
      find: >-
        Do not let players, or the DM mid-session, treat him as evidence that
        Jarl Mathr personally arranged this encounter
      replace: >-
        Do not let players, or the DM mid-session, treat him as evidence that
        Jarl Mathr (`npcs/jarl-mathr`) personally arranged this encounter
      applied: true
    - id: add-related-npcs-metadata
      severity: warning
      description: >-
        The proposal has no frontmatter related.npcs field explicitly linking to
        npcs/jarl-mathr. Adding this ensures the corpus index correctly surfaces
        Skuli when querying entities related to Jarl Mathr, and prevents future
        validator ambiguity.
      type: metadata
      field: related.npcs
      value: *ref_0
      applied: true
    - id: note-skuli-no-id
      severity: warning
      description: >-
        The proposal has no frontmatter canon_id field. A stable file ID (e.g.
        npcs/skuli-roadside-traveller) should be assigned before promotion so
        other corpus entries can reference this NPC unambiguously.
      type: note
      applied: true
    - id: note-törweg-spelling
      severity: suggestion
      description: >-
        The settlement name 'Törweg' appears in both the can_know section and in
        Skuli's dialogue lines. Confirm this matches the canonical spelling used
        elsewhere in the corpus (compare with 'Valweg', 'Karveld', 'Lösweg')
        before promotion to avoid a silent place-name inconsistency.
      type: note
      applied: true
reviewed_at: '2026-07-17T13:49:11.917Z'
name: Skuli
type: npc
promoted_from: corpus/proposals/npcs/skuli.proposed.md
promoted_at: '2026-07-17T13:49:14.744Z'
---
# NPC: Skuli (The Roadside Traveller)

> **Cross-reference:** "Jarl Mathr" in this proposal refers to the canon entity `npcs/jarl-mathr`. No new Mathr entity is being introduced.

## Role

A wandering traveller who shares the party's campfire for a night on the road between Karveld and Valweg. Not a trained operative — an ordinary, well-travelled man who was paid, once, by someone passing through his last settlement, and believed the payment was for something unrelated to spying. He extracts information from the party through genuine, warm conversation, then leaves before dawn to pass it on further up the road.

## Physical Bearing

Road-worn but not rough — patched cloak at both elbows, boots carrying at least two days of mud. Moves unhurried, hands visible, a little apologetic about approaching a stranger's fire. His smile is easy and doesn't look rehearsed, because it isn't. Carries himself like a man who has shared a hundred fires and expects this to be one more unremarkable one.

## What They Want

To pass a pleasant evening, genuinely — and, underneath that, to note down enough about the party (origin, destination, general cargo, how long they've been travelling) to satisfy whatever he was actually asked to watch for. He does not experience these two motives as being in conflict.

## What They Hide

That he was paid, once, by someone passing through his last settlement, and believed it was for something else entirely — a delivery, a favour, nothing to do with watching travellers. He doesn't think of himself as hiding anything, because he doesn't know he's part of anything worth hiding.

## can_know

- General, current road gossip: a recent tax dispute in Törweg, picked up from other travellers, not from any handler — ordinary knowledge for a well-travelled man, not privileged information.
- Vague opinions on Valweg's politics — corruption rumours, unrest — again from ordinary road-talk, not from any secret source.
- That he was asked to take note of northbound travellers asking after Valweg or carrying anything unusual, and to mention it at a particular contact point further up the road.

## must_not_know

- Who ultimately receives the information he passes on. He has no name, no face, no organisation to attach it to.
- Anything about Jarl Mathr (`npcs/jarl-mathr`) specifically — he has never heard the name and should not recognise it if a player says it aloud.
- Anything about the bone disc, the manifest's contents, the Pryzi vault, or Shadow-Walkers. His curiosity about the party's pack is generic ("what are you carrying"), not informed by any prior knowledge of what's actually in it.

## Dramatic Utility

Delivers the chapter's midpoint turn: the moment the party understands they are not just being watched from a distance, they are being known, by ordinary people who talk. He should never read as a villain — the discomfort is entirely in realising how little malice the system requires to function. If caught or confronted, he has almost nothing to give up, because almost nothing was ever explained to him.

## player_safe

A genial, road-worn traveller who shares the party's fire, trades stories, and is unnervingly well-informed about Valweg's politics for someone claiming to be a wandering trader — though nothing he says should feel like a lie in the moment.

## dm_only

He received coin from someone passing through his last settlement and believed it was payment for something else entirely. He is not malicious and not aware of what he actually did. He doesn't know who ultimately receives the information, only that he was asked to note northbound travellers asking after Valweg or carrying anything unusual, and to mention it at a particular contact point further up the road. He is a link in a chain, not the chain itself. The tax dispute he mentions is real, ordinary gossip he picked up on the road — not secret knowledge, not evidence of a privileged source. Its function in the scene is to sound credible, not to reveal that he's connected to anything. Do not let players, or the DM mid-session, treat him as evidence that Jarl Mathr (`npcs/jarl-mathr`) personally arranged this encounter — the network is diffuse enough that no single architect needs to exist for it to function. He leaves before dawn, without waking anyone and without any sound of departure — ordinary woodcraft skill is a sufficient explanation and doesn't need to be anything stranger.

## Lines to Inhabit

- Arriving: "Mind if I share your fire? Long way to the next one, and mine's gone out."
- Offering the flask: "Not much, but it takes the edge off the cold. Go on."
- Early, easy: "Roads have been quiet this season. Too quiet, if you ask me — makes a man glad of company."
- "How long have you been on the road, if you don't mind my asking?"
- "And what's in the bundle — no offence meant, just habit of a man who's had things stolen before."
- "Valweg, is it? Rough season for it. Heard the reeve's been lining pockets that shouldn't be lined. Tax business too, over in Törweg — but I suppose you'd have heard that already, coming from that way."
- If pressed on how he knows so much: "Man hears things, travelling as much as I do. Comes with the boots."
