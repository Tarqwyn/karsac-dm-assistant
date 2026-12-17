---
id: adversaries/hired-muscle-north-road-second-attempt
proposal_type: adversary
title: 'Hired Muscle (North Road, Second Attempt)'
canonical: provisional
visibility: dm-only
source_prompt: >-
  Three hired local men attempt a second, more dangerous approach on the party
  on the road, following the inn theft. They still physically carry the pack
  stolen from the inn (containing the scroll case) — they haven't delivered it
  yet because they were also told to check two specific party members for
  something else before reporting back. They know the party is capable and
  dangerous — this is not a fair-fight doctrine. If they don't get a clean
  surprise round, they do not engage at all. If they do, the entire engagement
  lives inside that one round: surprise attacks on two targeted PCs, then an
  immediate Snatch and Run attempt, then full disengagement regardless of
  outcome. No second round of combat, ever. Success for the party means
  recovering the scroll case but learning the operation against them is active
  and ongoing. Failure means the thugs escape clean with both the original pack
  and anything newly grabbed, turning this into a cold trail rather than a
  pursuit.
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
  A second, more desperate attempt by the men who stole the scroll case —
  surprise-or-nothing doctrine, three attackers, one-round-only engagement,
  target-and-grab tactics.
reviewed: true
review_status: approved
reviewed_at: '2026-07-04T19:11:33.689Z'
status: promoted
promoted_at: '2026-07-04T19:14:07.761Z'
filing_note: >-
  Recovered during 2026-07-06 corpus audit: this content was previously
  filed under the filename hired-muscle-torweg-dockside-thugs.md/.proposed.md
  (an id/filename mismatch — the filename belonged to a different,
  earlier-attempt adversary). Renamed to match its own id. The
  "places/the-wrong-inn" dangling reference (no such place exists in the
  corpus) was also removed from related.places during this pass.
---
# Adversary: Hired Muscle (North Road, Second Attempt)

## Design Intent

These are the same men from the inn theft, returning because the job isn't finished — they still physically carry the pack with the scroll case, and haven't handed it off yet, because they were also told to check two specific party members for something else before reporting back. They know exactly how capable this party is, having watched them at the inn and on the road. That knowledge shapes everything: **they do not gamble on a fair fight, because they know they'd lose one.** The entire engagement lives inside a single round of combat — surprise attacks, then a grab attempt, then a clean break, win or lose. If they don't get genuine surprise in the first place, they never engage at all.

**Threat level:** Individually CR 1/2 each, but the encounter's real danger is entirely in the one round it gets — three attackers with Pack Tactics against two unwarned targets, followed immediately by a grab-and-flee attempt. This is a **spike-damage, smash-and-grab encounter**, not a sustained-attrition one.

**Use case:** A consequence encounter. Should only trigger this way if the party gives them the opening (no watch posted, careless positioning, isolated targets). If the party is alert, this should not happen as written — see Doctrine.

## Mechanical Base

**Base:** `monsters/srd-2014/thug`, retained as scaffold; damage and traits adjusted for spike-round lethality and a hard one-and-done engagement structure.

## Adaptation Summary

- **Kept:** Pack Tactics, Multiattack framework, Mace as primary weapon.
- **Changed:** Mace damage set to 1d8+2. Multiattack corrected to allow Mace or Throwing Spike in any combination.
- **Removed:** Prepared Cover, Mapped Exits (settlement-only, don't apply on an open road), Crowd Break (requires a crowd; none exists here), Information First (previous version referenced documents they don't carry — replaced with the wrist tally mark only).
- **Added:** **All-In Doctrine** (surprise-or-nothing engagement gate), **One Round Only** (hard disengage after the grab attempt regardless of outcome), **Snatch and Run** (bonus-action item grab).

---

## Stat Block — Hired Muscle

*Medium humanoid (human), neutral*

