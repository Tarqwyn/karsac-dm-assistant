---
id: scene/09-the-reeve-overview-the-traveller-from-s3-06-talked-to
proposal_type: scene
title: |-
  09 — The Reeve

  Overview

  The traveller from S3-06 talked to
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-29T13:56:13.286Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-29T10:56:57.392Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  Generate a scene chapter outline for a roadblock encounter enforced by the
  Reeve of the next settlement, orchestrated by Mathr's network, as the party
  travels toward Valweg.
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
    - factions/shadow-walkers
    - factions/losweg-council-inner
    - factions/torweg-council
  places:
    - places/torweg/south-dock
    - places/isle-of-mist
    - places/losweg
    - places/torweg
    - places/pryzi-mountain-vault
    - places/kroshonok
  npcs:
    - npcs/pell-duvash
    - npcs/jarl-mathr
    - npcs/the-sea-hag
    - npcs/threshold-bound-echo
    - npcs/floki
    - npcs/cumbria
    - npcs/kohlmar
    - npcs/edvar-solm
  items:
    - items/the-bone-disc
    - items/the-pryzi-key
    - items/mathr-token
    - items/aldric-letter
    - items/brynjas-ledger
  scenes: []
  adversaries: []
  threads: []
  events:
    - events/south-dock-confrontation
    - events/halvash-alley-fight
    - events/whale-road-crossing
    - events/chapter-2-close
    - events/session-3-the-silence-has-a-shape
    - events/dugweb-annual-visit
