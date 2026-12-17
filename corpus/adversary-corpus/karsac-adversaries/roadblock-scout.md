---
id: adversaries/roadblock-scout
proposal_type: adversary
title: Roadblock Scout
canonical: provisional
visibility: dm-only
source_prompt: >-
  Three trained scouts support a deniable checkpoint from wooded cover. They
  isolate targets with crossbow fire, protect the packet extraction and ensure
  that one runner reports north when the checkpoint fails.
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
  A covered crossbow support adversary whose primary jobs are isolation,
  extraction cover and carrying a report north.
status: promoted
reviewed: true
review_status: approved
reviewed_at: '2026-07-16T15:02:05.803Z'
name: Roadblock Scout
type: adversary
promoted_from: corpus/proposals/adversaries/roadblock-scout.proposed.md
promoted_at: '2026-07-16T15:02:08.925Z'
---
# Adversary: Roadblock Scout

## Design Intent

Roadblock Scouts make the checkpoint threatening while the party remains in open ground. They fire to divide movement and protect the seizure team rather than to execute wounded enemies. One scout is always the designated runner, ensuring that defeating the checkpoint does not automatically erase its consequences.

**Threat level:** CR 1/2 each. Three are intended for The Blocked Road encounter.

**Use case:** Ranged support, concealed flanker, observer and escaping messenger.

## Mechanical Base

**Base:** `monsters/srd-2014/scout`, with ranged Multiattack removed for a more controlled opening volley.

## Adaptation Summary

- **Kept:** Armour Class, hit points, ability scores, skills and shortsword attack.
- **Changed:** Longbow presented as a light crossbow with the same attack modifier and damage die.
- **Removed:** Ranged Multiattack. A scout makes one crossbow attack per action.
- **Added:** Designated Runner and explicit fire discipline.

---

## Stat Block — Roadblock Scout

*Medium humanoid (human), neutral*

**Armour Class** 13 (leather armour)
**Hit Points** 16 (3d8+3)
**Speed** 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 11 (+0) | 14 (+2) | 12 (+1) | 11 (+0) | 13 (+1) | 11 (+0) |

**Skills** Nature +4, Perception +5, Stealth +6, Survival +5
**Senses** passive Perception 15
**Languages** Common
**Challenge** 1/2 (100 XP) · Proficiency Bonus +2

### Traits

**Designated Runner.** One Roadblock Scout is assigned to report north. When the captain orders withdrawal, the objective is lost or three checkpoint adversaries are incapacitated, that scout Disengages or Dashes towards the northern route. Once it breaks line of sight in the wooded slope, it can Hide as a bonus action.

**Fire Discipline.** The scout does not make attacks against unconscious creatures. If the packet has been secured by an ally, it attacks only creatures capable of intercepting the extraction.

### Actions

**Shortsword.** *Melee Weapon Attack:* +4 to hit, reach 5 ft., one target. *Hit:* 5 (1d6+2) piercing damage.

**Light Crossbow.** *Ranged Weapon Attack:* +4 to hit, range 80/320 ft., one target. *Hit:* 6 (1d8+2) piercing damage.

---

## Doctrine

**Positions:** One scout covers the southern approach, one covers the pine and paladin, and one begins concealed on the inland slope as flanker and runner.

**Opening volley:** Fire only after the captain’s final demand, or if the party rushes through the prepared lanes. Target advancing or repositioning characters, not whoever merely has the fewest hit points.

**During extraction:** Maintain cover and distance. Suppress anyone moving towards the packet carrier. Do not descend into melee unless the runner’s escape route must be opened.

**Morale:** Withdraw when engaged alone, when the captain falls or when the packet cannot be recovered. A lone observer near the packet-reading scene watches and reports rather than attacking.

## Two Outcomes

**Runner escapes:** The network learns who survived, whether the packet changed hands and how the party broke the checkpoint. Advance the opposition’s alert state.

**Scouts contained:** The party prevents an immediate report and may learn the northern route, temporary cache or signal from a captive scout.

## DM-Only

- A scout knows positions, signals, fallback route and whether they were assigned to carry the report.
- A scout does not know who wrote the order, why the targets matter or what lies above the captain.
- Medical aid and precise questions about procedure are more effective than demands for the name of a hidden master.
- If captured: “Orders came folded. Pay came separately.”
