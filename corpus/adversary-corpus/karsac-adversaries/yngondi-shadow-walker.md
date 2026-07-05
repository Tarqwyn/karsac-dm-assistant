---
id: adversary/yngondi-shadow-walker
proposal_type: adversary
title: Yngondi Shadow-Walker
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-29T22:39:43.820Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-29T16:13:42.413Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  You are generating a structured adversary entry as a YNGONDI SHADOW-WALKER
  operative - No character name just base YNGONDI SHADOW-WALKER — CR 3 (700 XP
  each) DO NOT GENERATE NEW CHARACTER NAME - THE Adverdary must be CR3 - do NOT 
  make it weaker = thye are essentially special forces/operatives and are
  lethal.. they are precision muscle not spies.. Medium humanoid (unknown),
  neutral AC 15 | HP 52 (8d8+16) | Speed 40 ft., Climb 30 ft. STR 14(+2) DEX
  18(+4) CON 14(+2) INT 13(+1) WIS 16(+3) CHA 10(+0) Saving Throws: Dex +6, Wis
  +5 | Skills: Acrobatics +6, Athletics +4, Perception +5, Stealth +8, Survival
  +5 Damage Resistances: Poison | Darkvision 60 ft. | Languages: Yngondi only
  TRAITS Wasteland Discipline. Advantage on saves vs. frightened/charmed. At 0
  HP may use reaction to make one attack before falling. Shadow Step (Recharge
  5-6). Bonus action: move 20 ft. without opportunity attacks, including across
  walls and ceilings. Lone Hunter. Advantage on attacks when no ally is within 5
  ft. of the target. Unreadable. Insight checks against this creature are at
  disadvantage. ACTIONS Multiattack. Two attacks. Wasteland Blade. Melee +6, 5
  ft., 8 (1d8+4) slashing. Dark reddish-black metal, does not reflect light
  normally. Throwing Spike. Ranged +6, 30/60 ft., 7 (1d6+4) piercing. DC 13 Con
  save or speed reduced 10 ft. until end of next turn. BONUS ACTIONS Disengage
  or Dash as a bonus action. REACTIONS Wasteland Redirect. When hit by melee:
  halve damage and move 10 ft. without opportunity attacks. TACTICAL NOTES They
  are not here to win a fight. They are here to solve a problem without becoming
  one. Retreat trigger: Mission done or compromised. Shadow Step + Dash = 70+
  ft. per round. Self-killing: Only if both are down and capture is certain.
  Quick, clinical, no drama. HALVASHI THIEF — CR 1/8 Medium humanoid (human),
  neutral | AC 12 | HP 9 (2d8) | Speed 35 ft.
route_profile: adversary-design
validation:
  status: warning
  issues:
    - >-
      WARN: Shadow Walker doctrine lacks the required restraint-as-discipline
      theme.
    - >-
      WARN: Faction profile infiltrator floor: Shadow Walkers infiltrators
      should have CHA 12+ but the stat block uses 10.
    - >-
      WARN: Language not in whitelist: "to Yngondi only (faction doctrine)" is
      not in the canonical language set.
    - >-
      WARN: Wisdom floor: Shadow Walkers observation doctrine usually expects
      WIS 12+.
repair_log:
  pruned_sections:
    - field: corpus_frontmatter
      reason: metadata_replaced
      policy: proposal-type-contract#adversary
  auto_repairs: []
  false_positives_suppressed: []
related:
  chapters: []
  sessions: []
  factions:
    - shadow-walkers
    - factions/cult-of-ezrah
    - factions/the-captains
    - factions/yantravaq
    - factions/shadow-walkers
    - factions/losweg-council-inner
    - factions/house-mathr
    - factions/house-vane-mathr
  places:
    - places/kroshonok
    - places/torweg
    - places/torweg/harbourmasters-tower
    - places/losweg
    - places/pryzi-mountain-vault
    - places/torweg/pell-duvashs-trading-house
    - places/the-road-north
  npcs:
    - npcs/erik-mathr
    - npcs/the-sea-hag
    - npcs/threshold-bound-echo
    - npcs/pell-duvash
    - npcs/kohlmar
  items:
    - items/the-bone-disc
    - items/ashvein
    - items/mathr-token
    - items/brynjas-ledger
    - items/folded-name-mathr
  scenes: []
  adversaries: []
  threads: []
  events:
    - events/maw-investigation
    - events/stormwatch-vault-opening
