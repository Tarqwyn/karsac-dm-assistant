---
id: scenes/c4s1-03-the-skalds-academy
proposal_type: scene
title: C4S1 — The Skalds' Academy
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-08-04T13:10:00.000Z'
gateway_build: null
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  Third scene of Chapter 4 Session 1, the session's first major investigation
  scene (65 minutes). The Truthspeaker's held message is released to Ragnfrid,
  who must choose how to handle giving a formal account to the Academy. In
  parallel, Maret and Xyrrathh face a copying dilemma over Academy-restricted
  archive material. Establish that the Truthspeaker has been missing for two
  days.
route_profile: state
related:
  chapters:
    - chapters/the-city-that-agreed
  sessions: []
  factions:
    - factions/skalds
  places:
    - places/valweg
  npcs:
    - npcs/the-truthspeaker
  items: []
  scenes:
    - scenes/c4s1-02-the-walk-through-valweg
    - scenes/c4s1-04-the-oath-keeper-sign
  adversaries: []
  threads: []
  events: []
promote_target: corpus/planning/scenes
summary: >-
  Ragnfrid receives the Truthspeaker's held message (Handout 1) and must choose
  how to give an account to the Academy. Maret and Xyrrathh face a parallel
  copying dilemma over restricted archive material. The Truthspeaker has been
  missing for two days.
name: C4S1 — The Skalds' Academy
type: scene
promoted_from: corpus/proposals/scenes/c4s1-03-the-skalds-academy.proposed.md
promoted_at: '2026-08-05T07:47:23.154Z'
---

# Scene 3 — The Skalds' Academy

## Scene Purpose

Deliver the session's first hard evidence — the Truthspeaker's own words — and force two linked decisions: how much of that evidence Ragnfrid commits to a formal institutional account, and how much archive access Xyrrathh secures through Maret. Both choices have tracked, lasting consequences.

## Scene Role

Major investigation scene with two parallel character-driven decisions. Allow **65 minutes**.

## Starting State

The party arrive at the Skalds' Academy. The Truthspeaker has not been seen for two days — known to the Academy staff, not yet publicly alarming.

## Opening Image

The Academy's archive halls: orderly, guarded, and — once the party are inside — quietly anxious in a way the staff are trying not to show.

## Dramatic Question

How much of what the party know will they put into a record that Mathr's council can later read, cite, or contest?

## Core Pressure

Every piece of evidence given to the Academy formally becomes part of an institutional record — powerful because it exists, dangerous because it can be read by anyone with access, including whoever the party can't yet rule out as compromised.

## Scene Spine

### Subscene 3.1 — The Truthspeaker's Message

**Summary:** Academy staff release the Truthspeaker's held message to Ragnfrid, and confirm the Truthspeaker has not been seen for two days.

**Order:** 1

**Purpose:** Deliver the session's first core clue (clue graph step 1) and set the session's central deadline pressure (the low bell meeting).

**Location:** The Skalds' Academy, a private reading room off the main archive hall.

**Pressure:** The message is time-sensitive by its own text ("Come at the low bell") — the party now know they have a deadline they didn't know about an hour ago.

**Choices:**

- Read the message immediately as a group, or have Ragnfrid read it privately first.
- Decide, provisionally, whether to honour "tell no officer of the council."

**Clues:**

- **Handout 1 — Truthspeaker's message to Ragnfrid** (deliver this text exactly):

  > Vane was moving what Mathr ordered moved.
  > I was wrong about the destination. The road south was not where the work ended. It was how the work disappeared.
  > The objects are anchors. Their replacements conceal absence; they do not repair it. Recovery is not enough. They must be returned to their proper places.
  > I have discovered why the annual words matter. That must be said in person.
  > Come at the low bell to the old speaking court. Bring those who stood with you. Tell no officer of the council.

- The Truthspeaker has not been seen in two days — Academy staff confirm this if asked, without alarm (they assume travel or seclusion, not danger).
- This message establishes clue graph step 1: Mathr ordered Vane's movement, and the replacement objects conceal absence rather than repairing it.

**Failure:** This message is not roll-gated or missable — it is handed to Ragnfrid directly by Academy staff as part of the Truthspeaker's own prior instructions. It cannot fail to be delivered.

**Exit State:** The party know where and when to be for the meeting that Scene 7 reveals never happens, and carry the session's central unresolved line: "I have discovered why the annual words matter."

#### Beats

1. Academy staff greet the party and confirm the Truthspeaker asked that this message be held for Ragnfrid specifically.
2. Deliver Handout 1 in full.
3. Confirm, if asked, that the Truthspeaker has been absent two days.
4. Let the party react and plan around the low-bell meeting.

