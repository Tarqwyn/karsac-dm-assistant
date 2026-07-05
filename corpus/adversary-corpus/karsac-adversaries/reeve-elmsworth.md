---
id: adversary/reeve-elmsworth
proposal_type: adversary
title: Reeve Elmsworth
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-30T09:38:59.492Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-30T09:17:16.030Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  you are creating an advesary Reeve Elmsworth: Reeve (noble). Wants to detain
  the party until their identities are verified against the sealed letter. Knows
  the contents describe the party, but not *why* they are wanted. Must not know
  about the Pryzi key or manifest.


  HE MUST BE CR 2
   he operates in this scene

  Encounter Detail


  Trigger: Negotiation fails or party push through without compliance.


  Location: Road outside the settlement. Open ground, witnesses from the
  settlement visible at distance.


  Adversaries: 1x reeve (noble or veteran), 2x locals (guards). See Phase 2
  adversary block S3-09.


  Tactics: Reeve talks until the party make a move. Locals flank. No
  coordination beyond that — these are not fighters by profession.


  Objective: Detain. Not harm.


  Disengagement: If reeve drops, locals defer immediately. No pursuit.


  Political consequence: Witnesses. Assaulting a reeve is noted in Valweg. The
  council functionary in S3-10 already knows about this incident when the party
  arrive — it surfaces in his processing of their arrival, neutrally, as
  something already on record. The party arrive with a mark.


  Carry: The sealed letter. Recoverable. Contents: accurate description of the
  party. Sender absent.


  Exit State: Party through. If combat occurred, political complication already
  in play before they reach Valweg's gate.
route_profile: adversary-design
validation:
  status: fail
  issues:
    - >-
      WARN: Doctrine not mechanically supported under pressure: adversary claims
      to escape/misdirect when exposed but lacks reliable mechanics against a
      combat-optimised party. Only found: escape route in prepared urban
      location.
    - >-
      Faction profile language mismatch: "one local trade language (usually
      Valwegian)" is not in the canonical language registry or Mathr whitelist.
    - >-
      FAIL: NPC registry mismatch: "pcs/rowan" is not present in the NPC
      registry.
    - >-
      WARN: Cosmological claim: proposal introduces a causal or directional
      relationship involving a force and should be DM-reviewed.
    - >-
      WARN: Language not in whitelist: "one local trade language (usually
      Valwegian)" is not in the canonical language set.
repair_log:
  pruned_sections:
    - field: corpus_frontmatter
      reason: metadata_replaced
      policy: proposal-type-contract#adversary
  auto_repairs: []
  false_positives_suppressed: []
related:
  chapters: []
  sessions: []
  factions:
    - factions/house-mathr
  places:
    - places/torweg/south-dock
    - places/torweg/council-archives
    - places/pryzi-mountain-vault
    - places/torweg/pell-duvashs-trading-house
  npcs:
    - npcs/erik-mathr
    - npcs/the-sea-hag
    - npcs/threshold-bound-echo
    - npcs/kohlmar
  items:
    - items/the-pryzi-key
    - items/mathr-token
    - items/ravenwake
    - items/aldric-letter
    - items/brynjas-ledger
    - items/folded-name-mathr
  scenes: []
  adversaries: []
  threads: []
  events:
    - events/south-dock-confrontation
    - events/halvash-alley-fight
