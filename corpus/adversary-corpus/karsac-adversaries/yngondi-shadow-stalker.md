---
id: adversaries/yngondi-shadow-stalker
proposal_type: adversary
title: Yngondi Shadow-Stalker
status: promoted
canonical: provisional
visibility: dm-only
source_prompt: >-
  A slightly stronger variant of the Yngondi Shadow-Walker (proposals/
  yngondi-shadow-walker), for the "big boss" prelude encounter following The
  Silent Approach — a different operational cell, same doctrine and tactics,
  modestly upgraded stat block. Three of this variant should produce a hard,
  threat level roughly double the party's Deadly threshold for a 5-PC level-4
  party (~5,100 effective XP against a ~2,500 XP baseline), while remaining
  survivable via the base creature's existing retreat doctrine rather than a
  fight-to-the-death design.
route_profile: adversary-design
related:
  factions:
    - shadow-walkers
  places:
    - places/the-road-north
    - places/valweg
  npcs: []
  events: []
promote_target: corpus/adversary-corpus/karsac-adversaries
summary: >-
  A modestly stronger Shadow-Walker cell variant — same organisation, doctrine,
  and tactics as the base Yngondi Shadow-Walker, with an incrementally tougher
  stat block. Built for the boss-prelude encounter following The Silent
  Approach.
reviewed: true
review_status: approved
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-07-17T14:58:42.855Z'
  verdict: fail
  summary: >-
    The proposal has three blocking structural failures: it is missing the
    required `## Mechanical Base`, `## Tactics`, and `## Adaptation Summary`
    sections. These must be added (or explicitly surfaced as inherited content)
    before promotion. There are also minor language-field warnings and a
    provisional entity reference to address.
  recommendations:
    - id: fix-missing-mechanical-base
      severity: error
      description: >-
        The required `## Mechanical Base` section is absent. For a delta/variant
        adversary, this section should explicitly name the base stat block being
        modified (including its source file, CR, and XP value) so the corpus
        validator and DM know exactly what foundation this adversary builds on.
      type: text_patch
      find: '## What''s Different From the Base Shadow-Walker'
      replace: >-
        ## Mechanical Base


        Base stat block: **Yngondi Shadow-Walker**
        (`proposals/yngondi-shadow-walker`), CR 3 (700 XP). The Shadow-Stalker
        is a direct numerical delta of that stat block; all traits, actions,
        bonus actions, and reactions not explicitly listed below are inherited
        unchanged from that file.


        ---


        ## What's Different From the Base Shadow-Walker
      applied: true
    - id: fix-missing-tactics
      severity: error
      description: >-
        The required `## Tactics` section is absent. The proposal states tactics
        are inherited wholesale from the base Shadow-Walker, but the corpus
        validator requires the section header to be present in every adversary
        document. A brief stub that explicitly defers to the base file satisfies
        the requirement.
      type: text_patch
      find: '## DM-Only — Encounter-Specific Notes'
      replace: >-
        ## Tactics


        *Inherited wholesale from `proposals/yngondi-shadow-walker`.*
        Target-priority logic, engagement sequence, use of Shadow Step for
        repositioning, retreat triggers (including the hard numeric 50% HP
        trigger described under DM-Only below), and all behavioural stages are
        identical to the base creature. The Shadow-Stalker is a more experienced
        operative, not a different doctrine — run it exactly as you would run
        the base Shadow-Walker, with the additional Parry reaction available on
        melee-heavy rounds.


        ---


        ## DM-Only — Encounter-Specific Notes
      applied: true
    - id: fix-missing-adaptation-summary
      severity: error
      description: >-
        The required `## Adaptation Summary` section is absent. This section
        should concisely list every change made from the base stat block so a DM
        can run the variant at a glance without cross-referencing the full diff
        prose.
      type: text_patch
      find: '## Stat Block — Yngondi Shadow-Stalker'
      replace: >-
        ## Adaptation Summary


        | Property | Base Shadow-Walker | Shadow-Stalker (this file) |

        |---|---|---|

        | Hit Points | 52 (8d8+16) | 60 (8d8+24) |

        | Armour Class | 15 | 16 |

        | Constitution | 14 (+2) | 16 (+3) |

        | Con saving throw | not proficient (base) | optionally add proficiency
        per DM discretion |

        | Reactions available | Wasteland Redirect, Crowd Break | Wasteland
        Redirect, Crowd Break, **Parry** (new) |

        | Approx. XP value | 700 (CR 3) | ~850 (between CR 3–4) |

        | Everything else | — | Unchanged |


        ---


        ## Stat Block — Yngondi Shadow-Stalker
      applied: true
    - id: warn-language-senses
      severity: warning
      description: >-
        The "What's Different" section lists "senses" as a kept-unchanged
        property using informal inline prose. The corpus language whitelist does
        not recognise "senses", "skills", or "saving throws." as valid language
        tokens. These appear to be plain-English descriptors in a prose
        sentence, not frontmatter language fields — no mechanical change is
        needed, but the phrasing should be clarified so future validators don't
        flag the stat block header entries.
      type: text_patch
      find: >-
        **Kept unchanged:** Doctrine, tactics, behavioural stages,
        target-priority logic, escape behaviour, morale, all traits not listed
        below, both actions, both existing reactions, languages, senses, skills,
        saving throws.
      replace: >-
        **Kept unchanged:** Doctrine, tactics, behavioural stages,
        target-priority logic, escape behaviour, morale, all traits not listed
        below, both actions, both existing reactions. Stat block fields not
        listed in the changes below (including sensory capabilities, skill
        bonuses, saving throw proficiencies, and spoken languages) are identical
        to the base Shadow-Walker.
      applied: true
    - id: warn-provisional-entity
      severity: warning
      description: >-
        The base entity `Yngondi Shadow-Walker`
        (`proposals/yngondi-shadow-walker`) is referenced as canonical but
        exists only as an unpromoted proposal. This adversary cannot be promoted
        to canon until the base Shadow-Walker is also promoted, because the
        Shadow-Stalker is explicitly a delta of it. The DM should promote the
        base Shadow-Walker first, then re-run validation on this file.
      type: note
      applied: true
