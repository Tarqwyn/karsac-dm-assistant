---
id: scene/07-the-shadow-walker-contact-overview-night-camp-day-tw
proposal_type: scene
title: |-
  07 — The Shadow-Walker Contact

  Overview

  Night camp, day tw
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-29T13:45:21.041Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-29T10:56:57.392Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  07 — The Shadow-Walker Contact


  Overview


  Night camp, day two or three on the road. The party become aware they are
  being tracked — something moves when they move, a fire found still warm, a
  presence in treeline that does not commit. Then a document, left where only
  the party would find it. Written in Yngondi.


  Scene Detail


  Purpose: Tension and intelligence beat. First Shadow-Walker contact. Seeds the
  combat encounter and the cosmological thread.


  Location: Road camp, night, day two or three.


  Pressure: Something moves when the party moves. A fire found still warm. A
  presence in the treeline that does not commit to approach. Then — left where
  only the party would find it — a document in Yngondi script. A report about
  the party, accurate in every detail. Xyrrathh's phial named as the bound
  thing. Journey origin noted as Halvash. Addressed not to a location but to a
  name. Not Mathr's name.


  Choices: Examine the document (partial translation available through
  Xyrrathh's phial connection); leave it (information remains inaccessible);
  attempt to track the Shadow-Walkers (dangerous in the dark, not recommended);
  camp defensively (correct response, combat still coming).


  Clues: The document bears a second seal — not a signet ring, a shape. The
  shape matches the gap in the Maw pattern. Xyrrathh's staff responds to the
  document being read aloud — a single vibration, nothing more. Ragnfrid feels
  the script is Yngondi but the cadence is older than the language.


  Failure: No failure state in this scene. The information is the event. The
  combat is the consequence.


  Exit State: The party hold a document that tells them the Shadow-Walkers are
  not Mathr's agents. They answer to something older. The report was meant to go
  north. It went nowhere. That gap is now being noticed.


  DM-Only


  Handout: H-CH3-01 (Yngondi report). The name the report is addressed to is not
  yet named in the corpus — DM decision required before play. The second seal
  shape matching the Maw gap is the critical cosmological tell: the
  Shadow-Walker operation and the artefact network are connected at source, not
  through Mathr. The Shadow-Walkers let themselves be found because the report
  going silent is more alarming to them than the party knowing they are there.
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
  places:
    - places/kroshonok
    - places/isle-of-mist
    - places/torweg/council-archives
    - places/pryzi-mountain-vault
  npcs:
    - npcs/jarl-mathr
    - npcs/the-sea-hag
    - npcs/threshold-bound-echo
    - npcs/floki
    - npcs/edvar-solm
  items:
    - the-bone-disc
    - the-pryzi-key
    - items/the-pryzi-key
    - items/the-bone-disc
    - items/mathr-token
    - items/brynjas-ledger
    - items/the-black-question
  scenes: []
  adversaries: []
  threads: []
  events:
    - events/halvash-alley-fight
    - events/chapter-2-close
promote_target: corpus/planning/scenes
summary: |-
  07 — The Shadow-Walker Contact

  Overview

  Night camp, day tw
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-29T21:32:48.909Z'
  verdict: fail
  summary: >-
    The proposal contains several lore-critical errors — most significantly
    misattributing Shadow-Walker allegiance to Mathr (when canon establishes
    they serve Vishara/the Yantravaq), conflating Xyrrathh's phial and staff as
    a single translation tool (Xyrrathh is not established in canon), and
    treating Halvash as a "lost city erased from maps" when canon treats it as a
    functioning harbour with an active harbourmaster. The structure is otherwise
    strong and usable, but these contradictions need resolution before
    promotion.
  recommendations:
    - id: R01
      severity: error
      type: note
      description: >-
        Canon (shadow-walkers, jarl-mathr, pryzi-mountain-vault) is explicit:
        the Shadow-Walkers are Vishara's/Yantravaq's operatives — not Mathr's.
        The chapter's central premise ('they are not acting on Jarl Mathr's
        orders' as a *revelation*) only works if the party currently believes
        the Shadow-Walkers ARE Mathr's agents. This is not an established player
        belief in the canon knowledge tags. The DM must decide: either add a
        prior scene/tag where the party has incorrectly assumed Mathr controls
        the Shadow-Walkers, or reframe the revelation as 'they serve a power
        older and stranger than any jarl' without implying Mathr connection.
        This cannot be fixed by a text patch alone — it requires a structural
        framing decision.
      applied: true
    - id: R02
      severity: error
      type: text_patch
      description: >-
        Halvash is described as 'a lost city erased from maps' in the Second Act
        escalation. Canon (edvar-solm, halvash-alley-fight references
        throughout) establishes Halvash as a functioning harbour city with an
        active harbourmaster, a Cobalt Soul archive, and a dock from which the
        party recently departed. Calling it 'lost' and 'erased from maps'
        directly contradicts this.
      find: its origin in *Halvash* (a lost city erased from maps)
      replace: >-
        its origin in *Halvash* (a city the party knows — but whose archive
        holds things older than anyone there admits)
      applied: true
    - id: R03
      severity: error
      type: note
      description: >-
        'Xyrrathh's phial' and 'Xyrrathh's staff' are referenced repeatedly
        across Scenes 2, the Escalation, and the Turn as translation aids and
        reactive objects. Xyrrathh does not appear in any canon entity provided.
        Before this chapter can be promoted, the DM must either: (a) confirm
        Xyrrathh is an established PC with a phial and staff in the campaign's
        character records, or (b) replace these references with a canon-grounded
        item (e.g. the bone disc, which is established to resonate with
        Yngondi-root symbols). If Xyrrathh is a PC, a canon entity file should
        be added so future proposals can reference them correctly.
      applied: true
    - id: R04
      severity: error
      type: text_patch
      description: >-
        Scene 2 clues describe 'A second seal – a shape matching the gap in the
        Maw pattern.' The bone disc canon file specifies the disc's pattern
        *continues* on the Maw walls — the disc is one face of a larger binding
        geometry. A seal 'matching a gap' inverts this relationship and risks
        confusing the established discovery path (disc → Maw walls → pattern
        continues). The clue should align with canon directionality.
      find: A second seal – a shape matching the gap in the Maw pattern.
      replace: >-
        A second seal — its geometry a fragment of the same pattern scored into
        the Maw's walls, as if torn from the same source as the bone disc.
      applied: true
    - id: R05
      severity: error
      type: text_patch
      description: >-
        The Turn section states the report mentions 'the bound thing' as a
        reference to Xyrrathh's phial. The bone disc is the canon item the party
        has been carrying since Session 1 that connects to Vishara's binding
        geometry. Redirecting this resonance to an unestablished item breaks the
        Appendix C discovery path (bone disc → same rune as Truthspeaker's pin →
        Vishara's supply chain). The 'bound thing' reference should point to the
        bone disc.
      find: >-
        The document's mention of *"the bound thing"* (Xyrrathh's phial) and the
        Maw's gap
      replace: >-
        The document's mention of *"the bound thing"* — and the bone disc grows
        warm in whoever carries it — and the Maw's gap
      applied: true
    - id: R06
      severity: warning
      type: text_patch
      description: >-
        Scene 3 states the Shadow-Walkers are 'not interested in capture or
        interrogation – only elimination.' Canon (shadow-walkers) describes them
        as purposeful operatives whose mission in Halvash was targeted
        extraction (the key), not indiscriminate killing. An elimination-only
        posture with no intelligence objective is inconsistent with their
        established operational character. At minimum, the DM should be given
        the option that they are trying to recover the report, not simply kill
        the party.
      find: They are not interested in capture or interrogation – only elimination.
      replace: >-
        They are not interested in extended interrogation — they want the report
        back, and if the party will not yield it, elimination is acceptable.
        Their priority is silence, not bodies.
      applied: true
    - id: R07
      severity: warning
      type: text_patch
      description: >-
        The Opening Image describes Ragnfrid seeing 'the faint outline of a
        figure crouched at the edge of the firelight, vanishing the moment she
        blinks.' If this is meant to be a hard perceptual event (not a dream or
        hallucination), it effectively resolves the tension of Scene 1 before it
        begins — the party immediately knows a figure is present. Consider
        making it explicitly ambiguous (dream-state, half-asleep) to preserve
        Scene 1's investigative pressure.
      find: >-
        When Ragnfrid stirs, her eyes catch the faint outline of a figure
        crouched at the edge of the firelight, vanishing the moment she blinks.
      replace: >-
        When Ragnfrid stirs between sleep and waking, her eyes catch — or
        believe they catch — the faint outline of a figure crouched at the edge
        of the firelight, gone before she can be certain she was ever awake.
      applied: true
    - id: R08
      severity: warning
      type: text_patch
      description: >-
        The chapter describes the report as 'addressed to a name not found in
        existing records' and this name 'looms as a threat' in the Exit State.
        The Pryzi Mountain Vault canon notes the key is in 'Yantravaq
        possession' — Yantravaq is the operative faction name. The mystery name
        should not inadvertently foreclose or contradict Campaign 2 scope. This
        is flagged as a warning: the DM should ensure the mystery name is either
        left entirely blank in play or is a confirmed Campaign 2 seed, not
        improvised at the table.
      find: The name on the report remains a mystery.
      replace: >-
        The name on the report remains a mystery — the DM should not improvise a
        name at the table; this is a Campaign 2 seed to be established in the
        storyarch before play.
      applied: true
    - id: R09
      severity: warning
      type: note
      description: >-
        The Suggested State Updates section is truncated mid-sentence: 'A new
        thread is added documenting the party's direct contact with' — this is
        incomplete. The DM must write out the full state update text before this
        chapter is run, so the campaign corpus is updated correctly after play.
      applied: true
    - id: R10
      severity: suggestion
      type: text_patch
      description: >-
        The proposal says 'Ragnfrid recognizes the cadence as older than known
        Yngondi.' The Shadow-Walkers canon confirms their roots trace to
        proto-Yngondi cultures — 'the oldest stratum of Karsac's continental
        memory.' Tightening this line to echo canon language strengthens the
        lore thread and gives the DM precise language to use at the table.
      find: Ragnfrid recognizes the cadence as older than known Yngondi.
      replace: >-
        Ragnfrid recognizes the cadence as belonging to something older than
        known Yngondi — the oldest stratum of the continent's memory, before
        Karsac was named.
      applied: true
    - id: R11
      severity: suggestion
      type: metadata
      description: >-
        The bone disc is central to several clue beats in this chapter (Maw
        geometry, resonance with the report) but is not listed in related items.
        It should be added so the corpus links this scene to the established
        discovery path.
      field: related.items
      value:
        - the-bone-disc
        - the-pryzi-key
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-29T21:35:18.403Z'
name: |-
  07 — The Shadow-Walker Contact

  Overview

  Night camp, day tw
