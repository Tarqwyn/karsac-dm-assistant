---
id: scenes/06-the-helpful-local-overview-a-traveller-heading-south
proposal_type: scene
title: 06 — The Helpful Local
status: promoted
canonical: provisional
visibility: dm-only
source_prompt: >-
  Revision of the existing promoted Scene 6 (The Helpful Local / The Unseen
  Listener). Corrects a direction/destination inconsistency against the rest of
  Chapter 3 — the promoted version has the party heading south to Yngondi, while
  every other Chapter 3 document has them heading north to Valweg, and the
  promoted version's own Exit State already routes the intelligence leak to
  "Valweg's reeve system," a different city than its stated destination.
  Restores ai_review recommendation R07 (a DM-Only callout on what the traveller
  knows and who paid him), marked applied but never added to the promoted body.
  This revision additionally addresses a validator pass: softened the Exit
  State's cosmological phrasing to an inference rather than a confirmed fact,
  unified the abandoned-boot clue wording between Scene 3 and the Turn section,
  flagged the manifest's missing canon entry, kept the proposed NPC name (Skuli)
  out of related.npcs pending his own canon file, reframed the Dramatic Question
  to avoid overstating Jarl Mathr's personal involvement, and folded the Lines
  to Inhabit content into DM-Only rather than a freestanding section.
route_profile: state
related:
  chapters:
    - the-road-north
  places:
    - places/the-road-north
    - places/valweg
  npcs: []
  items:
    - items/the-bone-disc
    - items/the-pryzi-key
  factions: []
  scenes: []
  adversaries: []
  threads: []
  events: []
pending_npc_stubs:
  - name: Skuli
    proposed_id: npcs/skuli
    status: not yet promoted — no canon file exists
    note: >-
      Proposed working name for the Traveller, introduced in this scene's body.
      Deliberately left out of related.npcs above since no matching registry
      entry exists yet; add npcs/skuli here once a standalone NPC proposal for
      him has been promoted.
pending_item_dependency:
  item: the manifest (referred to in Starting State and Player Knowledge)
  status: >-
    No standalone canon entry (e.g. items/the-manifest) has been confirmed to
    exist. This proposal references it as though it's an established object —
    verify or create that entry before promoting this scene, or soften the
    references below if it turns out not to exist as its own item file.
promote_target: corpus/planning/scenes
summary: >-
  A weary, genial traveller shares the party's fire, establishes their origin,
  destination, and general cargo through warm conversation, and is gone by dawn
  — footprints heading the same direction as the party, proof he was never just
  passing through.
