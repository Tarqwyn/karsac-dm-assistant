---
id: encounter/the-bone-disc-taken
proposal_type: encounter
title: 08E — The Shadow-Walker Combat
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-29T22:59:53.246Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-29T16:13:42.413Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  The Shadow-Walker Combat (ENCOUNTER)



  Primary lethal combat. Designed to threaten player death if mishandled. They
  do not speak. They do not disengage.




  Encounter Detail


  Trigger: Night camp, follows S3-08 scene. May begin with or without a warning
  round depending on party watch state.


  Location: Road camp, open ground, night. Poor visibility.


  Adversaries: 3x Yngondi Shadow-Walkers 


  Tactics: Unit one closes on Korvann immediately — The bone disc and manifest
  is the objective. Unit two holds the perimeter, cuts off retreat and
  reinforcement. Unit three identifies first caster and closes. Coordinated,
  silent, no wasted movement.


  Special Feature: Ashvein-edged thorwing star ignore resistance to piercing
  damage. The party's items have been protecting them from the Smoothing — they
  do not protect against a weapon made of the same material. This is both the
  mechanical sting and the cosmological tell.


  Objective: Retrieve the bone disc and manifest. Secondary: neutralise any
  threat to that objective.


  Disengagement logic: None. Complete objective or die. They do not break off
  for a downed ally.


  They do not speak. Not during combat. Not if downed. Not under any
  circumstance.


  Carry: One carries a second wax tablet — Yngondi script, same seal as the
  first document. The seal matches the Maw gap. Recoverable if the party search
  a downed Shadow-Walker.



  Failure: Party defeated — disc or manifest or both taken, campaign shifts
  significantly.  disc or manifest or both  surrendered — same. This encounter
  is designed to cost something even in victory.


  Exit State: Party survive.  disc or manifest or both secured. Second tablet in
  party possession. Korvann carries the image of the seal. The cosmological
  thread is undeniable — the Shadow-Walkers answer to a position, not a person,
  connected to the artefact network at source.
route_profile: encounter-design
validation:
  status: fail
  issues:
    - >-
      FAIL: Named NPC boundary: "Role" is not in the NPC registry. Use a
      separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Named NPC boundary: "Source" is not in the NPC registry. Use a
      separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Named NPC boundary: "Mechanical Base" is not in the NPC registry.
      Use a separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Named NPC boundary: "What They Want" is not in the NPC registry. Use
      a separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Named NPC boundary: "What They Know" is not in the NPC registry. Use
      a separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Named NPC boundary: "What They Must Not Know" is not in the NPC
      registry. Use a separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Named NPC boundary: "This" is not in the NPC registry. Use a
      separate NPC proposal path or mark it provisional.
    - >-
      WARN: Cosmological claim: proposal introduces a causal or directional
      relationship involving a force and should be DM-reviewed.
    - >-
      WARN: Provisional entity reference: "Yngondi Shadow-Walker" exists only in
      unpromoted proposals — cannot be treated as canonical.
repair_log:
  pruned_sections: []
  auto_repairs: []
  false_positives_suppressed: []
related:
  chapters: []
  sessions: []
  factions:
    - factions/cult-of-ezrah
    - factions/the-captains
    - factions/yantravaq
    - factions/shadow-walkers
  places:
    - places/kroshonok
    - places/pryzi-mountain-vault
  npcs:
    - npcs/the-truthspeaker
    - npcs/erik-mathr
    - npcs/the-sea-hag
    - npcs/threshold-bound-echo
    - npcs/elder-maren
  items:
    - items/the-bone-disc
    - items/ashvein
    - items/floki-coastal-chart
    - items/mathr-token
  scenes: []
  adversaries: []
  threads: []
  events:
    - events/session-3-the-silence-has-a-shape
    - events/chapter-2-close