type: scene
promoted_from: >-
  corpus/proposals/scenes/07-the-shadow-walker-contact-overview-night-camp-day-tw.proposed.md
promoted_at: '2026-06-29T21:35:19.999Z'
---

# Chapter Outline: The Shadow-Walker Contact

## DM-Only

### Chapter Purpose

This chapter introduces direct contact with the Shadow-Walkers, revealing they are not acting on Jarl Mathr's orders and hinting at a deeper, older power. It establishes a new cosmological thread connected to the Maw and Yngondi’s ancient history while reinforcing the party’s sense of being hunted. The chapter culminates in an encounter that tests their combat prowess and forces them to confront the implications of this revelation.

### Starting State

The party is travelling on the road between Karsac and Yngondi, having left Karsac several days prior (Session 2). They are aware of the Pryzi key being taken east by Shadow-Walkers, and possess the manifest detailing some of its contents. The implications of Brix’s reorientation are beginning to sink in.

### Player Knowledge

All previously established player knowledge remains valid. Specifically:
* edvar-trawler
* west-closed
* yngondi-named
* floki-prophecy
* six-artefacts

### Core Pressure

The party is being subtly tracked, and their movements are observed by unseen eyes. The discovery of the Yngondi report will confirm this tracking, raising questions about who is observing them and why. This pressure builds towards a combat encounter with the Shadow-Walkers.

