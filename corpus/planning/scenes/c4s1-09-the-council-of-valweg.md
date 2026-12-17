---
id: scenes/c4s1-09-the-council-of-valweg
proposal_type: scene
title: C4S1 — The Council of Valweg
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-08-04T13:40:00.000Z'
gateway_build: null
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  Ninth scene of Chapter 4 Session 1, the session's climactic public scene (60
  minutes). Public gratitude, Mathr's official account, an invitation to correct
  the record, a direct-challenge branch, a Truthspeaker question,
  character-specific revelations, and Mathr's offer. Two empty seats — Vane and
  the Truthspeaker. Mathr's questions are flexible DM prompts, not scripted
  dialogue.
route_profile: state
related:
  chapters:
    - chapters/the-city-that-agreed
  sessions: []
  factions:
    - factions/losweg-council-inner
  places:
    - places/valweg
  npcs:
    - npcs/jarl-mathr
  items: []
  scenes:
    - scenes/c4s1-08-the-summons-and-preparation
    - scenes/c4s1-10-valwegs-rightful-conclusion
  adversaries: []
  threads: []
  events: []
promote_target: corpus/planning/scenes
summary: >-
  The session's climactic public hearing. Mathr delivers public gratitude and an
  official account, invites correction, may face direct challenge, and makes his
  offer. Two empty seats — Vane and the Truthspeaker — mark what the official
  account cannot explain.
name: C4S1 — The Council of Valweg
type: scene
promoted_from: corpus/proposals/scenes/c4s1-09-the-council-of-valweg.proposed.md
promoted_at: '2026-08-05T07:49:16.536Z'
---

# Scene 9 — The Council of Valweg

## Scene Purpose

Bring every thread the party have gathered into direct, public contact with Mathr's own version of events — and let the party choose how hard to push against a frame that is, on its own terms, generous, plausible, and almost entirely true.

## Scene Role

Climactic public/social scene. Allow **60 minutes**.

## Starting State

The party arrive at the Council of Valweg, on the council's summons or Mathr's personal invitation per Scene 8.

## Opening Image

A full council chamber, the party seated with unusual honour, and two visibly empty seats that no one has explained.

## Dramatic Question

Will the party correct the record publicly, accept it, or challenge Mathr directly — and what does he do in response to each?

## Core Pressure

Mathr's frame is built to absorb correction without absorbing blame: Vane's acts are accepted as real and wrong; Mathr's own authorship of them is kept separate. Every piece of evidence the party raises has to work against that separation specifically, not just against "something is wrong here."

## Scene Spine

### Subscene 9.1 — Gratitude, Account, and Invitation

**Summary:** Mathr opens with public gratitude toward the party and delivers his official account of events, then formally invites correction.

**Order:** 1

**Purpose:** Establish clue graph step 7 — Mathr's frame accepts Vane's acts while separating his own authorship from them — and give the party their first real opening to respond.

**Location:** The council chamber, in open session.

**Pressure:** Social, not physical. Every word here is being recorded as the official account of this session's events.

**Choices:**

- Accept the account as given, correct specific details, or challenge it outright.
- Decide how much of the party's private evidence (the Truthspeaker's message, the rope-yard operatives, the messenger, the phial) to introduce publicly.

**Clues:**

- **Handout 7 — Mathr's official account:** delivered as DM performance/reference, not a player handout at this stage (see the handout artefact for full content) — Vane acted alone or under limited, deniable influence; the council (and by extension Mathr) is grateful to the party for preventing worse harm; nothing in the account requires Mathr's personal knowledge or order.
- This is clue graph step 7 directly: the hearing demonstrates Mathr's frame in action — Vane's acts are accepted, Mathr's authorship is kept separate.

**Failure:** None — this subscene cannot be failed, only navigated differently. Every branch (accept/correct/challenge) leads into Subscene 9.2.

**Exit State:** The party have stated their position relative to the official account, publicly, on the record.

#### Beats

1. Mathr's public gratitude, delivered warmly and specifically.
2. Mathr's official account (Handout 7), delivered as performance.
3. The formal invitation to correct the record.
4. The party's response, whatever form it takes.

#### Facts

- Mathr's account is generous toward the party and narrow about himself.
- Nothing here is stated as an outright lie — it's an accurate account with a deliberate gap.

