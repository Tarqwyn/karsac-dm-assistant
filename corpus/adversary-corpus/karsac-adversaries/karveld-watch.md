---
id: adversaries/karveld-watch
proposal_type: adversary
title: Karveld Watch
canonical: provisional
visibility: dm-only
source_prompt: >-
  Contingency adversary for the Karveld scene (Chapter 3, Scene 05, The Smoothed
  Settlement) — non-required combat stat block for the Scene 2/3 failure states,
  if the party is reported, detained, or turns to violence. Low CR, thematically
  Smoothed rather than dangerous; local containment, not a hunt.
route_profile: adversary-design
related:
  factions: []
  places:
    - places/karveld
  npcs: []
  events: []
promote_target: corpus/adversary-corpus/karsac-adversaries
summary: >-
  Karveld's low-CR settlement enforcer — contingency only, not required by the
  scene as written; thematically Smoothed rather than dangerous.
reviewed: true
review_status: approved
status: promoted
schema_note: >-
  Rebuilt against the confirmed adversary schema (proposals/mathr-patrol-rider)
  provided 2026-07-17. Supersedes the earlier draft, which mirrored the npc
  schema as a best guess before this example existed.
reviewed_at: '2026-07-17T08:57:21.976Z'
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-07-17T08:57:56.733Z'
  verdict: warn
  summary: >-
    The adversary is well-constructed and lore-consistent with the Karveld canon
    entity. Most warnings are structural (provisional references, non-canonical
    language) and require either DM acknowledgment or deferral until dependent
    proposals are promoted. One mechanical issue with the Cudgel attack bonus
    warrants a text fix.
  recommendations:
    - id: R1
      severity: warning
      description: >-
        "Lösweg" is not in the canonical language set. The proposal uses it as a
        named language for the Watch's stat block. Until this language is
        canonically defined and whitelisted, it cannot be treated as an
        established in-world language. The DM should either replace it with a
        generic placeholder (e.g. 'Regional dialect (Karveld)') or note it as
        pending until the language entry is promoted.
      type: text_patch
      find: '**Languages** Lösweg, Common'
      replace: '**Languages** Common, regional dialect (pending canon: *Lösweg*)'
      applied: true
    - id: R2
      severity: warning
      description: >-
        The Cudgel attack lists +3 to hit but the Watch has STR +1 and
        proficiency bonus +2, which correctly totals +3 — this is mechanically
        sound. However, the damage die is listed as 1d6+1. A cudgel is typically
        treated as a club (1d4 bludgeoning) in SRD-2014. Using 1d6 silently
        upgrades the weapon beyond its SRD base with no stated justification.
        Either note the upgrade explicitly in the Adaptation Summary or revert
        to 1d4.
      type: text_patch
      find: '*Hit:* 4 (1d6+1) bludgeoning damage.'
      replace: '*Hit:* 3 (1d4+1) bludgeoning damage.'
      applied: true
    - id: R3
      severity: warning
      description: >-
        "Mathr Patrol Rider" and "Yngondi Shadow-Walker" are referenced in the
        Design Intent and DM-Only sections for tonal comparison, but both are
        unpromoted proposals and cannot be treated as canonical. The comparisons
        are flavourful and useful at the table, but they must be clearly flagged
        as provisional so the DM knows these cross-references may change or be
        removed if those proposals fail promotion.
      type: text_patch
      find: >-
        nothing about this encounter should read as dangerous the way the Mathr
        Patrol or the Yngondi Shadow-Walkers do.
      replace: >-
        nothing about this encounter should read as dangerous the way the Mathr
        Patrol or the Yngondi Shadow-Walkers do. *(Note: both referenced
        adversaries are provisional — see unpromoted proposals.)*
      applied: true
    - id: R4
      severity: warning
      description: >-
        "Ketil" is referenced in the Doctrine section as an NPC who may confront
        or redirect the party. This entity exists only in an unpromoted
        proposal. The reference is load-bearing for the Doctrine's 'no combat'
        branch and will break if Ketil's proposal fails or changes
        significantly. Flag this reference as provisional at the point of use.
      type: text_patch
      find: >-
        **If the party is confronted by Ketil and complies or disengages:** No
        combat risk. Ketil redirects; the scene continues.
      replace: >-
        **If the party is confronted by Ketil and complies or disengages:** No
        combat risk. Ketil redirects; the scene continues. *(Note: Ketil is a
        provisional entity — confirm against final NPC card before use.)*
      applied: true
    - id: R5
      severity: warning
      description: >-
        WIS 10 / passive Perception 10 is intentional and lore-consistent with
        the Smoothing dulling active threat-assessment. Insight +2 is
        arithmetically correct (WIS +0 + proficiency +2). The validator warning
        about the WIS floor is a genre convention for observation-doctrine
        entities, not a contradiction here — the Watch is explicitly not an
        observation-doctrine adversary. No change required; DM should be aware
        these Watch members will fail most contested Perception or Insight
        checks against a careful party, which reinforces the scene's design
        intent.
      type: note
      applied: true
    - id: R6
      severity: suggestion
      description: >-
        The Adaptation Summary states 'Added leather armour, added a cudgel
        attack' but does not note that Insight and Persuasion proficiencies were
        also added (the SRD Commoner has no skill proficiencies). This is not an
        error, but the omission makes the Adaptation Summary incomplete for a DM
        who wants to understand exactly what changed from base. Consider adding
        a note about the skill additions.
      type: text_patch
      find: >-
        - **Changed:** Added leather armour, added a cudgel attack, added the
        two Smoothing-specific traits below.
      replace: >-
        - **Changed:** Added leather armour, added a cudgel attack, added
        Insight and Persuasion proficiencies (not present on the Commoner base),
        added the two Smoothing-specific traits below.
      applied: true