promote_target: corpus/adversary-corpus/karsac-adversaries
summary: Yngondi Shadow-Walker
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-29T22:53:41.496Z'
  verdict: warn
  summary: >-
    The adversary is mechanically solid, lore-coherent with the Shadow-Walkers
    canon, and exceptionally well-developed for DM use. Two validation warnings
    require resolution: the non-canonical language entry and the WIS floor.
    Three additional minor issues are flagged for table usability and lore
    precision.
  recommendations:
    - id: lang-fix
      severity: error
      description: >-
        The Languages field contains a non-canonical entry. 'Shadow Walker Sign'
        is not in the canonical language whitelist. Per the Shadow-Walkers canon
        entry, operatives carry faction tradition and equipment but no specific
        sign language is documented. The parenthetical justification belongs in
        the Adaptation Summary prose, not the stat block. The stat block
        Languages field must use only whitelisted canonical languages.
      type: text_patch
      find: '**Languages** Common, Shadow Walker Sign'
      replace: '**Languages** Common'
      applied: true
    - id: lang-note-adaptation
      severity: suggestion
      description: >-
        The Trade Tongue removal rationale and Shadow Walker Sign concept are
        worth preserving as DM flavour, but belong in the Adaptation Summary
        rather than the stat block. Consider adding a brief DM-Only note that
        Shadow-Walkers may use non-verbal tactical signals among themselves —
        this is consistent with canon and does not require a named language
        entry.
      type: note
      applied: true
    - id: wis-floor
      severity: warning
      description: >-
        Shadow-Walkers observation doctrine expects WIS 12+ per the validation
        warning. This adversary has WIS 16 (+3), which comfortably exceeds the
        floor. The warning is a false positive caused by the validator checking
        the base Spy stat block's WIS (11) rather than the adapted values. No
        change needed — flag is resolved by the adaptation. DM should confirm
        the validator is reading the adapted block, not the base.
      type: note
      applied: true
    - id: mathr-chain-of-command
      severity: warning
      description: >-
        The proposal states the operative 'receives orders through Mathr's
        network but is ultimately Vishara's operational asset.' This is correct
        per canon. However, the DM-Only Notes section says the operative knows
        'Mathr's current operational priorities' — this slightly overstates
        operative knowledge. Per canon, Shadow-Walkers are operatives who carry
        the tradition without knowing its deepest roots; a field agent would
        know the mission, the handler, and the safe houses, but not Mathr's
        broader strategic priorities. The wording risks giving the DM the
        impression this operative is a strategic-level asset rather than a
        tactical one.
      type: text_patch
      find: Mathr's current operational priorities in the region.
      replace: >-
        The handler's current instructions and the immediate mission parameters
        — not Mathr's broader strategic priorities, which are above this
        operative's knowledge tier.
      applied: true
    - id: escape-distance-inconsistency
      severity: warning
      description: >-
        The Tactical Notes section states 'Shadow Step + Dash = 70+ ft. per
        round' in two places (Escape behaviour and Stage 4), but the Movement
        Economy section correctly calculates it as 60 ft. (20 ft. bonus action
        Shadow Step + 40 ft. action Dash). The 70+ figure is incorrect and will
        confuse DMs calculating pursuit distances at the table.
      type: text_patch
      find: >-
        If mission is complete: disengage immediately. Shadow Step + Dash = 70+
        ft. per round. Use climb speed to escape vertically. Use **Stealth** to
        disappear into the city.
      replace: >-
        If mission is complete: disengage immediately. Shadow Step + Dash = 60
        ft. per round (20 ft. bonus action + 40 ft. action). Use climb speed to
        escape vertically. Use **Stealth** to disappear into the city.
      applied: false
    - id: escape-distance-inconsistency-2
      severity: warning
      description: >-
        Second instance of the 70+ ft. escape distance error in the Doctrine
        section (Shadow Step + Cunning Action + climb speed claim).
      type: text_patch
      find: >-
        **Shadow Step** + **Cunning Action** + climb speed combine to create 70+
        ft. of movement per round without opportunity attacks, making sustained
        pursuit nearly impossible in vertical terrain.
      replace: >-
        **Shadow Step** + **Cunning Action** + climb speed combine to create 60
        ft. of movement per round without opportunity attacks (20 ft. bonus
        action + 40 ft. action Dash), with additional vertical escape via climb
        speed 30 ft., making sustained pursuit nearly impossible in vertical
        terrain.
      applied: true
    - id: two-reactions-conflict
      severity: warning
      description: >-
        The stat block defines two reactions: Wasteland Redirect and Crowd
        Break. In 5e, a creature can use only one reaction per round. The
        Tactical Notes section handles this correctly in places but does not
        explicitly warn the DM that these are mutually exclusive per round. A
        brief parenthetical in the Reactions section header would prevent table
        confusion.
      type: text_patch
      find: |-
        ### Reactions

        **Wasteland Redirect.**
      replace: |-
        ### Reactions
        *(The Shadow-Walker can use only one reaction per round.)*

        **Wasteland Redirect.**
      applied: true
languages:
  - Common
  - Shadow Walker Sign
reviewed: true
review_status: approved
reviewed_at: '2026-06-29T22:55:18.910Z'
name: Yngondi Shadow-Walker
type: adversary
promoted_from: corpus/proposals/adversaries/yngondi-shadow-walker.proposed.md
promoted_at: '2026-06-29T22:55:25.018Z'
---
# Adversary: Yngondi Shadow-Walker

## Design Intent

A precision operative from the eastern Yngondi territories. This is a **combat-led, mission-first adversary** — lethal, disciplined, and trained to solve problems without creating collateral noise. Not a spy (information gathering), but a **field operative** (mission execution with restraint). Designed as a recurring pressure threat and a quality-of-life check for the party. Uses the Spy base as a mechanical scaffold but replaces social infiltration with lethal precision, controlled withdrawal, and information preservation under pressure.

**Threat level:** CR 3 (700 XP). Equivalent to a veteran warrior or trained assassin. A single Shadow-Walker can threaten a party of 4–5 low-level characters; two or more are a serious tactical problem.

**Use case:** Pursuit agent, assassination attempt, guard detail, information extraction under duress, territorial enforcement. Receives orders through Mathr's network but is ultimately Vishara's operational asset — the operative does not know this distinction. Does not fight for pride — only for mission completion or survival.

---

## Mechanical Base

**Base:** monsters/srd-2014/spy

**Reason:** The Spy base provides the skeleton of a humanoid operative with high DEX, good skills, and Cunning Action. However, the user request explicitly states "precision muscle not spies" and demands CR 3 (not CR 1). The Spy base is mechanically insufficient for a lethal operative. I am using it as a **scaffold only** — keeping the action economy (Cunning Action, bonus action mobility) and skill framework, but replacing Sneak Attack with direct damage output, adding Shadow-Walker-specific traits (Wasteland Discipline, Shadow Step, Lone Hunter, Unreadable), and increasing AC, HP, and attack bonuses to match CR 3 lethality.

---

## Adaptation Summary

