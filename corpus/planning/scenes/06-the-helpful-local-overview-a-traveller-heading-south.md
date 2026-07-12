---
id: scene/06-the-helpful-local-overview-a-traveller-heading-south
proposal_type: scene
title: |-
  06 — The Helpful Local

  Overview

  A traveller heading south 
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-29T13:38:41.117Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-29T10:56:57.392Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  06 — The Helpful Local


  Overview


  A traveller heading south stops to share a fire. Warm, chatty, opinionated
  about Valweg. By the end of the conversation he has established the party's
  origin, destination, general pack contents, and travel duration. In the
  morning his footprints go north.


  Scene Detail


  Purpose: Social pressure and intelligence trap. The moment the party
  understand they are not being observed from a distance — they are being known.


  Location: Road camp or inn, mid to late journey.


  Pressure: The traveller is genuine in manner. He is not performing
  friendliness. He has strong opinions about Valweg politics in general terms.
  By the end of the conversation he has established: where they came from, where
  they are going, what they carry in general terms, how long they have been
  travelling.


  Choices: Engage openly (pleasant, gives away information); engage cautiously
  (slower, he notices the caution); refuse engagement (he leaves without
  incident, information still partially extracted from the encounter itself);
  test him directly (risk revealing suspicion).


  Clues: He knows too much about the party's movements. His questions are
  slightly too calibrated. His footprints go north in the morning. He thought he
  was being paid for something else.


  Failure: If the party trust him completely, their plans are mapped. If they
  become hostile, he escapes and reports their paranoia.


  Exit State: The party understand that Mathr's intelligence network is not
  professionals. It is ordinary people who talk. The information reaches the
  reeve of the next settlement — see S3-09.


  DM-Only


  He received coin from someone in the last settlement he passed through,
  thought it was for something else entirely. Not malicious. Not aware of what
  he did. His information reaches Valweg via the reeve encounter (S3-09). He is
  the link in the chain, not the chain itself.
route_profile: state
validation:
  status: fail
  issues:
    - 'FAIL: creative treatment missing required section: ## Scene Purpose'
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
  places:
    - places/torweg/south-dock
    - places/losweg
    - places/kroshonok
    - places/pryzi-mountain-vault
    - places/torweg/south-dock-warehouse
  npcs:
    - npcs/the-sea-hag
    - npcs/threshold-bound-echo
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
  06 — The Helpful Local

  Overview

  A traveller heading south
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-29T21:30:41.320Z'
  verdict: warn
  summary: >-
    The scene is well-constructed and tonally consistent with the campaign's
    espionage register. Two issues require attention: a lore contradiction in
    the Opening Image (the Pryzi key manifest is not in party possession — the
    key itself is in Yantravaq hands), and a thread-attribution error in the
    Suggested State Updates that mislabels the intelligence-gathering source.
  recommendations:
    - id: R01
      severity: error
      description: >-
        The Opening Image describes 'the Pryzi key manifest peeking from the
        party's pack' and the Escalation section refers to the traveller's eyes
        lingering on it. Canon is explicit: the Pryzi key was stolen by the
        Shadow-Walkers in Session 1 and is currently in Yantravaq possession.
        The party does not have the key — they have the Pryzi key *manifest* (a
        document), which is what the Starting State correctly names. The Opening
        Image and Escalation therefore need to refer to 'the manifest' or 'the
        bundle of documents', not the key itself, to avoid implying the party is
        carrying the key.
      type: text_patch
      find: >-
        his eyes lingering too long on the Pryzi key manifest peeking from the
        party's pack
      replace: >-
        his eyes lingering too long on the bundle of documents half-visible at
        the top of the party's pack
      applied: true
    - id: R02
      severity: error
      description: >-
        The Escalation section has the traveller's fingers 'brushing the bone
        disc as if testing its weight.' This implies the bone disc is physically
        accessible to a stranger at a campfire, which is a significant
        operational security break that the scene itself is trying to dramatise
        as a failure state — not a given. More critically, it contradicts the
        scene's framing: the traveller is described as probing subtly, not
        physically handling party items. If the disc is accessible enough for
        him to brush it, the party has already failed before the scene begins.
        This should be reframed as the traveller's gaze, not physical contact.
      type: text_patch
      find: his fingers brushing the bone disc as if testing its weight
      replace: >-
        his gaze settling on the outline of the bone disc through the cloth of
        the nearest pack, just a moment too long
      applied: true
    - id: R03
      severity: error
      description: >-
        The Turn section states 'When they confront him, he stammers, claiming
        he was just heading back to the last town.' This implies the traveller
        is still present at dawn for a confrontation. But the scene was designed
        around his *absence* — he has already left, and the footprints are the
        evidence. A confrontation at dawn contradicts the Exit State's framing
        ('his actions have ensured their movements are now reported') and Scene
        3's structure ('footprints leading north'). The Turn should describe the
        party confronting the *evidence*, not the man.
      type: text_patch
      find: >-
        When they confront him, he stammers, claiming he was "just heading back
        to the last town" and insists he didn't mean to "spy" on them. His hands
        tremble slightly as he speaks, and his eyes dart toward the road behind
        him.
      replace: >-
        He is gone. No farewell, no sound of departure. Only the prints heading
        north and the abandoned boot by the fire — its leather worn in a way
        that suggests it is not his usual footwear, or was never his at all.
      applied: true
    - id: R04
      severity: warning
      description: >-
        The Suggested State Updates note: 'add a note indicating that the
        party's information has been passed on via the reeve encounter in Valweg
        (S3-09).' The scene is set on the road between Torweg and Yngondi and
        the traveller is a roadside operative — there is no reeve encounter in
        this scene. S3-09 appears to reference a different scene. The thread
        note should attribute the intelligence leak to this roadside encounter
        rather than a reeve encounter, to avoid cross-contaminating the campaign
        log.
      type: text_patch
      find: >-
        add a note indicating that the party's information has been passed on
        via the reeve encounter in Valweg (S3-09)
      replace: >-
        add a note indicating that the party's information has been passed on
        via the roadside traveller encounter (this chapter); the intelligence is
        likely routed north toward Valweg through Mathr's network
      applied: true
    - id: R05
      severity: warning
      description: >-
        The proposal contains two near-duplicate sections labelled 'Core
        Pressure' (after Scene Spine) and 'Central Pressure' (after Starting
        Emotional State). Both describe maintaining operational security against
        subtle information gathering. The DM should consolidate these into a
        single section to avoid redundancy. Suggested: keep 'Core Pressure' as
        the structural framing and remove 'Central Pressure', or differentiate
        them as structural vs. in-session pressure.
      type: note
      applied: true
    - id: R06
      severity: suggestion
      description: >-
        The traveller's knowledge of 'a recent tax dispute in Torweg' in the
        Escalation section is a good specific detail, but the canon entity for
        the Lösweg Inner Council describes Törweg (note the ö) as the second
        city with a specific cultural identity. The spelling 'Torweg' appears
        inconsistently in the proposal body (Scene 1 clues, Escalation)
        alongside the correct 'Torweg' in the Starting State. For corpus
        consistency, all instances should use the canonical spelling 'Törweg'.
      type: text_patch
      find: mentions of a recent tax dispute in Torweg
      replace: mentions of a recent tax dispute in Törweg
      applied: true
    - id: R07
      severity: suggestion
      description: >-
        Add a DM-Only callout specifying what the traveller knows and doesn't
        know: he knows he was hired (by whom — a middleman, a reeve's agent, a
        name he doesn't recognise?), what he was asked to look for (descriptions
        of the party? specific items?), and where he is supposed to report (a
        drop point? a contact in the next town north?). This is needed if the
        party ever pursues him, and it anchors the scene's Exit State claim that
        'his actions have ensured their movements are now reported to Valweg's
        reeve system.'
      type: note
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-29T21:31:49.591Z'
name: |-
  06 — The Helpful Local

  Overview

  A traveller heading south 
