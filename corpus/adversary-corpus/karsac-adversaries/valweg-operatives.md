---
id: adversaries/valweg-operatives
proposal_type: adversary
title: Valweg Operatives
canonical: provisional
visibility: dm-only
status: promoted
source_prompt: >-
  State-adjacent operatives who intercept the party at the rope yard while
  pursuing Dugweb's messenger (Chapter 4, Session 1, "The City That Agreed").
  Trained, coordinated, and willing to withdraw — not fanatics and not a lethal
  set-piece meant to exhaust party resources. Their goal is to recover or
  destroy the packet the messenger carries and to remove evidence of
  organisation, not to fight to the death. They must read as organised and
  state-adjacent without proving Mathr's direct command — that link is
  deliberately withheld at this stage of the investigation (see
  proposals/chapters/the-city-that-agreed, Consequence Tables /
  dugweb_messenger_state). Placeholder stat block — party level for this
  campaign is not yet confirmed for a five-PC configuration; see Balancing
  Placeholder note below.
route_profile: adversary-design
related:
  factions:
    - factions/losweg-council-inner
  places:
    - places/valweg
  npcs: []
  events: []
promote_target: corpus/adversary-corpus/karsac-adversaries
summary: >-
  Coordinated, disciplined operatives sent to intercept Dugweb's messenger at
  the rope yard; trained to withdraw rather than fight to the death; evidence of
  organisation, not proof of Mathr's personal command.
name: Valweg Operatives
type: adversary
promoted_from: corpus/proposals/adversaries/valweg-operatives.proposed.md
promoted_at: '2026-08-05T07:42:11.842Z'
---

# Adversary: Valweg Operatives (Provisional — Balancing Placeholder)

> **Balancing Placeholder.** The implementation brief for this encounter
> (`Chapter_4_Session_1_Tracker_Artefact_Plan.md`, §4F) assumes five level-4
> characters "unless the tracker says otherwise," but no chapter-4 party
> roster or confirmed party level was found in the corpus at the time this
> proposal was written. The numbers below are a clearly marked starting point
> for DM tuning at the table, not final ready-to-play values. Confirm actual
> party size/level before the session and scale using the Scaling Knobs
> section.

## Design Intent

An **urgent rescue/evidence encounter, not a lethal set-piece.** The party
intervenes to save Dugweb's messenger and to preserve or recover the written
charge (Handout 3) before it is destroyed or stolen. The operatives are
professional and coordinated — they know the yard, they use its terrain, and
above all they are **willing to withdraw** once the fight turns against them
or once containment/destruction of the packet looks unlikely. They are not
suicidal and not fanatics.

**Threat level:** CR 1/2 individually (100 XP) for a Rope-Yard Operative, CR 1
(200 XP) for the Operative Lead. Suggested group of 4 Operatives + 1 Lead
(≈600 XP) as a starting point against five level-4 PCs — moderate-to-hard,
not deadly, consistent with a rescue encounter the party is meant to win.
Scale per the Scaling Knobs below.

**Use case:** Timed, layered combat/rescue built around the rope yard's
terrain (`the-rope-yard` scene). The operatives apply pressure to the
messenger from the opening round and begin controlled withdrawal once the
barricade fails or their numbers are thinned — see Doctrine.

**What this encounter proves, and what it must not:** Evidence recovered here
establishes that Vane's disappearance is backed by trained, coordinated,
state-adjacent operatives — not a single actor. It must **not** establish
that Mathr personally ordered this interception; the Operatives' knowledge is
strictly operational (see Doctrine and Interrogation/Capture).

---

## Mechanical Base

**Base:** monsters/srd-2014/guard (Operative), monsters/srd-2014/veteran
(Operative Lead), lightly modified for coordinated withdrawal behaviour and
yard terrain use.

**Reason:** The Guard base gives competent, professional combatants without
the raw lethality of a dedicated assassin or elite covert unit — appropriate
for "organised and dangerous" without reading as a boss fight. The Veteran
base gives the Lead enough durability and tactical range to coordinate a
five-body withdrawal without simply dying first.

## Adaptation Summary

- **Kept from base:** Guard/Veteran attack profiles and saves, unmodified.
- **Added:** **Coordinated Withdrawal** and **Trained, Not Fanatic** traits
  (below), both drawn directly from the brief's requirement that these
  operatives disengage rather than fight to exhaustion.
- **Removed:** Nothing significant from either base.

---