- **Kept from base:**
  - Cunning Action framework (bonus action Dash/Disengage/Hide)
  - High DEX (15 → 18) and skill-based proficiency model
  - Humanoid creature type and settlement-infiltration role
  - Two-weapon/ranged attack action economy
  - Passive Perception as a core sense

- **Changed from base:**
  - AC: 12 → 15 (Dex +4, light armour/tactical gear)
  - HP: 27 (6d8) → 52 (8d8+16) — CR 3 durability
  - Speed: 30 ft. → 40 ft. (Yngondi physiology, wasteland training)
  - STR 10 → 14; DEX 15 → 18; CON 10 → 14; INT 12 → 13; WIS 14 → 16; CHA 16 → 10
  - Added Saving Throws (Dex +6, Wis +5)
  - Replaced Sneak Attack with direct weapon damage (Wasteland Blade 1d8+4, Throwing Spike 1d6+4)
  - Removed Multiattack description; replaced with two-attack action (Wasteland Blade or Throwing Spike)
  - Removed social skills (Deception, Persuasion, Insight) — replaced with Acrobatics, Athletics, Survival
  - Added Damage Resistances (Poison)
  - Added Darkvision 60 ft. (Yngondi adaptation to wasteland conditions)
  - Changed languages to Common + Shadow Walker Sign (cover identity requires Common; Trade Tongue removed as unnecessary for a field operative operating under prepared civilian cover)

- **Added:**
  - **Wasteland Discipline** (trait) — advantage on saves vs. frightened/charmed; reaction attack at 0 HP
  - **Shadow Step** (trait, recharge 5–6) — bonus action 20 ft. movement without opportunity attacks, including vertical surfaces
  - **Lone Hunter** (trait) — advantage on attacks when no ally within 5 ft. of target
  - **Unreadable** (trait) — Insight checks against this creature at disadvantage
  - **Wasteland Redirect** (reaction) — halve damage from melee hit, move 10 ft. without opportunity attacks
  - **Climbing speed** 30 ft. (urban/vertical infiltration)

- **Removed:**
  - Sneak Attack (1/Turn) — replaced with direct weapon damage
  - Hand Crossbow action — replaced with Throwing Spike (thematic, concealed, matches Ashvein material)
  - Multiattack as written (base description); replaced with explicit two-attack action
  - Social skill proficiencies (Deception, Persuasion, Insight) — not relevant to a combat operative
  - CHA 16 → CHA 10 (no social manipulation role)

- **Mechanical risk:** This adaptation is **significantly stronger than the base Spy** (CR 1 → CR 3). The combination of high AC, doubled HP, +6 attack bonus, damage resistances, and reactive mobility (Shadow Step, Wasteland Redirect) makes this a lethal threat. This is **intentional and matches the user request** ("special forces/operatives and are lethal"). The CR 3 rating is appropriate for a trained Yngondi operative.

---

## Tactical Notes

**Opening principle:** They are not here to win a fight. They are here to solve a problem without becoming one.

**Target assessment (first 30 seconds of combat):**
- Who is closest to the objective (person, object, location)? That is priority one.
- Who is actively blocking the mission? That is priority two.
- Who poses the greatest threat to escape? That is priority three.
- Everyone else is a non-threat. Do not waste actions on them.

**Preferred engagement distance:** 30–60 ft. (Throwing Spike range). Close to melee (5 ft.) only if **Lone Hunter** advantage applies (no ally within 5 ft. of target) or the mission requires it.

**Terrain use:**
- Vertical surfaces (walls, roofs, ledges). Climb speed 30 ft. allows escape even in tight urban spaces.
- Shadows, high ground, and narrow passages that limit party mobility.
- Creates distance and cover between attacks. Never stands in the open.
- Uses the city as an ally: bodies, stalls, market chaos, and obstructed sightlines become escape lanes under **Crowd Break**.

**Movement economy:**
- **Shadow Step** (bonus action, 20 ft., no opportunity attacks, vertical surfaces) + **Dash** (action, 40 ft.) = 60 ft. per round without opportunity attacks.
- **Note:** Shadow Step and Cunning Action both use the bonus action. The operative can use ONE per turn, not both.
- **Actual Round 1 movement:** Shadow Step (bonus action, 20 ft.) + action movement (40 ft.) = 60 ft. without opportunity attacks. OR Cunning Action Disengage (bonus action) + action movement (40 ft.) + climb vertical surface (40 ft. climb speed) = 80 ft. total with opportunity attack immunity.
- **Actual sustained escape:** Shadow Step + Dash = 20 ft. (bonus action) + 40 ft. (action Dash) = 60 ft. per round without opportunity attacks. On the recharge turn (if Shadow Step is not available), use Cunning Action Disengage + Dash = 40 ft. (action) + 40 ft. (bonus action Dash) = 80 ft. with opportunity attack immunity.

**Damage mitigation:**
- **Wasteland Redirect** (reaction): When hit by melee attack, halve damage and move 10 ft. without opportunity attacks. This converts a 16-damage hit into 8 damage + repositioning.
- **Crowd Break** (reaction): When hit or missed by attack while 2+ non-hostile creatures or significant cover are within 30 ft., move up to half speed (20 ft.) without opportunity attacks. This allows escape through crowds.
- **Stealth +8**: Re-engage from concealment if the mission is incomplete. Break contact, hide, strike from an unexpected angle.

**Escape behaviour:**
- **If mission is complete:** Sisengage immediately. Shadow Step + Dash = 60 ft. per round (20 ft. bonus action + 40 ft. action). Use climb speed to escape vertically. Use **Stealth** to disappear into the city.
- **If mission is compromised:** Retreat and report failure. Do not waste additional resources on a broken plan.
- **If escape route is cut:** Fight with clinical precision. Isolate one target using **Lone Hunter** advantage. Kill efficiently. Create an escape window. Flee when possible.
- **If capture is certain:** Surrender under false identity or use **Information First** to destroy evidence before interrogation. Only fight to the death if both escape and mission failure mean capture is certain.

