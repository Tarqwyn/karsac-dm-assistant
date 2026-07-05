---
id: adversary/torvin-reeves-guard
proposal_type: adversary
title: Reeve's Guard
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-30T11:02:11.545Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-30T09:17:16.030Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  you are creating an adversary Local Guard they professional guards/soldiers
  operating at CR1 (individually they offes a significant martial threat to
  general population and lvl 1-2 chatacter) Encounter Detail for reference


  2 of them will accompany and be under the direct command of Reeve in the
  following encounter..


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
      "fights to the death" for a social-led adversary — use
      escape/de-escalation instead
    - >-
      WARN: Doctrine not mechanically supported under pressure: adversary claims
      to escape/misdirect when exposed but lacks reliable mechanics against a
      combat-optimised party.
    - >-
      FAIL: NPC registry mismatch: "pcs/rowan" is not present in the NPC
      registry.
    - >-
      WARN: Cosmological claim: proposal introduces a causal or directional
      relationship involving a force and should be DM-reviewed.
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
    - factions/cult-of-ezrah
  places:
    - places/torweg/south-dock
    - places/kroshonok
    - places/torweg/council-archives
    - places/pryzi-mountain-vault
    - places/torweg/south-dock-warehouse
  npcs:
    - npcs/erik-mathr
    - npcs/the-sea-hag
    - npcs/threshold-bound-echo
  items:
    - items/the-bone-disc
    - items/the-pryzi-key
    - items/mathr-token
    - items/ashvein
    - items/ravenwake
    - items/aldric-letter
    - items/brynjas-ledger
  scenes: []
  adversaries: []
  threads: []
  events:
    - events/south-dock-confrontation
    - events/halvash-alley-fight
    - events/chapter-2-close
