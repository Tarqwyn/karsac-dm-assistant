---
id: adversaries/roadblock-guard
proposal_type: adversary
title: Roadblock Guard
canonical: provisional
visibility: dm-only
source_prompt: >-
  Two ordinary but disciplined guards physically contain Dugweb's messenger,
  grapple the bearer of Erik's Sealed Packet and protect whoever extracts the
  checkpoint's target. They are not zealots and will surrender when abandoned.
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
  A low-level control adversary that grapples, shoves and screens the packet
  bearer instead of fighting to the death.
status: promoted
reviewed: true
review_status: approved
reviewed_at: '2026-07-16T15:00:01.023Z'
name: Roadblock Guard
type: adversary
promoted_from: corpus/proposals/adversaries/roadblock-guard.proposed.md
promoted_at: '2026-07-16T15:00:02.981Z'
---
# Adversary: Roadblock Guard

## Design Intent

Roadblock Guards are the checkpoint’s hands. They begin beside the paladin, use grapples and shoves to keep bearer and recipients apart, and protect the character carrying a seized packet. They are working soldiers inside a chain they do not understand, so their morale breaks quickly without the captain.

**Threat level:** CR 1/8 each. Two support the captain and scouts.

**Use case:** Positional control, packet seizure support, prisoner and source of low-level procedural information.

## Mechanical Base

**Base:** `monsters/srd-2014/guard`, retained with an added containment trait.

## Adaptation Summary

- **Kept:** Armour Class, hit points, ability scores, Perception and spear attack.
- **Added:** Contain the Bearer and extraction-focused doctrine.
- **Doctrine change:** Grapple, Shove and Help are preferred over damage while the packet remains contested.

---

## Stat Block — Roadblock Guard

*Medium humanoid (human), neutral*

**Armour Class** 16 (chain shirt, shield)
**Hit Points** 11 (2d8+2)
**Speed** 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 13 (+1) | 12 (+1) | 12 (+1) | 10 (+0) | 11 (+0) | 10 (+0) |

**Skills** Perception +2
**Senses** passive Perception 12
**Languages** Common
**Challenge** 1/8 (25 XP) · Proficiency Bonus +2

### Traits

**Contain the Bearer.** The guard has advantage on a Strength (Athletics) check made to grapple or shove a creature when another checkpoint adversary is within 5 feet of that creature. This advantage does not stack with Command the Line.

### Actions

**Spear.** *Melee or Ranged Weapon Attack:* +3 to hit, reach 5 ft. or range 20/60 ft., one target. *Hit:* 4 (1d6+1) piercing damage, or 5 (1d8+1) piercing damage if used with two hands to make a melee attack.

---

## Tactics

**Opening position:** Begin beside the paladin and between bearer and recipients.

**While the packet is contested:** Grapple the bearer, Shove an approaching rescuer prone, or Help the captain’s seizure attempt. Damage is secondary.

**During extraction:** Screen the packet carrier and use opportunity attacks against pursuers. If the packet is passed, change targets rather than continuing a personal fight.

**Morale:** Below half hit points without the captain in sight, retreat or surrender. If the checkpoint’s legitimacy was successfully exposed before combat, one wavering guard will not make a first-round opportunity attack against the paladin unless attacked first.

## Two Outcomes

**Containment succeeds:** The captain gains an opening to seize the packet or copied markings and begin extraction.

**Discipline breaks:** A guard surrenders or flees, giving the party a prisoner who can explain signals, shifts, pay and immediate orders but nothing above the captain.

## DM-Only

- Guards know the packet must remain intact, the captain commands the checkpoint and which signal begins withdrawal.
- They do not know Erik, the contents of the packet, Maharuq, the Instrument or the author of the order.
- Food, water, medical care and credible release move them more readily than intimidation.
- If captured: “The packet mattered. Nobody told us why.”