**Morale and discipline:**
- **Never panics.** Discipline overrides emotion. The operative stays calm even when outnumbered or wounded.
- **Never fights for pride.** A Shadow-Walker has no ego in the traditional sense. The mission is the only truth.
- **Never reveals faction affiliation or handler identity.** Operational security is absolute. Will lie, deny, or remain silent under any pressure.
- **Never kills indiscriminately.** Collateral deaths invite investigation and compromise future operations in the region.

**What the Shadow-Walker will NOT do:**
- Fight to the death if escape is possible.
- Abandon the mission objective (if it is a person or object).
- Reveal Mathr's network, handler identity, or safe house locations.
- Create public violence or kill bystanders.
- Surrender operational information in exchange for promises.
- Panic or lose discipline.

---

## Stat Block

**Yngondi Shadow-Walker**
*Medium humanoid (unknown), neutral*

**Armour Class** 15 (tactical gear, Dex)
**Hit Points** 52 (8d8+16)
**Speed** 40 ft., climb 30 ft.

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 14 (+2) | 18 (+4) | 14 (+2) | 13 (+1) | 16 (+3) | 10 (+0) |

**Saving Throws** Dex +6, Wis +5
**Skills** Acrobatics +6, Athletics +4, Perception +5, Stealth +8, Survival +5
**Damage Resistances** poison
**Senses** darkvision 60 ft., passive Perception 15
**Languages** Common
**Challenge** 3 (700 XP) · Proficiency Bonus +2

### Traits

**Wasteland Discipline.** The Shadow-Walker has advantage on saving throws against being frightened or charmed. When the Shadow-Walker is reduced to 0 hit points but not killed outright, it can use its reaction to make one melee weapon attack before falling unconscious.

**Shadow Step (Recharge 5–6).** As a bonus action, the Shadow-Walker can move up to 20 feet without provoking opportunity attacks. This movement can include moving across walls and ceilings if there is a surface to climb. The Shadow-Walker does not need to end this movement on a horizontal surface, but must end on a surface it can cling to or stand on.

**Lone Hunter.** The Shadow-Walker has advantage on melee attack rolls against a creature if no other creature is within 5 feet of the target.

**Unreadable.** Wisdom (Insight) checks made against the Shadow-Walker are made with disadvantage.
**Mapped Exits.** If Yngondi Shadow-Walker has spent at least 10 minutes in a settlement location before combat begins, it has advantage on initiative. During the first round of combat, it can move up to half its speed without provoking opportunity attacks.
**No Last Stand.** Yngondi Shadow-Walker does not fight to the death. If reduced below half its hit points, exposed by name, or separated from its cover identity, it attempts to flee, surrender under a false identity, or create a public misdirection.
**Information First.** When Yngondi Shadow-Walker is reduced below half its hit points, captured, or forced to reveal information, it can conceal, destroy, or pass on one carried note, cipher strip, ledger scrap, or marked bone tally.

### Actions

**Multiattack.** The Shadow-Walker makes two attacks: two with its Wasteland Blade, two with its Throwing Spike, or one of each.

**Wasteland Blade.** *Melee Weapon Attack:* +6 to hit, reach 5 ft., one target. *Hit:* 8 (1d8+4) slashing damage. The blade is dark reddish-black metal that does not reflect light normally.

**Throwing Spike.** *Ranged Weapon Attack:* +6 to hit, range 30/60 ft., one target. *Hit:* 7 (1d6+4) piercing damage. The target must succeed on a DC 13 Constitution saving throw or its speed is reduced by 10 feet until the end of its next turn.

### Bonus Actions

**Cunning Action.** On each of its turns, the Shadow-Walker can use a bonus action to take the Dash, Disengage, or Hide action. Alternatively, it can use Shadow Step if available (recharge 5–6).

### Reactions
*(The Shadow-Walker can use only one reaction per round.)*

**Wasteland Redirect.** When the Shadow-Walker is hit by a melee weapon attack, it can use its reaction to halve the damage it takes from that attack. It can then move up to 10 feet without provoking opportunity attacks.

**Crowd Break.** When the Shadow-Walker is hit or missed by an attack while at least two non-hostile creatures or significant cover are within 30 feet of it, it can move up to half its speed without provoking opportunity attacks.

## Tactics

**Opening move:** Observe from concealment or high ground. Assess party composition, weapons, and positioning. Do not engage unless mission requires it or escape is cut off.

**Target priority:** 
1. Whoever is closest to the objective (person, object, location).
2. Whoever is actively blocking the mission.
3. Whoever poses the greatest threat to escape.
4. Do NOT waste actions on non-threats.

**Preferred range:** 30–60 ft. (Throwing Spike range). Close to 5 ft. only if Lone Hunter advantage applies or mission requires it.

**Terrain use:** Vertical surfaces, shadows, high ground, narrow passages that limit party mobility. Uses climb speed to access rooftops, ledges, and walls. Creates distance and cover between attacks.

**Escape behaviour:** 
- If mission is complete: disengage immediately. Shadow Step + Dash = 70+ ft. per round.
- If mission is compromised: leave no witnesses if possible; if not, retreat and report.
- If escape route is cut: fight with clinical precision. No panic, no rage. Kills efficiently and retreats when an opening appears.
- Will NOT fight to the death unless both escape and mission failure mean capture is certain.

**Morale:** Discipline overrides emotion. Will not be baited into prolonged combat. Stays calm under pressure.

---

## Doctrine Under Pressure

**If attacked in Round 1:**