reviewed_at: '2026-07-17T15:01:14.743Z'
name: Yngondi Shadow-Stalker
type: adversary
promoted_from: corpus/proposals/adversaries/yngondi-shadow-stalker.proposed.md
promoted_at: '2026-07-17T15:01:16.733Z'
---
# Adversary: Yngondi Shadow-Stalker

> **Cross-reference:** This is a variant of `proposals/yngondi-shadow-walker`. Everything not explicitly overridden below — Doctrine, Tactics, Behavioural Stages, Social/Investigation Use, Player-Safe Description, and the full DM-Only network/handler/interrogation apparatus — is inherited wholesale from that file. This document is a delta, not a replacement. A Shadow-Stalker is a member of a different operational cell, not a different kind of creature; treat it as the same organisation fielding its sharper people.

## Design Intent

"Just slightly better," not a full tier jump. The base Shadow-Walker at CR 3 (700 XP) is already lethal in numbers — three of them unmodified already produces boss-fight math (4,200 effective XP against a 5-PC party). This variant exists for the specific case where the *next* encounter needs to clear that bar again without repeating the same stat block verbatim, while staying recognisably the same faction and the same discipline.

**Threat level:** Individually valued at approximately 850 XP — between CR 3 and CR 4, deliberately not snapped to either table value. Three of this variant against a 5-PC level-4 party: 2,550 base XP × 2.0 (3-monster multiplier, standard party size) = **5,100 effective XP**, roughly double the party's Deadly threshold (~2,500). This is intentional for a "push them hard, prelude to worse" encounter — see DM-Only below for the survivability safety valve.

**Use case:** The boss-tier encounter following The Silent Approach. Not a recurring ambient threat like the standard Shadow-Walker — this cell is fielded once, deliberately, as an escalation.

---

## Mechanical Base

Base stat block: **Yngondi Shadow-Walker** (`proposals/yngondi-shadow-walker`), CR 3 (700 XP). The Shadow-Stalker is a direct numerical delta of that stat block; all traits, actions, bonus actions, and reactions not explicitly listed below are inherited unchanged from that file.

---

## What's Different From the Base Shadow-Walker

**Kept unchanged:** Doctrine, tactics, behavioural stages, target-priority logic, escape behaviour, morale, all traits not listed below, both actions, both existing reactions. Stat block fields not listed in the changes below (including sensory capabilities, skill bonuses, saving throw proficiencies, and spoken languages) are identical to the base Shadow-Walker.

**Stat block changes:**
- **Hit Points:** 52 (8d8+16) → **60 (8d8+24)** — CON improved from 14 (+2) to 16 (+3); same hit dice count, tougher constitution rather than more dice.
- **Armour Class:** 15 → **16** — superior tactical gear for a more experienced cell, not magical armour.
- **Constitution:** 14 (+2) → **16 (+3)** (drives the HP change above; also improves Constitution saving throws if the DM wants to add that proficiency, not required).

**One new reaction option added:**

**Parry.** *(New reaction, in addition to Wasteland Redirect and Crowd Break — still only one reaction per round, same as the base creature.)* When the Shadow-Stalker is hit by a melee attack, it can use its reaction to add 3 to its AC against that attack, potentially causing it to miss. This does not stack with Wasteland Redirect — the Shadow-Stalker chooses one reaction per triggering hit, same as always.

**Everything else — Wasteland Blade damage, Throwing Spike damage, attack bonus, Shadow Step, Lone Hunter, Unreadable, Wasteland Discipline, Mapped Exits, No Last Stand, Information First — is identical to the base Shadow-Walker.** Deliberately not stacking every available upgrade; this is a sharper cell, not a superweapon.

