---
id: adversaries/hired-muscle-torweg-dockside-thugs
proposal_type: adversary
title: Hired Muscle (Torweg Dockside Thugs)
canonical: canonical
canonical_confirmed_at: '2026-07-06'
canonical_confirmed_basis: >-
  Confirmed played — Chapter 3 Scene 3 "The Wrong Inn" dawn ambush
  (scene-3-subscene-4, "The Dawn Pack Thieves"), the actually-promoted and
  played encounter. This file was reconstructed during corpus audit: the
  filename existed (referenced by id from encounter/the-dawn-pack-thieves'
  Cast section) but had been overwritten at some point with the content for
  a different, later adversary ("Hired Muscle, North Road, Second Attempt").
  Recovered from the stat block already embedded inline in
  planning/scenes/the-dawn-pack-thieves.md's own Combat Fallback section.
route_profile: adversary-design
related:
  factions: []
  places:
    - places/the-road-north
  npcs:
    - npcs/oddvar
  items:
    - items/the-scroll-case
  events: []
promote_target: corpus/adversary-corpus/karsac-adversaries
summary: >-
  Two hired local men (one nervous, one steady) who ambush the party at dawn
  on the road, following the inn. Object is one specific pack, not the
  party's lives. First appearance of the Smoothing pattern operation.
canonical_note: >-
  Do not confuse with adversaries/hired-muscle-north-road-second-attempt — a
  separate, later card for the second, more dangerous ambush attempt by
  different (or the same, DM's discretion) hired men later on the road.
---

# Adversary: Hired Muscle (Torweg Dockside Thugs)

## Design Intent

Two desperate, hired local men who ambush the party at dawn on the road, following their stay at the inn (Chapter 3 Scene 3, "The Wrong Inn"). This is not random banditry — it is targeted theft with a prepared, anonymous payer. Low-to-moderate combat threat; the point is to teach the party they are being watched with advance intelligence, not to challenge them mechanically. The Smoothing pattern's first visible thread.

## Mechanical Base

Base: `monsters/srd-2014/thug` — Thug
Reason: Provides a believable baseline for opportunistic, low-skill hired muscle without making them a serious threat to a capable party.

## Stat Block

**Hired Muscle (Thug, CR 1/2, 100 XP)**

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

## Tactics

**Round 1 (Opening Move):**
- **Nervous Thug:** Moves 30 feet toward the pack carrier. Uses Multiattack to make two Mace attacks against the pack carrier. His goal is to knock the pack carrier prone or force them to drop the pack. He commits fully to melee.
- **Steady Thug:** Moves 20-30 feet away, positioning himself for half cover if terrain allows. Uses his action to ready his Crossbow. On his first turn, he may attack with the Crossbow, targeting the pack carrier's allies or the most obvious combatant. His goal is ranged suppression.

**Objective:** The pack. Not the party's lives, not their gear, not information — one specific pack, identified to them by description before the encounter.

**Disengagement:** Morale breaks if one thug drops or the party closes effectively — they run.

## Doctrine

They do not care about the party's lives or capabilities. They care only about the pack. Both are focused entirely on one item and will not risk death for it — see Morale (Hired Hands).

## DM-Only

**What they know:** the pack's description; the dead drop location; the intermediary who hired them (a merchant, tavern keeper, or dockside runner — DM's choice, not a named NPC); they were paid 5 gp upfront, 10 gp more on success; the party was on the road at dawn.

**What they must not know:** who the actual payer is (the Smoothing pattern ensures total anonymity); any connection to Mathr, Vane, the Shadow Walkers, or campaign factions; the significance of the pack; the party's destination, composition, or capabilities.

**Political/narrative consequence:** confirms to the party that someone knew which pack to look for before the approach — this was not opportunistic. First thread of the Smoothing pattern operation (see world-threads.json).