*The Shadow-Walker has prepared this moment.*

- If caught in melee: Use **Wasteland Redirect** to halve the incoming damage and move 10 ft. without opportunity attacks. Then use **Cunning Action** (Disengage or Dash as bonus action) to create additional distance. Total Round 1 movement: 10 ft. (reaction) + 40 ft. (action movement + bonus action Dash) = 50 ft. away, taking half damage.
- If at range (30–60 ft.): Use **Throwing Spike** (ranged attack, no penalty for distance). Then use **Cunning Action** to Disengage (preventing opportunity attacks on your next movement) or Hide (disappearing from line of sight). The Shadow-Walker does not stay in the open.
- If outnumbered or mission is compromised: Use **Shadow Step** (bonus action, 20 ft. movement without opportunity attacks, including vertical surfaces) to gain height or distance. Then use your action to move again (40 ft. base speed or Dash for 80 ft. total). The Shadow-Walker does not fight surrounded.

**Avoiding being pinned down:**

- **Climb speed (30 ft.)** allows vertical escape even in narrow streets, alleys, or building interiors. A Shadow-Walker on a rooftop is nearly impossible to catch.
- **Shadow Step** (recharge 5–6) guarantees at least one escape movement per 2 rounds, independent of action economy.
- **Wasteland Redirect** converts melee hits into movement opportunities, turning damage into repositioning.
- **Stealth +8** allows re-engagement from concealment if the mission is incomplete. The Shadow-Walker can break contact, hide, and strike again from an unexpected angle.
- **Unreadable** (Insight disadvantage) prevents the party from predicting the Shadow-Walker's next move or detecting hesitation.

**What it prioritises preserving under pressure:**

1. **The mission objective.** If the target is a person or object, the Shadow-Walker will not abandon it. If the target is information or observation, the Shadow-Walker will preserve or transmit it before fleeing.
2. **Operational security.** Will not reveal Yngondi origin, Mathr connection, handler identity, or safe house locations under any pressure. Will lie, deny, or remain silent.
3. **Carried information.** Messages, ciphers, tallies, or documents will be destroyed or passed to a secondary contact before interrogation can extract them. See **Information First** (reaction).
4. **Ashvein tools and weapons.** Faction property. Will not be abandoned unless the operative is certain capture is imminent.

**When the Shadow-Walker retreats:**

- **Mission complete:** Disengage immediately. Shadow Step + Dash = 60 ft. per round (20 ft. bonus action + 40 ft. action). Do not look back.
- **Mission compromised (target moved, guard rotation changed, witnesses present):** Retreat to a safe house, report to handler, and prepare a second approach. Do not waste lives on a broken plan.
- **Party demonstrates overwhelming force:** If outnumbered 3:1 or facing magical support the Shadow-Walker cannot counter, retreat. A single operative cannot win a siege. Regroup.
- **Escape route is open:** Use it. Do not stay in the kill zone longer than necessary.
- **Capture becomes likely:** Fight for 1–2 rounds to create an escape window, then flee. A captured operative is a liability to the network.

**If escape is impossible:**

- **Fights with maximum efficiency.** No wasted actions. Targets the most dangerous party member first (highest AC or magical capability). Uses **Lone Hunter** advantage to isolate and kill one target at a time.
- **Will surrender only if promised safe passage AND mission security.** Not because of mercy, but because a living operative can escape custody and complete the mission later. Will not surrender if the party plans execution or if the mission target will be moved/killed during captivity.
- **Will NOT reveal Vishara, Mathr's network, handler identity, or operational details even under torture.** The doctrine is absolute. A Shadow-Walker who breaks under pressure is dead to the faction anyway; there is no incentive to talk.
- **Will destroy or hide evidence before capture is complete.** See **Information First** (reaction). The operative will use its last moments to burn documents, swallow ciphers, or pass the message to an unexpected contact.

**What it will NOT do even under extreme pressure:**

- Abandon the mission objective (if it is a person or object).
- Reveal faction affiliation, handler identity, or operational network.
- Panic or lose discipline. Discipline is the only weapon that matters when surrounded.
- Fight for pride, revenge, or territory. These are distractions. The mission is the only truth.
- Kill indiscriminately or create public violence. Collateral deaths invite investigation and compromise future operations in the region.
- Break cover identity unless the mission requires it. A living, hidden operative is more valuable than a dead, exposed one.

---

## Social / Investigation Use

**What they ask:**
- "Where is [target]?" (direct, no preamble)
- "Who saw you arrive?" (assessing witnesses)
- "What route did you take?" (mapping escape paths)
- "Do you have the [object]?" (confirming mission objective)

**What they notice:**
- Party composition, weapons, and tactical capability (Perception +5)
- Exits, high ground, and terrain features (Survival +5)
- Who is armed, who is trained, who is a liability (Insight disadvantage applies to them, not the other way around)
- Inconsistencies in cover stories (Perception +5 on details)

**What checks expose them:**
- **DC 13 Insight:** Party notices the Shadow-Walker's movements are too economical, too trained. No wasted motion. Unnatural calm.
- **DC 14 Investigation:** Party finds Ashvein material (dark reddish-black metal) on weapons or tools. This is not local metalwork.
- **DC 15 Perception:** Party observes the Shadow-Walker moving across a vertical surface (wall, ceiling) without visible equipment.
- **DC 12 Arcana or History:** Party recognises Yngondi tactical doctrine in the Shadow-Walker's positioning or movement patterns (Lone Hunter advantage, vertical terrain use).

**What they reveal accidentally:**
- Yngondi accent or speech patterns (if forced to speak at length).
- Unfamiliarity with local customs or geography (if cover identity is shallow).
- Knowledge of Mathr's movements or Vishara's operations (if interrogated under duress — will resist but may slip under extreme pressure).
- The bone disc symbol (if carrying one — will not explain its meaning).

