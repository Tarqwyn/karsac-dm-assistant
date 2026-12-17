---
id: encounter/the-dawn-pack-thieves
proposal_type: encounter
title: The Dawn Pack Thieves
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-30T15:09:10.627Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-30T09:17:16.030Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  03E — The Wrong Inn (ENCOUNTER)



  Minor combat. Dawn road ambush. Two hired men who did not expect the party to
  be capable.




  Encounter Detail


  Trigger: Morning after the inn. Follows directly from S3-03 scene.


  Location: The road outside the settlement, dawn. Light still poor.


  Setup: Two hired local men follow the party out at dawn and take a run at them
  on the road while the light is still poor. They want the pack. They will hurt
  someone to get it. They will not die for it.


  Adversaries: 2x hired muscle (thug/bandit base). One visibly nervous. See
  Phase 2 adversary block S3-03.


  Tactics: Attack at dawn, poor light. One rushes the pack carrier. One covers.
  No coordination beyond that.


  Objective: Steal one pack. Not kill.


  Disengagement: Morale breaks if one drops or party closes effectively. They
  run.


  Carry: Coin only. Payer unknown to them — genuine absence, same Smoothing
  pattern.


  What it tells the party: Someone knew which pack to look for before the
  approach. This was not opportunistic.


  Exit State: Two men down or fled. Party shaken, possibly injured. The road
  ahead is open.
route_profile: encounter-design
validation:
  status: fail
  issues:
    - >-
      FAIL: Prompt/type mismatch: source_prompt appears to request an adversary
      (found: "adversary") but proposal_type is "encounter". Use --type
      adversary or let the router detect it automatically.
    - >-
      FAIL: NPC registry mismatch: "pcs/rowan" is not present in the NPC
      registry.
    - >-
      FAIL: Named NPC boundary: "This" is not in the NPC registry. Use a
      separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Named NPC boundary: "Pell Duvash's extraction" is not in the NPC
      registry. Use a separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Named NPC boundary: "Operation Mathr" is not in the NPC registry.
      Use a separate NPC proposal path or mark it provisional.
    - >-
      WARN: Named NPC boundary: "Maw" appears in the corpus index but does not
      resolve to a canonical NPC — verify this is intentional.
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
    - factions/shadow-walkers
    - factions/house-mathr
    - factions/house-vane-mathr
  places:
    - places/kroshonok
    - places/pryzi-mountain-vault
    - places/the-road-north
  npcs:
    - npcs/ubas-sigurdsson
    - npcs/pell-duvash
    - npcs/jarl-mathr
    - npcs/the-sea-hag
    - npcs/threshold-bound-echo
    - npcs/erik-mathr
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
    - events/session-6-vishara-banishment
