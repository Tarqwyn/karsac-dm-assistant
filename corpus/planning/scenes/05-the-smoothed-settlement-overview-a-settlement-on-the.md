---
id: scene/05-the-smoothed-settlement-overview-a-settlement-on-the
proposal_type: scene
title: |-
  05 — The Smoothed Settlement

  Overview

  A settlement on the 
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-29T13:31:00.698Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-29T10:56:57.392Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  05 — The Smoothed Settlement


  Overview


  A settlement on the north road where the Smoothing is advanced enough to be
  visible to the party, but not to the people inside it. Everyone is pleasant.
  Everyone agrees. No one has a strong opinion about anything.


  Scene Detail


  Purpose: Investigation and social pressure. A location where the Smoothing is
  pervasive and the party can see what Mathr's influence produces at community
  scale.


  Location: A settlement on the north road, mid-journey.


  Pressure: Everyone pleasant, everyone agreeable, no strong opinions. Jarl
  Mathr spoken of warmly — met him once, found him very reasonable. Push on
  anything specific — a name, a recent event, Lösweg history — and the answers
  are slightly wrong. Not lies. Gaps. The particular has thinned here.


  Choices: Ask direct questions (risk being reported); ask indirectly (slower,
  less information); investigate quietly (time-consuming); attempt to identify
  the one unsmoothed local.


  Clues: One local who is not smoothed — child, old woman, or similar. Still
  asks specific questions. Cannot follow north. Their information: the Jarl does
  not sleep. Does not eat at table with others. Not been seen in the hall for
  three weeks. Heard from a cousin who worked there.


  Failure: If the party ask too directly or reveal their purpose, the local
  authority figure reports them immediately. If they attempt violence, they are
  detained.


  Exit State: The party cannot take the unsmoothed local north. They leave them
  behind. They carry one true piece of information about Valweg and the
  knowledge of what council-scale Smoothing looks like.


  DM-Only


  The unsmoothed local is not a plant and not an agent. They are genuinely
  unaffected — too particular, too old, or too rooted in something pre-council.
  The information about the Jarl not sleeping and not eating at table is
  accurate. It is the first cosmological symptom the party have encountered
  described from inside Mathr's own hall.
route_profile: state
validation:
  status: pass
  issues: []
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
    - places/losweg
    - places/kroshonok
    - places/pryzi-mountain-vault
  npcs:
    - npcs/pell-duvash
    - npcs/jarl-mathr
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
    - events/session-3-the-silence-has-a-shape
    - events/halvash-alley-fight
    - events/chapter-2-close
promote_target: corpus/planning/scenes
summary: |-
  05 — The Smoothed Settlement

  Overview

  A settlement on the
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-29T21:28:28.181Z'
  verdict: warn
  summary: >-
    The scene is well-structured and thematically strong, but contains two lore
    contradictions (the Pryzi key's possession and a geographic direction
    error), one incomplete sentence that would confuse the DM at the table, and
    one internal inconsistency regarding the party's awareness of Vishara. These
    are all patchable.
  recommendations:
    - id: R1
      severity: error
      description: >-
        The proposal states 'The Pryzi key remains with them' in the Starting
        State, but per canon (`items/the-pryzi-key` and
        `places/pryzi-mountain-vault`), the Pryzi key is currently in Yantravaq
        possession — it was taken by the two escaping Shadow-Walkers in Session
        1. The party does not have the key. This is a direct lore contradiction
        that would mislead the DM.
      type: text_patch
      find: >-
        The Pryzi key remains with them, alongside the manifest which they are
        attempting to decipher.
      replace: >-
        The manifest remains with them, which they are attempting to decipher.
        The Pryzi key is not in their possession.
      applied: true
    - id: R2
      severity: error
      description: >-
        The Opening Image states the party 'approaches Oakhaven from the north,'
        but the Starting State establishes they are travelling north from Torweg
        toward Yngondi — meaning they arrive from the south. Approaching from
        the north would mean they had already passed through and turned around,
        which contradicts the scene's premise.
      type: text_patch
      find: 'The party approaches Oakhaven from the north, its clustered cottages'
      replace: 'The party approaches Oakhaven from the south, its clustered cottages'
      applied: true
    - id: R3
      severity: error
      description: >-
        The Starting Emotional State sentence is incomplete: 'Cautious optimism;
        a sense of purpose driven by' — it ends mid-sentence with no content.
        This will appear verbatim in any DM notes and is unusable at the table.
      type: text_patch
      find: Cautious optimism; a sense of purpose driven by
      replace: >-
        Cautious optimism; a sense of purpose driven by the leads gathered in
        Törweg and the growing urgency of reaching Yngondi before Mathr's
        position is consolidated further.
      applied: true
    - id: R4
      severity: warning
      description: >-
        Player Knowledge states 'They have encountered signs of Vishara's
        influence, though its scope remains unclear.' Per canon
        (`npcs/jarl-mathr`, `items/the-bone-disc`), Vishara is not yet known to
        the players as a named entity or as Mathr's backer — Mathr is only known
        as the jarl whose name is on the token with no family antecedent.
        Framing player knowledge around 'Vishara's influence' risks the DM
        inadvertently treating that name as established at the table when it is
        not.
      type: text_patch
      find: >-
        The party has encountered signs of Vishara's influence, though its scope
        remains unclear.
      replace: >-
        The party has encountered signs of an unknown coordinating force behind
        events in Lösweg, though its nature and scope remain unclear.
      applied: true
    - id: R5
      severity: warning
      description: >-
        Scene 2 uses the manifest as a visible prop/clue, but no canon entity
        specifies the manifest's contents or its function as a social-scene clue
        in Oakhaven. The DM should either define what a sharp-eyed villager (or
        the 'welcomer') might react to upon seeing it, or remove this beat from
        the clue list to avoid an unanswerable player question.
      type: note
      applied: true
    - id: R6
      severity: warning
      description: >-
        The Escalation section states a merchant 'claims to have never heard of
        a Lösweg' when asked about local history. Since Oakhaven is a settlement
        within Lösweg itself (the party travels north from Torweg, a confirmed
        Lösweg city), a Löswegiann resident denying knowledge of Lösweg breaks
        internal logic rather than creating unsettling surrealism — it would
        read as absurd rather than chilling. A more grounded deflection would
        preserve the tone.
      type: text_patch
      find: >-
        A merchant claims to have "never heard of a Lösweg" when asked about
        local history.
      replace: >-
        A merchant claims to have "no memory of how things were before" when
        asked about Oakhaven's history, as though the past simply does not exist
        for him.
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-29T21:29:47.989Z'
name: |-
  05 — The Smoothed Settlement

  Overview

  A settlement on the 
