---
id: scene/04-the-blocked-road-overview-a-narrow-section-of-road-wi
proposal_type: scene
title: |-
  04 — The Blocked Road

  Overview

  A narrow section of road wi
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-29T13:13:19.606Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-29T10:56:57.392Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  04 — The Blocked Road


  Overview


  A narrow section of road with forest on both sides. A felled tree and a
  checkpoint. The warriors have been waiting all morning for this specific
  party.


  Scene Detail


  Purpose: Ambush and moderate combat. Mathr escalates from observation to
  active obstruction.


  Location: A narrow section of road with forest on both sides, approximately
  two days' travel from Törweg.


  Pressure: A group of Mathr's warriors has felled a tree across the road and
  established a checkpoint. They claim to be looking for bandits. The checkpoint
  is recent — set up specifically for this party. One has a partial written
  instruction, no name, no seal, just a description of the party.


  Choices: Fight through (moderate combat, risk of serious injury); negotiate
  (risk revealing information); attempt to go around (risk getting lost or
  delayed); surrender and comply (risk interrogation and potential arrest).


  Clues: The warriors are professional and well-armed. They have orders to
  detain anyone matching the party's description. The instruction they carry has
  no name and no seal — the same operational security pattern as Törweg.


  Failure: If the party are captured, they are taken to a holding location where
  Mathr's agents interrogate them. If they flee, they are hunted.


  Exit State: The party have fought or negotiated their way past the checkpoint.
  They are now aware that Mathr is actively trying to stop them. They have
  sustained injuries or lost supplies. The road ahead is open but clearly
  hostile.


  DM-Only


  Adversary stat block: 1x bandit captain (leader), 3x scouts with crossbows in
  treeline. Opening round crossbow volley is the threat window — caught in open
  ground this hurts. Once party closes, manageable. Disengagement: if two drop,
  remainder scatter. The leader has a sealed instruction he has not opened. It
  describes the party. He does not know who sent it.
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
    - factions/losweg-council-inner
    - factions/torweg-council
  places:
    - places/torweg/south-dock
    - places/isle-of-mist
    - places/losweg
    - places/torweg
    - places/pryzi-mountain-vault
  npcs:
    - npcs/jarl-mathr
    - npcs/tor-ashfen
    - npcs/kohlmar
  items:
    - items/the-bone-disc
    - items/the-pryzi-key
    - items/mathr-token
  scenes: []
  adversaries: []
  threads: []
  events:
    - events/south-dock-confrontation
    - events/halvash-alley-fight
    - events/chapter-2-close
promote_target: corpus/planning/scenes
summary: |-
  04 — The Blocked Road

  Overview

  A narrow section of road wi
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-29T21:16:37.547Z'
  verdict: fail
  summary: >-
    The proposal is a well-constructed scene outline with solid lore grounding,
    but it is blocked by a critical validation failure: the source prompt was
    flagged as requesting an adversary, yet the proposal was submitted as type
    "scene." The proposal body itself is clearly a scene (chapter outline, scene
    spine, dramatic question, etc.), so the fix is to correct the type metadata
    rather than the content.
  recommendations:
    - id: fix-proposal-type-mismatch
      severity: error
      description: >-
        The validation failure is a prompt/type mismatch: the source_prompt was
        detected as requesting an 'adversary' but the proposal_type is 'scene'.
        The proposal body is unambiguously a scene (it contains a chapter
        outline, scene spine, dramatic question, opening image, etc.), not an
        adversary stat block or profile. The fix is to ensure the proposal is
        submitted with --type scene explicitly, or that the router is allowed to
        detect the type from the body rather than the prompt wording. No content
        change is needed — the routing metadata must be corrected.
      type: note
      applied: true
    - id: losweg-not-losweg-road-geography
      severity: warning
      description: >-
        The scene is set on 'a road approximately two days' travel from Törweg.'
        Canon establishes that Törweg is built into a cliff face above a fjord
        bay, with the Stormwatch Mountains immediately to the east and water
        dominating the geography. Roads between settlements in fjord country
        typically hug coastlines or follow valley floors — a generic forested
        road with trees felled across it may not fit the terrain. The DM should
        verify this road exists in canon geography or note it as a fjord-valley
        track rather than a generic woodland road.
      type: note
      applied: true
    - id: the-hand-new-npc-needs-canon-check
      severity: warning
      description: >-
        'The Hand' is introduced as a title for Mathr's direct agent within
        Lösweg, and a named messenger NPC is proposed (name TBD). Neither 'The
        Hand' nor any such agent role appears in existing canon entities. This
        is additive world-building, which is fine, but the DM should formally
        add 'The Hand' as a new NPC/faction entry to the corpus after play
        rather than leaving it as a floating alias. The 'Suggested State
        Updates' section correctly flags this, but it should be treated as a
        required corpus update, not optional.
      type: note
      applied: true
    - id: operational-security-pattern-clue-consistency
      severity: suggestion
      description: >-
        Scene 1's clues mention 'Instruction carried lacks name/seal -
        operational security pattern as Törweg' and 'Bandit captain carries a
        sealed instruction describing the party.' These two clues appear
        contradictory: the instruction both lacks a seal and is described as
        sealed. Clarify: the parchment has a physical seal (wax, closing the
        document) but no identifying crest or signature — i.e., it is physically
        sealed but anonymised. The opening image already handles this well
        ('sealed with a smudge of ink'), so the Scene 1 clue text should be made
        consistent with that framing.
      find: >-
        Instruction carried lacks name/seal - operational security pattern as
        Törweg. Bandit captain carries a sealed instruction describing the
        party.
      replace: >-
        Instruction carried lacks identifying name or crest — sealed with a
        plain ink smudge, no sigil, matching the operational security pattern
        seen in Törweg. The bandit captain carries this parchment; it describes
        the party's armor, weapons, and a crude rendering of the corrupted bone
        disc markings.
      type: text_patch
      applied: true
    - id: mathr-location-clarification
      severity: suggestion
      description: >-
        The scene places Mathr's agents blocking a road 'two days from Törweg,'
        but canon is silent on road infrastructure between Lösweg settlements.
        The scene would benefit from a brief note acknowledging that overland
        travel between Lösweg towns is unusual given the fjord geography —
        either this road leads to an interior settlement, or the party is
        traveling by a coastal path. This prevents table confusion about why the
        party is not traveling by boat.
      type: note
      applied: true
    - id: bone-disc-markings-korvann
      severity: suggestion
      description: >-
        The scene states 'Korvann is still carrying corrupted copies of the bone
        disc markings' in the Starting State, and the escalation section says
        the bandit captain's instruction includes 'a crude symbol that matches
        the corrupted bone disc markings Korvann carries.' This is a strong,
        usable lore hook consistent with the bone disc canon. However, the canon
        file notes the bone disc's pattern appears wherever Vishara's influence
        reaches — the DM should be ready to answer why Mathr's agents would have
        this symbol if Mathr himself does not consciously know he serves
        Vishara. A brief DM note would help.
      type: note
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-29T21:18:11.887Z'
name: |-
  04 — The Blocked Road

  Overview

  A narrow section of road wi
