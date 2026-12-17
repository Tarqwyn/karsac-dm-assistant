---
id: encounter/c4s1-rope-yard
proposal_type: encounter
title: The Rope Yard
canonical: provisional
visibility: dm-only
status: promoted
created_at: '2026-08-04T14:05:00.000Z'
gateway_build: null
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  Mechanical encounter detail for Chapter 4 Session 1, Scene 5 (The Rope Yard) —
  an urgent rescue/evidence encounter, not a lethal set-piece. Cross- references
  adversaries/valweg-operatives for combatant statistics and
  scenes/c4s1-05-the-rope-yard for the narrative scene container. Placeholder
  numbers pending confirmed party size/level.
route_profile: encounter-design
related:
  chapters:
    - chapter-4
  sessions: []
  factions:
    - factions/losweg-council-inner
  places:
    - places/valweg
  npcs: []
  items: []
  scenes:
    - scenes/c4s1-04-the-oath-keeper-sign
    - scenes/c4s1-05-the-rope-yard
    - scenes/c4s1-06-dugwebs-charge
  adversaries:
    - adversaries/valweg-operatives
  threads: []
  events: []
promote_target: corpus/planning/scenes
summary: >-
  Mechanical detail for the rope-yard rescue: opponents trained to withdraw, a
  timed threat against Dugweb's messenger, and evidence that proves organisation
  without proving Mathr's direct command.
name: The Rope Yard
type: encounter
promoted_from: corpus/proposals/encounters/c4s1-rope-yard.proposed.md
promoted_at: '2026-08-05T07:46:23.460Z'
---

# Encounter: The Rope Yard

## Encounter Type

Urgent Rescue & Evidence Preservation

## Campaign Purpose

To deliver Chapter 4 Session 1's one combat set-piece as a rescue, not a
resource-exhaustion fight — protecting Dugweb's messenger and the written
charge he carries, while surfacing clue graph step 3 (organised,
state-adjacent opposition) without proving Mathr's personal command. This is
the mechanical companion to `scenes/c4s1-05-the-rope-yard`, played only if
the party followed the Oath-keeper sign in Scene 4.

## Cast

* **Operative Lead** (×0–1, scale per party size): Karsac adversary source: `adversaries/valweg-operatives`. Mechanical Base: monsters/srd-2014/veteran. Wants: recover or destroy the messenger's packet, extract the team if the fight turns. Knows: the tasking (intercept this messenger), an intermediary's identity. Must not know: Mathr's name or personal involvement.
* **Rope-Yard Operative** (×3–4, scale per party size): Karsac adversary source: `adversaries/valweg-operatives`. Mechanical Base: monsters/srd-2014/guard. Wants: complete the tasking, withdraw if it turns against them. Knows: basic tasking only. Must not know: anything above the intermediary.
* **Dugweb's Messenger:** non-combatant, fleeing. Wants: survive and deliver the charge. Knows: his charge's contents (Handout 3) and that he is being hunted. Must not know: who ordered the pursuit.

## Opening Beat

The party arrive at Valweg's rope yard mid-chase: a lone runner losing
ground to four coordinated pursuers among drying frames, coiled rope stock,
and a crane over releasable cargo netting.

## What the Opposition Wants

Recover the packet the messenger carries, or destroy it if recovery isn't
possible; avoid being identified or captured; withdraw once the fight turns
against them rather than fight to the death (see `adversaries/valweg-operatives`, Doctrine).

## What the Players Can Notice

* **"This wasn't luck — someone knew this man's route."** (Automatic for Korvann; DC 12 for others.)
* **"They're not trying to kill him outright — they're trying to stop him and take something."** (DC 12)
* **"These aren't street thugs — this is drilled, coordinated movement."** (DC 15)
* **"Whoever sent them isn't here, and these five don't seem to know who's above the person who briefed them."** (DC 18+, or via interrogation/capture.)

## Pressure Ladder

Low: Operatives close on the messenger; party has a window to intervene before he's caught.
Medium: Barricade at the storage shed begins failing (end of round 2); an Operative threatens fire from the shed roof (end of round 1).
High: If the party dominates, remaining Operatives attempt Coordinated Withdrawal with whatever they can recover.

## Checks and Mechanics