type: scene
promoted_from: >-
  corpus/proposals/scenes/05-the-smoothed-settlement-overview-a-settlement-on-the.proposed.md
promoted_at: '2026-06-29T21:29:49.720Z'
---

# Chapter Outline: The Stillness of Oakhaven

## DM-Only

### Chapter Purpose

To introduce the party to a community profoundly affected by Jarl Mathr's Smoothing, demonstrating its effects on individuals and society. To provide concrete evidence regarding Mathr’s practices (his sleeplessness, his isolation) that can be used against him later. To reinforce the unsettling nature of Vishara’s influence through subtle distortions in reality.

### Starting State

The party is travelling north along the main road from Torweg toward Yngondi. They have recently passed through a relatively unremarkable stretch of wilderness and are approaching a settlement marked on their maps as Oakhaven. The manifest remains with them, which they are attempting to decipher. The Pryzi key is not in their possession. Korvann may be experiencing growing unease regarding the bone disc markings.

### Player Knowledge

All existing player knowledge from campaign state applies. Specifically:
- Jarl Mathr is a figure of interest due to his unnatural longevity and potential involvement in unsettling events.
- The party has encountered signs of an unknown coordinating force behind events in Lösweg, though its nature and scope remain unclear.
- They are seeking information related to Pell Duvash’s movements.

### Core Pressure

The pervasive sense of unnatural calm and agreement within Oakhaven. Attempts to elicit specific details or challenge the established narrative will be met with evasiveness masked as politeness. The unsettling realization that something is fundamentally wrong, despite outward appearances.

### Scene Spine

### Scene 1 — Arrival in Oakhaven
- Purpose: Establish the setting and introduce the core pressure of unnerving pleasantness.
- Location: The outskirts of Oakhaven - road leading into town.
- Pressure: Overly welcoming locals; a palpable lack of genuine emotion or dissenting opinions.
- Choices: Engage with the locals, observe from afar, attempt to bypass the settlement entirely.
- Clues: A child staring intensely at one party member, then quickly averting their gaze. An elderly woman tending a garden who pauses her work when approached but offers only vague answers.
- Failure: Being overwhelmed by the sheer volume of forced pleasantness, leading to temporary disorientation or distrust among the party.
- Exit State: The party enters Oakhaven proper, feeling subtly unnerved and aware that something is amiss.

### Scene 2 — The Hearth & Hollow Words
- Purpose: Investigate the settlement’s dynamics through social interaction.
- Location: Oakhaven's central marketplace/common area.
- Pressure: Every conversation feels rehearsed; inquiries about recent events or local history are met with generic responses and a deflection to praising Jarl Mathr.
- Choices: Directly question residents, attempt to manipulate conversations, seek out someone who seems different.
- Clues: Overhearing snippets of conversation that contradict themselves slightly. Observing the child from Scene 1 watching intently. A fleeting expression of sadness on the elderly woman’s face before she masks it with a smile. The manifest being partially visible in one character's bag.
- Failure: Attracting the attention of Oakhaven's appointed “welcomer,” who attempts to steer the party towards pre-approved topics and activities.
- Exit State: Identifying a potential "unsmoothed" individual (the child or elderly woman) and gaining a vague sense that something is deeply wrong with Oakhaven’s social structure.