type: scene
promoted_from: >-
  corpus/proposals/scenes/06-the-helpful-local-overview-a-traveller-heading-south.proposed.md
promoted_at: '2026-06-29T21:31:51.743Z'
---

# Chapter Outline: The Unseen Listener

## DM-Only

### Chapter Purpose

To illustrate the pervasive nature of Mathr’s influence through a seemingly innocuous encounter, revealing that his network extends beyond obvious agents and into the everyday populace. This establishes a baseline understanding of how information flows within Lösweg, setting the stage for future investigations and highlighting the difficulty in isolating Mathr's direct involvement. The chapter serves as an intelligence trap, demonstrating that even casual conversation can be leveraged against the party.

### Starting State

The party is travelling south towards Yngondi (player knowledge: yngondi-named). They have been on the road for several days (player knowledge: travel duration) and are currently stopping at a roadside camp or a small inn along the route, somewhere between Torweg and Yngondi. They possess the Pryzi key manifest (player knowledge: pryzi-manifest) and the bone disc (player knowledge: bone-disc).

### Player Knowledge

Existing player knowledge is as detailed in the CAMPAIGN STATE document. Specifically, they are aware of:
* Their general destination (Yngondi)
* The fact that they've been travelling for a period of time
* That they possess documents relating to Pryzi Mountain and Shadow-Walkers.

### Core Pressure

The party must navigate an interaction with a seemingly friendly traveller without revealing more information than necessary, while also discerning the true nature of his interest. They are under pressure to maintain their operational security against a subtle form of intelligence gathering.

### Scene Spine

### Scene 1 — The Shared Fire
- Purpose: Establish the encounter and initial social dynamic. Introduce the traveller and his friendly demeanor.
- Location: Roadside camp or inn common room.
- Pressure: The traveller's persistent questions about their journey, origin, and possessions feel overly calibrated. He is genuinely warm but intensely curious.
- Choices: Engage openly, engage cautiously, refuse engagement, test him directly.
- Clues: His detailed knowledge of Valweg politics (general terms), subtle probing into their purpose in Yngondi.
- Failure: The party dismisses his questions as harmless curiosity and reveal more information than they should.
- Exit State: Initial assessment of the traveller’s intentions is made, but a clear conclusion has not been reached.