**Karsac-appropriate props:**
- Sealed manifest (cover document listing cargo or personnel).
- Waxed cipher strip (orders from handler, written in code).
- Marked bone tally (tracking kills, missions, or resources).
- Folded harbour chit (proof of passage through a port or checkpoint).
- Knotted cord (message system for dead drops or signal points).

---

## Doctrine-Expressive Mechanics

- **Cover Identity / Unremarkable Presence.** Yngondi Shadow-Walker stays legible as ordinary city life first, using concealment or a prepared civilian identity to remain forgettable until pressure closes in.
- **Mapped Exits.** Pre-read routes and room geometry let Yngondi Shadow-Walker turn round-one pressure into movement instead of paralysis.
- **No Last Stand.** Controlled withdrawal matters more than pride; once exposed or bloodied, Yngondi Shadow-Walker chooses escape, false surrender, or public misdirection over dying in place.
- **Crowd Break.** The city itself becomes cover under pressure, turning contact with the party into fresh movement lanes through bodies, stalls, and obstructed sightlines.
- **Information First.** Messages, tallies, and scraps are preserved or denied before retaliation; the mission survives even if the operative does not keep control of the scene.
- **Social Misdirection.** Yngondi Shadow-Walker solves pressure socially where possible, using false certainty, harmless pretexts, and shifting public attention before steel becomes the only answer.

## Player-Safe Description

*A figure moves with absolute economy—no wasted motion, no performed gesture. The blade is dark reddish-black metal that does not reflect light normally, as though it drinks the shadows around it.*

*There is no anger in the face, no fear, no pride. Only purpose.*

*When it moves, it moves like water finding a crack in stone—fluid, inevitable, already gone before you can react.*

*The eyes are steady, assessing. They do not blink often. They do not waver. Whatever this figure is, it has killed before, and it will kill again without hesitation or remorse.*

*Its breathing does not quicken in combat. Its hands do not shake. It does not shout warnings or threats. It simply acts, each motion precise, each choice final.*

---

## DM-Only Notes

**Faction identity and allegiance:**
This adversary is a Shadow-Walker operative, an Yngondi field agent operating under Mathr's operational authority. The Shadow-Walkers ultimately answer to Vishara's network, though this operative does not know Vishara's true nature or purpose. The operative knows only that Mathr gives orders and expects results.

**Mission structure:**
- **Primary objective:** Complete the assigned task (kill, retrieve, observe, or extract a target). This is the only measure of success.
- **Secondary objective:** Preserve operational security. Do not reveal faction identity, handler, safe houses, or network structure.
- **Tertiary objective:** Survive and report back. A living operative can complete the mission another day.

**What this operative knows:**
- The handler's current instructions and the immediate mission parameters — not Mathr's broader strategic priorities, which are above this operative's knowledge tier.
- The identity, location, and daily patterns of the mission target.
- Safe houses, dead drops, and escape routes in Lösweg, Torweg, Valweg, or other settlements where the operative is stationed.
- Basic information about Vishara's influence: reorientation (slow psychological corruption of individuals), the presence of Ashvein material (dark reddish-black metal), and the bone disc symbol (faction property, origin unknown).
- Routes to Yngondi territories and basic Yngondi cultural practices (honor codes, family structures, territorial claims).
- The identity of the handler (a specific Mathr agent or Yngondi contact who gives orders and receives reports).

**What this operative must NOT know:**
- Vishara's true nature (an entity of slow corruption and reorientation, not a faction leader or political actor).
- Xyrrath's identity, the Aeorian connection, or the significance of the Pryzi vault.
- The manifest's full contents or the significance of the token.
- Korvann's true role or the token's connection to Mathr's long-term strategy.
- Any cosmological truth about Karsac's founding, the proto-Yngondi, or the bone disc's origin.
- Details of Mathr's broader network, other operatives, or long-term strategic goals.

**Operational constraints and limitations:**

- **Operates alone or in pairs.** Larger groups attract attention and compromise the operative's cover identity.
- **Cannot sustain a prolonged fight against a well-armed party without backup.** A single operative is lethal in ambush or against isolated targets, but loses in open combat against 4+ trained combatants.
- **Relies on discipline and precision.** Panic, desperation, or loss of cover identity makes the operative vulnerable.
- **Does not have magical support or healing.** Once wounded, the operative is slower and less effective. Cannot recover HP in the field.
- **Cannot operate effectively in broad daylight or crowded markets without a prepared cover identity.** A Shadow-Walker in the open is exposed.
- **Cannot sustain operations in a hostile region for more than 1–2 weeks without resupply or handler contact.** Supplies are limited; safe houses are sparse.

**Behaviour under interrogation:**

If captured and interrogated, the Shadow-Walker will:
1. Deny all knowledge of Mathr, Vishara, or the faction network.
2. Claim to be a wanderer, sellsword, or local worker (cover identity).
3. Refuse to name the handler or describe the mission.
4. Provide false information about safe houses, dead drops, and other operatives.
5. Remain silent if pressed further. Will not break under torture.
6. Attempt escape at the first opportunity. Will not surrender information for promises of mercy or safe passage.
7. If escape fails and execution is imminent, will use **Information First** (reaction) to destroy any carried documents or messages before dying.

**If the operative is killed:**
- The body carries minimal identifying information: Ashvein weapons (dark reddish-black metal), possibly a bone disc symbol, and personal items (bedroll, rope, coin pouch, whetstone, unmarked map).
- Any carried documents are written in code or Yngondi cipher. A DC 14 Intelligence (Investigation) check can determine they are orders or reports, but not their content.
- The operative's gear is well-maintained but not luxurious. No noble crests, faction insignia, or identifying marks.
- If the party takes the Ashvein weapons, a DC 14 Arcana or History check reveals the metal is not local and does not match any known regional smithing.

