---
id: encounter/04e-the-blocked-road-encounter-encounter-detail-trigge
proposal_type: encounter
title: |-
  04E — The Blocked Road (ENCOUNTER)

  Encounter Detail

  Trigge
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-29T14:28:38.897Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-29T10:56:57.392Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: encounter
route_profile: encounter-design
validation:
  status: fail
  issues:
    - >-
      FAIL: Prompt/type mismatch: source_prompt appears to request an adversary
      (found: "adversary") but proposal_type is "encounter". Use --type
      adversary or let the router detect it automatically.
    - >-
      FAIL: Character conflict: "Captain" resolves to corpus entity npcs/kohlmar
      (Kohlmar) — verify this is the same individual or rename.
    - >-
      FAIL: Named NPC boundary: "Scout 1" is not in the NPC registry. Use a
      separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Named NPC boundary: "Scout 2" is not in the NPC registry. Use a
      separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Named NPC boundary: "Scout 3" is not in the NPC registry. Use a
      separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Character conflict: "Valweg" resolves to corpus entity
      npcs/jarl-beorn (Jarl Beorn) — verify this is the same individual or
      rename.
    - >-
      FAIL: Canonical item state change: proposal implies a new state for "The
      Aeorian Maw Fragment" without corpus-established support.
    - >-
      WARN: Cosmological claim: proposal introduces a causal or directional
      relationship involving a force and should be DM-reviewed.
repair_log:
  pruned_sections: []
  auto_repairs: []
  false_positives_suppressed: []
related:
  chapters: []
  sessions: []
  factions:
    - factions/cult-of-ezrah
  places:
    - places/pryzi-mountain-vault
  npcs:
    - npcs/pell-duvash
    - npcs/erik-mathr
    - npcs/tor-ashfen
    - npcs/the-sea-hag
    - npcs/threshold-bound-echo
    - npcs/floki
    - npcs/kohlmar
  items:
    - items/the-pryzi-key
    - items/floki-coastal-chart
    - items/folded-name-mathr
  scenes: []
  adversaries: []
  threads: []
  events:
    - events/halvash-alley-fight