promote_target: corpus/planning/scenes
summary: The Dawn Pack Thieves
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-30T15:16:04.050Z'
  verdict: fail
  summary: >-
    1 registry ID(s) need fixing. The proposal has a prompt/type mismatch and
    several NPC boundary violations that must be resolved before promotion. The
    NPC violations are false positives caused by the validator misreading prose
    phrases as NPC names; they need inline provisional markers or rephrasing.
    The type mismatch requires a frontmatter fix. One lore note about "the Maw"
    is worth flagging for DM review.
  recommendations:
    - id: reg-fix-0
      severity: error
      type: metadata
      description: >-
        Registry fix: remove `pcs/rowan` from related.npcs — no canonical match
        found in the entity index
      field: related.npcs
      value: null
      applied: true
    - id: fix-proposal-type
      severity: error
      description: >-
        FAIL: Prompt/type mismatch — the proposal_type frontmatter is set to
        'encounter' but the source_prompt was detected as requesting an
        'adversary'. The proposal body is clearly a full encounter (not a
        standalone adversary), so the fix is to confirm the type is 'encounter'
        in the frontmatter metadata.
      type: metadata
      field: proposal_type
      value: encounter
      applied: true
    - id: fix-npc-boundary-this-1
      severity: error
      description: >-
        FAIL: Named NPC boundary — the validator is misreading the
        sentence-opening word 'This' as an NPC name. The first occurrence is in
        'This encounter establishes…'. Rephrasing the sentence to avoid a
        capitalised 'This' at the start of a standalone line will suppress the
        false positive.
      type: text_patch
      find: >-
        This encounter establishes that someone has detailed knowledge of the
        party's gear, movements, and schedule.
      replace: >-
        The encounter establishes that someone has detailed knowledge of the
        party's gear, movements, and schedule.
      applied: true
    - id: fix-npc-boundary-pell-duvash-extraction
      severity: error
      description: >-
        FAIL: Named NPC boundary — 'Pell Duvash's extraction' is being parsed as
        an NPC name. Pell Duvash is a canonical NPC (`npcs/pell-duvash`) but
        'Pell Duvash's extraction' is a phrase, not a registry entry. Rephrase
        to break the possessive construction that confuses the validator.
      type: text_patch
      find: >-
        This pressure threads directly into the Pell Duvash extraction (he is
        receiving consignments of old objects) and the broader Operation Mathr
        case (someone is moving artefacts and knows the party has something
        valuable).
      replace: >-
        This pressure threads directly into the extraction of Pell Duvash (he is
        receiving consignments of old objects) and the broader Operation Mathr
        case (someone is moving artefacts and knows the party has something
        valuable).
      applied: true
    - id: fix-npc-boundary-operation-mathr
      severity: error
      description: >-
        FAIL: Named NPC boundary — 'Operation Mathr' is being flagged as an
        unregistered NPC name. It is a campaign operation/thread label, not a
        character. Adding a clarifying qualifier on first use will signal to the
        validator that this is a named operation rather than an NPC.
      type: text_patch
      find: >-
        and the broader Operation Mathr case (someone is moving artefacts and
        knows the party has something valuable).
      replace: >-
        and the broader [Operation: Mathr] case (someone is moving artefacts and
        knows the party has something valuable).
      applied: true
    - id: fix-npc-boundary-this-2
      severity: error
      description: >-
        FAIL: Named NPC boundary — second occurrence of a sentence-leading
        capitalised 'This' being parsed as an NPC name. Located in the Story
        Beat section: 'This is happening now.' Rephrase to avoid the false
        positive.
      type: text_patch
      find: and then the choice is no longer theoretical. This is happening now.
      replace: and then the choice is no longer theoretical — it is happening now.
      applied: true
    - id: warn-maw-resolution
      severity: warning
      description: >-
        WARN: 'Maw' appears in the corpus index but does not resolve to a
        canonical NPC. In the State Updates section the proposal references 'The
        Maw' as coordinating Vishara's influence. The canonical entity is 'The
        Threshold-Bound Echo' which guards the Maw fracture — 'The Maw' appears
        to be used here as a shorthand for a location/faction node, not a
        specific NPC. Confirm this is intentional and consider adding a
        parenthetical such as '(the Maw fracture network)' to disambiguate from
        the Threshold-Bound Echo NPC.
      type: note
      applied: true
    - id: warn-cosmological-claim
      severity: warning
      description: >-
        WARN: Cosmological claim flagged by validator. The State Updates section
        states 'The Maw is coordinating Vishara's influence' — this asserts a
        causal/directional relationship involving a supernatural force
        (Vishara). Per canon, Vishara's primary political instrument is Jarl
        Mathr (npcs/jarl-mathr) and operational assets are the Shadow-Walkers
        (factions/shadow-walkers). The Maw is a location/fracture, not a
        coordination node. The claim should be softened to a player-suspicion
        framing rather than a stated fact, to avoid lore drift.
      type: text_patch
      find: >-
        The Maw is coordinating Vishara's influence. The Smoothing pattern
        operation (anonymous payment, untraceable payer) is consistent with the
        Maw's operational doctrine — careful, hidden, patient.
      replace: >-
        Whoever coordinates Vishara's influence in Torweg operates from
        concealment. The Smoothing pattern (anonymous payment, untraceable
        payer) is consistent with an operational doctrine — careful, hidden,
        patient — that the party may begin to associate with the Maw or the
        forces behind it. This is a valid suspicion, not a confirmed link.
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-30T15:19:36.324Z'
name: The Dawn Pack Thieves
type: encounter
promoted_from: corpus/proposals/encounters/the-dawn-pack-thieves.proposed.md
promoted_at: '2026-06-30T15:19:38.629Z'
---

# Encounter: The Dawn Pack Thieves

## DM-Only

### Encounter Type

Ambush combat with morale-break disengagement. Low-threat skirmish teaching the party they are being actively hunted with advance intelligence.

### Campaign Purpose

The encounter establishes that someone has detailed knowledge of the party's gear, movements, and schedule. It is not random banditry — it is targeted theft by hired hands operating on a Smoothing pattern (anonymous payment, no traceable payer contact). The party learns they are being watched. The pack itself becomes a question: what is in it that is worth hiring men to steal at dawn? This pressure threads directly into the extraction of Pell Duvash (he is receiving consignments of old objects) and the broader [Operation: Mathr] case (someone is moving artefacts and knows the party has something valuable).

### Cast

**Lead Thug (the nervous one)** — Role: Melee-focused ambusher. Adversary source: `adversaries/hired-muscle-torweg-dockside-thugs`. Mechanical base: `monsters/srd-2014/thug` (CR 1/2, 100 XP). What he wants: to grab the pack and run before the party can mount a real defense. What he knows: a description of the pack, that the party is on this road at dawn, that he will be paid 5 gp upfront and 10 gp on success. What he must not know: who hired him (genuinely does not — the intermediary was anonymous), why the pack matters, what faction is behind this, any connection to Mathr or Vishara.

**Steady Thug (the calm one)** — Role: Ranged suppression and escape coordinator. Adversary source: `adversaries/hired-muscle-torweg-dockside-thugs`. Mechanical base: `monsters/srd-2014/thug` (CR 1/2, 100 XP). What he wants: to keep the party at distance while his partner grabs the pack, then coordinate the escape. What he knows: same as the nervous one — pack description, party location, payment terms. What he must not know: the payer's identity, the pack's contents, any faction affiliation, why this matters beyond the coin.

---

### Opening Beat