type: scene
promoted_from: >-
  corpus/proposals/scenes/04-the-blocked-road-overview-a-narrow-section-of-road-wi.proposed.md
promoted_at: '2026-06-29T21:18:17.913Z'
---

# Chapter Outline: The Blocked Road

## DM-Only

### Chapter Purpose

To escalate the conflict between the party and Jarl Mathr, demonstrating his direct intervention and forcing a confrontation. This reveals that Mathr is not simply an anomaly but actively working against the party’s goals. It also provides opportunities to gather clues about his motives and methods.

### Starting State

The party is traveling along a road approximately two days' travel from Törweg, pursuing leads related to the Shadow-Walker trail and/or the bone disc (player choice). They are unaware that their movements are being tracked by Mathr’s agents. The manifest remains unreadable. Korvann is still carrying corrupted copies of the bone disc markings.

### Player Knowledge

Current player knowledge as detailed in CAMPAIGN STATE. Specifically, they know:
- Vane serves Mathr.
- Mathr's age is suspicious.
- Brix has noticed changes in Tor Ashfen.
- They are being watched (implied).

### Core Pressure

Mathr’s forces have actively blocked the road ahead of the party, demonstrating a significant escalation in his opposition to their actions. The pressure isn’t just about overcoming this obstacle but understanding *why* they're being targeted and who is orchestrating it.

### Scene Spine

### Scene 1 — Roadblock
- Purpose: Introduce the roadblock and establish the immediate threat.
- Location: A narrow section of road with forest on both sides, approximately two days’ travel from Törweg.
- Pressure: The tree has been felled across the road; a checkpoint manned by Mathr's warriors is established. They claim to be searching for bandits.
- Choices: Fight through (moderate combat), negotiate, attempt to go around, surrender and comply.
- Clues: Warriors are professional and well-armed. Instruction carried lacks identifying name or crest — sealed with a plain ink smudge, no sigil, matching the operational security pattern seen in Törweg. The bandit captain carries this parchment; it describes the party's armor, weapons, and a crude rendering of the corrupted bone disc markings.
- Failure: Combat loss or capture. If fleeing, they are pursued.
- Exit State: The party has either bypassed, fought through, or been captured at the roadblock. They have encountered direct evidence of Mathr’s intervention.

### Scene 2 — Whispers in the Woods (Support)
- Purpose: Provide an opportunity to gather information about the warriors and their orders if they choose to avoid direct confrontation or are being held.
- Location: The surrounding forest, visible from the roadblock.
- Pressure: Risk of discovery by pursuing warriors or other patrols. Limited visibility.
- Choices: Stealthily observe the checkpoint; attempt to eavesdrop on conversations; seek out local wildlife for information (unlikely but possible).
- Clues: Overheard snippets of conversation reveal the warriors are nervous and expecting orders from someone named “The Hand.” Observation reveals patterns in patrol routes or communication signals.
- Failure: Capture by Mathr's forces, attracting unwanted attention.
- Exit State: The party has gathered some information about the checkpoint’s operation and leadership (if successful).

