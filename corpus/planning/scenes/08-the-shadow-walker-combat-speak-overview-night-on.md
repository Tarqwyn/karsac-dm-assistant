---
id: scene/08-the-shadow-walker-combat-speak-overview-night-on
proposal_type: scene
title: |-
  08 — The Shadow-Walker Combat

  speak.



  Overview

  Night. On
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-29T13:50:34.043Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-29T10:56:57.392Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  08 — The Shadow-Walker Combat


  speak.




  Overview


  Night. One or two nights after the contact scene. No warning. The
  Shadow-Walkers close fast and silent. Xyrrathh is the first target. They do
  not engage until they are certain of their angle.


  Scene Detail


  Purpose: Primary lethal combat. Highest threat encounter of the chapter.


  Location: Road, night, one to two nights after S3-07.


  Pressure: No preamble. No demands. They close fast and silent. One on Xyrrathh
  immediately. One holding the perimeter to prevent retreat or reinforcement.
  Third (if present) watches for magic and closes on whoever casts first. They
  do not speak during the fight — not a word. Not if downed.


  Choices: Fight (lethal difficulty, all resources required); attempt to flee
  (they give chase, terrain disadvantage at night); surrender the phial (they
  take it and disengage — the party lose a key artefact and the campaign shifts
  significantly); call Korvann's Vigil or Ragnfrid's Ring (Named items should
  respond — this is the fight they were made for).


  Clues: They came for the phial specifically. Mathr does not know what the
  phial is. These people do. One carries a second wax tablet — a copy of the
  unsent report, or a response to it. Same Yngondi script, same seal. The seal
  matches the Maw gap. Korvann sees it and goes still. Xyrrathh's staff
  responds.


  Failure: If the party are defeated, they are captured or the phial is taken.
  Either outcome shifts the campaign significantly. This encounter is designed
  to cost something even in victory.


  Exit State: Party survive. Xyrrathh has the phial. The second tablet is in the
  party's possession. Korvann carries the image of that seal. The cosmological
  thread is now undeniable — the Shadow-Walkers answer to a position, not a
  person, connected to the artefact network at source.


  DM-Only


  Adversary stat block: assassin variant, AC14 studded leather, Sneak Attack
  2d6, Cunning Action. ADDITIONAL FEATURE: Ashvein-edged weapons ignore
  resistance to piercing damage. This is the mechanical tell — the party's items
  have been protecting them from the Smoothing; they do not protect against a
  weapon made of the same material. Disengagement logic: none. Complete
  objective or die. 2x Shadow-Walkers base; add third if party are at full
  resources entering the encounter.
route_profile: state
validation:
  status: fail
  issues:
    - >-
      FAIL: Prompt/type mismatch: source_prompt appears to request an adversary
      (found: "Adversary") but proposal_type is "scene". Use --type adversary or
      let the router detect it automatically.
    - >-
      FAIL: Canonical item state change: proposal implies a new state for "The
      Aeorian Maw Fragment" without corpus-established support.
repair_log:
  pruned_sections: []
  auto_repairs: []
  false_positives_suppressed: []
related:
  chapters: []
  sessions: []
  factions:
    - factions/cult-of-ezrah
    - factions/yantravaq
    - factions/shadow-walkers
    - factions/losweg-council-inner
  places:
    - places/pryzi-mountain-vault
    - places/kroshonok
    - places/losweg
    - entity-cards/items/the-bone-disc
  npcs:
    - npcs/erik-mathr
    - npcs/jarl-mathr
    - npcs/the-sea-hag
    - npcs/threshold-bound-echo
  items:
    - items/the-pryzi-key
    - items/ragnfrids-arm-ring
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
    - events/stormwatch-vault-opening