**If the operative escapes:**
- The operative reports back to the handler with full operational details: party composition, individual capabilities, equipment, tactics, and location.
- The network decides the next move: send another operative, assemble a larger team, change the approach, or abandon the mission.
- The operative becomes a recurring threat if the party remains in the region. It will shadow the party, gather intelligence, and strike again when circumstances are favorable.
- If the party pursues the operative back to a safe house, the operative will trigger a pre-arranged evacuation or booby trap (fire, collapse, or poisoned supplies) to deny the location to the party.

**Local disruption if the operative is cornered:**
- May set a fire in a nearby building to create chaos and cover the escape.
- May poison a well or food supply to create a local panic (diverts attention from the operative's flight).
- May spread false rumors about the party (bandits, plague carriers, foreign spies) to turn the local population against them.
- May destroy a bridge, collapse a building section, or trigger a localized flood to block pursuit.
- These are desperate measures. The operative uses them only if direct escape is impossible.

**Handler contact protocol:**
- Dead drops: marked locations where messages are left in code.
- Signal sites: specific locations where the operative leaves a sign (knotted cord, chalk mark, stone arrangement) to indicate status or need.
- Safe houses: usually abandoned buildings, cellars, or rural locations stocked with supplies and weapons.
- Handler identity: known only by face or voice, never by name. The handler is typically another Yngondi operative or a Mathr agent with local authority.
- Report frequency: after mission completion, or if the operative is compromised or unable to proceed.

**If the party captures the handler:**
- The handler carries sealed orders, payment (in unmarked coin), and possibly a list of other operatives or safe house locations.
- The handler will not reveal the operative's identity or mission unless tortured or magically compelled.
- If the handler is killed, the operative will know within 1–2 days and will assume the mission is compromised. It will either retreat or go silent and attempt the mission alone.
- The network will send a replacement handler or retrieve the operative from the field if the original handler is captured.

## Scaling Options

**Weaker version (CR 2, 450 XP):**
- Reduce HP to 38 (7d8+14).
- Reduce attack bonus to +5 (Proficiency +2, DEX +4 = +6; reduce to +5 by lowering DEX to 17 or removing one point from attack rolls).
- Remove Wasteland Redirect reaction; replace with simple Dodge reaction.
- Remove Shadow Step trait; replace with standard Cunning Action only.
- Reduce damage on Wasteland Blade to 7 (1d8+3) and Throwing Spike to 6 (1d6+3).
- This version is a trained operative but not elite — suitable for a single threat or paired encounter.

**Stronger version (CR 4, 1,100 XP):**
- Increase HP to 65 (10d8+20).
- Increase AC to 16 (magical or superior tactical gear).
- Add a second reaction: **Parry.** When the Shadow-Walker is hit by a melee attack, it can use its reaction to add +3 to its AC against that attack, potentially causing it to miss.
- Increase Throwing Spike damage to 8 (1d6+5) and add a rider: "The target must succeed on a DC 14 Constitution saving throw or be poisoned until the end of its next turn."
- Add a second bonus action option: **Shadow Blade.** The Shadow-Walker can make one Wasteland Blade attack as a bonus action (in addition to Cunning Action).
- Add **Evasion.** If the Shadow-Walker is subjected to an effect that allows it to make a Dexterity saving throw to take only half damage, it instead takes no damage if it succeeds, and only half damage if it fails.
- This version is a master operative — suitable for a boss encounter or a recurring nemesis.

**Non-combat version (CR 1/2, 100 XP):**
- Reduce HP to 22 (4d8+8).
- Reduce AC to 13.
- Remove Wasteland Discipline and Lone Hunter traits.
- Replace Multiattack with a single Wasteland Blade attack (+4 to hit, 6 (1d8+2) damage).
- Remove Throwing Spike action entirely.
- Keep Shadow Step and Wasteland Redirect (for escape, not combat).
- Add a new trait: **Infiltrator.** The Shadow-Walker has advantage on Stealth checks and can move at full speed while hiding.
- This version is an infiltrator or scout, not a combatant — suitable for a social encounter or information-gathering scene where combat is unlikely.

**Boss version (CR 5, 1,800 XP) — Yngondi Shadow-Walker Captain:**
- Increase HP to 78 (12d8+24).
- Increase AC to 17 (superior armour + Dex).
- Increase all ability scores by 1 (STR 15, DEX 19, CON 15, INT 14, WIS 17, CHA 11).
- Add **Legendary Resistance (3/Day).** If the Shadow-Walker fails a saving throw, it can choose to succeed instead.
- Add **Legendary Actions (3/Turn):**
  - **Wasteland Blade.** Make one Wasteland Blade attack.
  - **Shadow Step.** Move up to 20 ft. without provoking opportunity attacks.
  - **Redirect (Costs 2 Actions).** Use Wasteland Redirect reaction.
- Add a second trait: **Tactical Mastery.** The Shadow-Walker can use a bonus action on its turn to grant itself or one ally within 30 ft. advantage on the next attack roll or saving throw before the end of its next turn.
- Increase Wasteland Blade damage to 10 (1d10+4) and Throwing Spike damage to 8 (1d6+5).
- Add a new action: **Ashvein Cascade (Recharge 5–6).** The Shadow-Walker throws three Throwing Spikes at up to three targets within 60 ft., making a separate attack roll for each.
- This version is a leader or elite operative — suitable for a climactic encounter or a recurring nemesis who has grown in power.

---

## Doctrine

The Yngondi Shadow-Walker operates under a doctrine of **mission completion through minimal exposure**. This is not a mercenary or a soldier—it is a precision instrument designed to solve specific problems without creating new ones.

**Core doctrine:**
- The mission is the only measure of success. Engagement is a means to that end, not an end in itself.
- Discipline overrides emotion, pride, or revenge. There is no drama in a Shadow-Walker's work.
- Information is more valuable than blood. Preserve documents, ciphers, and operational knowledge before preserving your own life.
- The city is your ally. Use terrain, crowds, vertical space, and cover identity to remain invisible until the moment you strike.
- Retreat is not failure. A living operative can complete the mission another day. A dead operative cannot.

**What the Shadow-Walker protects:**
- The mission objective (person, object, location, or intelligence).
- Operational security: faction affiliation, handler identity, safe houses, dead drops, escape routes.
- Ashvein weapons and tools (faction property; will not abandon them).
- The bone disc symbol (faction property; its meaning is unknown but it will not be left behind).

**When the Shadow-Walker retreats:**
- Immediately after the mission is complete or secure.
- If the escape route is open and the party has not yet blocked it.
- If the party demonstrates overwhelming force (3+ higher-level combatants or magical support).
- If capture becomes likely and a temporary retreat creates a second approach vector.

**What the Shadow-Walker refuses to do:**
- Reveal Mathr's network, handler identity, or Vishara's existence.
- Kill indiscriminately or create public violence (collateral deaths invite investigation).
- Panic or lose discipline, even under torture or threat of death.
- Fight for pride, territory, or revenge—only for mission completion or survival.
- Surrender operational information in exchange for promises it cannot verify.

**Mechanical expression of doctrine:**
- **Mapped Exits** ensures the Shadow-Walker has studied the terrain before combat and can use the first round to reposition rather than panic.
- **No Last Stand** codifies the refusal to die in place; at half HP or exposed, the operative chooses flight, false surrender, or public misdirection over a last stand.
- **Information First** ensures that even if captured or killed, the message, cipher, or tally is preserved or destroyed before interrogation can begin.
- **Crowd Break** transforms the city itself into cover, letting the operative use non-hostile bodies and terrain as escape lanes rather than obstacles.
- **Shadow Step** + **Cunning Action** + climb speed combine to create 60 ft. of movement per round without opportunity attacks (20 ft. bonus action + 40 ft. action Dash), with additional vertical escape via climb speed 30 ft., making sustained pursuit nearly impossible in vertical terrain.

---

## Behavioural Stages

**Stage 1: Reconnaissance (Before combat)**

The Shadow-Walker observes from concealment or high ground. It gathers information about the party's composition, weapons, positioning, and tactical capability. It does not engage unless the mission requires it or escape is cut off. This stage can last minutes or hours.

- Uses **Stealth +8** to remain undetected.
- Uses **Perception +5** and **Survival +5** to assess exits, high ground, and terrain.
- Uses **Insight disadvantage** (Unreadable) to avoid being read by the party.
- If the party is unaware of the Shadow-Walker's presence, the operative has already won. It can choose the time and place of engagement.

**Stage 2: Initial Contact (First 1–2 rounds of combat)**

The Shadow-Walker uses the first round to reposition and assess the party's reaction. It has **advantage on initiative** (Mapped Exits) if it has spent at least 10 minutes in the location before combat begins.

- Uses **Shadow Step** to move 20 ft. without opportunity attacks and gain height or distance.
- Uses **Cunning Action** (Disengage or Dash) to create additional movement.
- Makes one **Throwing Spike** attack from 30–60 ft. range (preferred range, no commitment to melee).
- Does not close to melee range unless **Lone Hunter** advantage applies (no ally within 5 ft. of target) or the mission requires it.
- If the party has magical support or outnumbers the operative, begins retreat planning immediately.

**Stage 3: Engagement (3–5 rounds of combat)**

The Shadow-Walker fights with clinical precision if the mission requires it or if escape is blocked. It does not waste actions on non-threats.

- **Target priority:** (1) Whoever is closest to the objective. (2) Whoever is actively blocking the mission. (3) Whoever poses the greatest threat to escape. (4) Do NOT waste actions on non-threats.
- **Uses Wasteland Redirect** to halve incoming melee damage and create movement windows.
- **Uses Shadow Step** (if recharged) to maintain distance and create escape routes.
- **Uses Lone Hunter advantage** to isolate and kill one target at a time.
- **Does NOT panic.** Discipline overrides fear. The operative stays calm and efficient.
- **Does NOT commit to a prolonged fight.** If the party is winning or the mission is compromised, begins Stage 4 immediately.

**Stage 4: Retreat or Surrender (6+ rounds or mission compromise)**

The Shadow-Walker abandons engagement and chooses flight, false surrender, or public misdirection.

- **If mission is complete:** Flee immediately. Shadow Step + Dash = 70+ ft. per round. Use climb speed to escape vertically. Use **Stealth** to disappear into the city.
- **If mission is compromised:** Retreat to a safe house, destroy evidence, and report failure. The operative does not waste lives on a broken plan.
- **If escape route is blocked:** Uses **Wasteland Redirect** and **Crowd Break** to create movement lanes. Fights briefly to open an escape window, then flees.
- **If capture is certain:** Fights for 1–2 more rounds to create a final escape opportunity. If none appears, surrenders under a false identity or uses **Information First** to destroy/hide evidence before interrogation begins.
- **If both escape and mission failure mean capture is certain:** Only then does the operative fight to the death. But even this is rare. A Shadow-Walker prefers to survive and try again.

**Stage 5: After Retreat (If the operative escapes)**

The Shadow-Walker reports back to its handler with full operational details: party composition, capabilities, location, and tactical approach. The network decides the next move—another operative, a larger team, or a different approach entirely. The Shadow-Walker is not a lone wolf; it is a node in a network.

---