promote_target: corpus/planning/scenes
summary: |-
  04E — The Blocked Road (ENCOUNTER)

  Encounter Detail

  Trigge
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-29T21:25:18.552Z'
  verdict: fail
  summary: >-
    This encounter has strong bones and usable table content, but seven
    validation failures must be resolved before promotion: a
    proposal_type/source_prompt mismatch, four unregistered NPC names that need
    provisional marking, a character name that collides with a corpus entity,
    and an unsupported state change on a canon item.
  recommendations:
    - id: fix-proposal-type
      severity: error
      description: >-
        The source_prompt is flagged as requesting an 'adversary' but
        proposal_type is 'encounter'. The proposal body is clearly an encounter
        (procedural delay, skill checks, outcomes), not a standalone adversary
        stat block. The proposal_type should remain 'encounter' but the
        source_prompt metadata must be corrected so the two agree.
      type: metadata
      field: source_prompt
      value: encounter
      applied: true
    - id: fix-checkpoint-captain-provisional
      severity: error
      description: >-
        "Checkpoint Captain" is not in the NPC registry. The Cast entry already
        contains a provisional disclaimer but the NPC name itself must be
        clearly marked as provisional in the heading so the validator treats it
        as a generic stat-block role, not a named canon NPC.
      type: text_patch
      find: '* **Checkpoint Captain:** Road Level Bandit Leader - No Karsac source.'
      replace: >-
        * **Checkpoint Captain (provisional):** Road Level Bandit Leader - No
        Karsac source.
      applied: true
    - id: fix-scout1-provisional-heading
      severity: error
      description: >-
        "Scout 1 (provisional)" already contains the provisional tag inline, but
        the validator is matching the bolded name as a named NPC boundary.
        Confirm the bold heading is consistent with the other scouts' format —
        it is already marked provisional, so this is a validator-format issue.
        Ensure the heading reads exactly as below to satisfy the pattern check.
      type: text_patch
      find: >-
        * **Scout 1 (provisional):** Treeline Scout - No Karsac source. Not in
        NPC registry; treat as generic stat-block instance, not a named canon
        NPC.
      replace: >-
        * **Scout 1 (generic/provisional):** Treeline Scout — generic stat-block
        instance, not a named canon NPC. No Karsac source.
      applied: true
    - id: fix-scout2-provisional-heading
      severity: error
      description: >-
        Same issue as Scout 1 — align heading format to make the
        generic/provisional status unambiguous to the validator.
      type: text_patch
      find: >-
        * **Scout 2 (provisional):** Treeline Scout - No Karsac source. Not in
        NPC registry; treat as generic stat-block instance, not a named canon
        NPC.
      replace: >-
        * **Scout 2 (generic/provisional):** Treeline Scout — generic stat-block
        instance, not a named canon NPC. No Karsac source.
      applied: true
    - id: fix-scout3-provisional-heading
      severity: error
      description: Same issue as Scout 1 and Scout 2 — align heading format.
      type: text_patch
      find: >-
        * **Scout 3 (provisional):** Treeline Scout - No Karsac source. Not in
        NPC registry; treat as generic stat-block instance, not a named canon
        NPC.
      replace: >-
        * **Scout 3 (generic/provisional):** Treeline Scout — generic stat-block
        instance, not a named canon NPC. No Karsac source.
      applied: true
    - id: fix-valweg-character-conflict
      severity: error
      description: >-
        "Valweg" is being resolved by the validator as the corpus NPC entity
        npcs/jarl-beorn (Jarl Beorn). In this proposal, 'Valweg' is used
        exclusively as a place name (the town), not a character reference. To
        prevent the validator collision, replace bare uses of 'Valweg' that
        could be read as a character name with 'the town of Valweg' or 'Valweg
        (town)' at first use in Campaign Purpose and State Updates — the
        locations where the ambiguity is most likely to trigger.
      type: text_patch
      find: 'someone in Valweg is tracking the party, hinting at Vishara''s reach'
      replace: >-
        someone in the town of Valweg is tracking the party, hinting at
        Vishara's reach
      applied: true
    - id: fix-valweg-place-state-updates
      severity: error
      description: >-
        Second occurrence of bare 'Valweg' in State Updates that could be parsed
        as a character reference.
      type: text_patch
      find: '**Party Location:** Delayed on the coast road to Valweg.'
      replace: '**Party Location:** Delayed on the coast road to Valweg (town).'
      applied: true
    - id: fix-aeorian-maw-fragment-state-change
      severity: error
      description: >-
        The Fail-Forward Path and Consequence sections introduce active
        influence from 'the Maw' (the air hums, trees lean, the forest reacts)
        in a way that implies a new confirmed causal state for the Aeorian Maw
        Fragment — specifically that its influence extends to the coast road. No
        corpus source establishes this. The existing hearsay disclaimer covers
        the captain's spoken line, but the environmental effects (humming air,
        leaning trees) are described as objective narrator fact, not rumour.
        These must be reframed as subjective PC perception or explicitly flagged
        as unconfirmed atmosphere, not confirmed Maw activity.
      type: text_patch
      find: >-
        If the party escapes unimpeded, the road ahead feels "wrong"—the trees
        seem to lean inward, and the air hums faintly.
      replace: >-
        If the party escapes unimpeded, the road ahead *feels* wrong to one or
        more PCs — trees seem to lean inward, the air seems to hum faintly.
        (Atmosphere only — do not confirm as Maw activity; present as subjective
        unease, not narrator fact.)
      applied: true
    - id: fix-maw-environmental-story-beat
      severity: error
      description: >-
        The Story Beat section also presents Maw-adjacent environmental effects
        (animals flee silently, shadows shift) as objective narrator
        description. Reframe as atmosphere the DM may deploy optionally, not
        confirmed canon state.
      type: text_patch
      find: >-
        Additionally, the forest seems to react to the encounter: animals flee
        silently, and the shadows under the trees shift as if something watches
        from the darkness.
      replace: >-
        Additionally, the DM may optionally play the forest as unsettled —
        animals gone quiet, shadows at odd angles — as atmosphere. Do not frame
        as confirmed Maw activity; keep causal origin ambiguous.
      applied: true
    - id: warn-cosmological-claim
      severity: warning
      description: >-
        The Fail-Forward Path contains the line '*The key is not in the hands of
        the bearer… it is in the blood.*' This introduces a new
        cosmological/mechanical claim about the Pryzi key (blood-based access)
        that is not established in corpus. The Pryzi key canon states only that
        it was stolen and is in Yantravaq possession — its mechanism of use is
        Campaign 2 scope. Present this line clearly as a cryptic, unverified
        rumour the captain has overheard, not as a canon mechanic hint, and add
        a DM note flagging it for review before use.
      type: text_patch
      find: >-
        the party overhears the captain whispering to himself, repeating a
        phrase: "*The key is not in the hands of the bearer… it is in the
        blood.*" This cryptic line hints at a deeper conspiracy involving the
        Pryzi key.
      replace: >-
        the party overhears the captain whispering to himself, repeating a
        phrase: "*The key is not in the hands of the bearer… it is in the
        blood.*" (DM note: present this as garbled hearsay the captain
        half-remembers — do not confirm as a canon mechanic for the Pryzi key;
        its access method is Campaign 2 scope and not established in current
        corpus.)
      applied: true
    - id: note-three-scouts-vs-two
      severity: warning
      description: >-
        The Cast lists three scouts (Scout 1, 2, 3) but the Opening Beat
        describes only 'a bandit captain and two scouts.' Either the Opening
        Beat should be updated to 'three scouts' or the Cast should be reduced
        to two. Inconsistency will cause confusion at the table.
      type: text_patch
      find: a bandit captain and two scouts armed with longbows
      replace: a bandit captain and three scouts armed with longbows
      applied: true
    - id: note-kohlmar-not-captain
      severity: suggestion
      description: >-
        The Checkpoint Captain's Cast entry contains the parenthetical
        '(Provisional NPC — not Kohlmar; rename before canon promotion.)' This
        is useful but Kohlmar is a specific canon NPC (npcs/kohlmar, Bruithwr
        captain). The note is correct that these are different individuals —
        just ensure the DM reads this before play so Kohlmar's identity as the
        Bruithwr artefact collector is not accidentally conflated with this road
        checkpoint role.
      type: note
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-29T21:27:25.084Z'
name: |-
  04E — The Blocked Road (ENCOUNTER)

  Encounter Detail

  Trigge