promote_target: corpus/planning/scenes
summary: |-
  08 — The Shadow-Walker Combat

  speak.



  Overview

  Night. On
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-29T21:36:15.583Z'
  verdict: fail
  summary: >-
    Two blocking validation failures must be resolved before promotion: the
    proposal was generated as a scene but the source prompt requested an
    adversary, and the proposal references an item ("The Aeorian Maw Fragment")
    that has no established state in the canon corpus. Several secondary lore
    issues also need attention.
  recommendations:
    - id: fix-type-mismatch
      severity: error
      description: >-
        The validation system detected that the source prompt requested an
        'Adversary' but the proposal_type is 'scene'. This is a structural
        mismatch that cannot be resolved by a text or metadata patch alone — the
        DM must re-run the generator with '--type scene' explicitly (or confirm
        the router intent) and ensure the source prompt does not use
        adversary-framing language. If the intent truly is a scene (which the
        body supports), the source prompt should be reworded to request a
        scene/chapter outline rather than an adversary stat block.
      type: note
      applied: true
    - id: fix-aeorian-maw-fragment-state
      severity: error
      description: >-
        The proposal references 'the Aeorian Maw Fragment' implying a new or
        changed state for this item (Xyrrathh's staff 'reacts violently' to the
        Shadow-Walkers in a way that reveals its connection to the phial's
        power). No canon entity called 'The Aeorian Maw Fragment' exists in the
        corpus — the nearest canon item is the fragment associated with the
        Threshold-Bound Echo at the Maw fracture. This item's state cannot be
        changed by a scene proposal without corpus-established support. The
        reference must be rewritten to avoid implying a canon state change, or a
        separate item record for the Aeorian Maw Fragment must be created and
        promoted first.
      type: text_patch
      find: Xyrrathh's staff reacts violently to the encounter
      replace: >-
        Xyrrathh's staff reacts with visible unease to the encounter (exact
        nature unspecified — DM to determine consistent with established item
        lore)
      applied: true
    - id: fix-aeorian-fragment-turn
      severity: error
      description: >-
        Second reference implying a canon state change for the Aeorian Maw
        Fragment / Xyrrathh's staff — 'revealing its connection to the phial's
        power' asserts a lore link between the staff and the phial that has no
        corpus support. Must be softened to avoid canonising an unsupported item
        relationship.
      type: text_patch
      find: >-
        Xyrrathh's staff reacts violently to the Shadow-Walkers' presence,
        revealing its connection to the phial's power.
      replace: >-
        Xyrrathh's staff reacts violently to the Shadow-Walkers' presence,
        hinting at a possible connection to the phial — the nature of which
        remains unconfirmed.
      applied: true
    - id: fix-second-wax-tablet
      severity: warning
      description: >-
        The Turn section references 'the second wax tablet', implying a first
        wax tablet already exists in canon. No prior wax tablet is established
        in the canon corpus. If this is the first such item, remove 'second'. If
        a prior tablet genuinely exists, it needs a canon item record before
        this language can stand.
      type: text_patch
      find: they recover the second wax tablet
      replace: they recover the wax tablet
      applied: true
    - id: fix-pryzi-key-manifest
      severity: warning
      description: >-
        The Starting State refers to 'The Pryzi key manifest remains unread.'
        The canon entry for the Pryzi Key states it was stolen by Shadow-Walkers
        and is currently in Yantravaq possession — the party does not hold the
        key. This implies the party possesses something called a 'key manifest',
        which is not established in canon. Clarify that this refers to a
        separate document about the key (e.g., a ledger entry or archival note)
        rather than the key itself, to avoid contradicting the canon state.
      type: text_patch
      find: The Pryzi key manifest remains unread.
      replace: >-
        The Pryzi key archival manifest (a document referencing the key, not the
        key itself) remains unread.
      applied: true
    - id: fix-maw-seal-losweg
      severity: warning
      description: >-
        Scene 3 states 'A local recognizes the Yngondi script, hinting at
        connections to Torweg's upper market or Jarl Mathr's household.' Canon
        establishes that Jarl Mathr is on the Lösweg inner council in Valweg —
        not Torweg. Associating Mathr's household directly with Torweg's upper
        market is a geographic/political inaccuracy. Rephrase to reference
        Lösweg political connections more broadly, or name a Torweg-specific
        NPC.
      type: text_patch
      find: >-
        hinting at connections to Torweg's upper market or Jarl Mathr's
        household
      replace: >-
        hinting at connections to Torweg's upper market or Lösweg's political
        network (potentially as high as Valweg)
      applied: true
    - id: note-shadow-walker-equipment
      severity: suggestion
      description: >-
        The proposal repeatedly refers to 'Ashvein weapons' with a
        piercing-damage resistance bypass. Canon only establishes that
        Shadow-Walkers carry 'Ashvein throwing spikes' — the piercing-resistance
        bypass is not a canon mechanical property. This is a reasonable DM
        addition, but it should be flagged in the Suggested State Updates as a
        new mechanical property being established, not assumed as pre-existing
        canon.
      type: note
      applied: true
    - id: note-ragnfrid-ring
      severity: suggestion
      description: >-
        'Ragnfrid's Ring' is referenced as a potential source of aid but does
        not appear in the provided canon entities. Confirm this is an
        established canon faction/item before the scene goes to table, or add a
        brief parenthetical clarifying its nature for the DM.
      type: note
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-29T21:37:34.803Z'
name: |-
  08 — The Shadow-Walker Combat

  speak.



  Overview

  Night. On
