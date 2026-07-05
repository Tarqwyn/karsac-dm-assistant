---
id: adversary/mathr-patrol-rider
proposal_type: adversary
title: Mathr Patrol Rider
canonical: provisional
visibility: dm-only
source_prompt: >-
  A mounted patrol of Mathr's jarldom enforcers encountered on the north road.
  Not meant to be fought — a deterrence and surveillance encounter for a party
  of four level-4 adventurers. Needs to read as genuinely dangerous if provoked,
  without being a combat the DM intends to run. Professional, disciplined,
  law-enforcement-flavoured rather than covert-operative flavoured — the
  opposite register from the Yngondi Shadow-Walkers.
route_profile: adversary-design
related:
  factions:
    - factions/house-mathr
    - factions/losweg-council-inner
  places:
    - places/the-road-north
    - places/torweg
  npcs: []
  events: []
promote_target: corpus/adversary-corpus/karsac-adversaries
summary: >-
  Mounted rank-and-file rider of Mathr's jarldom patrol; disciplined,
  professional, not meant to be engaged.
reviewed: true
review_status: approved
reviewed_at: '2026-07-04T15:37:08.754Z'
name: Mathr Patrol Rider
type: adversary
status: promoted
promoted_from: corpus/proposals/adversaries/mathr-patrol-rider.proposed.md
promoted_at: '2026-07-04T15:37:10.532Z'
---
# Adversary: Mathr Patrol Rider

## Design Intent

A **deterrence encounter, not a combat encounter.** This adversary exists so that if a party of four level-4 PCs does something unwise — attacks, tries to rob, or seriously provokes the patrol — the table has an honest answer for what happens, rather than the DM having to invent stakes on the fly or quietly let the party win a fight that shouldn't have been winnable.

**Threat level:** CR 1/2 individually (100 XP), but doctrine is *never encountered alone*. Six riders (one Leader, five Riders) total roughly 1,300–1,500 XP by the book for a four-PC level-4 party — solidly in "deadly" territory before accounting for mounted advantage, coordinated tactics, and the fact that they will not fight fair or fight to prove a point.

**Use case:** Ambient authority encounter. Not intended to reach initiative. If it does, the patrol's doctrine (below) should make clear within one or two rounds that this was a mistake, without requiring a TPK to communicate that — see Doctrine.

**Tonal contrast with the Yngondi Shadow-Walkers:** Where the Shadow-Walkers are covert, mission-first, and doctrine-bound to avoid notice, the Mathr Patrol is the opposite register — visible, procedural, confident *because* it operates in the open with the weight of law behind it. It doesn't need to be clever. It needs to be obviously, calmly, more than the party can handle if the party starts something.

---

## Mechanical Base

**Base:** monsters/srd-2014/guard (Rider), monsters/srd-2014/veteran (Leader)

**Reason:** The Guard base is mechanically thin (AC 16, HP 11) but provides the right chassis for a disciplined, armoured, sword-and-shield professional at low individual threat. The Veteran base (AC 17, HP 58) is used for the Leader to give the encounter a genuine spike in danger if the party targets him specifically, and to justify the tactical coordination described below (Leader issues the order; riders execute it).

---

## Adaptation Summary — Rider

- **Kept from base (Guard):** AC 16, martial weapon proficiency, Multiattack (Spear).
- **Changed:** Mounted (warhorse, speed 60 ft.), added javelins for ranged option, added **Coordinated Response** trait.
- **Added:** Pack Tactics-style advantage when acting on the Leader's signal (see trait below), consistent with "one rider subtly signals another" from the scene prose.
- **Removed:** Nothing significant — Guard base is close to fit as-is once mounted.

## Adaptation Summary — Leader

- **Kept from base (Veteran):** AC 17, HP 58, Multiattack (two longsword attacks).
- **Changed:** Mounted, added **Command** action (grants a Rider advantage on its next attack or check), added **Unblinking Assessment** (passive — see below).
- **Added:** **Unblinking Assessment** trait for the "cataloguing" read described in the scene prose — mechanically inert, purely descriptive/roleplay, but documented so the DM has language for it at the table.

---

## Stat Block — Mathr Patrol Rider

*Medium humanoid (human), lawful neutral*

**Armour Class** 16 (chain shirt, shield)
**Hit Points** 22 (4d8+4)
**Speed** 30 ft. (mounted: 60 ft., warhorse)

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 14 (+2) | 12 (+1) | 13 (+1) | 10 (+0) | 12 (+1) | 10 (+0) |

**Skills** Perception +3, Survival +3
**Senses** passive Perception 13
**Languages** Common, Lösweg
**Challenge** 1/2 (100 XP) · Proficiency Bonus +2