## Stat Block — Rope-Yard Operative

*Medium humanoid (human), unaligned*

**Armour Class** 16 (studded leather, shield)
**Hit Points** 22 (4d8+4)
**Speed** 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 13 (+1) | 14 (+2) | 12 (+1) | 10 (+0) | 12 (+1) | 10 (+0) |

**Skills** Athletics +3, Perception +3, Stealth +4
**Senses** passive Perception 13
**Languages** Common
**Challenge** 1/2 (100 XP) · Proficiency Bonus +2

### Traits

**Trained, Not Fanatic.** An Operative that drops below half HP, or that is
the last Operative standing with the Lead already withdrawn, attempts to
disengage on its next turn rather than continue fighting.

### Actions

**Shortsword.** *Melee Weapon Attack:* +4 to hit, 5 ft., one target. *Hit:* 6
(1d6+2) piercing damage.

**Light Crossbow.** *Ranged Weapon Attack:* +4 to hit, range 80/320 ft., one
target. *Hit:* 6 (1d8+2) piercing damage.

---

## Stat Block — Operative Lead

*Medium humanoid (human), unaligned*

**Armour Class** 17 (half plate)
**Hit Points** 39 (6d8+12)
**Speed** 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 14 (+2) | 14 (+2) | 14 (+2) | 12 (+1) | 13 (+1) | 12 (+1) |

**Skills** Athletics +4, Perception +3, Stealth +4, Persuasion +3
**Senses** passive Perception 13
**Languages** Common
**Challenge** 1 (200 XP) · Proficiency Bonus +2

### Traits

**Coordinated Withdrawal.** Once per encounter, as a bonus action, the Lead
may call a withdrawal: every Operative that can hear the Lead and is not
engaged in melee it cannot safely disengage from immediately begins moving
toward the concealed timber route (see Battlefield Features). The Lead itself
withdraws last, covering the retreat.

### Actions

**Multiattack.** The Lead makes two shortsword attacks.

**Shortsword.** *Melee Weapon Attack:* +4 to hit, 5 ft., one target. *Hit:* 6
(1d6+2) piercing damage.

**Command Withdrawal (Recharge after use, see trait above).**

---

## Scaling Knobs

- **Fewer than 5 PCs, or a depleted party:** Drop to 3 Operatives, no Lead
  (Lead's withdrawal call becomes a shouted order any Operative can act on at
  the DM's discretion).
- **5 full-strength PCs:** 4 Operatives + 1 Lead as written above.
- **Party dominates early:** Trigger Coordinated Withdrawal immediately
  rather than waiting for the round-2 barricade failure trigger in the scene
  artefact.
- **Do not** add additional Operatives beyond this range to "make it harder"
  — the brief is explicit that this is a rescue/evidence encounter, not a
  resource-exhaustion set-piece.

---

## Tactics

- Opening pressure and withdrawal timing follow the round-by-round structure
  defined in the rope-yard scene artefact (`scenes/c4s1-05-the-rope-yard`) —
  this stat block does not repeat that timing.
- Operatives never fight past the point of likely capture if withdrawal is
  possible. An Operative that cannot withdraw and cannot win surrenders
  rather than fights to the death.
- No Operative, including the Lead, carries anything that proves Mathr's
  personal involvement. They know their tasking (intercept the messenger,
  recover or destroy the packet, avoid being identified) and the identity of
  whoever gave them that tasking through at most one intermediary — never
  Mathr by name.

## Interrogation/Capture

A captured Operative (or the Lead) yields **operational knowledge only**:
that they were tasked to intercept a specific messenger and packet, roughly
when and by whom they were briefed (an intermediary, not Mathr), and that
this was one of several such taskings in Valweg recently. This is enough to
confirm organisation (clue graph step 3, see the chapter outline) but not
enough to prove Mathr's direct order (information boundary, same source).

## Continuity on Encounter Outcomes

- **Messenger dies:** Does not block Dugweb's charge — the packet survives in
  the messenger's waxed coat lining regardless (see `dugweb_messenger_state`
  in the chapter outline's Consequence Tables).
- **An Operative escapes with the packet or a piece of evidence:** Does not
  erase the rest of the evidence trail; it changes what the party can present
  later, not whether the investigation continues.
- **Party takes time securing the yard/questioning survivors:** Does not
  restore the Truthspeaker's availability at the old speaking court — it only
  changes how late the party arrives and how the following scenes feel, per
  the session's continuity rules.
