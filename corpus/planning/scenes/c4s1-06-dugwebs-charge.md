---
id: scenes/c4s1-06-dugwebs-charge
proposal_type: scene
title: C4S1 — Dugweb's Charge
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-08-04T13:25:00.000Z'
gateway_build: null
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  Sixth scene of Chapter 4 Session 1 (30 minutes, post-break). The messenger (or
  the recovered packet) delivers a briefing and a partial Oath-keeper
  revelation. The party receive Dugweb's written charge and must decide whether
  to conceal it. The low bell confirms the party's lateness if they followed the
  Oath-keeper sign in Scene 4.
route_profile: state
related:
  chapters:
    - chapters/the-city-that-agreed
  sessions: []
  factions:
    - factions/house-mathr
  places:
    - places/valweg
  npcs:
    - npcs/king-dugweb
  items: []
  scenes:
    - scenes/c4s1-05-the-rope-yard
    - scenes/c4s1-07-the-meeting-that-does-not-happen
  adversaries: []
  threads: []
  events: []
promote_target: corpus/planning/scenes
summary: >-
  The party receive Dugweb's written charge (Handout 3), a partial Oath-keeper
  revelation, and a concealment choice over the packet. The low bell confirms
  whether following the Oath-keeper sign made them late.
name: C4S1 — Dugweb's Charge
type: scene
promoted_from: corpus/proposals/scenes/c4s1-06-dugwebs-charge.proposed.md
promoted_at: '2026-08-05T07:48:11.983Z'
---

# Scene 6 — Dugweb's Charge

## Scene Purpose

Deliver the second of the session's investigation clues (clue graph step 4) and a concrete concealment choice, while paying off Scene 4's timing branch honestly — lateness is a felt consequence, not a punishment.

## Scene Role

Debrief/briefing scene, intended as the session's post-break opener. Allow **30 minutes**.

## Starting State

Depending on Scene 5's outcome: either the surviving messenger briefs the party directly, or the party recover the packet from his coat lining after his death.

## Opening Image

The written charge, sealed and slightly worn from travel, waiting to be opened — a king's instructions arriving days ahead of the king himself.

## Dramatic Question

What do the party do with a written charge that was never meant for their eyes, and does their timing here cost them anything at the meeting they're already late for?

## Core Pressure

The charge is genuinely useful information and genuinely not theirs to have read — every choice about who learns its contents is a choice about trust.

## Scene Spine

### Subscene 6.1 — The Charge and the Bell

**Summary:** The party receive Dugweb's written charge, a partial revelation about the Oath-keeper line, and face a concealment choice, all while the low bell confirms their lateness if they followed the Scene 4 sign.

**Order:** 1

**Purpose:** Deliver clue graph step 4 (altered audience personnel, three-week deadline) and set `dugweb_messenger_state` fully alongside the concealment-related tracking.

**Location:** Wherever the messenger or packet ends up — a safehouse, the Academy, or another location depending on `dugweb_messenger_state`.

**Pressure:** Time (the low bell) and trust (what to do with a king's private instructions to his own agent).

**Choices:**

- Read the charge openly, share it selectively, or keep it entirely private within the party.
- Decide whether to reveal the messenger (if he survived) publicly, keep him hidden, or route him through the Academy or Maret.
- Decide whether Mathr is told anything about the packet's recovery.

**Clues:**

- **Handout 3 — Dugweb's written charge** (deliver this text exactly):

  > Observe the Jarl. Learn who speaks before him and who is no longer permitted to speak. Learn what has changed in the welcome prepared for me. Commit nothing to an official record until you know whose record it is.

  This establishes clue graph step 4: audience personnel around Mathr have been altered, and confirms the three-week deadline before Dugweb's arrival (`dugweb_arrival_clock`).
- A partial Oath-keeper revelation surfaces here — content drawn from Thorlakk's thread, tied to why the messenger's route passed the Oath-keeper mark in Scene 4. Keep this partial; do not resolve the full Oath-keeper lineage here (that belongs to later chapters/sessions).
- If the party followed the Scene 4 sign, the low bell rings while they are still handling this scene — confirming they will arrive late to the meeting Scene 7 reveals was never going to happen anyway. This should land as a felt consequence, not as a mechanical penalty.

**Failure:** None — this scene has no fail state. Every `dugweb_messenger_state` value (see table below) still delivers Handout 3's content, since the packet survives regardless of the messenger's fate.

**Exit State:** `dugweb_messenger_state` is set; the party carry Dugweb's written charge and the three-week clock is now explicit to them.

#### Beats

1. Establish who is briefing the party (messenger or recovered packet) based on Scene 5's outcome.
2. Deliver Handout 3 in full.
3. Offer the partial Oath-keeper revelation.
4. Ring the low bell if applicable, confirming lateness.
5. Let the party decide what to do with the charge and the messenger's visibility.

#### Facts

- Dugweb's audience personnel around Mathr have changed.
- The three-week clock to Dugweb's arrival is now explicit and player-known.

#### Handouts

- Handout 3 — Dugweb's written charge (full text above).

## Consequence Table — `dugweb_messenger_state`

| Value | Meaning |
|---|---|
| `alive_hidden_lodging` | Messenger survives, hidden in the party's own lodging. |
| `alive_academy` | Messenger survives, sheltered at the Academy. |
| `alive_maret` | Messenger survives, sheltered through Maret. |
| `alive_local_contact` | Messenger survives, placed with another local contact. |
| `alive_independent` | Messenger survives, acting independently of the party. |
| `dead_packet_recovered` | Messenger dies; packet recovered intact from the coat lining. |
| `dead_packet_compromised` | Messenger dies; packet recovered but partially compromised (damaged, read by an Operative, or otherwise degraded). |

Tracked separately alongside this value: whether the attackers know the messenger survived, whether Valweg's watch knows the party intervened, whether Mathr is told of the packet, and whether the party invoke Dugweb publicly.

## Scene Exit State

The party hold Dugweb's written charge, know the three-week clock explicitly, and carry a resolved `dugweb_messenger_state` plus the honest, non-punitive consequence of any lateness from Scene 4.

## DM-Only Guidance

**Must-deliver-without-roll:** Handout 3's text is delivered directly regardless of branch — the messenger's survival only changes who delivers it and how.

**Shortenable:** The partial Oath-keeper revelation can be trimmed to a single evocative line if time is tight; it is a thread for later sessions, not a clue this session depends on.

Do not let this scene resolve the full Oath-keeper lineage or explain "the annual words" — both remain outside this session's information boundary.
