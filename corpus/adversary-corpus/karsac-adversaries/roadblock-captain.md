---
id: adversaries/roadblock-captain
proposal_type: adversary
title: Roadblock Captain
canonical: provisional
visibility: dm-only
source_prompt: >-
  A professional, deniable checkpoint commander intercepts Dugweb's messenger
  and the party on the road north. He wants Erik's Sealed Packet and Korvann's
  copied markings intact, avoids killing the messenger, and withdraws once the
  objective is secured or the checkpoint breaks.
route_profile: adversary-design
related:
  factions: []
  places:
    - places/the-road-north
  npcs:
    - npcs/jarl-mathr
  items:
    - items/eriks-sealed-packet
    - items/the-bone-disc
  events: []
promote_target: corpus/adversary-corpus/karsac-adversaries
summary: >-
  A controlled checkpoint commander who uses procedure, positioning and grapples
  to seize two named objects rather than fight the party to the death.
status: promoted
reviewed: true
review_status: approved
reviewed_at: '2026-07-16T15:01:51.660Z'
name: Roadblock Captain
type: adversary
promoted_from: corpus/proposals/adversaries/roadblock-captain.proposed.md
promoted_at: '2026-07-16T15:01:57.961Z'
---
# Adversary: Roadblock Captain

## Design Intent

The captain is the roadblock’s centre of discipline. He knows exactly whom to stop and what to take, but not why either object matters or who wrote the order. He uses the language of lawful procedure to delay the targets until his people are positioned, then shifts cleanly into an extraction operation. He is dangerous because he coordinates the field, not because he is fanatical.

**Threat level:** CR 2. Used with three Roadblock Scouts and two Roadblock Guards, the whole checkpoint is a high-medium encounter for five 4th-level characters. Its danger peaks while the party is divided and exposed.

**Use case:** Commander, negotiator and packet-recovery specialist for The Blocked Road.

## Mechanical Base

**Base:** `monsters/srd-2014/bandit-captain`, retained as the mechanical scaffold and reskinned as a deniable Löswegiann officer.

## Adaptation Summary

- **Kept:** Armour Class, hit points, ability scores, saves, Multiattack and Parry.
- **Changed:** Scimitar renamed Sword; Dagger renamed Seax. Damage and attack modifiers are unchanged.
- **Added:** Seize the Objective, Command the Line and explicit extraction morale.
- **Doctrine change:** Values the packet, copied markings and reporting chain above holding the road or killing opponents.

---

## Stat Block — Roadblock Captain

*Medium humanoid (human), lawful neutral*

**Armour Class** 15 (studded leather)
**Hit Points** 65 (10d8+20)
**Speed** 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 15 (+2) | 16 (+3) | 14 (+2) | 14 (+2) | 11 (+0) | 14 (+2) |

**Saving Throws** Str +4, Dex +5, Wis +2
**Skills** Athletics +4, Deception +4
**Senses** passive Perception 10
**Languages** Common
**Challenge** 2 (450 XP) · Proficiency Bonus +2

### Traits

**Command the Line.** While the captain is conscious, allied Roadblock Guards within 30 feet have advantage on checks made to grapple or shove a creature if another checkpoint adversary is within 5 feet of the target.

**Seize the Objective.** The captain can take Erik’s Sealed Packet or a similarly sized carried object only from a holder who is grappled, restrained or incapacitated. He uses an action and makes a Strength (Athletics) or Dexterity (Sleight of Hand) check contested by the holder’s Strength (Athletics) or Dexterity (Acrobatics). An incapacitated holder cannot contest.

### Actions

**Multiattack.** The captain makes three melee attacks: two with his sword and one with his seax. Alternatively, he makes two ranged attacks with his seax.

**Sword.** *Melee Weapon Attack:* +5 to hit, reach 5 ft., one target. *Hit:* 6 (1d6+3) slashing damage.

**Seax.** *Melee or Ranged Weapon Attack:* +5 to hit, reach 5 ft. or range 20/60 ft., one target. *Hit:* 5 (1d4+3) piercing damage.

### Reactions

**Parry.** The captain adds 2 to his AC against one melee attack that would hit him. He must see the attacker and be wielding a melee weapon.

---

## Tactics

**Before violence:** Keep the paladin and party separated. Repeat the search claim. Reveal the specific demand only when recognition is certain or the checkpoint’s legitimacy has been broken.

**Opening actions:** Direct the guards to grapple or shove the packet bearer. Attack only when needed to create the seizure opportunity. Do not waste turns duelling a heavily armoured character while the objective is moving elsewhere.

**With the packet:** Withdraw towards the wooded slope. One scout screens the retreat and another carries the report north. The captain does not remain to finish the party.

**Morale:** Below 20 hit points, or when three checkpoint adversaries are incapacitated, order withdrawal. If isolated and offered terms, surrender. Never attack an unconscious opponent and never deliberately damage the packet.

## Two Outcomes

**Objective secured:** The captain or a guard extracts with the packet or markings. The roadblock abandons the road and moves towards its temporary northern cache. This creates a recovery trail rather than a campaign-ending loss.

**Checkpoint broken:** The captain withdraws, surrenders or falls. His recovered instruction confirms the targets but contains no author, recognised seal or direct proof of Mathr’s command.

## DM-Only

- The captain knows the descriptions, recognition signs, reporting signal and immediate quartermaster contact.
- He does not know what the packet says, why Korvann’s marks matter, who authored the instruction or whether Mathr personally knows about the interception.
- If questioned after defeat: “You keep asking who. Ask how many people touched the order before it reached me.”
- His fractional hesitation at Mathr’s name indicates caution, not proof.