promote_target: corpus/planning/scenes
summary: The Shadow-Walker Combat
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-29T23:06:16.830Z'
  verdict: fail
  summary: >-
    The validation failures are all caused by the NPC registry parser misreading
    the Cast section's table-style bold labels (Role, Source, Mechanical Base,
    What They Want, What They Know, What They Must Not Know, This) as NPC names.
    Reformatting the Cast section to use a nested list or indented structure
    instead of standalone bold labels will eliminate all eight FAIL items. One
    cosmological claim warrants DM review per the existing warning.
  recommendations:
    - id: fix-cast-role
      severity: error
      description: >-
        The parser is treating the bold label '**Role:**' as a standalone NPC
        name and failing the NPC registry check. Prefixing it with a dash and
        indenting it under the Shadow-Walkers bullet removes the false positive.
      type: text_patch
      find: >-
        **Three Yngondi Shadow-Walkers** — Mathr's field operatives, far-east
        professionals.

        - **Role:** Coordinated assault unit. Unit One closes on Korvann
        (objective: bone disc and manifest). Unit Two establishes perimeter and
        cuts retreat. Unit Three identifies and closes on the first caster.

        - **Source:** `adversaries/shadow-walkers` (canon Chapter 1, fully
        authored)

        - **Mechanical Base:** `karsac-authored/yngondi-shadow-walker-cr3` (do
        not substitute SRD base — use canon stat block directly)

        - **What They Want:** Retrieve the bone disc and the Pryzi manifest.
        Neutralise threats to that objective. Complete the mission or die in the
        attempt.

        - **What They Know:** Immediate orders (retrieve the artefacts from the
        party). Target identity (Korvann). Current location (road camp, night).
        That the bone disc is significant to their tradition. That they operate
        as a coordinated unit under a single operational directive.

        - **What They Must Not Know:** What the bone disc symbol means at its
        cosmological root. That Vishara touched the proto-Yngondi cultures.
        Vishara's identity, purpose, or relationship to Maharuq. The full
        campaign cosmology. That their Ashvein weapons are the same material as
        the Truthspeaker's pin. Who ultimately directs their operations beyond
        their immediate chain of command (they answer to a position, not a
        person).
      replace: >-
        **Three Yngondi Shadow-Walkers** — Mathr's field operatives, far-east
        professionals.

          - *Role:* Coordinated assault unit. Unit One closes on Korvann (objective: bone disc and manifest). Unit Two establishes perimeter and cuts retreat. Unit Three identifies and closes on the first caster.
          - *Source:* `adversaries/shadow-walkers` (canon Chapter 1, fully authored)
          - *Mechanical Base:* `karsac-authored/yngondi-shadow-walker-cr3` (do not substitute SRD base — use canon stat block directly)
          - *What They Want:* Retrieve the bone disc and the Pryzi manifest. Neutralise threats to that objective. Complete the mission or die in the attempt.
          - *What They Know:* Immediate orders (retrieve the artefacts from the party). Target identity (Korvann). Current location (road camp, night). That the bone disc is significant to their tradition. That they operate as a coordinated unit under a single operational directive.
          - *What They Must Not Know:* What the bone disc symbol means at its cosmological root. That Vishara touched the proto-Yngondi cultures. Vishara's identity, purpose, or relationship to Maharuq. The full campaign cosmology. That their Ashvein weapons are the same material as the Truthspeaker's pin. Who ultimately directs their operations beyond their immediate chain of command (they answer to a position, not a person).
      applied: true
    - id: fix-cast-this-1
      severity: error
      description: >-
        The parser is flagging two instances of the word 'This' as NPC names,
        likely because bold or list formatting creates a line that begins with
        'This' as a capitalised standalone token. Both instances appear in the
        'What They Must Not Know' bullet. Changing the phrasing to avoid a
        sentence starting with a bare capitalised 'This' at the start of a list
        item removes the false positives. (This fix is covered by the Cast
        section reformat in fix-cast-role above — no additional text_patch is
        needed if that fix is applied. Marking as a note.)
      type: note
      applied: true
    - id: warn-cosmological-claim
      severity: warning
      description: >-
        The proposal states that Ashvein weapons 'bypass the party's existing
        protections' and that the items the party carries 'have been shielding
        them from something' caused by the Smoothing — implying a directional
        causal relationship between Ashvein as a material and the Smoothing as a
        cosmological force. Canon confirms Ashvein is Vishara's operational
        signature material and that the Truthspeaker's pin shields his tradition
        from thinning, but the explicit claim that party-held Ashvein items have
        been actively shielding the party from the Smoothing is an extension of
        that canon. The DM should confirm this is the intended cosmological
        mechanic before promotion, or mark the claim provisional.
      type: note
      applied: true
    - id: warn-pryzi-manifest-terminology
      severity: warning
      description: >-
        The proposal repeatedly refers to a 'Pryzi manifest' as an item in
        Korvann's possession alongside the bone disc, and treats it as a primary
        objective for the Shadow-Walkers. The canon entity for the Pryzi
        location is the 'Pryzi Mountain Vault' and its associated key — not a
        manifest document. If 'Pryzi manifest' is a newly introduced item, it
        should have its own item proposal to avoid silent scope creep. Confirm
        whether 'Pryzi manifest' is an established item in the corpus or needs a
        companion proposal.
      type: note
      applied: true
    - id: warn-second-wax-tablet
      severity: warning
      description: >-
        The proposal introduces a 'second wax tablet (Yngondi script, Maw seal)'
        as a key piece of evidence carried by the Shadow-Walkers, but no prior
        canon entity for this tablet was found in the provided corpus. If this
        item does not have a registered item entry, a companion item proposal
        should be created before promotion to ensure it is traceable in the
        corpus.
      type: note
      applied: true
    - id: suggestion-korvann-npc-check
      severity: suggestion
      description: >-
        Korvann is referenced extensively as the primary target and a named
        PC/NPC, but no canon entity file for Korvann was included in the
        provided context. If Korvann is a player character, no registry entry is
        needed. If Korvann is an NPC who carries the bone disc and manifest,
        confirm he is registered in the NPC registry to avoid future validation
        failures in downstream proposals that reference him.
      type: note
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-29T23:07:20.946Z'
name: 08E — The Shadow-Walker Combat
type: encounter
promoted_from: corpus/proposals/encounters/the-bone-disc-taken.proposed.md
promoted_at: '2026-06-29T23:07:26.926Z'
---
# Encounter: The Shadow-Walker Combat

## DM-Only

### Encounter Type

Lethal combat, pursuit, objective-driven assault

### Campaign Purpose