type: scene
promoted_from: >-
  corpus/proposals/scenes/08-the-shadow-walker-combat-speak-overview-night-on.proposed.md
promoted_at: '2026-06-29T21:37:36.913Z'
---

# Chapter Outline: The Silent Approach

## DM-Only

### Chapter Purpose

This chapter serves as a brutal escalation, demonstrating the reach and power of forces aligned against the party. It introduces the Shadow-Walkers as a direct threat, targeting Xyrrathh specifically and revealing their connection to the Maw and Yantravaq influence within Lösweg. The encounter is designed to be lethal and impactful, forcing difficult choices and highlighting the fragility of the party’s position.

### Starting State

The party are travelling on the road between Karsac and Torweg, one or two nights after Session 2's conclusion. They have Xyrrathh with them, carrying his phial. Korvann is present as an uneasy ally. The Pryzi key archival manifest (a document referencing the key, not the key itself) remains unread. Tensions regarding Mathr’s longevity linger.

### Player Knowledge

The party possess all previously established player knowledge (see CAMPAIGN STATE). Specifically:
- They know of the Maw's presence in Torweg.
- They are aware that someone is after Xyrrathh, and likely his phial.
- They have a vague understanding of the threat posed by Shadow-Walkers.

### Core Pressure

Survival. The party must overcome an immediate, overwhelming lethal threat with little to no warning. The encounter demands resource expenditure and tactical decision-making under duress.

### Scene Spine

### Scene 1 — Ambush on the Road
- Purpose: Introduce the Shadow-Walker ambush and initiate combat.
- Location: A dark section of road between Karsac and Torweg.
- Pressure: Sudden, coordinated attack; no warning; terrain disadvantage at night.
- Choices: Fight (lethal difficulty), flee, surrender the phial, call for aid from Korvann or Ragnfrid's Ring.
- Clues: The Shadow-Walkers’ Ashvein weapons ignore resistance to piercing damage; one carries a wax tablet with Yngondi script and the Maw seal. Xyrrathh's staff reacts with visible unease to the encounter (exact nature unspecified — DM to determine consistent with established item lore).
- Failure: Party are captured, or the phial is stolen.
- Exit State: Combat concludes (either in victory or defeat).

### Scene 2 — Aftermath & Assessment
- Purpose: Allow for recovery and examination of clues after the combat.
- Location: The immediate area of the ambush site.
- Pressure: Lingering danger, potential pursuit; exhaustion and injuries.
- Choices: Tend to wounds; examine the wax tablet; secure the area; track any pursuers.
- Clues: Deciphering the Yngondi script on the wax tablet reveals a copy of an unsent report or response related to the Pryzi Mountain vault key. Korvann’s reaction to the Maw seal is significant.
- Failure: Pursued by remaining Shadow-Walkers; further injuries and exhaustion.
- Exit State: The party have secured (or failed to secure) the area, possess the wax tablet, and are aware of its contents.