reviewed: true
review_status: approved
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-07-17T12:49:47.692Z'
  verdict: warn
  summary: >-
    The proposal is well-structured, internally consistent, and incorporates
    several important corrections over the promoted version. A small number of
    issues remain: a lore mismatch with the Pryzi Key's canon location, a
    reference to "documents relating to the Pryzi vault" that implies party
    possession of the key (which is canonically in Yantravaq hands), and a minor
    structural redundancy. All are fixable with patches or notes.
  recommendations:
    - id: R01
      severity: error
      description: >-
        Player Knowledge states the party is aware of 'documents relating to the
        Pryzi vault and the Shadow-Walkers.' The Pryzi Key canon file is
        explicit: the key was taken by two Shadow-Walkers aboard a Lösweg
        fishing trawler and is currently in Yantravaq possession — the party
        does not have it. If 'documents relating to the Pryzi vault' is meant to
        refer only to the manifest (a separate pending item), that must be
        stated clearly to avoid implying the party holds key-related Pryzi
        material they do not canonically possess.
      type: text_patch
      find: documents relating to the Pryzi vault and the Shadow-Walkers
      replace: >-
        documents relating to the Shadow-Walkers — specifically the manifest
        (see pending_item_dependency) — and the bone disc; they do not hold the
        Pryzi Key, which is in Yantravaq possession
      applied: true
    - id: R02
      severity: error
      description: >-
        The Opening Image describes 'the bundle of documents half-visible at the
        top of the party's pack' and the Escalation has Skuli asking 'What's in
        that bundle you carry?' — both implying the bundle contains documents.
        Combined with the uncorrected Player Knowledge phrasing (see R01), a DM
        running this cold could wrongly conclude the party is carrying
        Pryzi-vault documents including the key. The Opening Image reference
        should be scoped to the manifest only, consistent with the
        pending_item_dependency note.
      type: text_patch
      find: >-
        his eyes lingering too long on the bundle of documents half-visible at
        the top of the party's pack
      replace: >-
        his eyes lingering too long on the bundle — the manifest, rolled and
        half-visible at the top of the party's pack (see
        pending_item_dependency)
      applied: true
    - id: R03
      severity: warning
      description: >-
        The Escalation section has Skuli's gaze settle on 'the outline of the
        bone disc through the cloth of the nearest pack.' Per the Bone Disc
        canon file, the disc has been warm since Halvash and several people have
        noticed the warmth without mentioning it. A DM running this scene should
        be prompted to consider whether Skuli notices the warmth if he gets
        close — this is a canon-established sensory property that could enrich
        or complicate the encounter. Add a brief DM note.
      type: text_patch
      find: >-
        his gaze settling on the outline of the bone disc through the cloth of
        the nearest pack, just a moment too long.
      replace: >-
        his gaze settling on the outline of the bone disc through the cloth of
        the nearest pack, just a moment too long. *(DM note: the disc has been
        warm since Halvash — if Skuli gets close enough, he may react to the
        heat through the cloth; this is a canon property, handle it at your
        discretion.)*
      applied: true
    - id: R04
      severity: warning
      description: >-
        The Escalation mentions 'whispers of a reeve's corruption' and the DM
        dialogue includes 'Heard the reeve's been lining pockets.' The Valweg
        canon file confirms reeve corruption is real (it's referenced in the
        reeve system context), but the specific tax dispute in Törweg that Skuli
        mentions is presented as knowledge the party hasn't heard from anyone
        they've spoken to. This is a useful detail but the DM needs to know
        whether this is invented flavour Skuli uses, or a real canon event Skuli
        actually knows about. Currently ambiguous — the DM-Only section should
        clarify.
      type: text_patch
      find: 'He is a link in a chain, not the chain itself'
      replace: >-
        He is a link in a chain, not the chain itself. The tax dispute in Törweg
        he references is real enough as local gossip — he picked it up on the
        road, not from his handler. It is not secret knowledge; it is the kind
        of thing a well-travelled man would know. Its use here is to sound
        credible, not to reveal classified information.
      applied: true
    - id: R05
      severity: warning
      description: >-
        'Chapter Purpose,' 'Scene Purpose,' and 'Central Pressure'/'Core
        Pressure' are structurally redundant — the proposal carries two
        near-identical purpose statements and two near-identical pressure
        statements (one set under the chapter-level headers, one under the
        scene-level headers). This creates confusion about which is
        authoritative and adds length without value. The DM should consolidate
        to one Purpose and one Pressure section before promotion.
      type: note
      applied: true
    - id: R06
      severity: suggestion
      description: >-
        The proposed NPC name Skuli is tracked under pending_npc_stubs to avoid
        registry validation failure — this is correct. However, the body text
        uses 'Skuli' freely throughout (DM-Only, Suggested State Updates, scene
        headers). If the name is later changed during stub creation, it will
        need to be updated in multiple places. Consider using a consistent
        inline marker like 'Skuli [pending stub]' on first use only, so
        find-and-replace is easier.
      type: note
      applied: true
    - id: R07
      severity: suggestion
      description: >-
        The Exit State says the party suspects their movements are 'being
        reported toward Valweg ahead of their own arrival.' The Valweg canon
        confirms it is the seat of Jarl Mathr's formal authority and home of the
        inner council — this framing is lore-consistent and the softened
        language (suspicion, not confirmed mechanism) is appropriate. No change
        needed, flagging as a pass for the DM's awareness.
      type: note
      applied: true
reviewed_at: '2026-07-17T12:51:13.576Z'
name: 06 — The Helpful Local
type: scene
promoted_from: >-
  corpus/proposals/scenes/06-the-helpful-local-overview-a-traveller-heading-south.proposed.md
promoted_at: '2026-07-17T12:51:18.084Z'
---
# Chapter Outline: The Unseen Listener

## Corpus Flags — check before promoting over the existing entry

- **Direction and destination corrected.** The currently-promoted version has the party "travelling south towards Yngondi" throughout. Every other Chapter 3 document has them travelling north from Törweg toward Valweg, and this scene's own Exit State already sends the intelligence leak to "Valweg's reeve system" — a different city than the stated destination. That's an internal contradiction inside the promoted version itself. Corrected to north/Valweg throughout below.
- **Footprints reframed as a result.** "Heading north, away from Yngondi" only makes sense for a southbound party. Corrected to: heading north, the same direction the party is travelling — the traveller moving fast, ahead of them, to report before they arrive, not fleeing at random.
- **R07 restored.** The original ai_review recommended a DM-Only callout on what the traveller knows, who paid him, and where he reports — marked `applied: true` but absent from the promoted body. Recovered from the original source_prompt and added below.
- **`related` trimmed.** The promoted version's related list included places and NPCs from unrelated South Dock / Chapter 2 material — inherited chapter-level tags, not content that appears in this scene. Trimmed to what's actually used.
- **Manifest dependency flagged.** See `pending_item_dependency` in frontmatter — this scene references "the manifest" as though it has its own canon entry; unconfirmed.
- **Traveller named, kept out of the registry-checked field.** Proposing **Skuli** — tracked under `pending_npc_stubs` in frontmatter rather than `related.npcs`, since no canon file exists for him yet and adding him there would fail registry validation.
- **Cosmological phrasing softened.** The Exit State no longer states as fact that Mathr's network causally routes through Valweg's reeve system — that relationship isn't canonised. Reframed as the party's own inference.
- **`status: draft` isn't valid** — corrected to `proposed`.