promote_target: corpus/adversary-corpus/karsac-adversaries
summary: Reeve Elmsworth
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-30T09:49:06.712Z'
  verdict: warn
  summary: >-
    Reeve Elmsworth is a well-constructed, lore-consistent social adversary with
    no contradictions against canon entities. Three issues need resolution: the
    two language whitelist validation warnings require correction, and one
    cosmological claim needs DM-level clarification. No structural or lore
    failures.
  recommendations:
    - id: R1
      severity: error
      description: >-
        The Languages field contains 'one local trade language (regional
        dialect, DM's discretion)' — the parenthetical is being parsed as two
        separate non-whitelisted languages. The Languages field must only list
        canonical language names. The DM guidance about regional dialect belongs
        in a note, not inline in the stat block field.
      type: text_patch
      find: >-
        **Languages** Common, one local trade language (regional dialect, DM's
        discretion)
      replace: >-
        **Languages** Common *(+ one regional trade language at DM's discretion;
        see DM-Only Notes)*
      applied: true
    - id: R2
      severity: warning
      description: >-
        The cosmological claim flagged by validation: the proposal states 'The
        originating will is Vishara's, operating through Mathr's structure.'
        This is a directional causal claim linking Vishara to the specific act
        of positioning Elmsworth on this road. Canon establishes Vishara as
        Mathr's animating will generally, but no canon source specifies that
        Vishara personally directs individual road-checkpoint operations. The DM
        should decide whether to frame this as 'Vishara's general intent
        expressed through Mathr's network' (consistent with canon) rather than a
        direct Vishara command. The current phrasing is usable but may overclaim
        specificity.
      type: note
      applied: true
    - id: R3
      severity: suggestion
      description: >-
        The 'Defer to Superior' Reaction is triggered when Elmsworth is reduced
        to 0 HP — but the standard rules effect at 0 HP (unconscious/dying)
        would already take him out of action. The reaction as written implies he
        acts at 0 HP (dropping weapon, stepping back, speaking). Either the
        trigger should be 'reduced to half HP or below' to fire before
        incapacitation, or the 0 HP trigger should be reframed as a narrative
        resolution note rather than a mechanical reaction. As written it could
        cause rules confusion at the table.
      type: text_patch
      find: >-
        If Elmsworth is reduced to 0 hit points or if a creature successfully
        exposes him as operating under false authority
      replace: >-
        If Elmsworth is reduced to half his hit points (13 HP) or fewer, or if a
        creature successfully exposes him as operating under false authority
      applied: true
    - id: R4
      severity: suggestion
      description: >-
        The 'Call for Witnesses' bonus action references 'Phase 2 adversary
        block S3-09' for the locals, but no such cross-reference is defined
        anywhere in this proposal or the provided canon entities. If S3-09 is a
        companion adversary block that exists elsewhere in the corpus, this is
        fine — but if it has not yet been written, the DM has a dangling
        reference with no stat block to use. A fallback note (e.g., 'use Guard
        stat block, MM p.347, if S3-09 is unavailable') would make this
        immediately usable at the table.
      type: note
      applied: true
    - id: R5
      severity: suggestion
      description: >-
        The Arcana (DC 14) check to identify the Mathr sigil is player-facing,
        but canon establishes that knowledge of the Mathr sigil is restricted
        information — the sigil's significance (its connection to Jarl Mathr and
        his constructed lineage) is only discoverable in the Törweg council
        archives. A character with no prior exposure to the archives or the
        south dock tokens would have no basis for Arcana identifying it as 'the
        Mathr sigil.' Consider reframing the Arcana check as recognising the
        seal as non-standard or unfamiliar noble heraldry (raising suspicion),
        with full identification of the Mathr sigil requiring prior
        archive/token exposure.
      type: text_patch
      find: >-
        **Arcana (DC 14):** The seal on the letter is not a standard noble house
        sigil — it is the Mathr sigil (a player-safe clue). A character with
        knowledge of Mathr heraldry recognizes it.
      replace: >-
        **Arcana (DC 14):** The seal on the letter is not a standard noble house
        sigil. A character who succeeds recognises it as unfamiliar — not from
        any documented Lösweg lineage. A character who has previously
        encountered the Mathr token (south dock, Session 2) or the council
        archive records (Thread D) may identify it as the Mathr sigil
        specifically.
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-30T10:03:17.828Z'
name: Reeve Elmsworth
type: adversary
promoted_from: corpus/proposals/adversaries/reeve-elmsworth.proposed.md
promoted_at: '2026-06-30T10:03:22.483Z'
---

# Adversary: Reeve Elmsworth

## Design Intent