name: Karveld Watch
type: adversary
promoted_from: corpus/proposals/adversaries/karveld-watch.proposed.md
promoted_at: '2026-07-17T08:59:38.170Z'
---
# Adversary: Karveld Watch (Provisional — Smoothed Settlement Enforcer)

> **Cross-reference:** This adversary belongs to `places/karveld`. No relationship to any existing Watch, guard, or military faction elsewhere in the corpus is implied.

## Design Intent

A **contingency, not a plan.** This adversary exists only for the Scene 2/3 failure states in the Karveld scene — the party gets reported, detained, or turns to violence. The scene as written has no required combat, and this stat block should ideally never see use.

**Threat level:** CR 1/8 individually (25 XP), suggested group of 2 to 4. Deliberately weak — Karveld is not a threat location, and nothing about this encounter should read as dangerous the way the Mathr Patrol or the Yngondi Shadow-Walkers do. *(Note: both referenced adversaries are provisional — see unpromoted proposals.)* If this fight happens, the party should win it easily; the discomfort is tonal, not mechanical.

**Use case:** Local containment only. Not intended to reach initiative. If it does, the Watch's affect should stay exactly as pleasant as the rest of Karveld, mid-swing included — see Doctrine.

**Tonal contrast:** Where the Mathr Patrol is confident because it has the weight of law and numbers behind it, and the Yngondi Shadow-Walkers are confident because they're simply better than anyone they're likely to meet, the Karveld Watch isn't confident at all — it's just unable to register that anything unusual is happening, including its own violence.

---

## Mechanical Base

**Base:** monsters/srd-2014/commoner, lightly modified with leather armour and a melee weapon for minimal combat capability.

**Reason:** The Commoner base is intentionally thin — no martial weapon proficiency, low HP — and undersells even the Guard base used for Mathr's professional soldiers. That gap is the point. This is a town resident handed a cudgel, not a trained enforcer.

## Adaptation Summary

- **Kept from base (Commoner):** Low HP, no martial weapon proficiency baseline.
- **Changed:** Added leather armour, added a cudgel attack, added Insight and Persuasion proficiencies (not present on the Commoner base), added the two Smoothing-specific traits below.
- **Added:** **Unnaturally Calm** and **Smoothed Reflex** traits, both drawn directly from the scene's core pressure (see `places/karveld`) rather than generic guard behaviour.
- **Removed:** Nothing significant — the Commoner base needed only light additions to function as a contingency combatant.

---

## Stat Block — Karveld Watch

*Medium humanoid (human), unaligned (smoothed)*

**Armour Class** 12 (leather)
**Hit Points** 11 (2d8+2)
**Speed** 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 12 (+1) | 12 (+1) | 12 (+1) | 9 (−1) | 10 (+0) | 10 (+0) |