**Armour Class** 12 (leather armor, shield)
**Hit Points** 27 (5d8+5)
**Speed** 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 15 (+2) | 12 (+1) | 13 (+1) | 10 (+0) | 10 (+0) | 10 (+0) |

**Skills** Stealth +3, Intimidation +2
**Senses** passive Perception 10
**Languages** Common
**Challenge** 1/2 (100 XP each) · Proficiency Bonus +2

### Traits

**Pack Tactics.** Advantage on an attack roll against a creature if at least one ally is within 5 feet of that creature and isn't incapacitated.

**All-In Doctrine.** This creature only attacks a target it has surprised. If it fails to gain surprise on its intended targets, it does not engage — it withdraws immediately and the encounter ends without combat.

**One Round Only.** This creature disengages and flees at full speed immediately after its Snatch and Run attempt (successful or not), or at the end of the first full round of combat if no grab was attempted. It does not return to fight a second round under any circumstances.

**Snatch and Run.** As a bonus action, this Hired Muscle can attempt to seize a pack, satchel, or held item from a creature within 5 feet that is incapacitated, surprised, or unable to act. If the target is able to act and resist, it must succeed on a DC 13 Strength (Athletics) or Dexterity (Acrobatics) save (target's choice) to prevent the item being taken. On a success (the thug's), the item is removed from the target and the Hired Muscle can immediately move up to its speed without provoking opportunity attacks. This does not grapple or restrain the creature — only the item changes hands.

**Marked Wrist.** Carries a single waxed tally mark, the payer's mark. If captured, this can be scrubbed or destroyed as an action before it's examined.