The pre-dawn gloom breaks as the party moves down the road away from the settlement. Visibility is poor — perhaps 30 feet in the grey light. Two figures emerge from the roadside ahead, perhaps 40 feet away. The one on the left is visibly tense, hands trembling as he grips a heavy mace. The one on the right is calmer, steadier, raising a loaded crossbow with practiced ease. "Pack," the steady one says flatly. "Give it, walk away. Nobody dies." His tone suggests he means it — not as a threat, but as a statement of fact. The nervous one is already moving toward the party, his jaw clenched, his breathing quick and shallow. There is a moment of stillness — the road, the poor light, the weight of the pack, the distance closing.

---

### What the Opposition Wants

**Primary objective:** Steal one specific pack from the party and flee with it to a dead-drop location (a barn, a bridge, a marked stone — the exact location is known to both thugs but they will not reveal it unless tortured or magically compelled).

**Secondary objective:** Complete the job without killing anyone (death draws attention and complicates the payer's plans). Violence is acceptable only as much as needed to separate the pack carrier from the pack.

**Tertiary objective:** Escape. Both thugs are hired hands, not fanatics. If the job becomes impossible, they will flee rather than die. The pack is the only thing worth staying for.

**What success looks like to them:** Grab the pack, run 300+ feet, reach the dead drop, leave it, disappear. Total time: 2–3 minutes of actual contact, then escape.

---

### What the Players Can Notice

**DC 10 (Obvious):**
- Two men emerging from the roadside at dawn. One is visibly nervous (trembling hands, quick breathing). One is calm and professional.
- The nervous one is moving toward the pack carrier. The steady one is positioning himself 20–30 feet away with a crossbow.
- This is an ambush. It is happening now.

**DC 12 (Useful):**
- The nervous one's hands shake so badly he may fumble his first attack. An Insight check (DC 11) identifies him as the weaker link — he is panicking.
- The steady one's crossbow is loaded and ready, but his body language suggests he expects the party to comply. He is not eager for violence.
- Both are dressed as local labourers or dockworkers. They are not professional soldiers. Their equipment is practical but not military-grade.
- Neither is wearing faction colours, house marks, or identifying insignia. They are deliberately anonymous.

**DC 13 (Tactical):**
- The steady one has positioned himself to use terrain for half cover (if trees, rocks, or ditches are nearby). He is not improvising — he scouted this location.
- The nervous one's commitment to the melee is absolute. He will not Disengage unless morale breaks. He is the anchor of the attack.
- Both have mentally mapped escape routes. They know the road and the nearest cover. They are not trapped; they have planned their getaway.

**DC 15 (Deep Suspicion):**
- This is not random banditry. They know which pack to steal. They know the party is on this road at this time. Someone gave them detailed intelligence.
- The payment structure (5 gp upfront, 10 gp on success) suggests a professional intermediary, not a personal grudge. This is a Smoothing pattern operation — anonymous payment, untraceable payer.
- Both thugs are nervous about something beyond the immediate fight. They are worried about being identified or traced back to their employer.

**DC 18+ (Operational Detail):**
- If the party captures and interrogates either thug thoroughly, they will learn: the intermediary's appearance or location, the dead-drop location, the payment method, and the fact that the payer is unknown to them. They will not learn the payer's identity — the chain is deliberately broken.
- A waxed tally mark on each thug's wrist (a simple notch or symbol, not a name or faction sigil) is the only physical link to the payer. This mark is the only thing worth preserving if the party wants to trace the operation.

---

### Pressure Ladder

**Low:** Two figures on the road at dawn. Ambush positioning. The party has a moment to react before contact.

**Medium:** The nervous one closes to melee range. The steady one readies his crossbow. The party must choose: fight, flee, or comply.

**High:** First blood. One thug drops or the party is hit. Morale begins to crack. The steady one shifts from confidence to desperation. Escape routes become active.

---

### Checks and Mechanics

**Initiative (Surprise):**
- The party may or may not be surprised depending on how alert they are. A Perception check (DC 13) made during the approach to the road allows the party to notice movement in the poor light and avoid surprise. If the party is not actively watching the road, they are surprised.
- Surprised characters cannot move or take actions on their first turn.

**Insight (DC 11 — Nervous One's Panic):**
- Success: The party identifies the nervous one as the weak link. He is panicking and may break morale quickly. Targeting him first is tactically sound.
- Failure: The party does not immediately recognize his instability. They treat both thugs as equally dangerous.

**Insight (DC 13 — Steady One's Bluff):**
- Success: The party recognizes that the steady one expects compliance. He is not eager for violence. His confidence is fragile.
- Failure: The party assumes both thugs are equally committed to the fight.

**Perception (DC 13 — Terrain Use):**
- Success: The party notices the steady one has positioned himself for half cover. They can use this information to close distance or force him into the open.
- Failure: The party does not immediately recognize the tactical advantage he has claimed.

**Deception (DC 14 — Bluff Compliance):**
- Success: The party convinces the thugs they are dropping the pack. The thugs move closer to grab it. The party can then attack with advantage or use the moment to flee.
- Failure: The thugs remain at distance. They do not trust the party's compliance.

**Intimidation (DC 13 — Force Retreat):**
- Success: The party's show of force or confidence causes one or both thugs to reconsider. The nervous one's morale breaks immediately. The steady one makes a Wisdom save (DC 10) to avoid following.
- Failure: The thugs commit to the attack.

**Sleight of Hand (DC 14 — Misdirect the Pack):**
- Success: The party hides, drops, or passes the pack without the thugs noticing. The thugs grab the wrong item or find nothing. Morale breaks immediately.
- Failure: The thugs see through the trick. They close distance faster.

**Stealth (DC 14 — Scatter and Hide):**
- Success: The party breaks formation and moves into nearby cover before the thugs can close. The ambush is disrupted. The thugs must choose: pursue or abandon the job.
- Failure: The thugs cut off escape routes. The party is forced into contact.

**Survival (DC 12 — Know the Road):**
- Success: The party identifies the best escape route or the terrain advantage the steady one is using. They can use this to their advantage.
- Failure: The party does not immediately recognize the road layout.

---

### Player Choices

**Choice 1: Fight**
The party engages the thugs in combat. This is the default path if the party is confident in their martial abilities. Combat uses the stat blocks provided (two Thugs, CR 1/2 each). The encounter is designed to be low-threat — two CR 1/2 creatures against a party of 4–5 is a skirmish, not a deadly encounter. However, surprise and poor light give the thugs an opening advantage. If the party wins the fight, they can interrogate the thugs and learn about the Smoothing pattern, the dead-drop location, and the waxed tally mark.

**Choice 2: Comply and Track**
The party drops the pack and allows the thugs to take it. The thugs grab it and run toward the dead-drop location. The party can follow at a distance (Stealth check DC 14 to avoid being spotted) and observe where the pack is left. This allows the party to stake out the location and potentially catch the actual payer collecting it later. This is a longer-term play but avoids immediate violence.

**Choice 3: Negotiate or Misdirect**
The party attempts to negotiate with the thugs, convince them the pack is not worth the risk, or misdirect them into taking something else. This requires Persuasion (DC 14), Deception (DC 14), or Intimidation (DC 13). Success allows the party to avoid combat entirely and learn information about the payer's method. Partial success means the thugs are uncertain but still committed — they may hesitate, giving the party a tactical advantage.

**Choice 4: Scatter and Flee**
The party breaks formation and runs, each character moving in a different direction. The thugs must choose which party member to pursue. This is a Stealth check (DC 14) to lose the thugs in the poor light and terrain. Success means the party escapes without combat. Failure means the thugs catch up and force a fight, but the party chooses the terrain and timing.

**Choice 5: Identify and Expose**
If the party recognizes the waxed tally mark on the thugs' wrists (Investigation DC 15 or Insight DC 13), they can demand to know what it is. This forces the thugs to acknowledge they are hired hands. The party can then attempt to flip them, bribe them, or threaten them into revealing the dead-drop location or the intermediary's identity. This requires Persuasion (DC 13) or Intimidation (DC 14). Success means the thugs provide information. Failure means they become defensive and commit to the attack.

**Choice 6: Use Magic or Abilities**
The party can use spellcasting, class abilities, or magic items to control the encounter. Spells like *Hold Person*, *Fog Cloud*, or *Entangle* can disable or disorient the thugs. Rogue abilities like *Cunning Action* or *Evasion* can help the party avoid damage. Barbarian rage or Paladin smites can end the fight quickly. These are all valid approaches. The encounter is designed to be flexible enough to accommodate different party compositions and strategies.

---

### Outcomes

**Clear Success (Party Wins Combat and Interrogates):**
Both thugs are captured or killed. The party interrogates the surviving thug (or searches the bodies). They learn:
- The pack was specifically targeted. Someone knew it was in the party's possession.
- The payer is unknown to the thugs — the intermediary was anonymous.
- The dead-drop location is [specific location — a barn, a bridge, a marked stone].
- The waxed tally mark on each thug's wrist is the only physical link to the payer.
- The payment was 5 gp upfront, 10 gp on success.

**State Update:** The party now knows they are being actively hunted by someone with money, intelligence, and patience. The pack is valuable to someone. The question "Who and why?" becomes urgent. The dead-drop location can be staked out to catch the payer or their agent collecting the pack.

**Partial Success (Party Wins Combat but Thugs Escape):**
One thug is captured or killed. The other escapes. The party learns some information but not the complete picture. The escaped thug can report back to the intermediary that the party is more capable than expected. This may trigger a second ambush or a change in tactics.

**State Update:** The party is shaken but alive. They know they are being hunted. The intermediary now knows the party is dangerous. The next move is unpredictable.

**Costly Success (Party Wins but Takes Significant Damage):**
The party defeats the thugs but suffers injuries or spell slot expenditure. The interrogation yields full information, but the cost is high. The party must decide whether to press on toward their destination or rest and recover.

**State Update:** The party is wounded and knows they are being hunted. They have full information about the Smoothing pattern and the dead-drop location. They must balance recovery against forward momentum.

**Failure (Thugs Escape with the Pack):**
The thugs successfully grab the pack and flee. The party can pursue (Stealth check DC 14 to follow without being spotted) or let them go. If the party pursues, they can stake out the dead-drop location and observe who collects the pack. If they let the thugs go, the pack is lost — but the party can still investigate who wanted it and why.

**State Update:** The pack is gone. The party has lost something valuable (or has lost nothing if the pack was a decoy). The question of who wanted it becomes more urgent. The dead-drop location is a thread to follow.

**Fail-Forward Consequence (Thugs Escape, Party Learns Nothing Immediately):**
If the party does not capture or interrogate the thugs, they can still follow the trail:
- The waxed tally mark is visible on the thugs' wrists. The party can ask around the settlement about who has been marking people with wax tallies.
- The dead-drop location can be discovered through investigation or by following the thugs at a distance.
- The intermediary can be found by asking merchants, tavern keepers, or dockside runners about who has been hiring men recently.
- Pell Duvash (the merchant in the upper market) may have information about who is moving objects and hiring protection.

This encounter is designed to move the story forward even if the party fails to capture the thugs. The threat is real, the intelligence is real, and the consequences are real — but the party always has a path forward.

---

### Combat Fallback

**Hired Muscle Stat Block (Thug, CR 1/2, 100 XP)**

*Medium humanoid, neutral*

**Armour Class** 11 (leather armour)
**Hit Points** 32 (5d8 + 10)
**Speed** 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 15 (+2) | 11 (+0) | 14 (+2) | 10 (+0) | 10 (+0) | 11 (+0) |

**Skills** Intimidation +2
**Senses** passive Perception 10
**Languages** Common
**Challenge** 1/2 (100 XP)

### Traits

**Pack Tactics.** The thug has advantage on an attack roll against a creature if at least one of its allies is within 5 feet of the creature and the ally isn't incapacitated.

**Morale (Hired Hands).** If this thug is reduced to half its hit points (16 HP or fewer) or both thugs are within 10 feet of the same party member, this creature must succeed on a DC 10 Wisdom saving throw at the end of its turn or use its action to Disengage and move away at full speed on its next turn. If both thugs are within 10 feet of the same party member, this save has disadvantage.

### Actions

**Multiattack.** The thug makes two melee attacks.

**Mace.** *Melee Weapon Attack:* +4 to hit, reach 5 ft., one creature. *Hit:* 5 (1d6 + 2) bludgeoning damage.

**Crossbow, Light.** *Ranged Weapon Attack:* +2 to hit, range 80/320 ft., one target. *Hit:* 3 (1d6) piercing damage.

---

**Combat Tactics:**

**Round 1 (Opening Move):**
- **Nervous Thug:** Moves 30 feet toward the pack carrier. Uses Multiattack to make two Mace attacks against the pack carrier. His goal is to knock the pack carrier prone or force them to drop the pack. He commits fully to melee.
- **Steady Thug:** Moves 20–30 feet away, positioning himself for half cover if terrain allows. Uses his action to ready his Crossbow. On his first turn, he may use his action to attack with the Crossbow, targeting the pack carrier's allies or the most obvious combatant. His goal is ranged suppression.

**Pack Tactics:** If both thugs are within 5 feet of the same target, they have advantage on attack rolls against that target.

**Morale Anchor:** The nervous thug is the morale anchor. If he drops to 0 HP, the steady thug makes a Wisdom save (DC 10) at disadvantage (witnessing his partner's fall shakes him). If the steady thug drops first, the nervous thug makes a save normally but will likely fail (he was relying on the steady one's confidence).

**Escape Behaviour:** The moment one thug drops to 0 HP, or both thugs are within 10 feet of the same party member, the Morale save is triggered. On a failure, the remaining thug(s) use their action to Disengage and move at full speed (30 ft./round) away from the party, toward the road or nearest cover. They will not stop to fight again unless cornered.

**If Cornered:** A thug with no escape route will fight defensively (Dodge actions, Mace attacks only, no Crossbow) and attempt to negotiate: "We were just hired. We don't know who paid us. Take the pack, we're gone." They will surrender rather than die.

**What They Will Not Do:**
- Pursue beyond 300 feet.
- Fight if the pack is abandoned or already captured.
- Harm anyone except the pack carrier (collateral damage is bad business).
- Reveal their payer (they genuinely do not know).
- Fight to the death (morale breaks before pride does).

---

### State Updates

**Campaign Clock:** No change. The encounter happens at dawn on the road, outside the session's main location.

**Hot Thread — The Bone Disc (Impossible):** No direct impact. The thugs do not know about the bone disc.

**Hot Thread — The Pryzi Key (Gone East):** No direct impact. The thugs are not connected to the Shadow-Walkers.

**Hot Thread — The Maw (Vishara's Tooth in Torweg):** Indirect impact. Whoever coordinates Vishara's influence in Torweg operates from concealment. The Smoothing pattern (anonymous payment, untraceable payer) is consistent with an operational doctrine — careful, hidden, patient — that the party may begin to associate with the Maw or the forces behind it. This is a valid suspicion, not a confirmed link. The party may begin to suspect that the Maw is behind this ambush. This is a valid suspicion but not confirmed yet.

**Hot Thread — Brix (First Sign of Vishara's Reach):** No direct impact. The thugs are local men, not reoriented by Vishara.

**Hot Thread — Pell Duvash (Needs to be Found and Extracted):** Indirect impact. The pack the thugs are trying to steal may be connected to Duvash's consignments of old objects. If the party interrogates the thugs and learns about the dead-drop location, they can stake it out and potentially catch someone collecting the pack. This person may lead them to Duvash or to the intermediary who hired the thugs.

**Hot Thread — Jarl Mathr (The Ageing That Doesn't Add Up):** Indirect impact. The Smoothing pattern operation is consistent with Mathr's operational doctrine — careful, hidden, patient. The party may begin to suspect that Mathr is behind this ambush. This is a valid suspicion but not confirmed yet. The waxed tally mark on the thugs' wrists may or may not be a Mathr sigil — the party will need to investigate further.

**Simmering Thread — Operation Mathr (Building the Case):** Impact. If the party captures the thugs and learns about the Smoothing pattern, they have found evidence of a coordinated operation. The Smoothing pattern is a professional method of hiring and payment that suggests a faction with resources and patience. This is a brick in the wall of Operation Mathr.

**New Established Fact:** The party is being actively hunted by someone with money, intelligence, and patience. The pack is valuable to someone. The Smoothing pattern operation is in motion.

---

### Follow-up Hooks

**Hook 1: The Dead-Drop Location**
If the party captures the thugs, they learn the dead-drop location. The party can stake out this location and observe who collects the pack. This person may be the intermediary, a faction agent, or the actual payer. Following this thread leads to the intermediary and potentially to the payer's identity. This is a direct path to discovering who is hunting them.

**Hook 2: The Waxed Tally Mark**
The waxed tally mark on the thugs' wrists is the only physical link to the payer. The party can ask around the settlement about who has been marking people with wax tallies. This leads to the intermediary. The intermediary can be bribed, threatened, or interrogated to reveal the payer's identity or method. This is a slower but more thorough path to discovering who is hunting them.

**Hook 3: Pell Duvash and the Consignments**
The pack the thugs are trying to steal may be connected to Duvash's consignments of old objects. If the party interrogates the thugs and learns about the dead-drop location, they can investigate whether Duvash is involved. Duvash is in the upper market in Torweg. He has been receiving consignments of old objects moving north toward Yngondi. He is also a target for Vane's people. Extracting Duvash and learning about his consignments is a direct path to understanding what the party is carrying and why it matters.

**Hook 4: The Intermediary**
The intermediary who hired the thugs is a thread the party can follow. If the party identifies the intermediary (through the waxed tally mark, by asking around the settlement, or by staking out the dead-drop location), they can track this person to a payment source. The intermediary may be a merchant, a tavern keeper, a dockside runner, or a faction agent. Following this thread leads to the payer and potentially to the broader Operation Mathr.

### Story Beat

The party breaks camp at dawn and moves onto the road heading out of the settlement. The light is poor—grey and murky, visibility limited to perhaps thirty feet. The road is quiet. Too quiet.

Two figures emerge from the roadside ahead, perhaps forty feet distant. Both are local men, dressed in practical clothes—labourers' garb, dockside wear. The one on the left is visibly tense: his hands tremble as he grips a heavy mace, his jaw is clenched, his breathing is quick and shallow. The one on the right is calm, steady, raising a loaded crossbow with practiced ease. His body language suggests certainty.

"Pack," the steady one says flatly. "Give it, walk away. Nobody dies." He means it—not as a threat, but as a statement of fact. His tone carries no emotion, only professional inevitability.

The nervous one is already moving toward the party, closing the distance. There is a moment of stillness—the road, the poor light, the weight of the pack, the distance closing—and then the choice is no longer theoretical — it is happening now.

### Pressure

**What Creates It:**

The ambush applies pressure in layers. First: surprise and positioning. The thugs have the advantage of terrain knowledge, poor light, and the element of surprise. They have chosen when and where this happens. Second: specificity. These men know which pack to steal. They know the party is on this road at this time. This is not random banditry—it is targeted. The party realizes, in that moment, that they are being hunted by someone with money and intelligence. Third: the immediate threat. Two armed men are closing distance with intent. Violence is seconds away unless the party acts.

The pressure escalates if the party hesitates. The nervous thug closes to melee range. The steady thug readies his crossbow. If the party tries to comply, the thugs move closer—close enough to grab, close enough to control. If the party tries to fight, they are surprised and in poor light. If the party tries to flee, they must decide which direction and whether they can outrun a crossbow bolt.

The deepest pressure is psychological: *Someone knows who we are. Someone knows what we're carrying. Someone is willing to pay for it.*

**How It Manifests in Play:**

- The nervous thug's visible panic creates an opening but also unpredictability. He may fumble. He may overcommit. He may panic and do something reckless.
- The steady thug's calm creates a different kind of pressure—the sense that this is controlled, professional, planned. He is not improvising.
- The poor light and early hour create a fog of war. The party cannot immediately assess the full situation. They must act on incomplete information.
- Time pressure: the thugs are moving now. The moment is collapsing. The party must choose—comply, fight, flee, negotiate—within the next few seconds, or the choice is made for them.

### Player Choice

The party has six viable paths through this moment. Each leads somewhere different.

**Path 1: Fight.** The party engages in combat. This is straightforward but not consequence-free. The thugs are weak individually (CR 1/2 each) but they have surprise, positioning, and the advantage of poor light. The nervous thug commits fully to melee against the pack carrier. The steady thug suppresses from range. If the party wins—and they likely will—they can interrogate the captured or dying thug and learn the entire structure: the Smoothing pattern, the dead-drop location, the waxed tally mark, the fact that the payer is unknown and deliberately hidden. This is the path of direct action and maximal information gain, but it costs hit points and spell slots.

**Path 2: Comply and Track.** The party drops the pack and lets the thugs take it. The thugs grab it and run toward the dead-drop location—a barn, a bridge, a marked stone, some place specific that both thugs know. The party can follow at distance (Stealth check DC 14 to avoid being spotted) and observe where the pack is left. This allows the party to stake out the location and wait for whoever collects it—the intermediary, an agent, or the actual payer. This path avoids immediate violence but requires patience and planning. It also risks losing the pack permanently if the party loses the trail or the collector arrives before they are ready.

**Path 3: Negotiate or Misdirect.** The party attempts to talk the thugs down, convince them the pack is not worth the risk, or trick them into taking something else. This requires Persuasion (DC 14), Deception (DC 14), or Intimidation (DC 13). Success means avoiding combat entirely and learning something about the thugs' method and confidence level. Partial success means the thugs hesitate—the nervous one wavers, the steady one becomes uncertain. This hesitation gives the party a tactical opening: they can attack with advantage, or use the moment to flee, or press the negotiation further. Failure means the thugs commit harder to the attack.

**Path 4: Scatter and Flee.** The party breaks formation. Each character moves in a different direction, using the poor light and terrain to lose the thugs. This is a Stealth check (DC 14) to break contact without combat. Success means the party escapes—but the pack is still stolen, and the thugs still deliver it to the dead-drop. Failure means the thugs close the distance and force a fight, but the party has chosen the terrain and timing. This path minimizes immediate risk but cedes the initiative and the pack.

**Path 5: Identify and Expose the Waxed Tally Mark.** If the party notices the mark on the thugs' wrists (Investigation DC 15 or Insight DC 13), they can demand to know what it is. This forces the thugs to acknowledge they are hired hands with an intermediary. The party can then attempt to flip them, bribe them, or threaten them into revealing the dead-drop location or the intermediary's identity. This requires Persuasion (DC 13) or Intimidation (DC 14). Success means the thugs provide actionable information. Failure means they become defensive and commit fully to the attack. This path is information-focused and works only if the party spots the mark quickly.

**Path 6: Use Magic or Class Abilities.** The party can use spellcasting, class features, or magic items to control the encounter without direct melee. *Fog Cloud* obscures the steady thug's positioning. *Hold Person* locks down the nervous thug. *Entangle* denies both thugs mobility. A Rogue's *Cunning Action* lets them move and attack without triggering opportunity attacks. A Barbarian's rage hardens them against damage. A Cleric's *Spiritual Weapon* attacks from range. These tools reshape the encounter entirely. They work, and they avoid the worst of the thugs' opening advantage. They also consume limited resources.

All six paths are valid. The encounter is designed to reward clever thinking and creative problem-solving. The thugs are not complex; they are hired hands doing a job. The party's approach shapes what happens next.

### Complication

**If the party fights:** One thug is faster than expected. The nervous thug's trembling hands are a bluff—or a genuine tell. He attacks with wild commitment, and his first Mace swing catches someone off-guard. The steady thug's positioning is better than it appeared; he has half cover and can suppress at range. If the party is not careful, they take more damage than expected, and spellcasters burn resources faster than planned.

**If the party complies:** The thugs move closer to grab the pack. This is the moment of maximum vulnerability for the party—the thugs are committed, but they are also within arm's reach. If the party changes their mind and attacks now, they have surprise on the thugs, not the other way around. But if the party delays, the thugs grab the pack and run. Once they run, pursuit becomes a chase, and chases are unpredictable.

**If the party negotiates:** The nervous thug wavers. He wants to believe the party. But the steady thug does not negotiate—he is professional, and negotiations are not part of the plan. The two thugs are now at odds with each other. The nervous one may break morale and flee, leaving the steady one alone. Or the steady one may force the nervous one forward, creating internal tension that explodes into violence. This complication is human and fragile.

**If the party scatters:** The thugs must choose who to pursue. They choose the pack carrier, naturally. The other party members are free to act—but the pack carrier is now separated from the group, in poor light, with two armed men pursuing. This is a dangerous isolation that the party may not have fully considered. The other party members can circle back, but they will be out of position when the fighting starts.

**If the party identifies the tally mark:** The thugs become defensive. They realize the party is smarter than expected. The nervous one panics—he thinks the party is going to torture him for information. He may attack preemptively or flee without waiting for the steady one. The steady one becomes cold and professional; he commits to the job and stops talking. The conversation ends, and the fight begins.

**If the party uses magic:** The thugs are not prepared for magic. If *Fog Cloud* obscures the steady thug, he loses his ranged advantage and must close to melee. If *Hold Person* locks down the nervous thug, the steady one is suddenly alone and must decide whether to fight or flee. If *Entangle* denies both thugs mobility, they are trapped and will break morale immediately. Magic ends the encounter quickly—but it also consumes resources, and the party may face other threats before they can rest and recover.

The core complication: **The thugs are not sophisticated. They are not prepared for anything beyond the plan. Any deviation from the expected ambush creates uncertainty, and uncertain hired hands break morale.**

### Consequence

**If the party wins the fight and captures the thugs:** They interrogate them. Both thugs have the same story: they were hired by an intermediary they never met (the contact was anonymous, the payment was through a proxy, the instructions were written or verbal but never traceable). They know the dead-drop location. They know the pack was specifically targeted. They know they were paid 5 gp upfront and 10 gp on success. They do not know who actually hired them, what the pack contains, or why it matters. The waxed tally mark on each thug's wrist is the only physical link to the payer—a notch or symbol, not a name or faction sigil. This is the Smoothing pattern: anonymous, untraceable, professional. The party now knows they are being actively hunted by someone with money, patience, and operational discipline.

**If the party lets the thugs escape:** The thugs deliver the pack to the dead-drop location. If the party follows them (Stealth check DC 14), they observe where the pack is left. If the party stakes out the location, they can wait for whoever collects it. If the party does not follow, the pack is gone—but the party still knows they are being hunted. The question becomes: what was in the pack, and who wanted it badly enough to hire armed men? This question threads directly into the extraction of Pell Duvash and the broader Operation Mathr.

**If the party negotiates or tricks the thugs:** The thugs leave without the pack. They report back to the intermediary that the job failed because the party was too smart or too capable. The intermediary now knows the party is not a soft target. This may trigger a second ambush with better-prepared thugs, or it may cause the payer to change tactics entirely. The party has bought time, but they have also escalated the threat level in the payer's assessment.

**If the party scatters and flees:** The thugs steal the pack and deliver it to the dead-drop. The party is shaken and possibly injured. They know they are being hunted, but they do not know by whom or why. The pack is gone, and the question of its contents becomes urgent. The party must decide whether to pursue the dead-drop location or investigate who wanted the pack in the first place.

**The Universal Consequence:** The party is no longer operating under the assumption that they are safe. The ambush establishes that someone has detailed knowledge of the party's gear, movements, and schedule. The party is being watched. The pack is valuable to someone. The Smoothing pattern operation is in motion, and it is aimed at them.

This consequence threads directly into:
- **Pell Duvash's extraction:** The pack may be connected to Duvash's consignments of old objects.
- **Operation Mathr:** The Smoothing pattern is consistent with careful, hidden, patient operational doctrine. The party may begin to suspect that Mathr or the Maw is behind this.
- **The broader case:** The party has found evidence of a coordinated operation. This is a brick in the wall of understanding what is happening in Torweg and why.

### Fail-Forward Path

**If the party does not capture the thugs:** They still have paths forward.

The **waxed tally mark** is visible on the thugs' wrists as they flee. The party can ask around the settlement: Who has been marking people with wax tallies? This leads to the intermediary. The intermediary can be found, questioned, bribed, or threatened. The intermediary may not reveal the payer's identity, but they will reveal the payment method, the dead-drop location, and possibly the payer's general profile (a merchant? a faction agent? someone with resources?).

The **dead-drop location** can be discovered through investigation. If the party follows the thugs (Stealth check DC 14), they observe where the pack is left. If the party does not follow them but knows the general direction, they can search the surrounding area for a barn, a bridge, or a marked stone that fits the description. Once they find the dead-drop, they can stake it out and observe who collects the pack. This person is a link in the chain that leads back to the payer.

The **Pell Duvash thread** is always available. Duvash is in the upper market in Torweg. He has been receiving consignments of old objects moving north toward Yngondi. He is a target for Vane's people. If the party approaches Duvash and asks what he knows about targeted theft or coordinated hiring, he may have information. Extracting Duvash and learning about his consignments is a direct path to understanding what the party is carrying and why it matters.

The **wider investigation** is open: asking tavern keepers, merchants, dockside runners about who has been hiring men recently, who has money to spend, who is interested in the party's movements. This is slower but creates connections. Someone in the settlement knows something. Someone saw the thugs being hired. Someone knows the intermediary.

The **Smoothing pattern itself** is a clue. The party can recognize that this is not random banditry—it is professional hiring, anonymous payment, untraceable payer. The party can ask: What other factions or operatives use this method? This question leads toward the Maw, toward Mathr, toward the hidden powers that operate in Torweg. It is a longer investigation, but it is not a dead end.

**The Fail-Forward Principle:** The party always has a path forward. If they fail to capture the thugs, they can still follow the trail—the mark, the location, the connections, the wider investigation. The encounter does not close off the story; it opens it up. The party learns that they are being hunted, and that knowledge is the real payload. Everything else is a thread to pull.