#### Facts

- The Truthspeaker left explicit instructions to hold this message for Ragnfrid.
- The Truthspeaker has been absent two days as of this scene.
- "The annual words" are named but not explained here — see DM-Only Guidance.

#### Handouts

- Handout 1 — Truthspeaker's message to Ragnfrid (full text above).

### Subscene 3.2 — Ragnfrid's Account, and Maret's Archive

**Summary:** Ragnfrid must decide how to characterise events to the Academy's formal record; in parallel, Xyrrathh (through Maret) faces a copying dilemma over restricted archive material relevant to "twelve positions."

**Order:** 2

**Purpose:** Set `ragnfridd_account_state` and `xyrrath_maret_access`, both load-bearing for the rest of the session and for Chapter 4's later sessions.

**Location:** The Academy's formal record hall (Ragnfrid) and the restricted archive stacks (Xyrrathh/Maret), running in parallel.

**Pressure:** Ragnfrid's account becomes part of an institutional record Mathr's council can read; Maret's help is real but bounded by what the Academy will tolerate her granting without authorisation.

**Choices:**

- Ragnfrid gives a **restrained** account (facts only, no accusation), lodges **contradiction** (a full account naming Mathr's implication, formally preserved), or gives **withheld** (declines to give an institutional account at all).
- Xyrrathh/Maret pursue a **complete copy** of the restricted material, a **selected copy** (Maret chooses what's relevant), **supervised-only** access (safer, slower, more visible), or the party **refuse** archive access entirely.

**Clues:**

- Maret's fragment (whatever access level is chosen) indicates "twelve positions," not merely twelve objects — clue graph step 2. This clue is delivered regardless of access level chosen (see Failure).

**Failure:** Even under `refused` archive access, Maret still supplies the "twelve positions" clue verbally, cooler and without documentation. No access-level choice blocks this specific clue — only its depth and Maret's later usefulness change.

**Exit State:** `ragnfridd_account_state` and `xyrrath_maret_access` are set for the rest of the chapter.

#### Beats

1. Present Ragnfrid's account choice as a real institutional decision, not a roleplay flourish — narrate what happens to the words once spoken.
2. Present Maret's archive dilemma alongside it, in parallel or sequentially at the table's preference.
3. Deliver the "twelve positions" clue regardless of the access level chosen.
4. Record both resulting states.

#### Facts

- The Academy's formal record is readable by the council once lodged.
- "Twelve positions" implies structure, not just a count of twelve missing objects.

#### Handouts

- Ragnfrid's account options — DM quick-reference only (see Consequence Tables below); no player handout.

## Consequence Tables

### `ragnfridd_account_state`

| Value | Consequence |
|---|---|
| `restrained` | Ragnfrid retains continued institutional access at the Academy. Mathr can later cite the absence of any substantiated accusation against him in the council record. |
| `contradiction` | The full account is preserved alongside the institutional account. Ragnfrid's name and reputation become directly attached to the accusation — for good and ill. |
| `withheld` | No institutional record captures the party's account at all. Mathr's public version of events remains the principal formal record with nothing on file to contradict it. |

### `xyrrath_maret_access`

| Value | Consequence |
|---|---|
| `complete_copy` | Maret becomes an active ally going forward; Academy exposure/risk to her increases. |
| `selected_copy` | Access continues, but Maret may lack full context on what she's chosen to share. |
| `supervised_only` | Safer for Maret, but slower and more visible to the Academy's oversight. |
| `refused` | Maret still supplies the "twelve positions" clue verbally, but archive access is cooler and slower for the rest of the chapter. |

## Scene Exit State

The party leave the Academy holding the Truthspeaker's own words, a deadline (the low bell at the old speaking court), a partial sense of the scale of what's missing ("twelve positions"), and two now-fixed institutional consequences from how Ragnfrid and Maret were handled.

## DM-Only Guidance

**Must-deliver-without-roll:** Handout 1's full text, confirmation of the Truthspeaker's two-day absence, and the "twelve positions" clue are all delivered directly through NPC dialogue — none are roll-gated.

**Shortenable:** The Maret archive dilemma can be compressed to a single choice-and-consequence exchange if time is short; Ragnfrid's account choice should not be rushed — it is one of the session's four tracked state variables.

**Information boundary — do not reveal in this scene:** the Truthspeaker's current location, the full mechanism or effect of "the annual words" (only that they matter and the Truthspeaker discovered why), Qathar's name, or the complete twelve-position list. "I have discovered why the annual words matter" should land as a genuine unanswered hook, not a line the DM elaborates on.