#### Handouts

- Handout 7 — Mathr's official account (DM performance/reference; see handout artefact).

### Subscene 9.2 — The Empty Seats and Mathr's Offer

**Summary:** Two empty seats (Vane, the Truthspeaker) go unexplained until raised; character-specific revelations surface; Mathr makes his closing offer.

**Order:** 2

**Purpose:** Deliver clue graph step 8 (character-specific observations) and set `mathr_offer_state`.

**Location:** The same council chamber, continuing the hearing.

**Pressure:** The empty seats are a visible, unaddressed fact the party can choose to name or not — naming them is itself a form of challenge.

**Choices:**

- Ask about the two empty seats (Vane's and the Truthspeaker's) or let them pass unremarked.
- Reveal or withhold specific evidence (the private Truthspeaker message, the rope-yard operatives, the messenger, the phial); accuse Mathr directly or not; offer corrections to the official account; agree or decline to help locate Vane.
- Accept, accept-with-conditions, delay, or refuse Mathr's closing offer.

**Clues:**

- The two empty seats belong to Vane and the Truthspeaker — neither is explained by Mathr unless the party raise it.
- **Character-specific observations** (deliver as available, not all required in one pass):
  - **Ragnfrid:** the institutional language of Mathr's account has already travelled — phrasing the party recognise from the Academy's own record-keeping.
  - **Korvann:** Vane himself is the conspicuous trail — too visible, too easy to blame, in a way that reads as designed.
  - **Xyrrathh:** the decisive action was the objects' *removal from their positions*, not merely their movement south.
  - **Rowan:** Mathr's seat in this chamber stands, physically and structurally, over an older structural line — echoing Scene 2's architectural recognition.
  - **Thorlakk:** the recognised answering role — the one who should be able to speak for the Oath-keeper line in a hearing like this — is conspicuously missing from the chamber's formal audience.
- **Mathr's questions to the party** are DM-flexible prompts, not scripted dialogue — improvise them in the moment around what the party actually raised, using his established voice (see `npcs/jarl-mathr`).

**Failure:** None of the character-specific observations are roll-gated; deliver each as the relevant player's moment regardless of how the hearing has gone so far.

**Exit State:** `mathr_offer_state` is set (`accepted`, `accepted_with_conditions`, `delayed`, or `refused`), and the hearing closes.

#### Beats

1. Let the empty seats sit unremarked until someone raises them.
2. Deliver character-specific observations as natural beats tied to each character's engagement.
3. Improvise Mathr's questions around what the party actually revealed or withheld.
4. Deliver Mathr's offer and resolve `mathr_offer_state`.

#### Facts

- Vane's and the Truthspeaker's seats are both empty for reasons the hearing does not explain.
- Mathr's offer is genuine, not a trap — but its terms depend on what the party revealed.

#### Handouts

- None new; Handout 7 continues to apply from Subscene 9.1.

## Consequence Table — `mathr_offer_state`

| Value | Meaning |
|---|---|
| `accepted` | The party accept Mathr's offer as given. |
| `accepted_with_conditions` | The party accept but negotiate terms. |
| `delayed` | The party neither accept nor refuse — the offer stays open into later sessions. |
| `refused` | The party decline outright. |

Tracked alongside this value: whether the party revealed the private Truthspeaker message, accused Mathr directly, mentioned the rope-yard operatives, revealed the messenger, revealed or concealed the phial, offered corrections to the official account, and agreed to help locate Vane.

## Scene Exit State

The public record now includes whatever the party chose to add or withhold; `mathr_offer_state` is set; every character has had at least one direct, personal observation land in the room. The session moves to its closing scene.

## DM-Only Guidance

**Must-deliver-without-roll:** All character-specific observations in Subscene 9.2 are automatic character moments, not roll-gated clues — deliver them as the relevant player engages, not behind a check.

**Shortenable:** If time is short, deliver the character-specific observations as a single combined montage beat rather than five separate spotlight moments — but do not cut any of the five outright; each belongs to a different player.

**Do not reveal in this scene:** whether every council member knowingly serves Mathr, whether Vane acted willingly, under influence, or some mixture, or the final intended use of Brynja's missing anchor. Mathr's questions should probe the party without the DM using them to leak any of these boundaries.