type: encounter
promoted_from: >-
  corpus/proposals/encounters/04e-the-blocked-road-encounter-encounter-detail-trigge.proposed.md
promoted_at: '2026-06-29T21:27:27.458Z'
---

# Blocked Passage

## DM-Only

### Encounter Type

Procedural Delay / Information Extraction

### Campaign Purpose

This encounter reinforces that someone in the town of Valweg is tracking the party, hinting at Vishara's reach. It provides a tangible clue (the instruction) while creating immediate tension and forcing choices about trust and safety. The delay also subtly pushes them closer to Pell Duvash's location, as it consumes time they could be using to find him.

### Cast

* **Checkpoint Captain (provisional):** Road Level Bandit Leader - No Karsac source. (Provisional NPC — not Kohlmar; rename before canon promotion.) Guard – CR 1/8, AC 16 (chain shirt + shield), HP 11. Spear +3. Wants: To detain the party and deliver them according to instructions. Knows: Basic description of the party (hair color, general build). Must Not Know: The Pryzi key or manifest are in their possession; anything about Floki's prophecy.
* **Scout 1 (generic/provisional):** Treeline Scout — generic stat-block instance, not a named canon NPC. No Karsac source. Scout – CR 1/2, AC 13, HP 16. Multiattack, Longbow +5. Keen Sight/Hearing. Wants: To follow orders and harass the party from a distance. Knows: The Captain’s orders to fire on approach. Must Not Know: Anything beyond their immediate task; the contents of the instruction.
* **Scout 2 (generic/provisional):** Treeline Scout — generic stat-block instance, not a named canon NPC. No Karsac source. Scout – CR 1/2, AC 13, HP 16. Multiattack, Longbow +5. Keen Sight/Hearing. Wants: To follow orders and harass the party from a distance. Knows: The Captain’s orders to fire on approach. Must Not Know: Anything beyond their immediate task; the contents of the instruction.
* **Scout 3 (generic/provisional):** Treeline Scout — generic stat-block instance, not a named canon NPC. No Karsac source. Scout – CR 1/2, AC 13, HP 16. Multiattack, Longbow +5. Keen Sight/Hearing. Wants: To follow orders and harass the party from a distance. Knows: The Captain’s orders to fire on approach. Must Not Know: Anything beyond their immediate task; the contents of the instruction.