### Scene 3 — Whispers in the Dusk
- Purpose: Uncover specific information about Jarl Mathr through interaction with the unsmoothed local.
- Location: A secluded spot on the edge of Oakhaven – perhaps a hidden corner of the elderly woman's garden or near where the child plays.
- Pressure: The unsmoothed individual is wary and speaks in hushed tones, fearful of being overheard. They are reluctant to share information but clearly distressed by what they have witnessed.
- Choices: Earn their trust through empathy, offer protection, demonstrate knowledge about Mathr or Vishara (risky).
- Clues: "The Jarl does not sleep." "He doesn't eat with us anymore." "My cousin used to work in his hall... she said he hasn’t been seen there for weeks.”
- Failure: The unsmoothed individual panics and flees, or alerts the authorities.
- Exit State: The party has confirmed Mathr's unusual habits, leaving Oakhaven with a piece of crucial information but also raising further questions about his nature and purpose.

### End Conditions

The party leaves Oakhaven, carrying the knowledge that Jarl Mathr does not sleep or eat with others, and that he hasn’t been seen in his hall for three weeks. They understand more clearly what council-scale Smoothing looks like. The unsmoothed local remains behind, unable to travel north due to an unspecified fear.

### Suggested State Updates After Play

- Add "Oakhaven - unnerving settlement" to player knowledge.
- Update Mathr’s NPC profile with “does not sleep” and “isolated.”
- Note the child/elderly woman as a potential recurring contact.
- Potentially add a new, minor thread related to the unsmoothed local's fear of travelling north.

### Starting Emotional State

Cautious optimism; a sense of purpose driven by the leads gathered in Törweg and the growing urgency of reaching Yngondi before Mathr's position is consolidated further.

### Scene Purpose

To immerse the party in a microcosm of Jarl Mathr’s Smoothing, where the settlement’s collective harmony masks a chilling erosion of individuality and truth. The scene pressures players to navigate a social environment where dissent is impossible, curiosity is met with rehearsed platitudes, and the only path to truth lies in identifying—and risking trust with—the one resident who resists the Smoothing’s influence. This encounter leaves the party with a tangible clue about Mathr’s unnerving habits while deepening their understanding of Vishara’s insidious reach.

### Opening Image

The party approaches Oakhaven from the south, its clustered cottages and winding streets bathed in the golden hour’s light. The settlement appears idyllic: gardens are unnaturally perfect, children’s laughter echoes without variation, and every villager’s smile is identical in warmth. A child stares at a party member from across the road, then turns away as if compelled. An elderly woman pauses mid-weep while tending flowers, her face frozen in a mask of serene confusion. The air hums with a faint, discordant tone—like a song just out of reach.

### Dramatic Question

Can the party uncover the truth about Jarl Mathr’s Smoothing without succumbing to the suffocating pressure of Oakhaven’s manufactured unity? Will they risk alienating the only local who might hold answers—or be crushed by the weight of a society that cannot tolerate questions?

### Escalation

As the party engages with villagers, conversations grow increasingly surreal. A baker insists the town’s bread is “the best in the realm” despite the party’s inquiries about recent events. A merchant claims to have "no memory of how things were before" when asked about Oakhaven's history, as though the past simply does not exist for him. The child from the road reappears, now watching the party with wide, unblinking eyes. The elderly woman’s garden becomes a focal point: her plants wilt when approached, and her attempts to speak are met with sudden silence. The pressure mounts as the party realizes that even their own voices begin to sound rehearsed.

### Turn

The party confronts the unsmoothed local—either the child, the elderly woman, or another outlier—in a secluded spot. The encounter is tense: the local’s speech is halting, their fear palpable. They reveal fragments of truth (“The Jarl doesn’t sleep… he doesn’t eat with us anymore…”) but flee or fall silent when pressed. The party must decide whether to pursue this thread (risking alerting authorities) or retreat, carrying only the chilling certainty that Mathr’s Smoothing has erased the very concept of dissent.

### Exit State

The party leaves Oakhaven with a single, haunting truth: Jarl Mathr does not sleep, does not eat with others, and has not been seen in his hall for three weeks. The unsmoothed local remains behind, their fear of traveling north unspoken but absolute. The settlement’s façade of harmony lingers in the party’s minds, a reminder of what lies beneath Mathr’s influence. The road north feels heavier now, as if the Smoothing’s reach extends even beyond Oakhaven’s borders.