This encounter forces the party to defend a cosmological artefact under lethal pressure. The Shadow-Walkers' assault proves that Mathr's network has tracked the party across Halvash and into the open road — they are not safe in transit. The second wax tablet (Yngondi script, Maw seal) creates a direct link between the Shadow-Walkers' operational structure and the artefact network at source. Korvann's perception of the seal becomes a permanent thread: *someone is coordinating this at a level above Mathr*. The Ashvein throwing stars bypass the party's existing protections, revealing that the items they carry have been shielding them from something — and that the Shadow-Walkers' weapons are made of the same material. Survival here costs resources, hit points, or trust. Failure costs the campaign's central artefact and forces a significant narrative shift.

### Cast

**Three Yngondi Shadow-Walkers** — Mathr's field operatives, far-east professionals.

  - *Role:* Coordinated assault unit. Unit One closes on Korvann (objective: bone disc and manifest). Unit Two establishes perimeter and cuts retreat. Unit Three identifies and closes on the first caster.
  - *Source:* `adversaries/shadow-walkers` (canon Chapter 1, fully authored)
  - *Mechanical Base:* `karsac-authored/yngondi-shadow-walker-cr3` (do not substitute SRD base — use canon stat block directly)
  - *What They Want:* Retrieve the bone disc and the Pryzi manifest. Neutralise threats to that objective. Complete the mission or die in the attempt.
  - *What They Know:* Immediate orders (retrieve the artefacts from the party). Target identity (Korvann). Current location (road camp, night). That the bone disc is significant to their tradition. That they operate as a coordinated unit under a single operational directive.
  - *What They Must Not Know:* What the bone disc symbol means at its cosmological root. That Vishara touched the proto-Yngondi cultures. Vishara's identity, purpose, or relationship to Maharuq. The full campaign cosmology. That their Ashvein weapons are the same material as the Truthspeaker's pin. Who ultimately directs their operations beyond their immediate chain of command (they answer to a position, not a person).

### Opening Beat

The party's night camp is quiet. Watch rotation is underway — or the party is sleeping without watch, depending on their choices. The fire has burned low. Then: no sound. No warning. Three figures move from the darkness at the edge of the firelight with absolute economy of motion. They do not announce themselves. They do not wait. They move to their positions as if the camp's layout was already known to them. This is the opening round of combat. If the party took a watch, they have one round of warning before the Shadow-Walkers close. If they did not, combat begins with the Shadow-Walkers already in position.

### What the Opposition Wants

**Primary Objective:** Retrieve the bone disc and the Pryzi manifest from Korvann's possession.

**Secondary Objective:** Neutralise any threat to the primary objective — meaning any party member who moves to defend the artefacts or block the Shadow-Walkers' exit.

**Disengagement Logic:** None. The Shadow-Walkers do not break off for a downed ally. They do not negotiate. They do not speak. They complete the objective or die in the attempt. If Korvann is killed, they take the artefacts from his body. If Korvann escapes, they pursue until the objective is secured or both Shadow-Walkers are incapacitated.

### What the Players Can Notice

**DC 10 (Obvious):**
- **"They move with absolute economy. Nothing wasted, nothing performed."** Three figures closing on the camp with no wasted motion. No dramatic approach. No sound. Every step is positioned to achieve a specific tactical goal.
- The camp's layout was known to them before they arrived. They move to pre-planned positions without hesitation or communication.

**DC 12 (Useful):**
- **"They are professionals from somewhere far to the east, dressed for a climate that is not here."** Their clothing is wrong for Halvash's weather — lighter, designed for heat and dryness. The cut and material suggest a distant origin.
- **"Their weapons are a dark reddish-black metal that does not reflect light normally."** The throwing stars they carry are made of a material that seems to absorb light. A player who saw the Shadow-Walker's weapons in Halvash recognises them immediately. A player who has seen the Truthspeaker's pin recognises the same material.

**DC 15 (Deep Suspicion):**
- **"They do not speak. They assess."** No commands. No coordination calls. They move as if they share a single mind. One closes on Korvann. One takes the perimeter. One identifies the caster. All three act in perfect synchronisation without a word.
- **"Their restraint is not mercy. It is discipline."** If a Shadow-Walker has an opening to kill a party member, they take it. But they do not linger. They do not perform. Every strike is efficient and purposeful. They are not here to slaughter — they are here to solve a problem.

**DC 18+ (Operational Detail):**
- **"One carries a bone disc with a symbol nobody on Halvash has seen before."** One Shadow-Walker carries the disc recovered from the Halvash alley. A player who examines a downed Shadow-Walker closely will find it in their possession.
- **"They are connected to a larger operation. They did not come alone."** The second wax tablet (Yngondi script, Maw seal) is on one of the Shadow-Walkers. The seal matches the gap in the Maw's known operations. Korvann, on a successful Investigation DC 15 after the encounter, recognises the seal as the same administrative mark that appeared in the Pryzi manifest's margin notes. The implication: whoever coordinates the Shadow-Walkers also coordinates the artefact network at source.

### Pressure Ladder

**Low:** The party spots movement at the edge of the firelight. Silhouettes. No clear intent yet. One round to react before contact.

**Medium:** The Shadow-Walkers close to melee range. Unit One moves directly toward Korvann. Unit Two takes a position that blocks the camp's exit routes. Unit Three identifies the party's caster and begins to close. The party understands the tactical intent: this is a coordinated assault for a specific objective.

**High:** Combat is joined. The Shadow-Walkers are pressing the attack with lethal intent. A party member is down or bloodied. The bone disc or manifest is at risk of being taken. The party must choose between defending Korvann, engaging the Shadow-Walkers, or attempting to escape with the artefacts.