### Scene 3 — Whispers of the Maw
- Purpose: Connect the attack to the larger threat posed by the Maw and Vishara's influence in Torweg.
- Location: A secluded location near the road, perhaps a small copse or abandoned structure.
- Pressure: Psychological impact of the ambush; growing awareness of the scope of the conspiracy.
- Choices: Discuss the implications of the attack and the wax tablet; seek information from local contacts (risking exposure).
- Clues: A local recognizes the Yngondi script, hinting at connections to Torweg's upper market or Lösweg's political network (potentially as high as Valweg). Brix, if present, reacts strongly to mention of the seal.
- Failure: Attract unwanted attention; become targets for further manipulation or attack.
- Exit State: The party have a clearer understanding of the Shadow-Walkers' connection to the Maw and its influence in Torweg.

### End Conditions

The chapter concludes when the immediate threat is resolved (either through victory, capture, or escape) and the party possess the wax tablet with the Yngondi script and seal.

### Suggested State Updates After Play

- **[HOT] The Shadow-Walkers — connected to the Maw:** Add a new hot thread explicitly linking the Shadow-Walkers to the Maw organization.
- **[NEW] Wax Tablet – Yngondi Report:** Create an item record for the wax tablet, detailing its contents and significance.
- **Korvann’s Vigil – Marked by the Seal:** Note that Korvann is now visibly disturbed by the sight of the Maw seal.

### Starting Emotional State

Cautious optimism mixed with underlying anxiety about Xyrrathh's safety and the unknown forces pursuing them

### Scene Purpose

This scene is a high-stakes, lethal combat encounter designed to underscore the immediacy of the Shadow-Walkers’ threat. It forces the party to confront a coordinated, silent assault with no room for negotiation—only survival. The fight is not just about combat mechanics but about testing the party’s resolve, resourcefulness, and willingness to make morally fraught choices (e.g., sacrificing the phial, relying on allies like Korvann). The outcome directly impacts the campaign’s trajectory, cementing the Shadow-Walkers’ connection to the Maw and raising the stakes of the phial’s significance.

### Opening Image

The road is a black ribbon under a moonless sky, broken only by the faint glow of Xyrrathh’s phial in his satchel. The party moves in tense silence, Korvann’s blade unsheathed but motionless at his side. A sudden rustle—too quiet to be wind. Then, a blade flashes at Xyrrathh’s throat. The Shadow-Walkers strike without warning, their movements liquid and silent. One closes on Xyrrathh instantly, another blocks retreat, and a third watches the party’s spellcasters with cold, calculating stillness. No words. No demands. Just the glint of Ashvein-edged weapons and the sickening *thud* of a blow that ignores resistance to piercing damage.

### Dramatic Question

**Can the party survive the Shadow-Walkers’ ambush without losing the phial, sacrificing an ally, or revealing the extent of their vulnerability to forces tied to the Maw?**

### Escalation

The combat escalates through relentless pressure: the perimeter Shadow-Walker denies escape, the third hunter zeroes in on spellcasters, and Xyrrathh’s staff erupts with unstable energy when threatened. The Shadow-Walkers’ weapons ignore resistance to piercing damage, forcing the party to expend rare resources (e.g., *Absorb Elements*, *Protection from Energy*) or risk being overwhelmed. If the fight drags on, the third Shadow-Walker retrieves a wax tablet—its Yngondi script and Maw seal triggering Korvann’s visceral reaction. The party must choose: fight to the death, surrender the phial, or call on allies (Korvann’s Vigil or Ragnfrid’s Ring), each choice carrying dire consequences.

### Turn

The turning point occurs when Xyrrathh's staff reacts violently to the Shadow-Walkers' presence, hinting at a possible connection to the phial — the nature of which remains unconfirmed. If the party survives, they recover the wax tablet, its contents hinting at the Pryzi key’s purpose. If they fail, the phial is taken, and the Shadow-Walkers vanish with a whisper of Ashvein smoke—leaving the party to grapple with the implications of their loss. Either way, the Maw’s influence is no longer a distant threat but a tangible, immediate danger.

### Exit State

If the party survives, they retain the phial and the wax tablet, but Korvann is forever marked by the Maw seal’s image, his demeanor haunted. The Shadow-Walkers’ connection to the Maw is now undeniable, and the wax tablet’s Yngondi script becomes a critical clue. If the party is defeated, the phial is lost, shifting the campaign’s focus to recovering it or dealing with the consequences of its absence. Either outcome leaves the party with no illusions about the Shadow-Walkers’ role in the larger conspiracy.