### Scene Spine

### Scene 1 — Subtle Signs
- Purpose: Establish the feeling of being watched and build tension.
- Location: Road camp, night, day two or three on the road.
- Pressure: Unexplained disturbances – tracks that disappear, a fire found still warm, rustling in the treeline. The party must discern if this is natural wildlife or intentional observation.
- Choices: Investigate the signs (risking exposure), ignore them and focus on rest, camp defensively.
- Clues: None immediately apparent beyond the unsettling feeling of being watched.
- Failure: A failed perception check results in a near miss – a glimpse of movement too quick to identify, reinforcing the sense of unease without providing concrete information.
- Exit State: The party feels increasingly uneasy and aware that they are not alone.

### Scene 2 — The Report
- Purpose: Introduce the Yngondi report and establish the Shadow-Walkers’ connection to a power beyond Mathr.
- Location: Road camp, morning after Scene 1.
- Pressure: The discovery of the document itself – left conspicuously where it will be found. The need to translate it (Xyrrathh's phial provides partial assistance).
- Choices: Examine the document; leave it; attempt to track the Shadow-Walkers; camp defensively.
- Clues: The Yngondi script, partially translatable with Xyrrathh’s phial connection. A second seal — its geometry a fragment of the same pattern scored into the Maw's walls, as if torn from the same source as the bone disc. Xyrrathh's staff vibrates subtly when read aloud. Ragnfrid recognizes the cadence as belonging to something older than known Yngondi — the oldest stratum of the continent's memory, before Karsac was named.  The report is addressed to a name not found in existing records. Journey origin noted as Halvash.
- Failure: A failed translation attempt reveals only fragments of information, increasing frustration and suspicion without providing clarity.
- Exit State: The party holds the document, aware they are being tracked by Shadow-Walkers who answer to an unknown entity.

### Scene 3 — Ambush
- Purpose: Culminate the tension with a combat encounter against the Shadow-Walkers.
- Location: A narrow pass along the road between Karsac and Yngondi.
- Pressure: The Shadow-Walkers ambush the party, demonstrating their skill and purposefulness. They are not interested in extended interrogation — they want the report back, and if the party will not yield it, elimination is acceptable. Their priority is silence, not bodies.
- Choices: Fight back; attempt to flee (difficult terrain); negotiate (unlikely to succeed).
- Clues: Observation of the Shadow-Walker’s tactics reveals a level of coordination beyond simple banditry. A brief glimpse of a symbol on one of their cloaks - echoing the Maw seal.
- Failure: Significant injuries or loss of equipment. The party realizes they are outmatched and must retreat, further complicating their journey.
- Exit State: The party has survived an ambush but are shaken by the Shadow-Walkers' skill and the implications of the report. They have confirmed they are being hunted by forces beyond Mathr’s control.

### End Conditions

The chapter ends with the party having successfully (or narrowly) escaped the ambush, possessing the Yngondi report, and understanding that their pursuers serve a power older than Jarl Mathr's influence. The name on the report remains a mystery — the DM should not improvise a name at the table; this is a Campaign 2 seed to be established in the storyarch before play.

### Suggested State Updates After Play

* **[NEW] Shadow-Walker Contact Established:** A new thread is added documenting the party’s direct contact with

### Scene Purpose

This scene escalates the party’s sense of being hunted while introducing a pivotal intelligence beat: the discovery of the Yngondi report. It establishes the Shadow-Walkers as agents of a power older than Jarl Mathr, ties the Maw’s cosmological mystery to the artefact network, and sets the ambush in motion. The tension between subtle surveillance and the sudden, deliberate placement of the report forces the party to confront the reality that their pursuers are not merely mercenaries but something far more inscrutable.

### Opening Image

The campfire flickers under a sky heavy with stars, its embers smoldering despite the party’s extinguishing efforts hours prior. The air is thick with the scent of pine resin, but beneath it lingers something metallic—like blood on stone. In the treeline, shadows shift without wind. A boot print, half-buried in the dirt, points toward the road they traveled hours ago. When Ragnfrid stirs between sleep and waking, her eyes catch — or believe they catch — the faint outline of a figure crouched at the edge of the firelight, gone before she can be certain she was ever awake.

### Dramatic Question

Who is the Shadow-Walkers’ true master, and what does the Yngondi report’s cryptic address—*not to a location, but to a name*—mean for the party’s survival?

### Escalation

- **First Act:** The party notices discrepancies in their camp—tracks that curve away from their path, a fire circle too precise to be accidental. A failed Perception check reveals only the flicker of movement in the treeline.  
- **Second Act:** A scout finds the Yngondi report buried under a rock, its wax seal cracked but intact. Xyrrathh’s phial glows faintly when touched, offering partial translation. The document’s mention of *“the gap in the Maw”* and its origin in *Halvash* (a city the party knows — but whose archive holds things older than anyone there admits) sends a chill through the group.  
- **Third Act:** Ragnfrid’s attempt to read the script aloud causes Xyrrathh’s staff to vibrate once—sharp, deliberate. The party realizes the report is a *message*, not a record, and its silence (the document’s journey “going nowhere”) has triggered the Shadow-Walkers’ interest.

### Turn

The report’s discovery is no accident. Its placement—*where only the party would find it*—implies the Shadow-Walkers are testing them, or warning them. The document's mention of *"the bound thing"* — and the bone disc grows warm in whoever carries it — and the Maw's gap suggest the artefacts are not just relics but pieces of a larger, dormant mechanism. When Ragnfrid deciphers the report’s cadence as “older than Yngondi,” the party realizes the Shadow-Walkers’ mission is tied to a force predating even the First War.

### Exit State

The party holds the Yngondi report, its implications burning in their minds. They know the Shadow-Walkers are not Mathr’s agents but something else—something that *wants the report’s silence maintained*. The ambush is imminent, and the name addressed in the document (still unknown) looms as a threat. The Maw’s gap is no longer an abstract mystery; it is a wound in the world, and the Shadow-Walkers are its keepers.
