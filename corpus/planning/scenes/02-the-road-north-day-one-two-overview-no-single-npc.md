---
id: scene/02-the-road-north-day-one-two-overview-no-single-npc
proposal_type: scene
title: |-
  02 — The Road North (Day One / Two)

  Overview

  No single NPC
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-29T12:27:12.937Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-29T10:56:57.392Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  02 — The Road North (Day One / Two)


  Overview


  No single NPC, no single confrontation. Built from passing encounters with
  locals, settlements, and the road itself. Each community shows the Smoothing
  at a different degree. The party are visible and they are being noted.


  Scene Detail


  Purpose: Establish ambient texture. The party are strangers in a country that
  watches strangers. Begin the accumulation of being noticed.


  Location: The road between Törweg and the first settlement (a day's travel).


  Pressure: Travellers on the road are rare. The party are visible. Local
  shepherds, woodcutters, and farmers note them. A patrol of Lösweg riders
  passes and observes them without stopping. The road itself is in good repair —
  Mathr's territory is well-maintained. Each community shows the Smoothing at a
  different degree — some deeply quiet, some almost normal.


  Choices: Stop to ask questions (reveal what they want to know); move quickly
  (risk exhaustion); camp openly (risk observation); camp hidden (risk being
  tracked to a concealed location).


  Clues: The road is maintained by Mathr's order. The riders are professional
  and disciplined. Local people are cautious but not hostile. A roadside shrine
  with fresh offerings — Ragnfrid recognises the tradition, the cadence
  pre-dates the council. Something moved in the treeline at dusk. Gone when they
  looked.


  Failure: If the party camp carelessly or ask direct questions about Mathr,
  word reaches Mathr's agents before the next settlement.


  Exit State: The party have travelled one day north. They are tired. They have
  been observed multiple times. No direct threat has manifested, but the sense
  of being watched is clear.


  DM-Only


  The treeline movement is a Shadow-Walker on passive observation. Not yet
  engaging. The pre-council shrine is genuine — the tradition predates Mathr's
  authority in this region and the Smoothing has not reached it. Ragnfrid's
  recognition of this is the first suggestion that some things in Lösweg sit
  outside Mathr's reach.
route_profile: state
validation:
  status: warning
  issues:
    - >-
      WARN: Provisional entity reference: "The Road North" exists only in
      unpromoted proposals — cannot be treated as canonical.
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
    - places/torweg/council-archives
    - places/losweg
    - places/torweg
    - places/kroshonok
    - places/pryzi-mountain-vault
    - places/torweg/pell-duvashs-trading-house
  npcs:
    - npcs/floki
    - npcs/edvar-solm
  items:
    - items/the-bone-disc
    - items/mathr-token
  scenes: []
  adversaries: []
  threads: []
  events:
    - events/south-dock-confrontation
    - events/session-3-the-silence-has-a-shape
    - events/halvash-alley-fight
    - events/whale-road-crossing
    - events/chapter-2-close
promote_target: corpus/planning/scenes
summary: |-
  02 — The Road North (Day One / Two)

  Overview

  No single NPC
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-29T19:57:20.558Z'
  verdict: fail
  summary: >-
    The scene chapter is atmospheric and well-structured, but contains two
    significant lore errors: the Pryzi key is canonically in
    Shadow-Walker/Yantravaq possession after the Halvash alley fight, yet Scene
    3 and the End Conditions describe it as still carried by the party; and "The
    Road North" is a non-canonical provisional entity reference used as the
    chapter's title and structural anchor. These must be corrected before
    promotion.
  recommendations:
    - id: rec-01
      severity: error
      description: >-
        The canon file for the Pryzi Mountain Vault explicitly states the key is
        in Yantravaq possession after the Halvash alley fight ('Two escaped with
        the key; one died in the alley. The key is currently in Yantravaq
        possession.'). The Starting State already correctly notes the manifest
        is 'lost to the Shadow-Walkers who escaped Halvash.' However, Scene 3
        contradicts this by describing the patrol leader's gaze lingering on
        'the Pryzi manifest being carried,' and the End Conditions say 'The
        Pryzi manifest remains in their possession.' These must be corrected to
        be consistent with both the canon and the proposal's own Starting State.
      type: text_patch
      find: Their leader's gaze lingers on the Pryzi manifest being carried.
      replace: >-
        Their leader's gaze lingers on the party — assessing, cataloguing, as
        though cross-referencing them against a description they have not seen.
      applied: true
    - id: rec-02
      severity: error
      description: >-
        End Conditions contradict the canon (Pryzi key is in Yantravaq hands)
        and the proposal's own Starting State. The party does not possess the
        Pryzi manifest.
      type: text_patch
      find: >-
        The Pryzi manifest remains in their possession, marking them as persons
        of interest to Mathr's network.
      replace: >-
        The party are marked as persons of interest to Mathr's network —
        strangers who came out of the south, on foot, heading north, with no
        Lösweg business that anyone can account for.
      applied: true
    - id: rec-03
      severity: error
      description: >-
        The Escalation section repeats the same canon error: it describes 'the
        leader's lingering look at the Pryzi manifest' as if the party carries
        the key. This must be corrected.
      type: text_patch
      find: the leader's lingering look at the Pryzi manifest escalate the stakes
      replace: >-
        the leader's deliberate cataloguing of the party's faces and gear
        escalate the stakes
      applied: true
    - id: rec-04
      severity: error
      description: >-
        The Exit State at the end of the document also references the Pryzi
        manifest as something the party possesses and that 'the road itself now
        reacts to its presence.' This directly contradicts canon.
      type: text_patch
      find: >-
        The Pryzi manifest feels heavier, as though the road itself now reacts
        to its presence.
      replace: >-
        The road feels like it is reading them — as though something in Mathr's
        network has already noted their names and their direction.
      applied: true
    - id: rec-05
      severity: warning
      description: >-
        'The Road North' is flagged as a provisional, non-canonical entity
        reference (appears in two validation warnings). The chapter title and
        chapter purpose section both anchor to it structurally. The DM should
        ensure 'The Road North' is promoted to canon before this scene is used,
        or rename the chapter to avoid depending on the provisional entity.
      type: note
      applied: true
    - id: rec-06
      severity: warning
      description: >-
        Scene 3 references the patrol as 'Lösweg riders' and frames them
        implicitly as Mathr's forces. The canon establishes Mathr's operational
        network as distinct from standard Lösweg governance (the inner council
        is deceived, not corrupted; Mathr operates through Housecarl-Captains
        like Vane). The scene would benefit from a clarifying note to the DM:
        these riders may be Lösweg state patrols whose loyalty to Mathr is
        indirect (via Vane's chain of command) rather than
        Shadow-Walker-adjacent operatives. Conflating the two could confuse
        later reveals.
      type: note
      applied: true
    - id: rec-07
      severity: suggestion
      description: >-
        The Treeline scene's 'faint metallic smell — cold, mineral, distinct' is
        attributed to the Ashvein spike from the Halvash alley. This is a strong
        cross-reference. However, the Shadow-Walkers who escaped are canonically
        at sea aboard a Lösweg trawler heading to deliver the Pryzi key. If this
        smell implies a Shadow-Walker presence, the DM needs a note clarifying
        who or what is doing the watching here — is this a separate Vishara
        operative, a Mathr watcher, or something else? Without that, the clue
        may mislead players into thinking the escaped Shadow-Walkers have
        returned.
      type: note
      applied: true
    - id: rec-08
      severity: suggestion
      description: >-
        The Turn section describes 'a faded symbol the party does not yet have a
        name for' found at the shrine. This is a good forward-thread hook, but
        to be usable at the table the DM needs a cross-reference to which symbol
        this is (e.g. Vishara's rune, the bone disc symbol, or something new).
        Consider adding a DM-only parenthetical identifying the intended symbol
        so the hook can be run consistently.
      type: note
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-29T19:52:50.838Z'
name: |-
  02 — The Road North (Day One / Two)

  Overview

  No single NPC
type: scene
promoted_from: >-
  corpus/proposals/scenes/02-the-road-north-day-one-two-overview-no-single-npc.proposed.md
promoted_at: '2026-06-29T19:59:24.098Z'
---
# Chapter Outline: The Road North (Day One / Two)

## DM-Only

### Chapter Purpose

To establish the atmosphere of Lösweg under Mathr’s subtle influence, demonstrating how his control manifests differently in each community along the road north. To introduce the feeling of being watched and subtly manipulated while avoiding direct confrontation. To begin connecting the "Smoothing" to Mathr's reach.

### Starting State

The party is on the road between Törweg and the first settlement (a day’s travel). They are physically tired from recent events, mentally wary, and acutely aware that the Pryzi manifest is no longer in their possession — lost to the Shadow-Walkers who escaped Halvash. They have left Törweg without resolving Duvash's situation or investigating Brynja’s records.

### Player Knowledge

All player knowledge listed in CAMPAIGN STATE. Specifically:
- edvar-trawler
- west-closed
- yngondi-named
- floki-prophecy
- maw-named
- deepwhale
- ashfen-questions
- mathr-no-antecedent

### Core Pressure

The party are strangers in a land that observes. The road itself is meticulously maintained, highlighting Mathr's control. Each community presents a subtly altered version of normalcy, hinting at the "Smoothing" effect. They must navigate this environment while avoiding drawing unwanted attention or triggering an immediate response from those who might be watching them.

### Scene Spine

### Scene 1 — The Shepherd’s Glance
- Purpose: Establish the ambient texture and introduce the sense of being observed.
- Location: Open farmland, early morning.
- Pressure: A shepherd watches the party pass with unsettling intensity, then quickly averts his gaze. He is deliberately avoiding eye contact.
- Choices: Ignore him; acknowledge his presence; attempt to engage in conversation (risk hostility).
- Clues: The shepherd’s sheepdog seems unusually alert and fixated on the party. A small, carved wooden figure of a crow hangs from the shepherd's belt.
- Failure: If approached aggressively, the shepherd claims ignorance and feigns disinterest but sends an unspoken message to someone unseen.
- Exit State: The party continues north with heightened awareness, feeling subtly scrutinized.

### Scene 2 — The Roadside Shrine
- Purpose: Introduce a pocket of unaffected tradition and hint at Mathr’s limited reach. Provide Ragnfrid with a moment of recognition.
- Location: A small, overgrown shrine beside the road, dedicated to an unknown deity.
- Pressure: The shrine is clearly old and maintained by someone who doesn't conform to current Lösweg customs. It feels… out of place.
- Choices: Examine the shrine; offer a prayer; ignore it entirely; question nearby villagers (risk hostility).
- Clues: Ragnfrid recognizes the archaic tradition associated with the shrine, noting its pre-council origins. The offerings are fresh – someone is still tending to this forgotten place.
- Failure: If questioned aggressively about the shrine, locals become evasive and dismissive, hinting at a subtle pressure to ignore it.
- Exit State:  The party gains a sense that not all of Lösweg is under Mathr's influence, but also understands that acknowledging this could be dangerous.

### Scene 3 — The Patrol’s Passage
- Purpose: Demonstrate the professionalism and discipline of Mathr’s forces while reinforcing the feeling of being watched.
- Location: A straight section of the road, mid-day.
- Pressure: A patrol of Lösweg riders passes, observing the party with detached efficiency. They do not stop or engage.
- Choices: Attempt to hail them; remain still and silent; try to discreetly observe their movements.
- Clues: The riders' armor is meticulously maintained. Their leader's gaze lingers on the party — assessing, cataloguing, as though cross-referencing them against a description they have not seen. One rider subtly signals another with a nearly imperceptible nod.
- Failure: If the party attempts to engage the patrol aggressively, they are dismissed curtly and warned to remain within the law.
- Exit State: The party feels more acutely aware of their status as outsiders.

### Scene 4 — Dusk in the Treeline
- Purpose: Introduce a subtle threat and reinforce the feeling of being tracked.
- Location: Edge of a forest bordering the road, dusk.
- Pressure: A fleeting movement is spotted in the treeline – something watching them from the shadows. When investigated, nothing is found.
- Choices: Investigate thoroughly; ignore it and press on; set up watch for the night.
- Clues: The tracks are indistinct but suggest a light, agile creature or person. A faint metallic smell hangs in the air — cold, mineral, distinct. Players who handled the Ashvein spike from the Halvash alley will recognise it.
- Failure: If they choose to investigate aggressively, they find nothing and potentially alert whatever is watching them. A feeling of being manipulated intensifies.
- Exit State:  The party must decide whether to risk camping openly or seeking a hidden campsite, knowing they are likely being tracked.

### End Conditions

The party has travelled one day north along the road. They are tired and wary, aware that they are being observed. The party are marked as persons of interest to Mathr's network — strangers who came out of the south, on foot, heading north, with no Lösweg business that anyone can account for.

### Scene Purpose

To immerse the party in Lösweg’s pervasive, unspoken surveillance by weaving subtle cues into the environment—road maintenance, silent watchers, and the shrine’s defiance of Mathr’s influence. The scene accumulates tension through ambient details, forcing the party to confront the Smoothing’s psychological weight before direct conflict arises.

### Opening Image

The road stretches under a pale, early-morning sky, its surface maintained with a precision that feels deliberate — no ruts, no frost-heave, the kind of road that requires regular human attention and the will to enforce it. A shepherd’s silhouette stands rigid at the edge of a field, his gaze fixed on the party as they pass. His sheepdog’s ears swivel like dish antennas, and a carved crow pendant glints on his belt. The air smells of damp earth and burning pine, and in the distance, the first settlement’s rooftops glint faintly, as though polished by invisible hands.

### Dramatic Question

How will the party balance curiosity and caution when every choice—whether to speak to the shepherd, examine the shrine, or challenge the patrol—risks drawing Mathr’s attention while revealing fragments of the Smoothing’s reach?

### Escalation

- **Shepherd’s Glance**: The party’s reaction to the shepherd’s silent scrutiny (or lack thereof) sets the tone—will they feel hunted, intrigued, or dismissive?  
- **Shrine’s Whisper**: Ragnfrid’s recognition of the pre-council shrine introduces a flicker of hope: not all of Lösweg is under Mathr’s control. But the fresh offerings hint at unseen caretakers who might have their own motives.  
- **Patrol’s Calculus**: The riders’ meticulous observation and the leader's deliberate cataloguing of the party's faces and gear escalate the stakes—Mathr’s forces are not merely watching; they are evaluating.  
- **Treeline’s Breath**: The shadowy movement at dusk introduces a tangible threat, forcing the party to confront whether they are being tracked or manipulated by something beyond Mathr’s reach.

### Turn

A pivotal choice emerges when the party encounters the shrine:  
- **Investigate**: Ragnfrid’s knowledge of the shrine’s pre-council origins could unlock a hidden clue (e.g., a faded symbol the party does not yet have a name for — though it will resurface), but questioning locals risks drawing Mathr’s enforcers.  
- **Ignore**: Choosing to press on leaves the party vulnerable to the patrol’s later scrutiny, with the Pryzi manifest acting as a beacon.  
- **Camp**: Setting up camp openly or hidden forces a trade-off between exhaustion and safety, with the treeline’s shadowy presence looming as a consequence.

### Exit State

The party reaches the first settlement, their bodies aching from the day’s march and their minds frayed by the weight of unseen eyes. The road feels like it is reading them — as though something in Mathr's network has already noted their names and their direction. They’ve avoided direct confrontation, but the Smoothing’s influence is no longer a theory—it’s a pressure in the air, a whisper in the wind, and a question mark in every shadow.
