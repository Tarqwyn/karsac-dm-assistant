---
id: proposals/items/the-wax-tablet-yngondi-report
proposal_type: item
title: "Wax Tablet — Yngondi Report"
status: proposed
canonical: provisional
visibility: player-facing
source_prompt: >-
  Item record for the wax tablet recovered in The Silent Approach — a copy
  of an unsent report or response connected to the Pryzi Mountain vault key,
  per the original scene outline's Scene 2 description. This proposal
  supplies the actual deciphered contents. Distinct from the companion
  handout file (proposals/handouts/the-wax-tablet-yngondi-report), which
  covers the physical object and table presentation only — the two were
  previously colliding on the same id before the handouts/ sub-namespace
  was confirmed; resolved now by inferring the same pattern for items.
route_profile: state
schema_note: >-
  No confirmed "item" proposal schema has been provided yet, unlike npc,
  place, adversary, and now handout. The id namespace (proposals/items/)
  is inferred by extending the now-confirmed proposals/handouts/ pattern —
  reasonable, but not verified. The related-field shape below also follows
  the handout schema's bare-slug, four-key convention (places/concepts/
  npcs/pcs) rather than the fully-qualified ten-key npc/adversary
  convention, since item and handout both read as "content" types rather
  than "entity" types — flagging this as an inference, not a confirmed fact.
related:
  places: [pryzi-mountain-vault]
  concepts: []
  npcs: []
  pcs: [xyrrathh]
promote_target: corpus/planning/items
summary: >-
  The deciphered contents of the wax tablet recovered from a Shadow-Walker
  in The Silent Approach — an unsent status report referencing the Pryzi
  vault, and an order this cell appears to have disregarded.
reviewed: false
review_status: pending
---
# Item: Wax Tablet — Yngondi Report

> **Cross-reference:** Physical description and table-presentation guidance, including the Image Generation Prompt, live in `proposals/handouts/the-wax-tablet-yngondi-report`. This document covers deciphered contents and narrative significance only.

## Overview

A wax tablet recovered on the road, translated by Skuli. It is an unsent reply: the report about the key to the Pryzi Mountain vault was received, the key is not to be moved, no one is to approach the vault, and further instruction will follow. Its symbols give a start on reading the old map.

## Volume One — As Played

> Backfilled 2026-12-16 from session write-ups 08–15. Where this section conflicts with the planning/DM-layer text above, this section records what happened at the table.

- Translated by Skuli (Ch3 S3): an unsent reply — the report about the key to the Pryzi Mountain vault was received; the key is not to be moved; no one is to approach the vault; further instruction will follow. Its symbols give a start on reading the old map.

## DM-Only

### Planning notes (moved from public text 2026-12-17)
### What Deciphering Reveals

*This is DM-facing content to reveal once the party succeeds at translating the script — by whatever means your table uses. Xyrrathh has particular standing here: The Black Question gives him advantage on the Intelligence check to examine it, and he may spend his once-per-long-rest free* identify *if that's the cleanest way to resolve it. Either way, this is his moment mechanically, not just narratively — don't default to a generic party check if he wants to take point.*

The script is brief, functional, and clearly a working note rather than a formal document — consistent with the tablet's physical description as something meant to be scraped clean and reused. Once translated, it reads roughly as:

> *The six sleep still. Vault status unchanged since last report. The phial-bearer travels north among foreign speakers — confirmed sighting, not assumption. Recommend continued observation only. Do not engage. Recovery, if it comes, comes from patience, not from force.*

The instruction is unambiguous: **observe, do not engage.** This cell attacked anyway.

### Player-Safe Summary

The tablet is a status report, clearly meant for someone higher in whatever structure the Shadow-Walkers answer to. It confirms the vault ("the six") is still secure and unchanged, and that Xyrrathh — "the phial-bearer" — has been identified and tracked, not stumbled upon by chance. Most strikingly, it explicitly orders observation only, no engagement. The party was just attacked by Shadow-Walkers acting against their own written orders.

### DM-Only — Significance and Open Threads

- **"The six" almost certainly refers to the six artefacts held in the Pryzi Mountain vault** (see `places/pryzi-mountain-vault`). This is the first documented confirmation, from inside the Shadow-Walkers' own reporting, that the vault's contents are being actively monitored by this network. Treat "the six" as established shorthand going forward rather than reintroducing it each time.
- **The order to observe only, not engage, was disregarded by this cell.** This is a genuine open thread, not a plot hole — leave it open rather than resolving it yourself. Possibilities worth having in your pocket for Scene 3 or later, none of them decided yet: the order is outdated and superseded by verbal instructions not on this tablet; this cell acted on local initiative outside its mandate; something about the phial itself forced their hand in the moment (consistent with it being an active, reactive object rather than an inert target). Don't commit to one until the story needs an answer.
- **The tablet does not name a handler, a location, or Vishara.** Consistent with the base Shadow-Walker's knowledge constraints (`adversaries/yngondi-shadow-walker`, DM-Only: "What this operative must NOT know") — a field report like this wouldn't carry information above the writer's own clearance, and the operative who carried it wouldn't necessarily have read it closely enough to know more than what's written.
- **Does not confirm who "the phial-bearer" report originates from or where it was headed.** It's a copy, per the original scene framing — meaning the original is presumably still in transit or already delivered elsewhere. Worth deciding later whether that has a payoff; not required to resolve now.

### Ambiguities

- Whether this connects to the manifest already carried by the party (`items/the-pryzi-key`, referenced elsewhere as unread) is plausible but unconfirmed. Flag for a DM decision if useful later — don't assume the connection exists just because both mention the vault.