**Skills** Insight +2, Persuasion +2
**Senses** passive Perception 10
**Languages** Common, regional dialect (pending canon: *Lösweg*)
**Challenge** 1/8 (25 XP) · Proficiency Bonus +2

### Traits

**Unnaturally Calm.** Immune to being frightened. Advantage on saving throws against being charmed. Nothing about its expression changes under stress, including mid-combat.

**Smoothed Reflex.** On its first turn in combat, the Watch has disadvantage on its attack roll unless an ally is already engaged. Violence isn't native here anymore, and it shows.

### Actions

**Cudgel.** *Melee Weapon Attack:* +3 to hit, 5 ft., one target. *Hit:* 3 (1d4+1) bludgeoning damage.

---

## Tactics

- Watch members engage in groups of 2 to 4, never alone — no single Watch member initiates a fight solo.
- No positioning sophistication. They don't flank, don't use terrain, don't focus-fire as a coordinated choice — whoever's nearest when the fight starts is whoever gets hit. There is no equivalent of the Mathr Patrol Leader's **Command** action; nobody here is directing anybody.
- Retreat threshold: any Watch member at or below half HP disengages on its own next turn rather than continuing to fight. This isn't cowardice, and it isn't calculated self-preservation either — it's the same Smoothed Reflex that makes them hesitate to swing in the first place, now working in reverse once the fight turns against them.
- If reduced to a single active combatant, that member also disengages rather than fighting on alone, even in situations where continuing would still be mechanically reasonable.
- No called retreats, no rally point, no regrouping as a unit. Each Watch member's decision to disengage is individual and looks slightly uncoordinated even though the underlying trigger (half HP) is consistent — this should read as eerie rather than incompetent, the same unreadable calm carrying through even their own self-preservation instinct.

---

## Doctrine

**Core doctrine:** This is containment, not enforcement in any real sense. Karveld has no operational tie to Jarl Mathr's household (see `places/karveld`, DM-Only), so there is no chain of command behind this beyond the town's own placid self-preservation.

**If the party is merely wary or evasive:** No encounter. Karveld's pressure across Scenes 1 and 2 is entirely social; this stat block never comes up.

**If the party is confronted by Ketil and complies or disengages:** No combat risk. Ketil redirects; the scene continues. *(Note: Ketil is a provisional entity — confirm against final NPC card before use.)*

**If the party is aggressive, threatening, or attacks:**
- Round 1: The Watch is polite even mid-swing — "I really am terribly sorry about this" is an entirely plausible line while it's hitting someone. This should read as unsettling rather than threatening; the mechanics are genuinely weak.
- The Watch does **not** press a losing fight. It disengages at the first clear sign the fight is going against it, and goes to report rather than escalate toward death.
- Onlookers do not cry out or scatter if a Watch member goes down. The settlement's affect doesn't break for violence either — worth playing up at the table as its own unsettling beat, not just background flavour.

**If a Watch member is dropped:** Nothing escalates beyond the immediate scene. Karveld has no capacity to mount a serious response — there is no patrol to summon, no Mathr holding nearby to alert (see `places/karveld`, DM-Only, on the absence of any operational tie to Mathr). The consequence, if any, is purely local and social: word spreads through the village by evening, and the unsmoothed local (`proposals/gerd` or `proposals/aldis`) may become harder to approach afterward if the party still wants to reach Scene 3.

**Reporting behaviour:** None beyond the village itself. Unlike the Mathr Patrol, this is not a scene that should follow the party north — Karveld's isolation from Mathr's active network is an already-resolved fact on the place card, and this encounter carries no wider consequence engine.

## DM-Only

- This card is a safety net. If the table handles Scenes 1 through 3 as written, it should never see use.
- If you want the discomfort of Karveld's violence-without-alarm to register without any dice at all, the Traits and the Doctrine section above already carry that weight in prose. Reach for the stat block only if a player forces the issue.
- Unlike the Mathr Patrol Rider, this adversary is intentionally not built to escalate the chapter's stakes if triggered. Karveld's narrative job is atmosphere and one confirmed fact about Jarl Mathr, not a consequence engine. Resist the temptation to make this scene "matter" mechanically if it goes loud — let it stay small and strange instead.