### Checks and Mechanics

**Perception DC 12 (Spot the Approach):**
- **Success:** The party notices movement at the edge of the firelight before the Shadow-Walkers close. One round of warning. The party can take actions before combat begins (ready weapons, move Korvann, prepare spells).
- **Failure:** The Shadow-Walkers close to melee range before the party reacts. Combat begins with the Shadow-Walkers already in position. The party does not get a surprise round.

**Insight DC 13 (Read Tactical Intent):**
- **Success:** The party recognises that Unit One is targeting Korvann specifically, Unit Two is establishing a perimeter, and Unit Three 
is moving toward the caster. The party understands the Shadow-Walkers' objective and can plan accordingly.
- **Failure:** The party treats this as a general melee rather than a coordinated assault. They may waste actions defending the wrong positions.

**Investigation DC 15 (Examine a Downed Shadow-Walker):**
- **Success:** The party finds the second wax tablet on one of the Shadow-Walkers. The script is Yngondi. The seal matches the administrative mark in the Pryzi manifest's margins. Korvann recognises it as a direct link between the Shadow-Walkers and the artefact network at source.
- **Failure:** The party finds the tablet but cannot immediately identify its significance. On a later Investigation DC 12, they will make the connection.

**Arcana DC 14 (Recognise the Ashvein Material):**
- **Success:** A party member with arcane knowledge recognises that the throwing stars are made of Ashvein — the same material as Xyrrath's phial. The implication: the Shadow-Walkers' weapons are made of the same substance that has been protecting the party from the Smoothing. This is both a mechanical threat and a cosmological tell.
- **Failure:** The party does not immediately recognise the material. After the encounter, on a later Arcana check or conversation with Xyrrath, they will make the connection.

**Stealth DC 14 (Escape the Perimeter):**
- **Success:** A party member slips past Unit Two's position and escapes the camp. They can attempt to flee on foot or horseback, but the Shadow-Walkers will pursue if the objective is still in the camp.
- **Failure:** Unit Two cuts off the escape route. The party member is forced back into the camp or into direct combat with Unit Two.