**Carrying the Pack.** One of the three thugs (DM's choice, typically whichever is positioned safest) carries the original pack stolen from the inn, containing the scroll case. If this creature is forced to prioritise its own escape — reduced below half HP, cut off from a clean retreat path, or facing immediate lethal pressure — it drops the pack rather than risk being caught holding it.

### Actions

**Multiattack.** Makes two attacks, using Mace or Throwing Spike in any combination.

**Mace.** *Melee Weapon Attack:* +4 to hit, reach 5 ft., one target. *Hit:* 6 (1d8+2) bludgeoning damage.

**Throwing Spike.** *Ranged Weapon Attack:* +3 to hit, range 20/60 ft., one target. *Hit:* 4 (1d4+2) piercing damage. Target must succeed on a DC 11 Constitution save or speed reduced by 10 ft. until end of next turn.

### Bonus Actions

**Snatch and Run** (see Traits).

---

## Doctrine

**The core rule: this encounter is binary, and it only ever gets one round of combat.** Either the thugs achieve genuine surprise and the entire engagement — attacks, grab attempt, and full retreat — happens in that single round, or they never engage at all.

**Determining surprise (DM, before the encounter):** If the party has posted any kind of watch, kept both suspected targets escorted rather than isolated, or made any Perception/Survival check related to being followed since the inn, surprise fails automatically. If the party has done none of these things, surprise succeeds.

**If surprise succeeds:**
All three thugs focus the two PCs they suspect are carrying what's still wanted — split roughly 3 attacks between the two targets. Pack Tactics grants advantage against surprised targets. Run this honestly: expect most of these to connect, landing roughly a third to half of a typical level-4 character's HP on each of the two targets, without threatening to drop anyone outright.

**Immediately after (same round):** whichever thug is best positioned attempts **Snatch and Run** on the more vulnerable of the two targets, going for whatever they're carrying.

**One round only.** Win or lose the grab, all three thugs disengage and flee the instant the grab attempt resolves. There is no second round of combat, no regrouping, no further attacks. If the grab failed and pursuit is immediately effective, the thug carrying the original pack drops it to save himself rather than risk capture holding stolen goods.

**If surprise fails:** No combat occurs at all. The party may notice signs of having been watched, but the encounter ends here — a sufficiently cautious party should be able to pass through this scene without ever knowing how close it came.

## Two Outcomes

**Success — the party recovers the scroll case:** Effective, fast pressure in the single round available (a readied action, decisive damage, blocking the retreat) forces the pack-carrier to drop it rather than risk capture. The party gets the scroll case back, but the encounter itself is the real information: someone sent a second, more dangerous team specifically to check two named party members for something else. This should land as confirmation that the operation against them is active and ongoing, not a one-off theft — an unsettling win.

**Failure — the thugs escape clean:** The Snatch and Run succeeds, and the party can't stop the retreat inside the one round of combat they have. All three vanish into the mist with both the original pack (scroll case included) and whatever was just grabbed. There is no further trail to follow from this encounter — footprints and pursuit are spent. This converts the thread from a chase into an investigation: the party now has to work out who these men were and where they went, rather than simply catching up to them.

## DM-Only

**Practical run-through — round 1, initiative, and surprise:**

Roll initiative for everyone, including all three thugs, even though the outcome of the ambush itself is already decided by the fiction (it happens). Initiative in round 1 isn't deciding *whether* the ambush lands — it's deciding two narrower things:

1. **Where the one unsurprised PC (highest passive Perception) falls in the order.** This character is fully unrestricted — full action, bonus action, movement, reaction — regardless of when their turn comes up. If they act before the thugs, they get a genuine chance to do something before the attacks land (ready an action, strike first, try to intercept). If they act after, they're responding to a fight that's already partly or fully unfolded.
2. **What the surprised PCs can do on their round-1 turn.** Surprise removes the **action** and the **reaction** only — it does *not* remove movement. So each surprised PC, on their turn, can still move (reposition, step back, close distance) but cannot attack, cast, Dodge, use an item as an action, or take a reaction (no opportunity attacks, no triggered defenses). Have each player simply declare a move or hold position, then pass to the next turn.

From round 2 onward, everyone acts with full normal options — this is where the party's actual response (fighting to stop the grab, chasing the flee) begins. Since this table rerolls initiative every round, round 2's order is a fresh contest — don't assume the thugs automatically get the first move in the flee just because they acted first in round 1.

**Chase mechanics (round 2 onward, if pursuit is attempted):**
- Base speeds are likely equal, so a straight footrace doesn't favour either side by default — terrain does. Use the mist and hollow (already established as heavily obscuring) to the thugs' advantage: once a fleeing thug breaks line of sight, have it roll Stealth against the pursuing PCs' (active) Perception to maintain contact. Losing that contest means the party is now guessing at a direction, not chasing a visible target.
- The thugs know this ground; the party doesn't. Consider requiring a Dexterity save or Survival check for pursuing PCs to avoid difficult terrain (roots, uneven footing, tangled undergrowth) while the thugs move through it at full speed.
- If a PC has a genuine speed or mobility advantage (Dash-capable class feature, spell, etc.) and earns the catch through resource expenditure, let it succeed — this should be winnable through good, committed play, not an unwinnable rubber-band chase.
- Decide before it comes up what "catching" a thug actually triggers: given their whole doctrine is avoiding a fair fight, a cornered thug should likely surrender the pack or attempt exactly one desperate action before yielding or going down — not restart a full three-on-party combat.

**Other notes:**
- Same anonymous "Smoothing pattern" payer as the inn theft — this encounter should deepen the sense of ongoing interest, not answer who's behind it, regardless of outcome.
- If a thug is captured and calmly questioned (not the one who fled with goods), he'll confirm: he was told the first pack might not have had "the specific thing," and was sent to check two people specifically believed likely to carry it. He doesn't know why those two, or what "the specific thing" is beyond a vague description passed down the same anonymous chain as the inn job.
- If the party fails to recover the scroll case, decide now whether it's recoverable later (a dead drop, a second interception opportunity) or genuinely lost to the campaign until much later — this materially changes how hard the party should be allowed to chase the seek-and-destroy thread afterward.