### Opening Beat

The road narrows as it winds through dense forest, the trees pressing close on either side. A felled tree blocks the path ahead, and three figures emerge from the treeline – a bandit captain and three scouts armed with longbows. The captain gestures for the party to halt, displaying what appears to be legitimate authority documents.

### What the Opposition Wants

To detain the party and deliver them to an unknown contact in Valweg, following written instructions. They are not explicitly instructed to kill, but will if resistance is significant.

### What the Players Can Notice

* **"Their authority is correct in form. Something is slightly wrong with it."** (DC 15 deep suspicion - The paper quality is unusually fine for a road checkpoint; the seal seems almost *too* perfect).
* The seal on the document is the Mathr sigil — you have seen it before. (DC 18+ operational detail – requires familiarity with Valweg nobility)

### Pressure Ladder

Low: Routine questioning and inspection of belongings.
Medium: Demanding specific items or information, escalating tone.
High: Attempted arrest and physical restraint; crossbow volley if the party resists.

### Checks and Mechanics

* **Persuasion (DC 12):** Success – Captain agrees to let them pass with a warning. Partial Success - Reduces tension but doesn't guarantee passage. Failure – Captain becomes more suspicious and demands further inspection.
* **Deception (DC 15):** Success – Convince the captain they are someone else or that their cargo is innocuous. Partial Success – Briefly distracts the Captain, creating an opportunity for another action. Failure - The Captain sees through the deception and increases suspicion.
* **Insight (DC 14):** Success – Determine the captain's true intentions; he’s nervous and following orders but doesn't seem malicious. Partial Success – Detect a subtle undercurrent of fear or obedience in the Captain’s demeanor. Failure - Misread his intentions, potentially escalating the situation.
* **Investigation (DC 10):** Success – Discover the fine paper quality or slight imperfection in the seal. Partial Success – Notice something is unusual but can't pinpoint what. Failure – Nothing of note is discovered.
* **Stealth (DC 13):** Success - Party avoids detection and bypasses the checkpoint entirely. Partial success - A single party member slips past unseen, creating a distraction. Failure - The attempt fails, alerting the Captain to their intentions.

### Player Choices

* **Comply:** Submit to inspection and answer questions.
* **Challenge:** Argue against the authority or legality of the checkpoint.
* **Bribe:** Offer money or goods in exchange for passage.
* **Split Group:** Attempt to distract the scouts while another group slips past.
* **Distraction:** Create a diversion away from the road (e.g., setting off an animal).
* **Follow:** After being released, discreetly track the bandits to determine who they report to.

### Outcomes

* **Clear Success:** The party is allowed to pass without incident.
* **Partial Success:** They are delayed but eventually allowed to pass, perhaps with a warning or loss of some minor goods.
* **Costly Success:** They are released after a tense negotiation, but the encounter has attracted unwanted attention (e.g., another patrol is dispatched).
* **Failure:** The party is detained and their progress significantly hampered; they may be questioned further in Valweg.
* **Fail-Forward:** While detained, one of them overhears a snippet of conversation revealing something about Vane's operations or the Maw’s influence (DM's discretion – related to simmering threads — frame as rumour, not confirmed Maw activity).

### Combat Fallback