### Scene 3 — The Hand’s Messenger (Thread)
- Purpose: Introduce a new NPC connected to Mathr’s operations, providing another avenue for information or potential assistance.
- Location: A hidden location near the roadblock – perhaps a small shrine or abandoned hunter's cabin.
- Pressure: This messenger is wary and distrustful of outsiders. They are operating under their own constraints.
- Choices: Persuade the messenger to provide information; offer something in exchange for assistance; attempt to intimidate them.
- Clues: The messenger reveals that "The Hand" is a title, not a name, and refers to Mathr’s direct agent within Lösweg. They may have seen someone matching Brix's description traveling towards Törweg recently.
- Failure: The messenger refuses to cooperate or actively hinders the party’s progress.
- Exit State: The party has gained some insight into Mathr’s network and a potential new contact, but at a cost (information, resources, reputation).

### End Conditions

The party either successfully bypasses the roadblock (with knowledge of Mathr's direct involvement), escapes capture, or is taken prisoner. Regardless, they are now aware that Mathr is actively opposing them and understand this isn’t simply a matter of local bandits. The Shadow-Walker trail remains the party's primary unresolved thread.

### Suggested State Updates After Play

- Add "roadblock_encountered" to player knowledge.
- Update NPC: “The Hand” - establish as an alias for Mathr's direct agent in Lösweg.
- Introduce new NPC: Messenger (name TBD) – wary contact with information about Mathr’s network.

### Starting Emotional State

Cautious, perhaps a little overconfident after recent successes. A growing sense of unease and the feeling that they are being watched.

### Central Pressure

The immediate obstacle of the blocked road is secondary to the realization that Jarl Mathr is actively targeting them. The party must now grapple with why he’s doing this and what his ultimate goal is.

### Repeated Motif

The operational security pattern (no names, no seals) continues to appear, reinforcing the idea of a larger conspiracy at play.

### Midpoint Turn

The discovery that "The Hand" is not a person but a title — a designation for Mathr's unseen enforcer within Lösweg — shifts the party's understanding of the threat from a single antagonist to a network operating beneath him.

### Scene Purpose

To force the party into a direct confrontation with Mathr’s forces, revealing his active role in obstructing their progress and deepening the mystery of his motives. This scene escalates the conflict from passive observation to overt hostility, cementing Mathr as a deliberate antagonist with resources and intent. It also provides a tactical test of the party’s abilities while planting clues about the larger conspiracy tied to the artefact chain and the bone disc markings.

### Opening Image

A narrow road is choked by the gnarled trunk of a freshly felled oak, its splintered remains stretching across the path like a wound. On the far side, a half-dozen warriors in mismatched armor stand rigidly, their crossbows slung over shoulders and hands gripping rusted pikes. The air is thick with the scent of pine and damp earth, but beneath it lingers the acrid tang of burning resin—evidence of recent campfires. One warrior clutches a brittle parchment sealed with a smudge of ink, its edges frayed and its contents obscured by a lack of signature or crest. The sun hangs low, casting long shadows that seem to stretch toward the trees, where unseen eyes might be watching.

### Dramatic Question

Why is Jarl Mathr so determined to stop the party, and what does he hope to gain by obstructing their path?

### Escalation

The warriors’ initial demand—“Halt in the name of Lösweg's peace!”—carries the hollow ring of a script rehearsed for an audience. When the party refuses, the bandit captain steps forward, his voice a growl as he reveals the instruction: a crude sketch of the party’s armor, weapons, and a crude symbol that matches the corrupted bone disc markings Korvann carries. The crossbowmen take aim, their bolts glinting in the fading light. If the party fights, the treeline erupts with ambushers; if they flee, the forest closes in, its shadows thick with the promise of pursuit. Every choice fractures the illusion that this is merely a local conflict—this is Mathr’s hand, and he is playing a long game.

### Turn

The discovery that “The Hand” is not a person but a title—a designation for Mathr’s unseen enforcer within Lösweg—shifts the party’s understanding of the threat. The messenger’s cryptic warning (“He who wears the Hand’s mark does not act alone”) hints at a deeper network, one that may extend beyond Mathr’s reach. This revelation forces the party to question whether their true enemy is the Jarl himself or a shadowy figure operating in his name, with motives that could either aid or doom their quest.

### Exit State

The road is clear, but the cost is steep. If the party fought through, they are bloodied, their supplies plundered, and their path littered with the broken remains of the checkpoint. If they negotiated, they left with uneasy truces and unanswered questions about the warriors’ true allegiance. If captured, they are now prisoners in a damp cell, their interrogators whispering of “the Hand’s will” as they press for secrets. In all cases, the party now knows Mathr is not merely an obstacle—he is a player in a game whose rules they do not yet understand. The road ahead is no longer just blocked; it is watched, and the watchers are waiting.