Reeve Elmsworth is a social-led detention officer operating under false authority (a sealed letter he cannot fully interpret). His role is to delay the party through procedural obstruction and the threat of formal detention, not to fight. He is CR 2, designed to be overcome socially or bypassed through clever play rather than combat. If combat erupts, he is vulnerable and will defer immediately — his authority is his only real weapon. The encounter is about political consequence (witnesses, a mark on the party's record in Valweg) rather than lethal threat.

## Mechanical Base

**Base:** monsters/srd-2014/veteran — Veteran  
**Reason:** The Veteran's AC 17 and 58 HP make it too durable and combat-capable for a social-led detention officer. A Reeve should be physically modest — his authority is his strength, not his sword arm. I am using the Veteran as a scaffold only, reducing AC, HP, and attack capability to match a CR 2 official who relies on procedural pressure and the presence of local guards (not his own martial skill). The Veteran's Athletics and Perception proficiencies are retained (useful for a local authority figure), but Multiattack and heavy weapons are removed.

## Adaptation Summary

- Kept from base: Shortsword
- Changed from base: Finalised around the repaired stat block, faction doctrine, and settlement-cover behaviour.
- Added: Authority of Office, Local Knowledge, Demand Compliance, Call for Witnesses
- Removed: Draft-only or unsupported claims not present in the final stat block.
- Mechanical risk: Normalized after final deterministic repair.

## Stat Block

**Reeve Elmsworth**  
*Medium humanoid (any race), lawful neutral*

**Armour Class** 14 (leather coat, official insignia)  
**Hit Points** 27 (5d8 + 5)  
**Speed** 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 14 (+2) | 13 (+1) | 12 (+1) | 12 (+1) | 13 (+1) | 15 (+2) |

**Saving Throws** —  
**Skills** Athletics +4, Insight +3, Perception +3, Persuasion +4  
**Senses** passive Perception 13  
**Languages** Common *(+ one regional trade language at DM's discretion; see DM-Only Notes)*  
**Challenge** 2 (450 XP) · Proficiency Bonus +2

### Traits

**Authority of Office.** Elmsworth carries a sealed letter bearing an official seal and a description of the party. When he produces the letter and invokes his authority to detain, a creature must succeed on a DC 13 Wisdom (Insight) check to recognize that the authority is procedurally correct but the sender is absent or unclear. On a failure, the creature has disadvantage on its next Deception or Persuasion check against Elmsworth in this scene, as it is uncertain whether compliance is legally required.

**Local Knowledge.** Elmsworth knows the names and faces of most people in the settlement and surrounding roads. He can identify locals by sight and has advantage on Insight checks to assess whether a stranger is lying about their origin or business.

### Actions

**Shortsword.** *Melee Weapon Attack:* +4 to hit, reach 5 ft., one target. *Hit:* 5 (1d6 + 2) piercing damage. Elmsworth uses this only if physically threatened and has no escape route.

**Demand Compliance.** *Melee or Ranged, Social Action.* Elmsworth makes a Charisma (Persuasion) check contested by the target's Wisdom (Insight). If Elmsworth wins, the target must succeed on a DC 13 Wisdom saving throw or treat Elmsworth's authority as legitimate for the next 10 minutes, during which the target has disadvantage on Deception checks to evade his questions. If the target fails both the contest and the save, it must answer one direct question about its identity, business, or destination before it can attempt to leave. On a success (either check), the target recognizes the authority as questionable and may act freely.

### Bonus Actions

**Call for Witnesses.** *Bonus Action.* Elmsworth signals to the local guards or settlement witnesses within sight (typically 60–100 ft. away). On his next turn, 1d2 locals (see Phase 2 adversary block S3-09) move 30 ft. closer to the party. This action can be used once per scene.

### Reactions

**Defer to Superior.** If Elmsworth is reduced to half his hit points (13 HP) or fewer, or if a creature successfully exposes him as operating under false authority (e.g., by identifying the seal as forged or the letter as unsigned), Elmsworth immediately surrenders, drops his weapon, and steps back. He will not fight further and will not pursue the party. If the locals are still present, they also stand down immediately.

## Tactics

**Opening move:** Elmsworth produces the sealed letter, reads the description aloud, and invokes his authority to detain the party for verification. He speaks with formal courtesy and procedural language ("I am obliged to verify your identities against this sealed correspondence"). He does not draw his weapon unless the party physically resists or threatens him.

**Target priority:** Elmsworth focuses on the party member who speaks first or appears to be the leader. He directs questions at them, using Insight to detect lies.

**Preferred range:** Conversation distance (10–15 ft.). He does not close to melee unless physically attacked.

**Terrain use:** He positions himself between the party and the settlement, keeping witnesses in sight. If the party attempts to move past him, he steps aside rather than blocking physically — his authority is his barrier, not his body.

**Escape behaviour:** If the party moves to leave despite his authority, Elmsworth calls for witnesses (Bonus Action) and follows at a distance, continuing to invoke his authority verbally. If combat erupts, he uses his Reaction to defer immediately and retreats toward the settlement.

**Morale:** Elmsworth is confident in his authority while it holds. Once it is breached (exposed as false, unsigned, or forged), his morale collapses. He will not fight.

**Response when exposed:** If a player identifies the seal as the Mathr sigil (a player-safe clue), Elmsworth does not confirm or deny. He says only, "The letter is sealed and official. That is all you need to know." If pressed further, he defers and retreats.

## Doctrine Under Pressure

**Round 1 (if attacked or physically threatened):** Elmsworth does not counterattack. He uses his Reaction to invoke Defer to Superior immediately: he drops his weapon, steps back 10 feet toward the settlement, and calls out in a loud voice, "I am an officer of the road. This assault is witnessed. You will answer for this in Valweg." His tone is formal and cold—he is documenting the incident for the record, not fighting for his life.

**If pinned or cornered:** Elmsworth will not fight. He will surrender the sealed letter if demanded, state his name and office, and refuse to resist further. He prioritizes preserving his life and his ability to report the incident over preserving the letter or his dignity.

**If the party moves past him without compliance:** Elmsworth does not physically block. Instead, he calls for Witnesses as a bonus action and follows at a distance (30–40 feet), continuing to invoke his authority verbally: "You are obliged to submit to verification. Refusing a reeve's lawful order is noted. The council will hear of this." He does not engage in combat; he is documenting and delaying, hoping the party will lose nerve or that reinforcements will arrive.

**If his authority is exposed as false:** Once a player successfully identifies the Mathr sigil, proves the letter is unsigned, or demonstrates through Insight that Elmsworth does not actually know why the party is wanted, his confidence evaporates. If pressed about the seal or the sender, he becomes evasive: "The letter is sealed and official. That is all I know." If pressed further, he says nothing and steps back. His morale is broken; if combat has not already begun, it will not begin now. If combat is already underway, this does not change his behaviour—he was already retreating.

**What he will not do under any circumstance:** Elmsworth will not pursue the party beyond sight of the settlement or the local guards. He will not initiate combat. He will not lie about the letter's authenticity (though he may be vague about its sender). He will not harm anyone unless directly attacked and has no escape route—and even then, he will attempt to flee rather than fight. He will not admit knowledge he does not possess or confess that Mathr sent the letter (he does not think of it that way). He will not fight a party that has clearly broken his authority and demonstrated it to witnesses.

## Social / Investigation Use

**Deception pattern:** Elmsworth believes the letter is legitimate and that the party is wanted for a reason he does not understand. He does not lie about the letter itself, but he is vague about its sender ("sealed correspondence" rather than "a named official"). If pressed about why the party is wanted, he says, "That is not my concern. I am obliged to detain and verify. The reasons are above my station."

**What he asks:**
- "State your names and business."
- "Where are you bound?"
- "What are you carrying?"
- "Who sent you?"
- "How long have you been on the road?"

**What he notices:**
- Inconsistencies in the party's story (Insight check, +3).
- If a party member matches the letter's description poorly (e.g., the letter says "dark-haired" but the party member is blonde), Elmsworth will note the discrepancy but may assume the letter is inaccurate rather than false.
- If the party carries cargo, he asks to inspect it (he has authority to do so, but will not confiscate unless he suspects contraband).

**What checks expose him:**
- **Arcana (DC 14):** The seal on the letter is not a standard noble house sigil. A character who succeeds recognises it as unfamiliar — not from any documented Lösweg lineage. A character who has previously encountered the Mathr token (south dock, Session 2) or the council archive records (Thread D) may identify it as the Mathr sigil specifically.
- **Investigation (DC 13):** The letter is unsigned. It bears a seal but no signature from a named official. Elmsworth will not deny this; he will say, "Sealed correspondence does not require a signature."
- **Insight (DC 12):** Elmsworth is uncertain about the letter's contents. He is reading from a description, not from personal knowledge. A character who succeeds on an Insight check realizes he does not know why the party is wanted.
- **Deception (DC 14):** If a party member claims to be someone other than their actual name, Elmsworth will attempt to catch the lie (Insight +3). If he succeeds, he will say, "That does not match the letter. I must detain you for further verification."

**What they reveal accidentally:**
- "The letter came through official channels. I received it three days ago." (Suggests the letter was sent in advance, implying foreknowledge of the party's arrival.)
- "I do not know who sent it. It arrived sealed." (Suggests Elmsworth is a middleman, not the originator.)
- If pressed about the Mathr sigil: "I know the seal. It is... official." (Hesitation suggests discomfort; Elmsworth knows the seal but does not want to name it.)

**Karsac props used:**
- Sealed letter (waxed, bearing the Mathr sigil).
- Copied description of the party (read aloud, not shown).
- Authority papers (standard reeve credentials, legitimate).

## Player-Safe Description

*A middle-aged man in a leather coat stands on the road ahead, flanked by two locals in simple gear—one with a cudgel, one with a spear. The man has a watchful, officious bearing and carries a folded letter sealed with wax. As you approach, he steps forward with formal courtesy and raises the letter, his voice clear and measured.*

*"I am Reeve Elmsworth, officer of the road for this settlement. I have received a sealed letter describing a party matching your appearance. I am obliged to verify your identities before you proceed. This will take only a few moments, and I trust you will cooperate. What are your names and business?"*

*The locals behind him remain still, watching. The settlement visible in the distance has stopped what it was doing; several people are now looking in your direction.*

## DM-Only Notes

**Hidden agenda:** Elmsworth is an unwitting instrument of Mathr's network — a legitimate local official who has been handed a task through channels he has no reason to question. The sealed letter and his authority come from Mathr's network. He believes he is acting as a legitimate road officer—and by the standards of his settlement, he *is* a legitimate road officer. But his positioning on this road at this moment, with this letter, is no accident. Someone within Mathr's network arranged for this letter to reach Elmsworth — through channels he trusts (perhaps a settlement council member, or someone presenting themselves as a royal courier). The effect is that he has been positioned here to delay the party and extract information, though neither he nor the DM need to identify a specific Mathr commander behind the action. The letter is the instrument; the network is the mechanism; the originating will is Vishara's, operating through Mathr's structure.

**Faction connection:** Mathr (implicit). The sealed letter bears the Mathr sigil. Elmsworth is not a sworn Mathr agent; he is a local official who has been given a sealed letter by someone he trusts (perhaps a settlement council member, or perhaps someone who presented themselves as a royal courier) and told it is official business. He has no idea that Mathr is orchestrating the delay. From his perspective, this is routine road work.

**What he genuinely knows:**
- The party's physical descriptions, as written in the sealed letter.
- That the party is "wanted for verification," as stated in the letter.
- The names and faces of most people in the settlement and surrounding roads.
- Basic road procedures and his authority to detain travelers for verification.
- That the sealed letter arrived three days ago through "official channels" (he does not know the sender).

**What he must NOT know (and cannot know):**
- The Pryzi key or the manifest.
- Vishara or the Maw.
- Why the party is actually wanted (the letter does not say; it only describes them).
- That Mathr is behind the letter (he believes it is routine official business).
- The party's true destination or business (he is trying to extract this information).
- That the letter is a delaying tactic, not a legitimate detention order.
- The identities or operations of Mathr agents elsewhere in the campaign.

**Limitations that shape his behaviour:**
- Elmsworth is not a fighter. He has no combat training beyond basic self-defence. His AC and HP reflect this—he is a bureaucrat, not a swordsman.
- He has no authority to hold the party by force. His only real weapon is procedural pressure and the presence of witnesses.
- If the party simply walks past him, he cannot stop them physically. He can only call for witnesses and report the incident.
- His authority collapses if the letter is exposed as false, unsigned, or bearing a questionable seal (the Mathr sigil).
- He is not a true believer in the letter's legitimacy; he is a local official who has been handed a task. Once that task becomes impossible or the authority becomes obviously false, he has no reason to fight.

**Political consequence and aftermath:** Witnesses see the party interact with Elmsworth. If combat occurs, the incident is noted in the settlement's records and reported to Valweg. When the party arrives at Valweg's gate (S3-10), the council functionary already knows about the road incident. He will reference it neutrally as "a matter of record" during his processing of the party's arrival. This does not prevent the party from entering Valweg, but it marks them as people who have had a road complication. The incident becomes part of their public record in the town.

**If the party recovers the sealed letter:** The letter contains accurate physical descriptions of the party members and the statement "Wanted for verification. Sealed by order." It bears the Mathr sigil but no signature from a named official. A player with Arcana (DC 14) or knowledge of Mathr heraldry will recognize the seal. A player with Investigation (DC 13) will note that the letter is unsigned. Neither discovery prevents the party from proceeding, but both raise questions about the letter's legitimacy.

**Reporting back:** If Elmsworth survives and the party leaves, he will report the incident to the settlement council or directly to his Mathr contact (depending on the campaign's Mathr network structure). His report will include:
- The party's physical descriptions (confirmed or denied against the letter).
- Their stated destination and business (whether they lied or not).
- Any cargo or items they were carrying.
- Whether they were cooperative, evasive, or hostile.
- Whether they exposed the letter as unsigned or identified the Mathr sigil.
- Whether combat occurred and who initiated it.

This information will be passed up Mathr's chain of command and may influence how the party is treated at other checkpoints or in Valweg itself.

**If the party captures or kill Elmsworth:** If the party kills Elmsworth, the incident becomes a serious matter in Valweg—assault on a reeve, possibly murder of a local official. The council functionary (S3-10) will reference this as a significant complication, and the party may face legal consequences or social resistance in Valweg. If the party captures Elmsworth, he will not break under interrogation—he genuinely does not know who sent the letter or why. He will admit that he was told to verify the party's identities and report their destination. He will not confess to Mathr involvement, because he does not consciously understand it as such.

## Scaling Options

**Weaker version:**
- Reduce AC to 12 (no armour, just clothes).
- Reduce HP to 16 (3d8 + 3).
- Remove "Authority of Office" trait; replace with a simple procedural check (DC 11 Insight to recognize the letter is unsigned).
- Use for a junior road warden or settlement constable with less confidence.

**Stronger version:**
- Increase AC to 15 (studded leather).
- Increase HP to 38 (7d8 + 7).
- Add a second Bonus Action: "Summon Guard Detail. Elmsworth calls for 1d3 additional locals (guards) to move 30 ft. closer. This action can be used once per scene."
- Add a trait: "Commanding Presence. Elmsworth has advantage on Persuasion checks when backed by visible guards."
- Use for a senior reeve or a captain with broader authority and visible institutional backing.

**Non-combat version:**
- Remove Shortsword action entirely.
- Reduce AC to 13 and HP to 18 (3d8 + 3).
- Keep "Authority of Office" and "Demand Compliance" as the only tools.
- Use for a pure social encounter where combat is not an option (e.g., a settlement where violence is heavily discouraged).

**Boss version (not recommended for this encounter):**
- This adversary is not designed as a boss. If you need a boss-level detention officer, use a different base (e.g., Noble with additional traits and allies). Elmsworth's power comes from authority and procedure, not from combat escalation.

## Doctrine

Reeve Elmsworth operates from a position of procedural authority, not martial strength. His doctrine is simple: the sealed letter grants him the right to detain and verify. He believes this authority is legitimate, and he deploys it with formal courtesy and bureaucratic language to create compliance before resistance can crystallize.

**Core principle:** Authority first, force never. Elmsworth's power lies in the appearance of official legitimacy and the presence of witnesses. He does not seek confrontation; he seeks answers. He will invoke procedure, invoke his office, invoke the letter, and invoke the settlement behind him—in that order—before he ever considers drawing a weapon.

**What he protects:** The integrity of the verification process. Elmsworth has been given a task—match the party to the letter's description—and he will complete it. He does not protect the letter itself; if pressed, he will surrender it. He protects the *authority* to ask questions and the *time* to ask them. Delay is his tool.

**When he retreats:** The moment his authority is breached. If the letter is exposed as unsigned, forged, or bearing a questionable seal; if a player identifies the Mathr sigil and presses him on it; if the party physically overpowers him or moves to leave despite his orders—Elmsworth's morale collapses. He is not a true believer in the letter's legitimacy; he is a local official who has been handed a task. Once that task becomes impossible or the authority becomes obviously false, he has no reason to fight. He will defer, retreat, and report the incident to his settlement superiors (or his Mathr handler, though he does not think of it that way).

**What he refuses to do:** Elmsworth will not lie about the letter itself or deny that it is unsigned. He will not pursue the party beyond sight of the settlement. He will not harm anyone unprovoked. He will not admit to knowing why the party is wanted, because he genuinely does not know. He will not confirm or deny the Mathr sigil, though his hesitation will betray his discomfort. He will not fight a party that has clearly exposed his authority as questionable.

**Mechanics that express this:** His Demand Compliance action reflects his reliance on procedural pressure and Charisma rather than combat. His Authority of Office trait embodies the letter as a tool of social obstruction. His Defer to Superior reaction ensures he cannot be forced into a prolonged fight. His Call for Witnesses bonus action shows that his real strength is the *presence* of authority figures, not his own martial capability. His low HP (27) and modest AC (14) reflect that he is a bureaucrat in a leather coat, not a swordsman.

## Behavioural Stages

**Stage 1 – Formal Approach (Rounds 1–2, before any hostile action):**
Elmsworth is confident and courteous. He produces the sealed letter, reads the party's descriptions aloud, and invokes his authority to detain them for verification. He speaks with bureaucratic formality: "I am obliged to verify your identities against this sealed correspondence." He positions himself between the party and the settlement, keeping witnesses in sight. He does not draw his weapon. He asks direct questions about names, business, and destination. If the party answers cooperatively, this stage may resolve without escalation.

**Stage 2 – Procedural Pressure (Rounds 2–3, if the party resists verbally or attempts to leave):**
Elmsworth's tone hardens slightly, but he remains formal. He invokes procedure more insistently: "I have the authority to detain you. Refusing to answer will be noted." He may use his Demand Compliance action to press the party leader for answers. If the party continues to resist, he calls for Witnesses as a bonus action. The local guards begin moving closer (30 feet per round). Elmsworth follows the party at a distance if they move, continuing to invoke his authority verbally. He still does not draw his weapon.

**Stage 3 – Authority Collapse (Round 3+, if the party attacks, physically overpowers him, or exposes his authority as false):**
Elmsworth's confidence breaks entirely. He uses his Defer to Superior reaction immediately (if he has not already), drops his weapon, and retreats toward the settlement. He no longer invokes authority; instead, he documents the incident for the record: "This will be reported. Assaulting a reeve is a serious matter." If the party continues to pursue, he calls for help from the settlement but does not fight. If the party simply leaves, he does not pursue beyond sight of the settlement.

**Stage 4 – Aftermath (if the party leaves Elmsworth behind):**
Elmsworth returns to the settlement and reports the incident to the local council or his Mathr contact (depending on which is more relevant to the campaign). The incident becomes part of the party's record in Valweg. When the party arrives at Valweg's gate, the council functionary (S3-10) already knows about the road incident and references it neutrally as "a matter of record." This does not prevent the party from entering, but it marks them as people who have had a road complication.

## Tactical Notes

**Positioning:** Elmsworth begins on the road, roughly 30 feet ahead of the party's approach. He positions himself between the party and the settlement so that witnesses can see the interaction. The two local guards (see S3-09) flank him loosely, 10–15 feet to either side. This formation creates the appearance of authority without suggesting immediate combat.

**Opening move:** Elmsworth produces the sealed letter before the party reaches him. He reads the descriptions aloud in a clear voice so that nearby witnesses can hear. This is deliberate—he is establishing that the party has been officially described and that he is acting on legitimate authority. He does not draw his weapon unless the party does.

**Target priority:** Elmsworth focuses on the party member who speaks first or appears to be the leader. He directs questions at them, using his Insight skill (+3) to detect lies. If that character succeeds on a Deception check, he moves on to another party member. He does not fixate on a single target; he is trying to gather information, not dominate a conversation.

**Preferred range:** 10–15 feet (conversation distance). He does not close to melee unless physically attacked. If the party moves past him, he steps aside rather than blocking—his authority is his barrier, not his body.

**Terrain use:** Elmsworth keeps the settlement and witnesses in sight at all times. If the party moves toward the settlement, he positions himself to the side so that he does not block their path but remains visible to witnesses. If the party moves off the road into open ground, he follows at a distance, continuing to invoke his authority verbally. He does not pursue into terrain that separates him from the settlement (forest, hills, etc.).

**Escalation trigger:** Elmsworth escalates from verbal pressure to calling for Witnesses only if the party physically resists, draws weapons, or moves to leave without answering his questions. He does not call for help as a preemptive measure; he only calls when the party's intentions become clear.

**Response to Demand Compliance action:** If Elmsworth uses Demand Compliance and wins the contested check, he presses for answers about the party's identities, destination, and cargo. He does not ask about the Pryzi key or the manifest; those terms mean nothing to him. He asks practical questions: "Where are you bound?" "What is your business?" "How long have you been on the road?" "Who sent you?"

**Response to combat:** If the party attacks, Elmsworth uses his Reaction to defer immediately (Defer to Superior). He drops his weapon, steps back 10 feet, and does not counterattack. If the party continues to attack him, he retreats toward the settlement, moving at full speed (30 feet per round). He will not fight back. His only action in combat is to move away and call for help.

**Response to exposure:** If the party identifies the Mathr sigil on the letter, Elmsworth does not confirm or deny. He says only, "The letter is sealed and official. That is all you need to know." If pressed further, he becomes silent and steps back. If a player proves the letter is unsigned, he does not argue; he admits, "Sealed correspondence does not require a signature." If a player uses Insight to realize he does not know why the party is wanted, he does not deny it; he says, "The reasons are above my station. I am obliged to verify only that you match the descriptions."

**Morale check:** Elmsworth's morale is tied to his belief in his authority. As long as the party is uncertain about the letter's legitimacy, he remains confident. Once his authority is exposed as questionable, his morale collapses. He will not fight a party that has clearly broken his authority and demonstrated it to witnesses. If the party simply walks past him, he does not attack them; he follows, documents, and reports.

**What the local guards do:** The two locals (S3-09) are not coordinated with Elmsworth beyond their initial positioning. They flank him loosely but do not engage unless Elmsworth calls for them explicitly (via Call for Witnesses). If Elmsworth is reduced to 0 HP or if he defers, the locals immediately stand down and do not pursue. They are not trained fighters; they are settlement militia. They follow Elmsworth's lead. If he retreats, they retreat. If he surrenders, they surrender.