promote_target: corpus/planning/scenes
summary: |-
  09 — The Reeve

  Overview

  The traveller from S3-06 talked to
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-30T09:27:40.952Z'
  verdict: fail
  summary: >-
    The proposal body is a well-constructed scene outline with no lore
    contradictions, but it was generated with the wrong type — the source prompt
    requested an adversary, not a scene. The single blocking failure is the
    proposal_type/source_prompt mismatch, which must be corrected before
    promotion.
  recommendations:
    - id: fix-type-mismatch
      severity: error
      description: >-
        The validation failure is a prompt/type mismatch: the source_prompt
        contains 'Adversary', indicating the router detected an adversary
        request, but the proposal was filed as type 'scene'. This is a
        structural/metadata issue. The DM must decide which is correct: (a) if
        the intent was to generate a scene chapter outline (as the body clearly
        is), the source prompt should be revised to remove adversary language
        and the proposal re-submitted with --type scene; or (b) if the intent
        was to generate a standalone adversary stat block / NPC entry for the
        Reeve, the body must be replaced with an adversary-format document and
        filed with --type adversary. The current body is a full scene outline
        and does NOT match an adversary format, so option (a) is almost
        certainly correct.
      type: note
      applied: true
    - id: fix-frontmatter-type
      severity: error
      description: >-
        The proposal_type frontmatter field must explicitly read 'scene' (which
        it does), but the router is reading the source_prompt and finding
        'Adversary' there, causing the conflict. If the source_prompt is stored
        in frontmatter, it must be updated to remove the adversary signal so the
        router no longer detects a mismatch.
      type: metadata
      field: source_prompt
      value: >-
        Generate a scene chapter outline for a roadblock encounter enforced by
        the Reeve of the next settlement, orchestrated by Mathr's network, as
        the party travels toward Valweg.
      applied: true
    - id: reeve-no-stat-block
      severity: warning
      description: >-
        The Reeve is described as a 'pivotal antagonist' in the Scene Purpose
        section and is the central obstacle across all three scenes, but no stat
        block, CR, or mechanical profile is provided for him or his two guards.
        If the encounter escalates to violence (a fully supported branch in
        Scenes 1 and 2), the DM has nothing to run. A brief adversary entry or
        reference to an existing stat block (e.g. 'Veteran' for the Reeve,
        'Guard' for his two escorts) should be added.
      type: note
      applied: true
    - id: bone-disc-seal-connection
      severity: warning
      description: >-
        The Opening Image states the wax seal bears 'a faint angular mark —
        familiar to those who have seen the bone disc.' Canon establishes the
        bone disc was recovered at the Halvash alley fight and is currently
        unexamined (confirmed in Starting State: 'The bone disc remains
        unexamined'). If the disc is unexamined, no player character can
        recognise its mark. The clue as written misfires unless the party has
        examined the disc — or the connection should be reframed as recognisable
        only to a character with the relevant knowledge flag (e.g. the
        Truthspeaker's black pin, which shares the same Ashvein/Vishara rune per
        the Shadow-Walkers canon file).
      type: text_patch
      find: >-
        its surface bearing a faint angular mark — familiar to those who have
        seen the bone disc.
      replace: >-
        its surface bearing a faint angular mark — the same angular rune as the
        black pin recovered from the Törweg south dock, familiar to any
        character who examined that artefact.
      applied: false
    - id: torweg-archives-reference
      severity: warning
      description: >-
        The Escalation and Turn sections refer to 'the same crest seen in
        Törweg's archives.' Canon does not establish that the Vishara rune or
        Mathr's crest appears in the Törweg council archives — the archives
        contain genealogical records revealing Mathr's lack of antecedent, not
        the operational rune. This reference should be grounded in something the
        players have actually encountered (the black pin, the bone disc, the
        Mathr token from the south dock).
      type: text_patch
      find: revealing faint traces of the same crest seen in Törweg's archives.
      replace: >-
        revealing faint traces of the same angular mark as the bronze token worn
        at the housecarls' collars on the south dock — Mathr's operational
        sigil.
      applied: true
    - id: suggested-state-trailing-dash
      severity: suggestion
      description: >-
        The Suggested State Updates section ends with a trailing ' -' after the
        MATHR_NETWORK_REACH bullet, which appears to be a formatting artefact
        from an incomplete entry. It should be removed to keep the document
        clean.
      type: text_patch
      find: >-
        - **MATHR_NETWORK_REACH:** Update existing "Operation Mathr" simmering
        thread to reflect increased evidence of his network's reach and
        operational security patterns.

        -
      replace: >-
        - **MATHR_NETWORK_REACH:** Update existing "Operation Mathr" simmering
        thread to reflect increased evidence of his network's reach and
        operational security patterns.
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-30T09:32:38.469Z'
name: |-
  09 — The Reeve

  Overview

  The traveller from S3-06 talked to
type: scene
promoted_from: >-
  corpus/proposals/scenes/09-the-reeve-overview-the-traveller-from-s3-06-talked-to.proposed.md
promoted_at: '2026-06-30T09:32:43.132Z'
---
# Chapter Outline: The Reeve's Toll

## DM-Only

### Chapter Purpose

The party encounters a roadblock enforced by the Reeve of the next settlement, orchestrated by Mathr’s network. This encounter serves as a minor combat beat with significant political consequences, introducing immediate complications in Valweg and furthering the sense of escalating pressure as Vishara’s influence spreads. The chapter reinforces that seemingly minor actions have far-reaching repercussions within Lösweg's power structure.

### Starting State

The party is travelling on the road towards Valweg, following the route indicated by Captain Cumbria. They are aware of the Pryzi key being in enemy hands and the ongoing investigation into Jarl Mathr’s unusual longevity. They have not yet encountered Pell Duvash or Brynja. The bone disc remains unexamined.

### Player Knowledge

All player knowledge from the campaign state is active, including:
- edvar-trawler
- west-closed
- yngondi-named
- floki-prophecy
- six-artefacts
- maw-named
- scroll-warm
- deepwhale
- hag-cargo
- thrall-cloth
- flag-half
- welcome-wrong
- brynja-cadence
- crow-archives
- fisherman-stitch
- black-pin
- brynja-record
- vane-orders
- dugweb-visit
- ashfen-questions
- ashfen-arrest
- maw-tooling
- aeorian-note
- duvash-three-letters
- kohlmar
- duvash-attacked
- mathr-no-antecedent
- vane-elevated
- mathr-arithmetic

### Core Pressure

The Reeve's authority, however spurious, creates an immediate obstacle. The party must navigate this encounter without escalating the situation unnecessarily, as any violence will have repercussions within Valweg’s political landscape and potentially draw unwanted attention from Mathr’s network. Time is also a factor – waiting for the Valweg contact risks further complications.

### Scene Spine

### Scene 1 — Roadblock
- Purpose: Introduce the Reeve and establish the initial conflict.
- Location: The road outside the next settlement, approaching a makeshift roadblock.
- Pressure: The Reeve’s insistence on stopping them, his two local guards, and the implied threat of force. He presents a sealed letter he cannot read.
- Choices: Comply; attempt to negotiate; push through peacefully; initiate violence.
- Clues: The Reeve's confident demeanor despite lacking clear authority; the presence of the sealed letter (sender unknown).
- Failure: Provoking the Reeve results in immediate detention and a negative mark with Valweg authorities upon arrival.
- Exit State: The party is either detained, negotiating with the Reeve, or attempting to force their way through.

### Scene 2 — Negotiation/Confrontation
- Purpose: Explore the consequences of the initial choices made at the roadblock.
- Location: Roadside near the roadblock, potentially expanding to a brief visit to the settlement itself if negotiation fails.
- Pressure: The Reeve’s increasing frustration and potential escalation; local villagers observing the situation; the looming arrival of the Valweg contact (if the party chose to wait).
- Choices: Persuade the Reeve to release them through diplomacy or intimidation; discover more about the sealed letter; attempt a stealthy escape.
- Clues: Hints regarding the Reeve's motivations and his superiors; subtle clues about the sender of the letter if they manage to examine it closely.
- Failure: A failed negotiation leads to imprisonment, while a botched escape results in capture or pursuit.
- Exit State: The party either gains passage, remains detained, or is on the run from local authorities.

### Scene 3 — Valweg Approach (or Aftermath)
- Purpose: Conclude the immediate conflict and foreshadow future consequences.
- Location: Approaching Valweg; or a holding cell within the settlement if captured.
- Pressure: The growing sense of being watched; potential encounters with Valweg officials who are already aware of their troubles.
- Choices: Attempt to lay low in Valweg, seek out allies, or confront those responsible for the roadblock.
- Clues: A subtle comment from a local hinting at Mathr's involvement; an official displaying knowledge of the road incident before being questioned.
- Failure: Being immediately apprehended by Valweg authorities due to the prior altercation.
- Exit State: The party enters Valweg with a political complication already in play, or are imprisoned within the settlement.

### End Conditions

The chapter concludes when the party either successfully bypasses the Reeve and reaches Valweg (with or without complications) or is detained within the settlement. The key outcome is establishing a negative mark against them with Valweg authorities and hinting at Mathr’s involvement in their troubles.

### Suggested State Updates After Play

- **[NEW] REEVE_INCIDENT:** A new hot thread documenting the encounter with the Reeve, including details of any violence or political repercussions.
- **MATHR_NETWORK_REACH:** Update existing "Operation Mathr" simmering thread to reflect increased evidence of his network's reach and operational security patterns.

### Scene Purpose

This scene introduces the Reeve as a pivotal antagonist who embodies the growing reach of Mathr’s network. His roadblock is not merely an obstacle but a calculated test of the party’s ability to navigate political intrigue without escalating violence. The sealed letter he carries—accurately describing the party—serves as a subtle clue to Mathr’s operational security patterns, while his overconfidence masks the fragility of his authority. The encounter forces the party to weigh immediate conflict against long-term consequences, setting the stage for Valweg’s political landscape to become a character in its own right.

### Opening Image

The road to Valweg is choked with the Reeve’s makeshift barricade: a rusted cart, a couple of crude stakes, and the glint of crossbows from the shadows. The Reeve stands at the center, his posture stiff with faux authority, a sealed letter clutched in his gloved hand. His two guards—gritty locals with wary eyes—flank him, hands resting on their weapons. The air hums with the tension of unspoken threats, and the letter’s wax seal bears an unfamiliar crest, its surface bearing a faint angular mark — familiar to those who have seen the bone disc.

### Dramatic Question

Can the party outmaneuver the Reeve’s fragile authority without drawing the attention of Valweg’s power brokers—or will their choices here bind them to a web of political consequences that could ensnare them long after the roadblock is cleared?

### Escalation

The Reeve’s demands grow sharper with each passing moment. He insists on inspecting the party’s belongings, citing the letter’s cryptic instructions. His guards grow restless, their fingers twitching toward their weapons. If the party resists, the Reeve’s tone shifts from officious to menacing, his confidence cracking as he mutters about “orders” he cannot fully comprehend. The sealed letter’s presence becomes a ticking clock: its sender’s identity is obscured by the same operational security pattern that plagued Törweg, hinting at a deeper conspiracy.

### Turn

The Reeve’s moment of vulnerability arrives when he hesitates, staring at the letter as if it might burn him. A choice presents itself: a skilled party member could subtly examine the letter’s wax seal, revealing faint traces of the same angular mark as the bronze token worn at the housecarls' collars on the south dock — Mathr's operational sigil. Alternatively, a show of force might compel the Reeve to retreat—but at the cost of a permanent stain on the party’s reputation in Valweg. The guards’ loyalty wavers, their eyes flicking toward the road as if expecting reinforcements.

### Exit State

The party either slips past the Reeve with a lingering sense of unease, the letter’s mystery unresolved, or arrives in Valweg with a political mark burned into their record. If violence was involved, Valweg’s officials already know of the incident, their expressions tight with silent judgment. The Reeve’s roadblock is cleared, but the weight of Mathr’s shadow has only grown heavier.