### Scene 2 — Valweg's Troubles
- Purpose: Deepen the social interaction while further probing the party’s knowledge and motivations. The traveller shares opinions on local politics, subtly steering the conversation to elicit more information about their involvement or perspective.
- Location: Roadside camp/inn – continuing from Scene 1.
- Pressure: The traveller's opinions are provocative and designed to gauge the party’s reactions. He attempts to draw them into a discussion of Valweg’s problems, specifically hinting at unrest and corruption.
- Choices: Agree with his assessments (reveal alignment), disagree (risk confrontation), deflect the conversation (raise suspicion).
- Clues: The traveller's opinions are slightly biased or inaccurate, suggesting an agenda beyond simple conversation. He asks leading questions about their reasons for travelling to Yngondi.
- Failure: The party becomes embroiled in a heated debate, revealing more details about their plans and motivations than they intended.
- Exit State: The party’s suspicions regarding the traveller are heightened, but concrete evidence remains elusive.

### Scene 3 — Footprints in the Morning
- Purpose: Confirm the traveller's unusual behaviour and solidify his role as an intelligence operative. Present the final piece of evidence that demonstrates he was not who he seemed.
- Location: Outside the roadside camp/inn – morning after Scene 2.
- Pressure: The party discovers the traveller’s footprints leading north, away from their intended destination. They must reconcile this with his earlier claims and assess the implications.
- Choices: Investigate the footprints (risk exposure), discuss the situation amongst themselves (potential for disagreement), ignore the footprints (miss a crucial clue).
- Clues: The direction of the traveller's footprints (north), potentially finding dropped items or signs of hasty departure.
- Failure: The party dismisses the footprints as insignificant, missing a key piece of evidence.
- Exit State: The party understands they have been manipulated and that their information will be relayed to someone in Valweg.

### End Conditions

The chapter concludes when the party fully understand that they were being observed and their information is likely reaching a contact within Valweg's reeve system. They are left with the unsettling realization that seemingly innocuous interactions can have significant consequences.

### Suggested State Updates After Play

* **New NPC:** The Traveller (name to be determined). Add him to the campaign state as a minor NPC with a connection to Mathr’s network.
* **Thread Update:** [HOT] Operation Mathr – add a note indicating that the party's information has been passed on via the roadside traveller encounter (this chapter); the intelligence is likely routed north toward Valweg through Mathr's network.
* **Player Knowledge:** Add "The Helpful Local - Intelligence Trap" to player knowledge, highlighting their experience with subtle manipulation.

### Starting Emotional State

Cautious optimism – the party is making progress towards Yngondi and are feeling relatively safe on their journey. This will be challenged by the unsettling nature of the encounter.

### Central Pressure

Maintaining operational security while interacting with a seemingly friendly local who is subtly probing for information.

### Scene Purpose

To create a tense, socially charged encounter that masks an intelligence operation. The scene forces players to navigate a seemingly benign interaction that subtly probes their secrets, revealing how Mathr’s influence operates through ordinary people rather than overt agents. It challenges the party to balance trust, caution, and the risk of exposure in a moment that feels personal and intimate rather than confrontational.

### Opening Image

A weary but genial traveler, his cloak patched and his boots muddy from the road, approaches the party’s fire. His smile is warm, his voice carries the rough edge of someone who’s spent years trading stories in taverns. He offers a flask of amber liquor and settles cross-legged on the ground, his eyes lingering too long on the bundle of documents half-visible at the top of the party's pack. The air is thick with the scent of woodsmoke and the faint metallic tang of distant rain.

### Dramatic Question

Can the party trust this traveler’s friendliness without betraying their mission—or will their attempts to mask their true purpose only deepen the trap Mathr has set for them?

### Escalation

The traveler’s questions grow more precise: “How long have you been traveling?” “What’s in that bundle you carry?” “You’re heading to Yngondi, aren’t you?” His curiosity is disarming, but his knowledge of Valweg’s politics is unnervingly specific—mentions of a recent tax dispute in Törweg, whispers of a reeve’s corruption that the party hasn’t overheard. He leans in too close when discussing their reasons for traveling, his gaze settling on the outline of the bone disc through the cloth of the nearest pack, just a moment too long.

### Turn

At dawn, the party notices the traveler’s footprints—deep, deliberate, and heading north, away from Yngondi. A single boot lies abandoned near the fire, its leather worn in a way that suggests it’s not the traveler’s usual footwear. He is gone. No farewell, no sound of departure. Only the prints heading north and the abandoned boot by the fire — its leather worn in a way that suggests it is not his usual footwear, or was never his at all.

### Exit State

The party realizes they’ve been manipulated by a man who believed he was acting on someone else’s behalf—perhaps even paid to gather information. The traveler’s footprints and his awkward confession confirm that their conversation was not incidental. Though he doesn’t know Mathr’s name, his actions have ensured their movements are now reported to Valweg’s reeve system. The party leaves the camp with a lingering unease: the road ahead feels less like a path to Yngondi and more like a corridor of unseen watchers.