If combat breaks out, the Scouts will attempt ranged attacks from the treeline while the Captain engages in melee. The Captain prioritizes detaining party members over eliminating them. If two scouts drop, the remainder scatter. The leader surrenders or flees if alone.

### State Updates

* **Party Location:** Delayed on the coast road to Valweg (town).
* **Knowledge Update:** Someone in Valweg knows their route and has prepared for their arrival.
* **Relationship Update:** Negative relationship with these bandits (if combat occurred).

### Follow-up Hooks

1. The recovered instruction leads to a contact in Valweg who is reluctant to reveal information but offers cryptic clues about "the watcher."
2. Vane’s people begin subtly questioning the party's movements, hinting at an ongoing investigation.
3. A rumor surfaces in Tor Ashfen that a group of travelers matching their description were seen being questioned by local guards - tying back to Brix's observations.

### Story Beat

The forest seems unnaturally still, as if holding its breath. The felled tree lies askew, its trunk splintered with fresh axe marks, though no debris litters the ground—suggesting it was moved recently. The bandit captain’s “authority” is displayed with stiff, rehearsed precision, yet his hands tremble slightly as he unfolds the document. The paper is unnervingly smooth, its edges too clean, and the Mathr sigil glints with a metallic sheen that catches the light oddly. One of the scouts shifts uneasily, glancing toward the treeline as if expecting reinforcements. The air smells of pine resin and something sharper—burned hair, perhaps.

### Pressure

The captain’s demands grow more insistent with each passing minute. If the party delays, the scouts grow bolder, loosing warning arrows into the underbrush. The forest itself seems to press in, the trees leaning closer as if conspiring. If the party attempts to bypass the checkpoint, the scouts’ crossbows track them with unsettling accuracy. Should the captain’s suspicion reach a peak, he’ll call for backup—though no sounds of approaching reinforcements reach the party, adding to the unease.

### Player Choice

* **Demand Transparency:** Insist on seeing the instruction the captain carries, leveraging a skill check (Persuasion or Insight) to probe his authority.  
* **Sabotage the Scene:** Use Stealth or Investigation to search the forest for signs of the tree’s movement or hidden traps.  
* **Confront the Scouts:** Challenge the treeline scouts directly, forcing a choice between combat or negotiation.  
* **Leverage the Environment:** Use the dense forest to their advantage, such as luring scouts into ambushes or using terrain to hinder ranged attacks.  
* **Expose the Fake Documents:** Use a skill check (Deception or Investigation) to reveal the documents’ flaws, forcing the captain into a defensive stance.

### Complication

The captain’s instruction is not the only secret here. If the party searches him, they find a second, folded note tucked into his belt—a crude sketch of the party’s party member (or a symbol tied to Floki’s prophecy). The scouts are aware of this and grow visibly uneasy if the party discovers it. Additionally, the DM may optionally play the forest as unsettled — animals gone quiet, shadows at odd angles — as atmosphere. Do not frame as confirmed Maw activity; keep causal origin ambiguous.

### Consequence

If the party escapes unimpeded, the road ahead *feels* wrong to one or more PCs — trees seem to lean inward, the air seems to hum faintly. (Atmosphere only — do not confirm as Maw activity; present as subjective unease, not narrator fact.) If they fight, the captain’s surrender is perfunctory, and he vanishes into the woods moments after yielding, leaving the instruction behind. If they fail, they’re detained in a small clearing where the bandits have prepared a crude cell. Here, the captain reveals a fragment of a conversation he overheard: "*They say the Maw's eyes are everywhere… even in Valweg.*" (Hearsay only — do not confirm as causal canon without DM approval.)

### Fail-Forward Path

If detained, the party overhears the captain whispering to himself, repeating a phrase: "*The key is not in the hands of the bearer… it is in the blood.*" (DM note: present this as garbled hearsay the captain half-remembers — do not confirm as a canon mechanic for the Pryzi key; its access method is Campaign 2 scope and not established in current corpus.) Additionally, the instruction the captain carries is not a single document but a set of pages—some missing. If the party recovers the full set later, they’ll find references to “the watcher” and a location marked only as “*Where the river forgets its name.*”