### Traits

**Coordinated Response.** If the Leader is within 30 ft. and conscious, the Rider has advantage on its first attack roll each combat.

**Mounted Combatant (warhorse).** While mounted, the Rider has advantage on melee attack rolls against any unmounted creature smaller than its mount.

### Actions

**Multiattack.** The Rider makes two attacks, using Spear or Javelin in any combination.

**Spear.** *Melee Weapon Attack:* +4 to hit, reach 5 ft. (10 ft. if mounted and charging), one target. *Hit:* 6 (1d8+2) piercing damage.

**Javelin.** *Ranged Weapon Attack:* +4 to hit, range 30/120 ft., one target. *Hit:* 5 (1d6+2) piercing damage.

---

## Stat Block — Mathr Patrol Leader

*Medium humanoid (human), lawful neutral*

**Armour Class** 17 (half plate)
**Hit Points** 58 (9d8+18)
**Speed** 30 ft. (mounted: 60 ft., warhorse)

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 16 (+3) | 13 (+1) | 14 (+2) | 12 (+1) | 15 (+2) | 13 (+1) |

**Saving Throws** Str +5, Con +4
**Skills** Athletics +5, Insight +4, Perception +4, Survival +4
**Senses** passive Perception 14
**Languages** Common, Lösweg
**Challenge** 3 (700 XP) · Proficiency Bonus +2

### Traits

**Unblinking Assessment.** (Roleplay trait, no mechanical effect.) The Leader treats every unfamiliar party as a description to be checked against something already known. He does not forget faces, gear, or direction of travel once observed.

**Mounted Combatant (warhorse).** While mounted, the Leader has advantage on melee attack rolls against any unmounted creature smaller than its mount.

### Actions

**Multiattack.** The Leader makes two longsword attacks.

**Longsword.** *Melee Weapon Attack:* +5 to hit, reach 5 ft. (10 ft. if mounted and charging), one target. *Hit:* 8 (1d8+3) slashing damage, or 9 (1d10+3) if used two-handed.

### Bonus Actions

**Command.** The Leader directs one Rider within 30 ft. that can see and hear him. That Rider gains advantage on its next attack roll or ability check before the start of the Leader's next turn.

---

## Doctrine

**Core doctrine:** This is not a hunt. It is law enforcement with cavalry advantage, operating in territory it controls completely. The patrol does not need to win decisively to win — it needs the encounter to end with the party choosing not to do that again.

**If the party is merely wary or evasive:** The patrol passes without incident. No check required. This is the expected, default outcome of the scene and should be true the overwhelming majority of the time this encounter is run.

**If the party is hailed or questioned politely:** The Leader answers briefly and moves on (see prose beat already drafted). No combat risk.

**If the party is aggressive, threatening, or attacks:**
- Round 1: The Leader uses **Command** to grant one Rider advantage, and the patrol closes with mounted charge advantage. This round should hurt — the intent is an immediate, unambiguous demonstration that this was the wrong call, not a slow escalation.
- The patrol does **not** pursue a fleeing party past the boundary of what "makes the point." If the party disengages or attempts to de-escalate after Round 1, the Leader accepts it — Mathr's law does not require dead strangers on the road, only compliant ones.
- The patrol does **not** kill outright unless directly and repeatedly attacked. A party that stands down mid-fight is arrested, questioned, and released with a warning and a note made — not executed. This is a deterrent scene, not a body-count scene; if a table gets here, the DM should look for the off-ramp actively.

**If a Rider or the Leader is dropped:** The rest do not break discipline or flee in disarray — they reform, and the encounter escalates in seriousness (this is now an incident that will be reported at the highest level, with consequences for the party well beyond this scene). This should feel like a door opening onto a much bigger problem, not a victory.

**Reporting behaviour:** Whether the party fights, evades, or passes cleanly, this patrol reports contact with strangers moving north to the nearest Mathr holding within the day. This is consistent with the "persons of interest" End Condition already established for this scene block — the party should assume, after this encounter, that their description is now circulating ahead of them.

## DM-Only Notes

- This adversary card exists as a safety net, not a plan. If your table handles Scene 3 as written — wary, cautious, or minimally engaged — this stat block should never see use.
- If you want the *threat* of the patrol to register without any dice at all, the "Unblinking Assessment" trait and the Leader's dialogue lines already carry that weight. Reach for the stat block only if a player forces the issue.
- Consider whether a Mathr Patrol becomes a recurring pressure later in the chapter (a second sighting near Valweg, now actively looking for the party by description) if this encounter goes loud — that would give this scene's stakes a payoff without requiring anyone to die here.