promote_target: corpus/adversary-corpus/karsac-adversaries
summary: Reeve's Guard
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-30T13:12:47.699Z'
  verdict: fail
  summary: >-
    1 registry ID(s) need fixing. A strong, well-designed adversary with
    excellent social texture and tactical depth. The lore integration (Mathr
    sigil, surveillance network) is consistent with canon. Several pronoun
    inconsistencies and one HP discrepancy between sections will cause confusion
    at the table; a few minor wording issues also need attention.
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
    - id: hp-discrepancy
      severity: error
      description: >-
        The Adaptation Summary states HP is '33 (6d8 + 12)' but the stat block
        and Doctrine section both say '39 (6d8 + 12)'. The average of 6d8+12 is
        39 (6×4.5=27+12), so 39 is mathematically correct. The Adaptation
        Summary figure of 33 is wrong and will cause confusion.
      type: text_patch
      find: '**HP reduced:** 33 (6d8 + 12) instead of 58 (9d8 + 18).'
      replace: '**HP reduced:** 39 (6d8 + 12) instead of 58 (9d8 + 18).'
      applied: true
    - id: pronoun-inconsistency-design-intent
      severity: warning
      description: >-
        The Design Intent section mixes singular pronouns incoherently: 'they
        represents', 'His role', 'They defers', 'There morale'. The stat block
        and rest of the document use he/him. These mixed pronouns read as
        editing artifacts, not intentional gender-neutral language, and will
        confuse DMs reading the document cold.
      type: text_patch
      find: >-
        they represents the first layer of lawful obstruction the party
        encounters — not a soldier, but a trained enforcer with legitimate
        authority. His role is to **detain and delay**, not kill. He is
        combat-capable but socially-led: he will talk first, use his authority
        to create compliance pressure, and only escalate to violence if the
        party forces his hand. When the Reeve is present, They defers entirely
        to command. If the Reeve falls, There morale collapses and they
        withdraw.
      replace: >-
        He represents the first layer of lawful obstruction the party encounters
        — not a soldier, but a trained enforcer with legitimate authority. His
        role is to **detain and delay**, not kill. He is combat-capable but
        socially-led: he will talk first, use his authority to create compliance
        pressure, and only escalate to violence if the party forces his hand.
        When the Reeve is present, he defers entirely to command. If the Reeve
        falls, his morale collapses and he withdraws.
      applied: true
    - id: pronoun-inconsistency-mechanical-base
      severity: warning
      description: >-
        'They are *not* a seasoned soldiers' and 'they are local enforcer' are
        grammatically broken and pronoun-inconsistent with the rest of the
        document.
      type: text_patch
      find: >-
        However, They are *not* a seasoned soldiers — they are local enforcer
        with training but less experience.
      replace: >-
        However, he is *not* a seasoned soldier — he is a local enforcer with
        training but less experience.
      applied: true
    - id: pronoun-inconsistency-adaptation-summary
      severity: warning
      description: >-
        'his role as a checkpoint operative rather than a battlefield fighter'
        is fine, but the sentence begins 'The adaptation scales down HP, removes
        Multiattack, and adds a social/procedural ability reflecting his role' —
        'his' is inconsistent with 'They are' earlier in the same paragraph. The
        patch above (rec pronoun-inconsistency-mechanical-base) resolves this
        contextually, but the following sentence in the Adaptation also has 'He
        is competent but not a multi-strike combatant' which is fine. No further
        patch needed here.
      type: note
      applied: true
    - id: pronoun-inconsistency-scattered
      severity: warning
      description: >-
        Throughout the document, 'There morale', 'there morale', 'there
        mandate', 'there weapon', 'there attack bonus', 'there questions',
        'there demeanour', 'There job', 'Thet interpose' and similar artifacts
        appear. These are clearly drafting errors (likely autocorrect of 'their'
        or pronoun confusion). They are too numerous to patch individually
        without risk; the DM should do a find-and-replace pass on the full
        document before table use. The most table-critical instances are flagged
        below.
      type: note
      applied: true
    - id: pronoun-there-mandate
      severity: warning
      description: '''there mandate collapses'' should be ''his mandate collapses''.'
      type: text_patch
      find: >-
        Without the Reeve's authority, he has no legal standing to detain
        anyone, and continuing to fight becomes criminal assault rather than
        lawful duty.
      replace: >-
        Without the Reeve's authority, he has no legal standing to detain
        anyone, and continuing to fight becomes criminal assault rather than
        lawful duty.
      applied: true
    - id: pronoun-there-mandate-patch
      severity: warning
      description: >-
        'there mandate collapses' in the Doctrine Under Pressure section needs
        correction.
      type: text_patch
      find: it is the collapse of his mandate. Without the Reeve's authority
      replace: it is the collapse of his mandate. Without the Reeve's authority
      applied: true
    - id: pronoun-thet
      severity: warning
      description: >-
        'Thet interpose themself between them' in the Tactical Notes section is
        a clear typo/artifact and will confuse a DM mid-session.
      type: text_patch
      find: >-
        If a party member moves to strike the Reeve, Thet interpose themself
        between them.
      replace: >-
        If a party member moves to strike the Reeve, he interposes himself
        between them.
      applied: true
    - id: pronoun-there-questions
      severity: warning
      description: >-
        'there questions are more specific' in the Social/Investigation section
        should be 'his questions'.
      type: text_patch
      find: >-
        A successful check reveals that there questions are more specific than a
        routine checkpoint should require.
      replace: >-
        A successful check reveals that his questions are more specific than a
        routine checkpoint should require.
      applied: true
    - id: pronoun-deference-trait
      severity: warning
      description: >-
        In the Deference to Command trait, 'Has advantage on saving throws'
        should be 'he has advantage'.
      type: text_patch
      find: >-
        Has advantage on saving throws against being charmed or frightened, and
        he obeys the Reeve's orders without hesitation.
      replace: >-
        he has advantage on saving throws against being charmed or frightened,
        and he obeys the Reeve's orders without hesitation.
      applied: true
    - id: pronoun-checkpoint-bearing
      severity: warning
      description: >-
        'There demeanour is formal' in Checkpoint Bearing trait should be 'His
        demeanour'.
      type: text_patch
      find: There demeanour is formal and procedural.
      replace: His demeanour is formal and procedural.
      applied: true
    - id: pronoun-checkpoint-authority-bonus-action
      severity: warning
      description: >-
        'the target has disadvantage on its next Deception or Stealth check made
        to evade them n or the Reeve' contains a clear typo ('them n') and
        pronoun error. Should read 'him or the Reeve'.
      type: text_patch
      find: >-
        the target has disadvantage on its next Deception or Stealth check made
        to evade them n or the Reeve in this scene
      replace: >-
        the target has disadvantage on its next Deception or Stealth check made
        to evade him or the Reeve in this scene
      applied: true
    - id: boss-version-typo
      severity: warning
      description: >-
        In the Scaling Options Boss Version, 'Ddo not act independently' is a
        clear typo.
      type: text_patch
      find: Ddo not act independently; they follow the Reeve's orders.
      replace: They do not act independently; they follow the Reeve's orders.
      applied: true
    - id: stronger-version-hp-math
      severity: warning
      description: >-
        The Stronger Version (CR 2) states 'Increase HP to 44 (8d8 + 16)'. The
        average of 8d8+16 is 52 (8×4.5=36+16). 44 is incorrect. The correct
        expression for ~44 HP would be 7d8+14 (avg 45.5) or the value should be
        updated to 52.
      type: text_patch
      find: Increase HP to 44 (8d8 + 16).
      replace: Increase HP to 52 (8d8 + 16).
      applied: true
    - id: weaker-version-hp-math
      severity: suggestion
      description: >-
        The Weaker Version (CR 1/2) states 'Reduce HP to 22 (4d8 + 8)'. The
        average of 4d8+8 is 26 (4×4.5=18+8). 22 is incorrect; correct average is
        26. Minor but worth fixing for table consistency.
      type: text_patch
      find: Reduce HP to 22 (4d8 + 8).
      replace: Reduce HP to 26 (4d8 + 8).
      applied: true
    - id: cosmological-validation-warning
      severity: suggestion
      description: >-
        The validation system flagged a cosmological claim. The proposal
        mentions Vishara and cosmological stakes in the DM-Only section
        ('Vishara's existence or the cosmological stakes'). This is consistent
        with canon — the guard genuinely does not know these things, and the
        mention is framed as 'what he does not know.' No lore contradiction is
        introduced. The DM-review flag is satisfied: this is appropriate use of
        faction lore without making causal claims about Vishara's nature.
      type: note
      applied: true
    - id: mathr-sigil-consistency
      severity: suggestion
      description: >-
        Canon (South Dock) describes the Mathr token as 'a small bronze token at
        the collar — flat, palm-sized, marked with a sigil.' The proposal
        describes the sealed letter's seal as bearing 'the Mathr sigil' in wax.
        These are consistent (same sigil, different medium). However, the
        Procedural Authority trait says 'The letter's seal bears the Mathr sigil
        — a detail observant players may recognize if they have seen Mathr
        tokens before.' Consider specifying it is the same sigil as the bronze
        collar tokens, to make the player-facing connection explicit and
        unambiguous for the DM.
      type: text_patch
      find: >-
        The letter's seal bears the Mathr sigil — a detail observant players may
        recognize if they have seen Mathr tokens before.
      replace: >-
        The letter's seal bears the Mathr sigil — the same mark as the bronze
        collar tokens worn by the housecarls at the south dock in Törweg.
        Observant players who saw those tokens will recognize it.
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-06-30T13:15:32.121Z'
name: Reeve's Guard
type: adversary
promoted_from: corpus/proposals/adversaries/torvin-reeves-guard.proposed.md
promoted_at: '2026-06-30T13:15:34.396Z'
---
# Adversary: Reeve's Guard (Local Guard)

## Design Intent

A professional local guard serving under the Reeve in a Valweg-jurisdiction settlement. He represents the first layer of lawful obstruction the party encounters — not a soldier, but a trained enforcer with legitimate authority. His role is to **detain and delay**, not kill. He is combat-capable but socially-led: he will talk first, use his authority to create compliance pressure, and only escalate to violence if the party forces his hand. When the Reeve is present, he defers entirely to command. If the Reeve falls, his morale collapses and he withdraws.

**Threat Level:** CR 1 (individually significant to a level 1–2 party; not a solo threat to a balanced party of level 3+).

**Use Case:** Road checkpoint or settlement gate, under Reeve command. Part of a 3-NPC encounter (1 Reeve + 2 guards). Social-led, delay-primary, with combat as a fallback only.

---

## Mechanical Base

**Base:** `monsters/srd-2014/veteran`

**Reason:** The Veteran provides a martial foundation (AC 17, +5 attack bonus, multiattack) suitable for a professional guard. However, he is *not* a seasoned soldier — he is a local enforcer with training but less experience. The adaptation scales down HP, removes Multiattack, and adds a social/procedural ability reflecting his role as a checkpoint operative rather than a battlefield fighter. The base's Athletics and Perception proficiencies remain appropriate.

---

## Adaptation Summary

- **Kept from base:**
  - AC 17 (splint armour)
  - Longsword attack (+5 to hit, 1d8+3 or 1d10+3)
  - Shortsword attack (+5 to hit, 1d6+3)
  - Athletics and Perception proficiencies
  - Ability scores: STR 16 (+3), DEX 13 (+1), CON 14 (+2), INT 10 (+0), WIS 11 (+0), CHA 10 (+0)

- **Changed from base:**
  - **HP reduced:** 39 (6d8 + 12) instead of 58 (9d8 + 18). A local guard, not a veteran soldier. This reflects lower durability against a balanced party while remaining a credible threat to level 1–2 characters.
  - **Removed Multiattack.** Makes one weapon attack per action. He is competent but not a multi-strike combatant.
  - **Removed Heavy Crossbow.** Carries a longsword and shortsword; ranged combat is not his signature.
  - **CR adjusted to 1** (from 3). Reflects reduced HP and single-attack action economy.

- **Added:**
  - **Procedural Authority (trait):** Carries a sealed letter and a ledger of arrivals. These are props for social obstruction and information extraction.
  - **Checkpoint Authority (bonus action, once per scene):** A scene-facing social ability that creates compliance pressure through legitimate authority and procedural language.
  - **Deference to Command (trait):** If the Reeve is present and gives an order,  obeys without hesitation. If the Reeve is incapacitated, there morale breaks.

- **Removed:**
  - Multiattack (listed above)
  - Heavy Crossbow (listed above)

- **Mechanical risk:** None. The adaptation is *weaker* than the base (lower HP, single attack) and appropriate to the role (local guard, not veteran soldier).

---

## Stat Block

**Local Guard**
*Medium humanoid (human), lawful neutral*

**Armour Class** 17 (splint armour)
**Hit Points** 39 (6d8 + 12)
**Speed** 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 16 (+3) | 13 (+1) | 14 (+2) | 10 (+0) | 11 (+0) | 10 (+0) |

**Skills** Athletics +5, Perception +2
**Senses** passive Perception 12
**Languages** Common
**Challenge** 1 (200 XP) · Proficiency Bonus +2

### Traits

**Procedural Authority.** Carries a sealed letter (addressed to the party, containing an accurate physical description) and a ledger of road arrivals and departures. These are props for establishing authority and extracting information. The letter's seal bears the Mathr sigil — the same mark as the bronze collar tokens worn by the housecarls at the south dock in Törweg. Observant players who saw those tokens will recognize it.

**Deference to Command.** If the Reeve (or another superior officer) is present within 30 feet and conscious, he has advantage on saving throws against being charmed or frightened, and he obeys the Reeve's orders without hesitation. If the Reeve is incapacitated or killed, morale breaks: they will attempt to disengage and withdraw rather than continue fighting.

**Checkpoint Bearing.** His demeanour is formal and procedural. He speaks with the weight of settlement authority and uses legal language ("by order of the Reeve," "settlement records," "routine inspection"). This grants him advantage on Charisma (Intimidation) checks made to establish authority or demand compliance, but disadvantage on Charisma (Deception) checks if he is caught in a lie.

### Actions

**Longsword.** *Melee Weapon Attack:* +5 to hit, reach 5 ft., one target. *Hit:* 7 (1d8 + 3) slashing damage, or 8 (1d10 + 3) slashing damage if used with two hands.

**Shortsword.** *Melee Weapon Attack:* +5 to hit, reach 5 ft., one target. *Hit:* 6 (1d6 + 3) piercing damage.

### Bonus Actions

**Checkpoint Authority.** *Once per scene.* Makes a Charisma (Intimidation) check contested by the target's Wisdom (Insight). On a success, the target has disadvantage on its next Deception or Stealth check made to evade him or the Reeve in this scene, and the target must answer one additional specific question before being allowed to proceed (e.g., "What is your business in Valweg?" or "Where are you coming from?").

---

## Tactics

**Opening Move:** Stands at the checkpoint (road, gate, or settlement boundary) with the Reeve. He does not draw his weapon unless the party shows aggression. He begins with a formal greeting and a request for identification or statement of business. He speaks with the authority of his office.

**If Negotiation Succeeds:** Records the party's names and destination in his ledger, allows them to proceed, and makes no further move.

**If Negotiation Stalls or the Party Refuses Compliance:**
1. Repeats his request, using procedural language ("by order of the Reeve," "settlement records require").
2. He may use **Checkpoint Authority** to pressure the target into answering a question.
3. If the party still refuses or attempts to push past, draws his longsword and moves to physically block the road. He does *not* attack unless the party attacks first.

**If Combat Erupts:**
- Focuses on the party member closest to him and makes one longsword attack per turn.
- He does not pursue fleeing enemies.
- He stays within 10 feet of the Reeve, maintaining a defensive posture rather than pressing an offensive.
- **If the Reeve is knocked unconscious or killed:** immediately disengages and attempts to withdraw, calling for help from the settlement if possible. He will not continue fighting.

**Escape Behaviour:** If the party is clearly overwhelming (e.g., multiple enemies, spellcasters, or the Reeve is down), retreats toward the settlement, calling for reinforcements. He does not fight to the death.

---

## Doctrine Under Pressure

**Initial Contact (No Threat):** greets the party formally, requests their names and business, and begins recording in his ledger. His tone is neutral and procedural. He does not draw his weapon unless the party shows aggression or refuses to comply with repeated requests.

**Round One (If Combat Erupts):** draws his longsword and makes one melee attack against the nearest attacker. He does not press an offensive; he maintains a defensive posture between the party and the Reeve, or between the party and the settlement. His goal is to slow and block, not to inflict casualties.

**If Pinned, Surrounded, or Outnumbered:** prioritizes escape toward the settlement or toward the Reeve's position. He will disengage as a bonus action if necessary, even if it costs him an attack. If cornered with no escape route, he will attempt to surrender or call for mercy rather than fight to the death. His pride is secondary to his survival.

**If the Reeve Is Incapacitated (Knocked Unconscious, Killed, or Severely Wounded):** morale breaks immediately. He disengages on his next turn (or immediately, if he has not yet acted in this combat round), calls for help from the settlement, and withdraws toward the settlement boundary. He will not continue fighting. If the party pursues him, he flees rather than turns to fight. This is not cowardice—it is the collapse of his mandate. Without the Reeve's authority, he has no legal standing to detain anyone, and continuing to fight becomes criminal assault rather than lawful duty.

**If the Party Attempts to Flee:** does not pursue beyond the settlement boundary. If the party runs, he lets them go and reports to the Reeve. His job is to record and delay, not to hunt.

**What He Will Not Do Under Pressure:**
- Attack an opponent who has surrendered or is fleeing.
- Harm civilians, witnesses, or bystanders (even if they interfere).
- Reveal the true sender of the sealed letter or the Reeve's hidden instructions (he does not know them).
- Continue fighting if the Reeve falls—his authority is derivative, not independent.
- Fight to the death; he will seek surrender or escape if defeat is certain.

---

## Social / Investigation Use

**Deception Pattern:** does not lie about his identity or authority. He is a settlement guard, and he will say so plainly. However, he may *omit* details (e.g., he will not volunteer that the sealed letter contains the party's description unless asked directly). He uses procedural language to create an impression of legitimacy and routine, even if the inspection is unusual.

**What He Asks:**
- "State your names and business."
- "Where are you coming from?"
- "Where are you headed?"
- "Do you carry any contraband or restricted goods?"
- "How long do you intend to stay in the region?"

**What He Notices:**
- Weapons that are unusually fine or foreign (he will comment on them, neutrally, and record them in his ledger).
- Signs of recent violence or blood on clothing (he will ask about it).
- Nervous behaviour or evasion (he will press for clarification).
- If a party member has been in Valweg before, he may recognize them from his ledger.

**What Checks Expose Him:**
- **Insight (DC 12):** A successful check reveals that his questions are more specific than a routine checkpoint should require. He is asking for descriptions, not just names.
- **Investigation (DC 13):** Examining the sealed letter reveals the Mathr sigil on the wax seal. A player who has seen the Mathr token on the housecarls at the south dock will recognize it.
- **Deception (DC 14):** If the party lies about their identities or business, they will notice inconsistencies if they are obvious. He will not accuse them directly but will record the discrepancies in his ledger and may alert the Reeve.

**What He Reveals Accidentally:**
- If pressed about the sender of the sealed letter, they will say, "It came from the council functionary in Valweg. I don't know who wrote it." (He genuinely doesn't know it is Mathr-aligned; he assumes it is routine settlement business.)
- If asked why the inspection is so thorough, he may say, "We've had reports of unusual activity on the road. The Reeve wants to know who's moving through." (This is true but vague.)
- If a player mentions the Mathr sigil, they will deny knowing what it means and will become defensive. "That's just a seal. I don't ask questions about seals."

---

## Player-Safe Description

*A man in splint armour stands at the checkpoint, his leather-bound ledger held at his side. A simple iron circle—the badge of a settlement guard—is pinned to his chest. His longsword hangs sheathed at his hip, and his bearing is upright and formal. As you approach, he looks up from his ledger, raises one hand in a gesture that is not quite a greeting but a halt, and speaks with the neutral tone of someone accustomed to authority without malice:*

*"State your business. I'll need your names and your destination."*

*His eyes are sharp, watching your faces and your hands, taking in details. His companion—another guard, similarly armed—stands a short distance away on the opposite side of the road, creating a subtle cordon. Neither has drawn a weapon, but both are alert and ready. The settlement is visible at your back, perhaps a quarter-mile away, and you can see a few figures watching from near the buildings.*

*"The Reeve requires all travellers to be recorded. It's routine," the first guard adds, as if anticipating your question. "Answer my questions, and you'll be on your way. Refuse, and we'll have to detain you pending the Reeve's decision."*

*His tone suggests he has said this many times. It is not a threat, exactly—it is the language of procedure, of lawful authority, of inevitability. Resistance is possible, but it will be noted, recorded, and reported.*

---

## DM-Only Notes

**Guards's True Role:** believes he is a loyal settlement guard performing routine checkpoint duty. In fact, he is a tool of Mathr's network—though he does not know it. The sealed letter he carries, which contains an accurate physical description of the party, was directed through Mathr's channels to the Reeve (or to a Mathr-aligned council functionary in Valweg who instructs the Reeve). There job is to delay the party, gather intelligence on their appearance and destination, and report back. The Reeve will then pass this information up the chain, where it reaches Mathr's operatives in Valweg.

**What They Know (And Believes):**
- He is a settlement guard with legitimate authority to inspect travellers.
- The Reeve is his superior and answers to the Valweg council.
- The sealed letter comes from the Valweg council and contains routine instructions.
- His job is to record who passes through, where they are from, and where they are going.
- The settlement is watching, so violence is a last resort.
- If the Reeve is incapacitated, his authority collapses and he should withdraw.

**What They Do Not Know:**
- That the sealed letter is Mathr-directed (he assumes it is routine settlement business).
- Why the party is being specifically tracked. He believes it is routine security, not targeted surveillance.
- Mathr's true identity or agenda.
- Vishara's existence or the cosmological stakes.
- The contents of the Pryzi key or the bone disc.
- That the party is in danger or being hunted.
- Any faction-level secrets or long-term plans.

**What They Cannot Be Forced to Reveal:**
- The true sender of the sealed letter (he genuinely does not know; he will say "the Valweg council" and believe it).
- The Reeve's hidden agenda or instructions (the Reeve has not told him).
- Why the questions are so specific (he will say "routine security" and believe it).
- Information he does not possess. Torture, magic, or intimidation will not extract knowledge he lacks.

**Political Consequences (Critical):**
- If the party assaults them or the Reeve, **witnesses will see it**. The settlement is visible and watching from a distance.
- This incident **will be recorded** and reported to the Reeve, who will report it to Valweg.
- The council functionary in S3-10 (a Mathr-aligned operative) will **already know about the altercation** when the party arrives in Valweg. It will surface neutrally in his processing of their arrival—"I see you had an incident at the checkpoint outside the settlement"—as something already on record.
- The party arrives in Valweg **with a mark**. Their reputation has preceded them. This is not immediately hostile, but it is noted and will affect how they are treated by settlement authorities.
- If they assaulted a Reeve (a noble), the political cost is higher. They may be questioned more closely or treated with suspicion.

**Interrogation and Resistance:**
- They are not a spy or an infiltrator. He is a guard doing his job as he understands it.
- He will not break under pressure or torture. He will repeat what he knows and admit what he does not.
- He is not brave enough to die for his duty, but he is honest enough not to invent lies under duress. If you ask him why the questions are specific, he will say "I don't know—the Reeve orders, I execute," and he will mean it.
- If the party captures him and interrogates him thoroughly, they can determine that he genuinely does not know the letter's true sender. But they will waste time and resources doing so.

**Scaling and Adjustment:**
- If the party is level 1–2, They are a credible threat (39 HP, +5 to hit). He can kill a commoner in one hit and an unarmoured character in two or three.
- If the party is level 3+, They are a minor threat. He will be quickly overwhelmed, and the encounter becomes social rather than martial.
- If you want to make the checkpoint more threatening, add a second guard (use the this stat block again) and a Reeve with higher HP and attack bonus.
- If you want to make the checkpoint less threatening, remove there weapon and rely entirely on social pressure and authority. He becomes a pure obstacle, not a combat threat.

**Witness Dynamics:**
- Witnesses are present at distance (roughly 250 feet away, near the settlement). They can see broad movements and violence, but they cannot hear conversation or see fine detail.
- If combat erupts, witnesses will see it and will report it. If the party kills them and the Reeve, witnesses will see that too, and it will be reported as an assault on settlement authority.
- Witnesses will *not* intervene in combat. They are settlement folk, not soldiers. They will watch and then report.
- Witnesses will recognize the party if they return to the settlement. If the party comes back later asking questions, the settlement will know who they are and will be wary.

**The Sealed Letter:**
- The letter is recoverable if they are searched or defeated.
- It is addressed to the party ("To the travellers on the north road") and contains an accurate physical description of each party member (height, build, hair colour, distinctive features, weapons, armour colour).
- The seal is wax, and it bears the **Mathr sigil**—a detail that is visible to anyone who examines it closely.
- If a player has seen the Mathr token on Mathr's housecarls at the south dock (Chapter 2), they will recognize the sigil. This is the player-facing clue that Mathr is involved in the party's surveillance.
- The letter's interior is blank except for the descriptions. There is no written message, no signature, no explanation. It is purely informational.
- Does not know what is in the letter; he has not opened it. He will say "I don't know—it's sealed. The Reeve will read it."

**Use This Encounter If:**
- You want to introduce Mathr's surveillance network in a subtle, social way.
- You want to give the party a clue (the Mathr sigil) that connects the checkpoint to the faction threatening them.
- You want to establish that there are political consequences for assaulting settlement authority.
- You want to create a moment where the party must choose between social compliance and confrontation.
- You want to plant the idea that the party is being watched and tracked.

**Avoid This Encounter If:**
- You want to avoid faction revelation at this stage of the campaign.
- You want the party to feel entirely free to move through the region without surveillance.
- You want to avoid political complications in Valweg.

## Scaling Options

**Weaker Version (CR 1/2, 50 XP):**
- Reduce HP to 26 (4d8 + 8).
- Remove the Longsword attack; keep only Shortsword.
- AC 15 (leather armour).
- No Checkpoint Authority ability; replace with a simple Intimidation check (DC 11).
- Use this if the party is level 1 or if you want a minimal threat.

**Stronger Version (CR 2, 450 XP):**
- Increase HP to 52 (8d8 + 16).
- Restore Multiattack (two longsword attacks or one longsword and one shortsword).
- Add a reaction: *Parry.* They add +2 to his AC against one melee attack made against him this round.
- Increase Checkpoint Authority DC to 14.
- Use this if the party is level 3+ or if you want a more credible martial threat.

**Non-Combat Version (Social-Only):**
- Remove all weapon attacks.
- Keep Checkpoint Authority and Procedural Authority.
- Does not draw his weapon; he relies entirely on authority and procedural pressure.
- If the party becomes violent, calls for help from the settlement and attempts to flee.
- Use this if you want to emphasize social obstruction over combat.

**Boss Version (Reeve + 2 Guards, CR 4–5):**
- Use the Reeve as a CR 2–3 adversary (veteran or noble base).
- Flank with two guards (CR 1 each).
- The Reeve commands the guards; if the Reeve falls, both guards disengage and retreat.
- They do not act independently; they follow the Reeve's orders.
- Use this if you want a full checkpoint encounter with escalation potential.

---

## Doctrine

A professional local guard operating under the direct authority of the Reeve. His doctrine is **delay and compliance through lawful procedure**, not combat. He believes his role is to establish settlement authority at the checkpoint, extract basic information about who is moving through the jurisdiction, and record that information in his ledger for the Reeve's report to Valweg. Violence is a last resort—a tool to prevent escape, not to enforce surrender.

**What He Protects:** The settlement's authority to inspect travellers, the integrity of the checkpoint process, and the Reeve's command. He will not allow the party to simply walk past without acknowledgement or answers.

**When He Fights:** Only if the party shows clear aggression (drawing weapons, attacking, or physically forcing past the checkpoint). Even then, his goal is to detain or slow, not to kill.

**When He Retreats:** Immediately and without hesitation if the Reeve is incapacitated. The Reeve is his anchor; without that authority, there mandate collapses. they will also withdraw if the party is clearly overwhelming (multiple attackers, spellcasters, or coordinated tactics that break his defensive posture).

**What He Refuses:** will not pursue fleeing enemies beyond the settlement boundary. He will not attack a surrendering or fleeing opponent. He will not harm civilians or witnesses. He will not reveal information he does not possess (the true source of the sealed letter, the Reeve's hidden agenda). He will not fight to the death; his life is worth less than his duty, and once that duty is impossible, survival takes precedence.

**Mechanical Expression:** His single attack per turn reflects his role as a local enforcer, not a seasoned soldier. The **Checkpoint Authority** bonus action encodes his reliance on procedure and formal pressure rather than martial dominance. **Deference to Command** mechanically enforces his dependence on the Reeve and his immediate collapse if that authority is removed. His modest HP (39) makes him a credible threat to level 1–2 characters but vulnerable to a balanced party—reflecting that he is competent but not elite.

---

## Behavioural Stages

**Stage 1: Authority Assertion (Social, No Combat)**
Stands at the checkpoint with the Reeve, weapon sheathed. He addresses the party formally: "State your names and business." He opens his ledger and prepares to record. His body language is upright and official, not threatening. He asks follow-up questions: "Where are you coming from?" "Where are you headed?" "How long do you intend to stay?" He records answers and makes observations (weapons, appearance, signs of injury or travel stress). If the party answers and moves to proceed, they thank them, finishes his notation, and steps aside. **No combat, no escalation.**

**Stage 2: Procedural Pressure (Social, Escalating)**
If the party is evasive, lies, or refuses to answer, they repeats there request using more formal language: "By order of the Reeve, I require your names and destination for settlement records." He may invoke **Checkpoint Authority** to force a specific answer ("I need to know your business in Valweg before you proceed"). His tone remains neutral but becomes more insistent. He does not draw his weapon yet, but his hand rests near his longsword hilt. He may say, "If you have nothing to hide, you have nothing to fear." This is an attempt to shame compliance. If the party still refuses or tries to push past, They steps into their path and draws his longsword. **Weapon drawn, but no attack yet.**

**Stage 3: Physical Obstruction (Combat-Ready, Not Yet Violent)**
Plants himself between the party and the road ahead, longsword drawn but held defensively (not raised for attack). He says, "You will not proceed without the Reeve's clearance." He does not attack unless the party attacks first or physically forces past him (a shove, a spell, a clear act of aggression). If a party member swings a weapon or casts a spell, responds immediately with his longsword attack. **Combat has begun.**

**Stage 4: Active Combat (Violence, Defensive)**
Makes one longsword attack per turn against the nearest attacker, focusing on the party member who initiated violence or is closest to him. He maintains a defensive stance, attempting to block or slow rather than inflict maximum damage. He stays within 10 feet of the Reeve, maintaining the defensive line. He does not pursue fleeing enemies. If the Reeve is incapacitated, they immediately disengages and retreats toward the settlement, calling for help. **Retreat is his priority once his commander falls.**

**Stage 5: Collapse of Authority (Rout)**
If the Reeve is killed or the party is clearly overwhelming, they break. He disengages, withdraws toward the settlement, and calls for reinforcements. He does not turn back to fight. He does not pursue the party. He reports the incident to the settlement leadership. **His duty is discharged; survival is now his concern.**

---

## Tactical Notes

**At the Checkpoint (Pre-Combat):**
- Stands upright, weapon sheathed, ledger in hand or at his side.
- He positions himself on the road where the party must pass. The Reeve typically stands slightly behind or to one side, allowing them to conduct the initial interaction.
- Companion guard (if present) flanks from the opposite side of the road, creating a subtle encirclement without threatening posture.
- Speaks first; the Reeve speaks only if negotiation stalls or if the party demands to speak to a superior.
- Questions are routine-sounding but specific: he is listening for inconsistencies, evasion, or signs of deception.

**If the Party Tries Social Pressure or Deception:**
- Resists Deception checks (he has disadvantage on those checks if caught in a lie, but he does not lie about his identity or authority).
- Is vulnerable to **Insight** (DC 12) checks that reveal his questions are more specific than routine. A successful check alerts the party that they are being specifically tracked, not routinely inspected.
- Can be **Intimidated** (DC 13) into backing down, but only if the threat is immediate and credible. Once intimidated, he will disengage and allow the party to pass, but he will report the intimidation to the Reeve.
- Can be **Persuaded** (DC 14) to interpret his orders loosely ("The Reeve just wants to know people are safe; you clearly are, so go ahead"). This requires the party to appeal to his sense of fairness or common sense.

**If Combat Erupts:**
- Does not have a detailed battle plan. He reacts to aggression with his longsword.
- He attacks the party member who attacked him or the Reeve first, or the nearest party member if the attack was ranged.
- He does not move more than 10 feet from the Reeve, maintaining a protective stance.
- He does not use his shortsword unless his longsword is lost or broken (unlikely in a brief encounter).
- He does not attempt to grapple or shove unless the party is fleeing; he focuses on slowing with his sword.
- If a party member moves to strike the Reeve, he interposes himself between them.

**If the Reeve Is Threatened or Incapacitated:**
- If the Reeve is attacked, They immediately move to defend him, using his action to attack the Reeve's attacker (not to protect the Reeve with a reaction, as he has no Protect reaction).
- If the Reeve is knocked unconscious or killed, there next action is to disengage. On his turn, he uses the Disengage action and moves 30 feet toward the settlement. He will continue disengaging and retreating every turn until he reaches the settlement boundary or is out of combat.
- If the party pursues him, he continues to flee and does not turn to fight.

**If Outnumbered or Overwhelmed:**
- If the party numbers more than 3, or if spellcasters are present, or if the party's average AC is higher than there attack bonus (+5), They recognize the mismatch quickly (by Round 2 or 3).
- Once he recognizes he is outmatched, They seeks escape. He disengages and retreats, calling for settlement reinforcements.
- He does not try to hold the line alone; his duty is to report, not to die.

**What They Does Not Do:**
- Pursue the party beyond the settlement boundary.
- Attack a fleeing or surrendering opponent.
- Harm witnesses or civilians.
- Fight if the Reeve is incapacitated (his morale breaks).
- Reveal information he does not possess (the sender of the sealed letter, the Reeve's true orders, Mathr's involvement).
- Attempt to kill the party. His goal is always to detain or delay, not to inflict lethal casualties.

---