## Chapter Purpose

To illustrate the pervasive nature of Jarl Mathr's influence through a seemingly innocuous encounter, revealing that his network extends beyond obvious agents and into the everyday populace. This establishes a baseline understanding of how information flows within Lösweg, setting the stage for future investigations and highlighting the difficulty in isolating Jarl Mathr's direct involvement. The chapter serves as an intelligence trap, demonstrating that even casual conversation can be leveraged against the party.

## Starting State

The party is travelling north from Törweg toward Valweg. They have been on the road for several days and are currently stopping at a roadside camp somewhere between Karveld and Valweg. They possess the manifest and the bone disc. *(See pending_item_dependency above — the manifest's canon status as a standalone item entry is unconfirmed.)*

## Player Knowledge

Existing player knowledge is as detailed in the campaign state document. Specifically, they are aware of:
- Their general destination (Valweg)
- The fact that they've been travelling for a period of time
- That they possess documents relating to the Shadow-Walkers — specifically the manifest (see pending_item_dependency) — and the bone disc; they do not hold the Pryzi Key, which is in Yantravaq possession

## Core Pressure

The party must navigate an interaction with a seemingly friendly traveller without revealing more information than necessary, while also discerning the true nature of his interest. They are under pressure to maintain their operational security against a subtle form of intelligence gathering.

## Scene Spine

### Scene 1 — The Shared Fire
- Purpose: Establish the encounter and initial social dynamic. Introduce the traveller and his friendly demeanour.
- Location: Roadside camp, evening.
- Pressure: The traveller's persistent questions about their journey, origin, and possessions feel overly calibrated. He is genuinely warm but intensely curious.
- Choices: Engage openly; engage cautiously; refuse engagement; test him directly.
- Clues: His detailed knowledge of Valweg politics in general terms; subtle probing into their purpose in Valweg.
- Failure: The party dismisses his questions as harmless curiosity and reveals more information than they should.
- Exit State: An initial assessment of his intentions is made, but no clear conclusion has been reached.

### Scene 2 — Valweg's Troubles
- Purpose: Deepen the social interaction while further probing the party's knowledge and motivations. The traveller shares opinions on local politics, subtly steering the conversation to elicit more.
- Location: Roadside camp, continuing from Scene 1.
- Pressure: The traveller's opinions are provocative and designed to gauge the party's reactions. He steers toward Valweg's unrest and corruption specifically.
- Choices: Agree with his assessments (reveals alignment); disagree (risks confrontation); deflect (raises his suspicion instead).
- Clues: His opinions are slightly biased or inaccurate, suggesting an agenda beyond conversation. He asks leading questions about their reasons for travelling to Valweg.
- Failure: The party becomes embroiled in a heated debate, revealing more than intended.
- Exit State: Suspicion is heightened, but concrete evidence remains elusive.

### Scene 3 — Footprints in the Morning
- Purpose: Confirm the traveller's unusual behaviour and solidify his role as an intelligence operative.
- Location: Outside the roadside camp, morning after Scene 2.
- Pressure: The party discovers the traveller's footprints leading north — the same direction they themselves are travelling, not away from it.
- Choices: Investigate the footprints (costs time); discuss the situation amongst themselves; ignore the footprints (misses the clue).
- Clues: The footprints are deep and deliberate. A single abandoned boot near the fire, its leather worn in a way that doesn't match the rest of his kit — a sign of hasty, deliberate departure rather than a casual one.
- Failure: The party dismisses the footprints as insignificant, missing the implication that Valweg may learn they're coming.
- Exit State: The party understands they've been read, and that their information is likely moving north ahead of them.

## End Conditions

The chapter concludes when the party fully understand that they were being observed and come to suspect their information is reaching a contact within Valweg ahead of their own arrival. They are left with the unsettling realisation that seemingly innocuous interactions can have significant consequences.

## Suggested State Updates After Play

- New NPC: the Traveller — proposed name **Skuli**, pending his own canon file (see pending_npc_stubs).
- Thread update: if you're tracking an "Operation Mathr" thread, add a note that the party's information has been passed on via this roadside encounter, likely routed north toward Valweg through Mathr's network — framed as the party's working suspicion, not a confirmed mechanism.
- Player knowledge: add "The Helpful Local — Intelligence Trap" to player knowledge, marking their experience with subtle manipulation.

## Starting Emotional State

Cautious optimism — the party is making progress toward Valweg and feeling relatively safe on their journey. This will be challenged by the unsettling nature of the encounter.

## Central Pressure

Maintaining operational security while interacting with a seemingly friendly local who is subtly probing for information.

## Scene Purpose

To create a tense, socially charged encounter that masks an intelligence operation. The scene forces players to navigate a seemingly benign interaction that subtly probes their secrets, revealing how Jarl Mathr's influence operates through ordinary people rather than overt agents. It challenges the party to balance trust, caution, and the risk of exposure in a moment that feels personal and intimate rather than confrontational.

## Opening Image

A weary but genial traveller, his cloak patched and his boots muddy from the road, approaches the party's fire. His smile is warm, his voice carries the rough edge of someone who's spent years trading stories in taverns. He offers a flask of amber liquor and settles cross-legged on the ground, his eyes lingering too long on the bundle — the manifest, rolled and half-visible at the top of the party's pack (see pending_item_dependency). The air is thick with the scent of woodsmoke and the faint metallic tang of distant rain.

## Dramatic Question

Can the party trust this traveller's friendliness without betraying their mission — or will their attempts to mask their true purpose only feed a network that doesn't need any single person to have planned this encounter for it to work?

## Escalation

The traveller's questions grow more precise: "How long have you been travelling?" "What's in that bundle you carry?" "You're heading to Valweg, aren't you?" His curiosity is disarming, but his knowledge of Valweg's politics is unnervingly specific — mentions of a recent tax dispute in Törweg, whispers of a reeve's corruption that the party hasn't overheard from anyone they've actually spoken to. He leans in too close when discussing their reasons for travelling, his gaze settling on the outline of the bone disc through the cloth of the nearest pack, just a moment too long. *(DM note: the disc has been warm since Halvash — if Skuli gets close enough, he may react to the heat through the cloth; this is a canon property, handle it at your discretion.)*

## Turn

At dawn, the party notices the traveller's footprints — deep, deliberate, and heading north, the same direction they themselves are travelling. A single boot lies abandoned near the fire, its leather worn in a way that suggests it's not his usual footwear, or was never his at all. He is gone. No farewell, no sound of departure. Only the prints and the boot by the ashes.

## Exit State

The party comes away believing they've been read by a man who may believe he was acting on someone else's behalf entirely — perhaps paid to gather exactly this kind of information without ever being told why. The footprints are enough to convince them the conversation was never incidental. Though he doesn't know Jarl Mathr's name, the party is left suspecting — not confirmed, just suspecting — that their movements are now being reported toward Valweg ahead of their own arrival. The road ahead feels less like a path to Valweg and more like a corridor of unseen watchers, whether or not that suspicion turns out to be the whole picture.

## DM-Only

*Restored from the original source_prompt (ai_review R07, previously unimplemented) and consolidated with table-ready dialogue in one place, so nothing here gets silently dropped by a validator that discards freestanding non-schema sections.*

**What Skuli actually knows:** He received coin from someone passing through the last settlement and believed it was payment for something else entirely — a delivery, a favour, nothing to do with spying. He is not malicious and not aware of what he actually did. He doesn't know who ultimately receives the information, only that he was asked to take note of northbound travellers asking after Valweg or carrying anything unusual, and to mention it when he next passes a particular contact point further up the road. He is a link in a chain, not the chain itself. The tax dispute in Törweg he references is real enough as local gossip — he picked it up on the road, not from his handler. It is not secret knowledge; it is the kind of thing a well-travelled man would know. Its use here is to sound credible, not to reveal classified information. — if the party ever catches him, he has almost nothing to give up, because almost nothing was ever explained to him. Do not let players (or the DM, mid-session) treat this as evidence that Jarl Mathr personally arranged this encounter — the network is diffuse enough that no one architect needs to exist for it to function.

**Lines to Inhabit:**
- Arriving: "Mind if I share your fire? Long way to the next one, and mine's gone out."
- "How long have you been on the road, if you don't mind my asking?"
- "And what's in the bundle — no offence meant, just habit of a man who's had things stolen before."
- "Valweg, is it? Rough season for it. Heard the reeve's been lining pockets that shouldn't be lined. Tax business too, over in Törweg — but I suppose you'd have heard that already, coming from that way."
- If pressed on how he knows so much: "Man hears things, travelling as much as I do. Comes with the boots."
