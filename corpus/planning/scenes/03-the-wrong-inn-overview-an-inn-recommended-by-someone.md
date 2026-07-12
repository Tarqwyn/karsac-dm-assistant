---
id: scene/03-the-wrong-inn-overview-an-inn-recommended-by-someone
proposal_type: scene
title: |-
  03 — The Wrong Inn

  Overview

  An inn recommended by someone 
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-29T12:31:48.551Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-29T10:56:57.392Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  03 — The Wrong Inn


  Overview


  An inn recommended by someone in the last settlement. The recommendation is
  genuine — the inn is real and the innkeeper is hospitable. But the evening has
  an audience. In the morning, one pack has been searched. Nothing taken. The
  knowledge that someone knew what to look for is the threat.


  Scene Detail


  Purpose: Social pressure and minor combat. Mathr's agents attempt to gather
  intelligence and provoke the party into revealing themselves.


  Location: A settlement inn on the north road. Well-appointed but tense
  atmosphere.


  Pressure: The innkeeper is neutral but not welcoming. Other patrons are
  watching. A group of Mathr's household warriors is present, ostensibly on
  routine business. They are not here by coincidence. Their questions are
  calibrated — names, business, companions, destination. The goal is
  intelligence, not arrest. Arrest would be visible. This is meant to be
  invisible.


  Choices: Lie about their purpose (risk being caught in the lie); tell the
  truth (risk information reaching Mathr); avoid the inn entirely (lose the
  chance to gather local intelligence); confront the warriors directly (risk
  combat).


  Clues: The warriors bear Mathr's token. The innkeeper defers to them. Local
  people are careful not to speak freely in front of them. The inn has a back
  exit.


  Failure: If the party start a fight in the inn, they are detained by Mathr's
  forces and interrogated. If they reveal their true purpose, Mathr learns what
  they are investigating. The combat version — two hired local men follow the
  party out at dawn and take a run at them on the road while the light is still
  poor. They want the pack. They will hurt someone to get it. They will not die
  for it.


  Exit State: The party leave the inn. They understand that whatever they carry
  has been inventoried. Someone knew what to look for before the approach. The
  threat is now explicit.


  DM-Only


  Adversary stat block: 2x hired muscle (thug/bandit base), one visibly nervous,
  morale breaks if one drops or party closes effectively. They were paid in
  coin, payer unknown to them — same Smoothing operational security pattern as
  Ubas Sigurdsson in Törweg.
route_profile: state
validation:
  status: fail
  issues:
    - >-
      FAIL: Prompt/type mismatch: source_prompt appears to request an adversary
      (found: "Adversary") but proposal_type is "scene". Use --type adversary or
      let the router detect it automatically.
repair_log:
  pruned_sections: []
  auto_repairs: []
  false_positives_suppressed: []
related:
  chapters: []
  sessions: []
  factions:
    - factions/torweg-council
  places:
    - places/torweg/south-dock
    - places/torweg
    - places/kroshonok
    - places/pryzi-mountain-vault
  npcs:
    - npcs/ubas-sigurdsson
    - npcs/jarl-mathr
    - npcs/tor-ashfen
  items:
    - items/mathr-token
    - items/the-bone-disc
  scenes: []
  adversaries: []
  threads: []
  events:
    - events/south-dock-confrontation
    - events/chapter-2-close