**Strength (Athletics) DC 13 (Break Free from a Shadow-Walker's Grapple):**
- **Success:** The party member escapes the grapple and can move away.
- **Failure:** The Shadow-Walker maintains the grapple and can attempt to disarm or drag the party member toward the objective.

**Deception DC 16 (Bluff the Shadow-Walkers):**
- **Not Possible.** The Shadow-Walkers do not speak and do not respond to social pressure. They will not negotiate, surrender, or be distracted by deception. They are here to complete their objective or die.

### Player Choices

**Choice 1: Defend Korvann Directly**
The party forms a defensive perimeter around Korvann and fights the Shadow-Walkers in melee. This is the most straightforward approach. The party has superior numbers but the Shadow-Walkers are trained professionals. Success requires coordinated action and resource management. Failure means Korvann is isolated and the artefacts are taken.

**Choice 2: Separate and Scatter**
The party attempts to split up, move Korvann away from the camp, and force the Shadow-Walkers to choose between pursuing multiple targets. This creates chaos but also increases the risk that one party member will be isolated. If Korvann escapes but the party is separated, they must regroup before the Shadow-Walkers catch them on the road.

**Choice 3: Counterattack the Shadow-Walkers Directly**
The party ignores the defensive posture and moves to engage Unit One and Unit Three in direct combat, attempting to kill or incapacitate the Shadow-Walkers before they can reach Korvann. This is aggressive but risky — the party must commit resources to offense rather than defense. Success means the Shadow-Walkers are eliminated. Failure means the party is overextended and Korvann is vulnerable.

**Choice 4: Use Magic or Ranged Attacks to Control the Battlefield**
The party uses spells, ranged attacks, or area effects to disrupt the Shadow-Walkers' positioning and create distance. This can slow their advance but does not stop them. The Shadow-Walkers will adjust their tactics and continue closing. Casters should expect Unit Three to prioritise them.

**Choice 5: Attempt to Flee the Camp Entirely**
The party abandons the camp and attempts to escape on foot or horseback, carrying the artefacts. The Shadow-Walkers will pursue. This becomes a chase scene rather than a stand-and-fight encounter. The party must outpace the Shadow-Walkers or find a defensible position. If they reach a populated area or a fortified location, the Shadow-Walkers will break off (mission compromised).

**Choice 6: Surrender the Artefacts**
The party offers to surrender the bone disc and manifest in exchange for safe passage. The Shadow-Walkers will take the artefacts and leave without further engagement. This saves the party's lives but costs the campaign its central artefact and forces a significant narrative shift. The party will need to pursue the Shadow-Walkers or find another way to recover the artefacts.

### Outcomes

**Clear Success:**
The party defeats or incapacitates all three Shadow-Walkers. The bone disc and manifest remain in the party's possession. The second wax tablet is recovered. The party suffers casualties or significant resource expenditure (spells, hit points, equipment). The cosmological thread is undeniable: the Shadow-Walkers answer to a position, not a person, connected to the artefact network at source.

**Partial Success (Costly Victory):**
The party defeats two Shadow-Walkers but one escapes with minor injuries. The bone disc and manifest are secured, but the Shadow-Walkers now know the party's capabilities and will report this to their handlers. The second wax tablet is recovered. The party suffers significant casualties (a character is unconscious, bloodied, or out of resources). The encounter costs something even in victory.

**Partial Success (Artefact Compromised):**
The party defeats the Shadow-Walkers but one of them manages to grab the bone disc or manifest before being killed. The artefact is damaged, marked, or partially taken. The party recovers it but it is no longer pristine. The second wax tablet is recovered. The campaign thread shifts: the artefact is now known to be in the party's possession and marked for recovery.

**Costly Success (One Party Member Down):**
The party defeats the Shadow-Walkers but a character is killed or permanently incapacitated. The bone disc and manifest are secured. The second wax tablet is recovered. The party must decide whether to continue to Torweg or attempt to revive/recover the fallen character. This is a significant emotional and mechanical cost.

**Failure (Artefacts Taken):**
The Shadow-Walkers defeat the party and recover the bone disc and manifest. One or more party members are killed or incapacitated. The second wax tablet is not recovered (remains with the Shadow-Walkers). The campaign shifts significantly: the artefacts are now in Mathr's hands, and the party must pursue them to Torweg or beyond. This is a fail-forward consequence that escalates the stakes.

**Failure (Artefacts Surrendered):**
The party surrenders the artefacts to save their lives. The Shadow-Walkers take the bone disc and manifest and leave without further engagement. The second wax tablet is not recovered. The party survives but loses the central artefact. They must pursue the Shadow-Walkers or find another way to recover the artefacts. This forces a significant narrative shift and escalates the campaign's urgency.

**Fail-Forward Consequence (Partial Escape):**
The party escapes the camp with the artefacts but leaves behind other supplies, documents, or equipment. The Shadow-Walkers recover these items and report them to their handlers. The party's route, destination, and capabilities are now known to Mathr's network. The pursuit intensifies.

### Combat Fallback

**Three Yngondi Shadow-Walkers — CR 3 each (700 XP each)**

Use the canon stat block from `karsac-authored/yngondi-shadow-walker-cr3` (Chapter 1 appendix). Do not substitute an SRD base.

**Key Mechanical Identity:**
- **Shadow Step (Recharge 5-6):** The Shadow-Walker can use its reaction to move up to its speed in response to being targeted by an attack or spell. This allows them to reposition and avoid damage.
- **Lone Hunter:** The Shadow-Walker has advantage on attack rolls against a target if no other creature is within 5 feet of the target.
- **Unreadable:** The Shadow-Walker cannot be read by social abilities (Insight, Deception, Persuasion). They do not respond to threats, bribes, or appeals.
- **Ashvein Throwing Stars:** The Shadow-Walkers carry throwing stars made of Ashvein. These weapons ignore resistance to piercing damage. A character with resistance to piercing damage will find that resistance does not apply to Ashvein weapons.
- **Wasteland Redirect:** If the Shadow-Walker is hit by an attack, it can use its reaction to move up to half its speed. This allows them to survive being caught.

**Tactical Approach:**
- **Unit One** closes on Korvann immediately. Uses Lone Hunter to gain advantage on attacks. Attempts to disarm or grapple Korvann to secure the artefacts.
- **Unit Two** establishes a perimeter around the camp. Blocks retreat routes. Uses ranged attacks (throwing stars) to slow party members attempting to escape. Does not engage in melee unless forced.
- **Unit Three** identifies the party's caster (highest spell save DC or most spells cast) and closes on them. Uses Lone Hunter to gain advantage. Attempts to kill or incapacitate the caster before they can cast area-effect spells.

**Retreat Logic:**
The Shadow-Walkers do not retreat unless both are incapacitated or the objective is secured. If one Shadow-Walker is killed, the other two continue the assault. If two are killed, the last one attempts to complete the objective or escape with what it can carry. If all three are incapacitated, they do not speak, do not beg for mercy, and do not provide information.

**Self-Kill Logic:**
If a Shadow-Walker is captured and both allies are down, it will attempt to kill itself rather than be interrogated. This is quick and clinical — a blade to the throat or a poison capsule. The DM should describe this as a mechanical consequence, not a dramatic scene. The Shadow-Walker's silence extends to death.

**Ashvein Weapon Interaction:**
If a party member has resistance to piercing damage (from a spell, ability, or item), the Ashvein throwing stars ignore that resistance. This is both a mechanical sting and a cosmological tell: the items the party carries have been protecting them from the Smoothing, but they do not protect against a weapon made of the same material. A character with the Ashvein phial (Xyrrath) will recognise the material immediately on a DC 12 Arcana check.

### State Updates

**After the Encounter:**

- **The bone disc remains with the party** (if they win). It is now confirmed as a target of Mathr's network. Floki's "impossible" assessment is reinforced: this symbol should not exist, and yet it does.

- **The second wax tablet is recovered** (if the party searches a downed Shadow-Walker). It is written in Yngondi script and sealed with the Maw administrative mark. Korvann, on a successful Investigation DC 15, recognises the seal as matching the margin notes in the Pryzi manifest. The implication: the Shadow-Walkers and the artefact network are coordinated at source.

- **Korvann carries the image of the seal.** This becomes a permanent thread: someone is coordinating the artefact network at a level above Mathr. The seal is not Mathr's sigil. It is something else — something older.

- **The party understands they are being hunted.** The Shadow-Walkers tracked them across Halvash and into the open road. They are not safe in transit. The party must decide whether to continue to Torweg or attempt to hide.

- **The Ashvein connection is undeniable.** A party member who saw the Shadow-Walkers' weapons and recognises the material as the same as Xyrrath's phial has found a thread: the items the party carries are made of the same material as the weapons used against them. This is both a protective mechanism and a cosmological tell.

- **Casualties or resource expenditure.** The party has spent spells, hit points, or equipment. They are not at full strength when they reach Torweg. This affects their ability to handle subsequent encounters.

- **If the party surrenders or loses the artefacts,** the campaign shifts significantly. The party must pursue the Shadow-Walkers to Torweg or beyond. The urgency escalates. Mathr's network now has the bone disc and manifest, and the party must find another way to build the case against Mathr.

### Follow-up Hooks

**Hook 1: The Second Wax Tablet**
The party recovers the second wax tablet from a downed Shadow-Walker. It is written in Yngondi script and sealed with the Maw administrative mark. A fluent Yngondi reader (not yet available to the party) can translate it. The seal matches the margin notes in the Pryzi manifest. The implication: someone is coordinating the Shadow-Walkers and the artefact network at source. This thread leads to Torweg and the Maw.

**Hook 2: The Ashvein Connection**
A party member recognises that the Shadow-Walkers' throwing stars are made of Ashvein — the same material as Xyrrath's phial. This is a cosmological tell: the items the party carries have been protecting them from the Smoothing, but they do not protect against a weapon made of the same material. Xyrrath's thread deepens: what is the phial, and why is it made of this material? This leads to investigation of the Ashvein substance and its properties.

**Hook 3: Mathr's Reach**
The party understands that Mathr's network has tracked them across Halvash and into the open road. They are not safe in transit. The party must decide whether to continue to Torweg or attempt to hide. If they continue, they will be pursued. If they hide, they lose time and the artefacts may be moved. This creates urgency and forces a decision about the party's next move.

**Hook 4: The Impossible Symbol**
The bone disc remains with the party (if they win). It is now confirmed as a target of Mathr's network. Floki's "impossible" assessment is reinforced: this symbol should not exist, and yet it does. The party must investigate what the symbol means and why Mathr's network wants it. This leads to deeper investigation of the cosmological threads and the artefact network.

### Story Beat

The party's night camp dissolves into silent violence. There is no warning shout, no battle cry—only the sudden absence of sound itself, as if the darkness has swallowed the ordinary noise of the road. Three figures emerge from the perimeter with absolute economy of motion, their forms resolving from shadow into purpose. They do not introduce themselves. They do not announce their intent. They move as if the camp's layout—the position of the fire, the sleeping rolls, Korvann's location—was already known to them before they arrived.

This is not a robbery. This is not a test of strength. This is a retrieval operation executed by professionals who have already decided the cost of failure.

The first Shadow-Walker moves directly toward Korvann with the precision of someone following a map drawn in memory. The second takes a position that cuts the camp's exit routes—blocking the road, the tree line, the open ground beyond. The third scans the party for the first sign of arcane power and begins to close on whoever cast or carried that threat. All three move in perfect synchronisation without a word spoken between them.

If the party took a watch, they have one round to react before contact. If they did not, the Shadow-Walkers are already in position when the party wakes.

### Pressure

The pressure in this encounter is not the weight of numbers—it is the weight of *specificity*. The Shadow-Walkers do not attack the party. They execute a surgical objective while neutralising anything that stands in their path.

**Opening Pressure (Rounds 1–2):**
The party must immediately recognise that Unit One is targeting Korvann specifically. This is not a general melee. This is a coordinated assault with a single objective. Every round Unit One is not stopped is a round closer to Korvann being isolated or the artefacts being taken. The party's instinct will be to defend Korvann, but Unit Two has already positioned itself to make that defence costly—any party member moving to block Unit One must move through Unit Two's reach or around the perimeter Unit Two has established.

**Tactical Pressure (Rounds 3–5):**
As combat progresses, the party will notice that the Shadow-Walkers do not tire, do not hesitate, and do not respond to pain. A Shadow-Walker that is bloodied continues to fight with the same precision as one that is fresh. A Shadow-Walker that sees an ally fall does not seek revenge or break formation—it adjusts its tactics and continues the objective. This relentlessness creates psychological pressure: the party cannot demoralise them, cannot appeal to them, cannot negotiate with them. They can only fight them or flee from them.

**Resource Pressure (Rounds 6+):**
If the combat extends past the first few rounds, the party's resources—spells, hit points, movement—begin to deplete while the Shadow-Walkers remain focused and coordinated. Unit Three's pressure on the casters will force them to choose between casting offensive spells (which draws Unit Three closer) and casting defensive spells (which wastes turns). Unit One's relentless advance on Korvann will force a choice: commit resources to defend Korvann, or allow the Shadow-Walkers to close and risk the artefacts.

**The Silent Pressure:**
Underneath all of this is the pressure of silence. The Shadow-Walkers do not speak. They do not shout warnings or coordinate aloud. They move as if they share a single mind. This silence is unnerving—it removes the party's ability to read intent through dialogue, to negotiate through social pressure, or to intimidate through words. The party must rely entirely on action.

### Player Choice

The encounter presents six distinct choices, each with different mechanical and narrative consequences:

**Choice 1: Defend Korvann Directly**
The party forms a defensive perimeter around Korvann and meets the Shadow-Walkers in melee. This is the most straightforward approach but also the most resource-intensive. The party has superior numbers but the Shadow-Walkers are trained professionals operating with perfect coordination. Success requires the party to focus fire on Unit One while managing Unit Two's perimeter pressure and Unit Three's threat to the casters. Failure means Korvann is isolated and the artefacts are taken. This choice tests the party's ability to coordinate under pressure.

**Choice 2: Separate and Scatter**
The party attempts to split up, move Korvann away from the camp along a different route than the rest of the party, and force the Shadow-Walkers to choose between pursuing multiple targets. This creates tactical confusion but also increases the risk that one party member will be isolated. If Korvann escapes but the party is separated, they must regroup before the Shadow-Walkers catch them on the road. This choice trades immediate safety for long-term vulnerability.

**Choice 3: Counterattack the Shadow-Walkers Directly**
The party ignores the defensive posture and moves to engage Unit One and Unit Three in direct combat, attempting to kill or incapacitate the Shadow-Walkers before they can reach Korvann. This is aggressive and resource-intensive but removes the Shadow-Walkers' ability to press their objective if they are dead. Success means the Shadow-Walkers are eliminated quickly. Failure means the party is overextended and Korvann is vulnerable. This choice tests the party's damage output and offensive capability.

**Choice 4: Use Magic or Ranged Attacks to Control the Battlefield**
The party uses spells, ranged attacks, or area effects to disrupt the Shadow-Walkers' positioning and create distance. This can slow their advance and create zones of control that are difficult for the Shadow-Walkers to cross. However, it does not stop them. The Shadow-Walkers will adjust their tactics and continue closing. Casters should expect Unit Three to prioritise them immediately. This choice creates a tactical puzzle: how to use ranged control without drawing lethal attention.

**Choice 5: Attempt to Flee the Camp Entirely**
The party abandons the camp and attempts to escape on foot or horseback, carrying the artefacts. The Shadow-Walkers will pursue. This becomes a chase scene rather than a stand-and-fight encounter. The party must outpace the Shadow-Walkers, use terrain or obstacles to slow them, or reach a populated area or fortified location where the Shadow-Walkers will break off (mission compromised by witnesses or fortifications). This choice removes the immediate threat but creates a new one: sustained pursuit on unfamiliar roads at night.

**Choice 6: Surrender the Artefacts**
The party offers to surrender the bone disc and manifest in exchange for safe passage. The Shadow-Walkers will take the artefacts and leave without further engagement. No violence beyond what has already occurred. This saves the party's lives but costs the campaign its central artefact and forces a significant narrative shift. The party will need to pursue the Shadow-Walkers to Torweg or find another way to build the case against Mathr. This choice is mechanically safe but narratively catastrophic.

### Complication

**The Ashvein Sting:**
As the Shadow-Walkers close, their throwing stars will begin to connect with party members who have resistance to piercing damage. The resistance fails. The party will realise that the items they carry—Xyrrath's phial, any protective enchantments—have been shielding them from something, but they do not shield against a weapon made of the same material. This is both a mechanical threat and a cosmological alarm bell. A character with knowledge of Ashvein or who has examined Xyrrath's phial closely will make the connection immediately: the Shadow-Walkers are armed with the same substance that has been protecting the party from the Smoothing.

**Unit One's Grapple:**
Unit One does not simply attack Korvann—it attempts to grapple and disarm. If Unit One successfully grapples Korvann, it will attempt to drag him away from the party or pin him long enough to take the bone disc and manifest by force. A grappled Korvann cannot cast spells or move away. A party member who breaks the grapple will free Korvann but must commit an action to do so. This creates a choice: spend an action freeing Korvann, or spend that action attacking the other Shadow-Walkers.

**Unit Three's Mage-Hunt:**
Unit Three will identify the party's primary caster (highest spell save DC or most spells cast in the first round) and close on them with lethal intent. If the caster is caught alone or at the edge of the party's formation, Unit Three will attempt to kill them quickly. This forces the caster to choose between casting spells (which draws Unit Three closer) and moving away (which wastes turns). If the caster is protected by melee combatants, Unit Three will use its Shadow Step ability to reposition and find an opening.

**The Second Wax Tablet:**
One of the Shadow-Walkers carries the second wax tablet—Yngondi script, sealed with the Maw administrative mark. The party does not know this until they search a downed Shadow-Walker. If the Shadow-Walkers escape with the tablet, the party loses a crucial piece of evidence. If the party recovers the tablet, Korvann will recognise the seal as matching the margin notes in the Pryzi manifest—a direct link between the Shadow-Walkers and the artefact network at source. This complication transforms the encounter from a simple assault into evidence of a larger conspiracy.

**The Perimeter Hold:**
Unit Two does not engage in direct combat unless forced. Instead, it holds the perimeter and cuts off escape routes. A party member attempting to flee the camp must move through Unit Two's reach or around the camp's edges. Unit Two uses ranged attacks (throwing stars) to slow and damage fleeing party members. If the party attempts to escape with Korvann, Unit Two will pursue. This complication forces the party to choose between standing and fighting or committing to a chase.

**Silence as a Weapon:**
The Shadow-Walkers do not speak, do not respond to threats, do not negotiate. A party member attempting to intimidate, deceive, or persuade a Shadow-Walker will find that the Shadow-Walker ignores them entirely. This silence is psychologically disorienting—it removes the party's ability to read the enemy's intent or to appeal to mercy. The party cannot negotiate their way out of this encounter. They can only fight or flee.

### Consequence

**If the Party Wins (Clear Victory):**
The party defeats all three Shadow-Walkers. The bone disc and manifest remain in their possession. A thorough search of the downed Shadow-Walkers yields the second wax tablet—Yngondi script, sealed with the Maw administrative mark. Korvann, examining the seal, recognises it as matching the margin notes in the Pryzi manifest. This is the moment when Korvann's suspicion becomes certainty: someone is coordinating the Shadow-Walkers and the artefact network at source. The seal is not Mathr's sigil. It is something else—something older, something higher in the chain of command.

The party has won, but at a cost. They have spent spells, hit points, and possibly equipment. They are not at full strength when they reach Torweg. They understand that they are being hunted and that their pursuers are coordinated, professional, and relentless. The road ahead is no longer safe.

**If the Party Wins (Costly Victory):**
The party defeats two Shadow-Walkers but one escapes with minor injuries. The bone disc and manifest are secured, but the Shadow-Walkers now know the party's capabilities and will report this to their handlers. The second wax tablet is recovered. The party suffers significant casualties—a character is unconscious, bloodied, or out of resources. The victory is real but the cost is high. The party must decide whether to pursue the escaping Shadow-Walker or rest and heal.

**If the Party Loses the Artefacts:**
The Shadow-Walkers defeat the party and recover the bone disc and manifest. One or more party members are killed or incapacitated. The second wax tablet is not recovered—it remains with the Shadow-Walkers. The campaign shifts significantly. The artefacts are now in Mathr's hands, and the party must pursue the Shadow-Walkers to Torweg or beyond. The urgency escalates. The party has failed to protect the central artefact, and the consequences ripple forward.

**If the Party Surrenders:**
The party surrenders the artefacts to save their lives. The Shadow-Walkers take the bone disc and manifest and leave without further engagement. The second wax tablet is not recovered. The party survives but loses the central artefact. They must pursue the Shadow-Walkers or find another way to build the case against Mathr. This forces a significant narrative shift and escalates the campaign's urgency. The party has chosen survival over mission success, and they will live with that choice.

**If the Party Flees:**
The party abandons the camp and escapes with the artefacts but leaves behind other supplies, documents, or equipment. The Shadow-Walkers recover these items and report them to their handlers. The party's route, destination, and capabilities are now known to Mathr's network. The pursuit intensifies. The party reaches Torweg ahead of the Shadow-Walkers but only barely, and they will be exhausted when they arrive.

### Fail-Forward Path

This encounter is designed to cost something even in victory. There is no "walking away unscathed" outcome. The fail-forward path ensures that the party's choices matter and that the encounter's consequences drive the campaign forward.

**If the Party Defeats the Shadow-Walkers but Suffers Casualties:**
A party member is killed or permanently incapacitated. The party must decide whether to continue to Torweg to complete their mission or attempt to revive/recover the fallen character. This is a significant emotional and mechanical cost that will shape how the party approaches subsequent encounters. The death or incapacity becomes a thread—the party will want to know who sent the Shadow-Walkers and why. That answer will come in Torweg.

**If the Party Defeats the Shadow-Walkers but Loses Resources:**
The party has spent most of their spells, healing, and equipment. They are at half strength when they reach Torweg. This means they will be vulnerable to the encounters that follow. They will need to rest, resupply, and prepare. This creates a ticking clock: the Shadow-Walkers have reported back, and Mathr's network knows the party is coming. The party must reach Torweg and accomplish their mission before Mathr has time to move the artefacts or prepare a stronger defense.

**If the Party Loses the Artefacts but Survives:**
The party must pursue the Shadow-Walkers to Torweg. This escalates the urgency of the campaign. The party no longer has the luxury of gathering information slowly—they must move quickly and take risks. They will arrive in Torweg not as investigators but as pursuers, and this will change how they interact with the city and its factions. The party will be desperate and dangerous.

**If the Party Recovers the Second Wax Tablet:**
The tablet is the key to understanding the conspiracy. It is written in Yngondi script and sealed with the Maw administrative mark. The party does not have a fluent Yngondi reader yet, but they know someone who might: a scholar in Torweg, or a contact in the Maw itself. The tablet becomes a thread that pulls the party deeper into the artefact network. It is evidence of a larger conspiracy, and the party will want answers.

**If the Party Recognises the Ashvein Connection:**
A party member connects the Shadow-Walkers' throwing stars to Xyrrath's phial. The items the party carries are made of the same material as the weapons used against them. This is a cosmological tell: the phial is not just a protective item—it is made of a substance that has power in this world, power that matters to the people who are hunting the party. Xyrrath's thread deepens. The party will want to know what the phial is, where it came from, and why it is made of Ashvein. This investigation will lead them deeper into the cosmological threads and the artefact network.

**The Road to Torweg:**
No matter the outcome of this encounter, the party is changed. They are no longer safe in transit. They understand that Mathr's network has reach, that it operates with precision and coordination, and that it will pursue them relentlessly. The party will reach Torweg exhausted, wounded, or desperate. They will arrive knowing that someone is waiting for them—either the Shadow-Walkers who escaped, or Mathr himself, or someone even higher in the chain of command. The encounter ends, but the thread it creates continues forward.