* **Perception:** (DC 12) To notice the pursuit's constructed nature before engaging. Success: party acts with full information on approach. Failure: party still intervenes, just without the read (Korvann gets it automatically regardless).
* **Athletics/Acrobatics:** (DC 12–15) To use yard terrain (drying frames for cover, the walkway for height, coiled rope as difficult terrain against pursuers).
* **Investigation:** (DC 15, post-combat) To recover useful evidence from Operative equipment or the yard itself.
* **Persuasion/Intimidation:** (DC 15, on a captured Operative) To extract operational knowledge — see `adversaries/valweg-operatives`, Interrogation/Capture, for the hard ceiling on what this can reveal.

## Player Choices

* **Prioritise the messenger:** direct action to shield/extract him; risks letting Operatives control the packet or escape with evidence.
* **Prioritise the packet:** risks the messenger's life if he's not also protected.
* **Prioritise capture:** try to take an Operative alive for interrogation; risks giving the others time to withdraw cleanly.
* **Use the terrain:** frames, walkway, net, and difficult ground can be turned to advantage or ignored.

## Outcomes

* **Success:** Messenger survives, packet recovered intact, at least one Operative captured or clearly identified as state-adjacent.
* **Partial Success:** Messenger survives but packet is compromised, or messenger dies but packet is recovered intact from his coat lining.
* **Costly Success:** Party wins decisively but takes real damage doing it; evidence recovered is thin.
* **Failure:** Messenger dies and packet is compromised — Dugweb's charge (Scene 6) is still deliverable per the coat-lining contingency, but degraded (see `scenes/c4s1-06-dugwebs-charge`, `dugweb_messenger_state: dead_packet_compromised`).

## Combat Fallback

If combat runs its full course, follow the Battlefield Timing in
`scenes/c4s1-05-the-rope-yard`: opening pressure on the messenger and yard
control, the round-1 shed-roof oil threat, the round-2 barricade failure,
and Coordinated Withdrawal once the party clearly dominates (see
`adversaries/valweg-operatives`).

## State Updates

* `dugweb_messenger_state` is set by this encounter's outcome — see the consequence table in `scenes/c4s1-06-dugwebs-charge`.
* Clue graph step 3 (organised, state-adjacent opposition) advances regardless of combat outcome, per the evidence recoverable from equipment and tactics alone.
* Whether Valweg's watch knows the party intervened, and whether Mathr is told of the packet, are tracked separately per the chapter outline's Consequence Tables.

## Follow-up Hooks

1. A captured or interrogated Operative's account of "an intermediary" becomes a loose thread for later chapters.
2. If an Operative escapes with part of the evidence, that thread can resurface in Sessions 2–3.

## Story Beat

The rope yard smells of tar and wet hemp. A man in travel-worn clothes
vaults a coil of rope, breath ragged, four pursuers closing with the
unhurried confidence of people who have done this before. He isn't shouting
for help — he's too busy staying alive to spend the breath.

## Pressure

**Low:** The Operatives spread to box the messenger against the shed rather
than simply chasing him down — this is containment, not a straight sprint.
**Medium:** An Operative scrambles onto the shed roof with a flask of oil;
the storage-shed barricade the messenger ducked behind starts to give.
**High:** If the fight turns hard against them, the Operatives stop trying
to win and start trying to leave — with whatever they can carry.

## Player Choice

* **Go straight for the messenger:** fastest way to protect him, but leaves the yard's terrain and any fleeing Operatives unaddressed.
* **Control the yard first:** slower, but denies the Operatives their planned positioning.
* **Try to take a prisoner:** viable, but every round spent trying to corner rather than neutralise an Operative is a round the messenger is more exposed.

## Complication

If the party is slow to engage, the shed-roof Operative's oil threat becomes
real — the barricade catches, forcing a choice between the fire and the
fight. If the party is loud or slow, off-screen it becomes more likely that
Valweg's watch learns the party intervened, which resurfaces as a tracked
consequence rather than an immediate complication.

## Consequence

* **Success:** The party has strong evidence and a live source; the Academy and council both become harder for Mathr's frame to fully control later.
* **Partial Success:** The party has real evidence but a weaker source or a degraded packet — Session 2/3 material accounts for this.
* **Costly Success:** The party is battered heading into Scene 6/7, which the DM should let show in pacing, not punish mechanically.
* **Failure:** The messenger's death is a real loss, but Dugweb's charge still reaches the party via the coat-lining contingency — see Fail-Forward Path.

## Fail-Forward Path

Even in the worst outcome — messenger dead, packet compromised, no
Operative captured — the party still receives Dugweb's written charge
(degraded but legible) and still carries Korvann's automatic read that the
pursuit was constructed. The investigation continues into Scene 6 and 7
regardless; only the texture and the party's standing with Valweg's watch
change.
