---
id: scenes/c4s1-05-the-rope-yard
proposal_type: scene
title: C4S1 — The Rope Yard
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-08-04T13:20:00.000Z'
gateway_build: null
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  Fifth scene of Chapter 4 Session 1 (60 minutes) — layered combat/rescue
  encounter at Valweg's rope yard. Korvann automatically recognises the
  constructed nature of the trail. Timed threat with enemy withdrawal behaviour
  once dominated. Evidence recovered establishes organisation, not Mathr's
  direct command. Uses proposals/valweg-operatives as the opposing force.
  Assumes five level-4 characters unless the table's actual roster differs — see
  the linked opposing-force proposal's Balancing Placeholder and Scaling Knobs.
route_profile: state
related:
  chapters:
    - chapters/the-city-that-agreed
  sessions: []
  factions:
    - factions/losweg-council-inner
  places:
    - places/valweg
  npcs: []
  items: []
  scenes:
    - scenes/c4s1-04-the-oath-keeper-sign
    - scenes/c4s1-06-dugwebs-charge
  adversaries:
    - adversaries/valweg-operatives
  threads: []
  events: []
promote_target: corpus/planning/scenes
summary: >-
  Urgent rescue/evidence encounter at the rope yard. The party intervene to save
  Dugweb's messenger from Valweg Operatives. Korvann automatically recognises
  the trail as constructed. Evidence proves organisation, not Mathr's direct
  command.
name: C4S1 — The Rope Yard
type: scene
promoted_from: corpus/proposals/scenes/c4s1-05-the-rope-yard.proposed.md
promoted_at: '2026-08-05T07:47:55.661Z'
---

# Scene 5 — The Rope Yard

## Scene Purpose

Deliver the session's one combat set-piece as an urgent rescue, not a resource-exhaustion fight — protect Dugweb's messenger and/or the packet he carries, and gather evidence (clue graph step 3) that proves organised, state-adjacent opposition without proving Mathr's personal command.

## Scene Role

Combat/rescue encounter. Allow **60 minutes**, only played if the party followed the Oath-keeper sign in Scene 4.

## Starting State

The party arrive at Valweg's rope yard following the route mark, mid-pursuit: Valweg Operatives (see `adversaries/valweg-operatives`) are closing on a fleeing messenger.

## Opening Image

A working rope yard — drying frames, coiled stock, a crane over releasable cargo netting — turned into a chase, with a lone runner losing ground to four coordinated pursuers.

## Dramatic Question

Can the party save the messenger and secure the packet before the Operatives either finish the job or withdraw with it?

## Core Pressure

The Operatives are trained to withdraw, not fight to the death — the party's window to capture evidence or a prisoner is real but closing, and pressing too hard just accelerates the withdrawal without necessarily helping the messenger.

## Scene Spine

### Subscene 5.1 — Rescue at the Rope Yard

**Summary:** A timed combat/rescue against Valweg Operatives, built around the yard's terrain, with Korvann automatically reading the pursuit as constructed rather than opportunistic.

**Order:** 1

**Purpose:** Deliver the session's combat content, protect (or fail to protect) the messenger and packet, and gather clue-graph-step-3 evidence.

**Location:** Valweg's rope yard — waist-high rope-drying frames (partial cover), a storage shed with a failing barricade, a raised wall walkway, coiled-rope difficult terrain, a crane with a releasable cargo net, an obvious entrance and a concealed timber route (the Operatives' withdrawal path).

**Pressure:** Round-by-round escalation (see Battlefield Timing below) drives urgency without requiring a lethal outcome.

**Choices:**

- Prioritise the messenger, the packet, or capturing an Operative alive — the party can't optimise for all three at once.
- Use the yard's terrain (frames for cover, the net as a trap, the walkway for height) or ignore it and fight in the open.
- Pursue Operatives who begin withdrawing, or let them go and focus on the messenger/packet.

**Clues:**

- **Korvann** automatically recognises the pursuit as a constructed trail — the Operatives' positioning, timing, and knowledge of the yard show planning, not improvisation. Automatic, not roll-gated.
- Evidence recovered from the encounter (Operative equipment, tactics, and — if any are captured or interrogated — their testimony) establishes clue graph step 3: organised, state-adjacent operatives are involved. It does **not** establish who commands them beyond an intermediary — see `adversaries/valweg-operatives`, Interrogation/Capture.

**Failure:** See Continuity below — no outcome here blocks the rest of the session, only changes what evidence and personnel the party carry forward.

**Exit State:** The encounter ends in Operative withdrawal, defeat, or (rarely) full escape — the messenger's fate and the packet's location are set by `dugweb_messenger_state` (see Scene 6).

#### Battlefield Timing

- **Opening:** 2 Operatives pressure the messenger directly; 2 control the yard; 1 (the Lead, if present) controls the raised walkway.
- **End of round 1:** An Operative moves to the shed roof with oil, threatening to fire the shed/barricade.
- **End of round 2:** The storage-shed barricade begins failing.
- **If the party clearly dominates:** An Operative attempts to escape with the packet or any recoverable evidence, per Coordinated Withdrawal (`adversaries/valweg-operatives`).

#### Beats

1. Open on the chase already in progress — the party arrive mid-pursuit, not before it starts.
2. Run the Battlefield Timing triggers above.
3. Resolve the messenger's and packet's fates per the Continuity rules.
4. Allow capture/interrogation if the party corners an Operative.

#### Facts

- The Operatives are trained and coordinated, not fanatics — see `adversaries/valweg-operatives` Doctrine.
- The packet survives in the messenger's waxed coat lining even if he dies.

#### Handouts

- Rope-yard evidence summary — DM quick-reference only (see `adversaries/valweg-operatives`); no complete evidence handout until the party actually finds relevant items in play.

## Continuity on Failure or Partial Failure

- **Messenger dies:** Dugweb's charge (Scene 6) still proceeds — the packet survives in his coat lining.
- **An Operative escapes with the packet or evidence:** Does not erase the rest of the evidence trail; only changes what the party can later present.
- **Party spends extra time here:** Does not restore the Truthspeaker's availability at the old speaking court (Scene 7 proceeds as written) — it only changes how late the party arrives and how that lateness feels.

## Scene Exit State

The party carry organisational evidence against unnamed operators, a resolved (one of several possible) `dugweb_messenger_state`, and — if the messenger survived or the packet was recovered — access to Dugweb's written charge in Scene 6.

## DM-Only Guidance

**Must-deliver-without-roll:** Korvann's read on the constructed trail is automatic. The Battlefield Timing triggers are DM pacing tools, not checks the party can fail out of.

**Shortenable:** If time is short, compress to two rounds using the "end of round 2" barricade-failure trigger as the immediate opening state.

**Placeholder stats:** This scene uses the balancing-placeholder stat block in `adversaries/valweg-operatives` — confirm actual party size/level before play and scale per that file's Scaling Knobs.

Do not let this fight prove Mathr's personal order — see the adversary proposal's Interrogation/Capture section. The evidence ceiling here is "organised," not "commanded by Mathr."