---

## Adaptation Summary

| Property | Base Shadow-Walker | Shadow-Stalker (this file) |
|---|---|---|
| Hit Points | 52 (8d8+16) | 60 (8d8+24) |
| Armour Class | 15 | 16 |
| Constitution | 14 (+2) | 16 (+3) |
| Con saving throw | not proficient (base) | optionally add proficiency per DM discretion |
| Reactions available | Wasteland Redirect, Crowd Break | Wasteland Redirect, Crowd Break, **Parry** (new) |
| Approx. XP value | 700 (CR 3) | ~850 (between CR 3–4) |
| Everything else | — | Unchanged |

---

## Stat Block — Yngondi Shadow-Stalker

*Medium humanoid (unknown), neutral*

**Armour Class** 16 (superior tactical gear, Dex)
**Hit Points** 60 (8d8+24)
**Speed** 40 ft., climb 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 14 (+2) | 18 (+4) | 16 (+3) | 13 (+1) | 16 (+3) | 10 (+0) |

**Saving Throws** Dex +6, Wis +5
**Skills** Acrobatics +6, Athletics +4, Perception +5, Stealth +8, Survival +5
**Damage Resistances** poison
**Senses** darkvision 60 ft., passive Perception 15
**Languages** Common
**Challenge** — approx. 850 XP individually (between CR 3 and CR 4; see Design Intent)

### Traits
*(identical to base — Wasteland Discipline, Shadow Step, Lone Hunter, Unreadable, Mapped Exits, No Last Stand, Information First)*

### Actions
*(identical to base — Multiattack, Wasteland Blade +6 to hit / 8 (1d8+4) slashing, Throwing Spike +6 to hit / 7 (1d6+4) piercing, DC 13 Con save or speed reduced)*

### Bonus Actions
*(identical to base — Cunning Action or Shadow Step)*

### Reactions
*(The Shadow-Stalker can use only one reaction per round, chosen from the three below.)*

**Wasteland Redirect.** *(identical to base)*

**Crowd Break.** *(identical to base)*

**Parry.** *(new — see above)*

---

## Tactics

*Inherited wholesale from `proposals/yngondi-shadow-walker`.* Target-priority logic, engagement sequence, use of Shadow Step for repositioning, retreat triggers (including the hard numeric 50% HP trigger described under DM-Only below), and all behavioural stages are identical to the base creature. The Shadow-Stalker is a more experienced operative, not a different doctrine — run it exactly as you would run the base Shadow-Walker, with the additional Parry reaction available on melee-heavy rounds.

---

## DM-Only — Encounter-Specific Notes

**This is not in the base Shadow-Walker file and applies specifically to running three of this variant as the boss-prelude encounter.**

**Party composition confirmed.** Mira (Paladin, Oath of the Crown) is confirmed present for this session, bringing the party to 5 combatants as assumed in the math above — but worth noting she's not a pure support caster propping up four real combatants. She's melee-capable in her own right, and Lay on Hands gives her genuine in-combat healing as a bonus action rather than costing a full turn and a spell slot. That's a real survivability buffer independent of the 50% HP retreat trigger below, not a redundant one — the encounter's difficulty was calculated assuming a standard 5-PC spread, and Mira likely performs above that baseline rather than at it.

**Survivability safety valve.** With 5,100 effective XP against a ~2,500 XP baseline, this encounter is built to be genuinely dangerous — individual character death is a real possibility on bad rolls. A full party kill should not be. Layer the base creature's existing "No Last Stand" doctrine with an explicit trigger for this specific fight: **any Shadow-Stalker reduced to 50% HP or below, or left fighting alone against the full party, disengages on its next turn rather than continuing to press.** This isn't a new rule bolted on — it's the existing doctrine (discipline over pride, retreat over pointless death) given a hard numeric trigger so it reliably fires as a safety valve rather than being a judgement call made mid-crisis when the table's tension makes it hard to remember to invoke.

**Action economy stays in the party's favour.** Three Shadow-Stalker turns against five PC turns keeps the fundamental math survivable even at this XP budget — the danger is in per-hit lethality (Ashvein piercing-resistance bypass, focused target priority per the base doctrine), not in being mechanically outnumbered.

**If your rolls run hot and theirs run cold:** the 50% HP retreat trigger is your natural off-ramp. Play it straight when it fires rather than having a Shadow-Stalker fight past it "for drama" — the whole point of setting the trigger now, before the session, is so it isn't negotiable in the moment.

**If your rolls run cold and theirs run hot:** consider that this encounter is deliberately above the standard Deadly threshold, and a single character going down is an expected, not exceptional, outcome of running it as designed. Stabilising a downed PC is a normal part of this fight, not a sign something's gone wrong.