promote_target: corpus/planning/scenes
summary: |-
  03 — The Wrong Inn

  Overview

  An inn recommended by someone
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-29T20:05:24.083Z'
  verdict: fail
  summary: >-
    The proposal is a well-constructed scene document but was routed incorrectly
    — the source prompt requested an adversary, creating a type mismatch that
    blocks promotion. One additional lore note is flagged regarding the token
    description. No structural or lore contradictions otherwise.
  recommendations:
    - id: fix-type-mismatch
      severity: error
      description: >-
        The validation failure is a proposal_type mismatch: the source prompt
        requested an 'adversary' but the document was generated as a 'scene'.
        The frontmatter proposal_type must be corrected to 'scene' (which
        matches the actual content) and the source prompt must be reconciled —
        either the prompt should be resubmitted with '--type scene', or the
        router's automatic detection should be allowed to classify it. Since the
        document content is unambiguously a scene (chapter outline, scene spine,
        opening image, dramatic question, etc.), the correct fix is to ensure
        the registered proposal_type is 'scene' and the source_prompt tag is
        updated to not carry the adversary label.
      type: metadata
      field: proposal_type
      value: scene
      applied: true
    - id: fix-source-prompt-adversary-tag
      severity: error
      description: >-
        The source_prompt metadata contains or implies an 'Adversary' type tag
        that contradicts the scene content. This tag must be removed or
        corrected so the router does not re-flag it on the next promotion
        attempt. The DM should resubmit the prompt without the adversary
        classification, or manually clear the source_prompt adversary marker in
        the frontmatter.
      type: note
      applied: true
    - id: token-description-consistency
      severity: warning
      description: >-
        The canon file for Mathr's Token (items/mathr-token) describes the token
        as 'pierced once for a leather thong' — the proposal reproduces this
        correctly in Scene 1's Clues bullet. However, the proposal describes
        warriors as wearing the token 'at the collar' in both Scene 1 and the
        Opening Image, which matches canon. One minor inconsistency: the Opening
        Image refers to 'polished steel' of the warriors, which could be read as
        describing the token itself rather than their arms/armour. Clarifying
        the referent avoids table confusion.
      type: text_patch
      find: their glow catching the polished steel of two Mathr's warriors
      replace: their glow catching the polished steel of two of Mathr's warriors
      applied: true
    - id: pryzi-manifest-end-condition
      severity: suggestion
      description: >-
        The End Conditions state 'The Pryzi manifest remains unread.' The canon
        file for the Pryzi Mountain Vault notes the key (not a manifest) is in
        Yantravaq possession, and no canon file establishes a 'Pryzi manifest'
        as a named item the party currently carries. The Starting State also
        references it as 'partially readable'. If this is a new item being
        introduced, it should have its own canon file before promotion; if it
        references an existing item under a different name, the name should be
        reconciled with canon to avoid a dangling reference at the table.
      type: note
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-29T20:08:15.736Z'
name: |-
  03 — The Wrong Inn

  Overview

  An inn recommended by someone 
type: scene
promoted_from: >-
  corpus/proposals/scenes/03-the-wrong-inn-overview-an-inn-recommended-by-someone.proposed.md
promoted_at: '2026-06-29T20:08:17.614Z'
---
# Chapter Outline: The Wrong Inn

## DM-Only

### Chapter Purpose

To escalate the tension surrounding the party's investigation, demonstrating that they are being watched and their possessions are of interest to Jarl Mathr. To introduce a clear threat – someone is targeting their belongings and knows what to look for - while providing opportunities for social interaction and gathering local intelligence. This chapter serves as a bridge between the previous investigation in Torweg and the looming confrontation with Mathr’s influence.

### Starting State

The party has recently left Törweg, following an unclear recommendation towards an inn on the north road. They are weary from travel and seeking respite. They carry the Pryzi manifest (partially readable), the bone disc, and other recovered artefacts. The immediate threat of Vishara’s influence in Tor Ashfen is understood but not fully grasped.

### Player Knowledge

All player knowledge as listed in CAMPAIGN STATE. Specifically: 
- ashfen-questions
- maw-tooling
- vane-elevated
- mathr-no-antecedent
- duvash-attacked

### Core Pressure

The party is under subtle surveillance by agents of Jarl Mathr, who seek to ascertain their purpose and the contents of their possessions. The inn itself creates a social pressure – they are being watched by other patrons and the innkeeper, limiting their freedom of action and encouraging caution. The threat isn't overt violence but the insidious knowledge that someone is cataloging what they carry.

### Scene Spine

### Scene 1 — Arrival & Observation
- Purpose: Establish the atmosphere of the inn and introduce the subtle surveillance.
- Location: A well-appointed, slightly tense inn on the north road.
- Pressure: The innkeeper's polite but guarded demeanor; other patrons’ watchful eyes; Mathr’s warriors present and observing.
- Choices: Engage with the innkeeper; attempt to socialize with other patrons; observe the warriors; seek a private space.
- Clues: Warriors wear Jarl Mathr's token — a flat bronze disc, palm-sized, pierced once for a leather thong, worn at the collar; the innkeeper defers to the warriors; local people avoid speaking freely nearby.
- Failure: Drawing unwanted attention through aggressive questioning or suspicious behavior leads to increased scrutiny and potential isolation.
- Exit State: The party are aware they are being watched, but haven’t yet identified a specific threat beyond Mathr's presence.

### Scene 2 — Questioned Intentions
- Purpose: Directly challenge the party’s story and probe their purpose.
- Location: A table within the inn, under the watchful eyes of Mathr’s warriors.
- Pressure: Direct questioning from the warriors; subtle intimidation tactics; limited opportunity for privacy.
- Choices: Lie about their purpose; tell the truth (and risk exposure); attempt to deflect or change the subject; leave the inn entirely.
- Clues: The warriors' questions are carefully calibrated, focusing on names, business, and destination. A brief conversation overheard between two locals hints at fear of Mathr’s influence.
- Failure: Revealing too much information allows Mathr's agents to gain valuable intelligence about their investigation. An outright lie risks being caught and facing consequences within the inn.
- Exit State: The party have either successfully deflected questioning or given away crucial information, deepening the sense of vulnerability.

### Scene 3 — Dawn Departure & Loss
- Purpose: Demonstrate a targeted theft and escalate the threat to a physical confrontation.
- Location: The road north from the inn at dawn.
- Pressure: Poor visibility; potential ambush by hired muscle.
- Choices: Travel cautiously; attempt to identify their pursuers; prepare for combat.
- Clues: Footprints leading away from the inn; a discarded item of clothing (scrap of cloth matching Mathr's colours) belonging to one of the attackers.
- Failure: One or more party members are injured during the attack, and a pack containing a valuable artifact is stolen. The party realize someone knew exactly what they were looking for.
- Exit State: The party have lost an item, sustained injuries, and understand that their investigation has attracted serious attention.

### End Conditions

The chapter concludes with the party realizing they are being actively targeted by Jarl Mathr's agents. They have lost a pack, demonstrating the vulnerability of their possessions and the sophistication of their adversaries. The Pryzi manifest remains unread.

### Suggested State Updates After Play

- add "inn-surveillance" to hot threads (minor)
- add "lost_pack" to player knowledge (specific item missing)
- update “Operation Mathr” thread: add a new brick – the party is being targeted for their possessions, demonstrating Mathr’s proactive interest.

### Starting Emotional State

Weary and seeking respite; cautiously optimistic about finding information on the road. A sense of unease begins to build as they observe the inn's atmosphere.

<!-- Central Pressure consolidated into Core Pressure above -->

### Repeated Motif

Hidden

### Scene Purpose

To immerse the party in a tense atmosphere of unseen surveillance, forcing them to navigate social pressure and subtle threats while foreshadowing the theft of their belongings. The scene balances diplomacy and danger, with Mathr’s agents testing the party’s stories and probing for vulnerabilities. The theft in the morning serves as a visceral escalation, proving that their investigation has drawn direct, targeted attention.

### Opening Image

The inn’s heavy wooden door creaks open, revealing a warm but unnervingly quiet interior. Lanterns flicker over polished tables, their glow catching the polished steel of two of Mathr's warriors seated near the hearth. The innkeeper, a wiry man with a nervous twitch, hovers near the bar, his eyes darting between patrons. The air smells of woodsmoke and simmering stew, but the warmth feels artificial—like the forced cheerfulness of a performance. A group of locals at a corner table exchange glances whenever the warriors shift in their seats.

### Dramatic Question

**Who is watching us, and what do they want?** The party’s every move is shadowed by the warriors’ quiet scrutiny, their questions laced with the weight of unspoken threats. Is the theft of their pack a warning, a test, or the beginning of something far worse?

### Escalation

The tension builds in waves: first, the warriors’ polite but probing questions about the party’s business and destination; second, the innkeeper’s reluctance to offer information when pressed, deferring to the warriors; third, the discovery of a discarded scrap of cloth matching Mathr's colours near the inn’s back exit, hinting at unseen hands at work. If the party reveals too much, the warriors’ curiosity turns to cold calculation. If they flee, the dawn ambush becomes inevitable.

### Turn

The moment of decision comes when the party confronts the warriors directly—or when they notice the back exit’s rusted lock, realizing the inn’s “hospitality” is a cage. Alternatively, the theft of their pack at dawn forces them to reckon with the reality that their belongings have been inventoried, and someone knew exactly what to look for. This turn shifts the scene from subtle pressure to explicit danger.

### Exit State

The party leaves the inn with a hollow certainty: their possessions are no longer safe, and their movements are being tracked. The stolen pack—a tangible loss—serves as a grim reminder that Mathr’s agents are not just observers but active adversaries. The road ahead is no longer just a path to answers, but a gauntlet of unseen threats.
