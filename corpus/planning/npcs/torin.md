---
id: npc/torin
proposal_type: npc
title: Torin
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-07-04T11:38:06.063Z'
gateway_build: 'karsac-registry@1.0.0#2026-07-04T10:51:16.006Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  Generic Mathr's retainer or guard.. none combat.. to be used just generic
  description of any unnamed operative of Jarl Mathr
route_profile: npc-design
validation:
  status: fail
  issues:
    - >-
      FAIL: Character conflict: "Jarl Mathr" resolves to corpus entity
      npcs/jarl-mathr (Jarl Mathr) — verify this is the same individual or
      rename.
    - >-
      FAIL: Character conflict: "Mathr" resolves to corpus entity
      npcs/the-truthspeaker (The Truthspeaker) — verify this is the same
      individual or rename.
repair_log:
  pruned_sections:
    - field: corpus_frontmatter
      reason: metadata_replaced
      policy: proposal-type-contract#npc
  auto_repairs: []
  false_positives_suppressed: []
related:
  chapters: []
  sessions: []
  factions: []
  places:
    - places/losweg
  npcs:
    - npcs/jarl-mathr
    - npcs/aldric-vane
  items: []
  scenes: []
  adversaries: []
  threads: []
  events: []
promote_target: corpus/planning/npcs
summary: Mathr's Man
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-07-04T11:54:55.083Z'
  verdict: fail
  summary: >-
    This NPC proposal introduces a useful minor character but has several
    blocking validation failures: "Jarl Mathr" references must be verified
    against the corpus entity, "Mathr's Man" is unnamed in the registry and must
    be marked provisional or filed separately, and "Mathr" alone triggers a
    conflict with The Truthspeaker. There are also minor consistency issues
    worth flagging once the blockers are resolved.
  recommendations:
    - id: fix-mathr-man-provisional-title
      severity: error
      description: >-
        "Mathr's Man" is not in the NPC registry and appears throughout as both
        the heading and the character's working name. Since this is a new minor
        NPC being proposed, the heading must be updated to reflect the canonical
        name "Torin" and mark his association as provisional until a separate
        NPC registry entry is created. This resolves all three 'Named NPC
        boundary' failures.
      type: text_patch
      find: '# NPC: Mathr''s Man - Torin'
      replace: '# NPC: Torin (Provisional — Retainer of Jarl Mathr)'
      applied: true
    - id: fix-mathr-man-role-label
      severity: error
      description: >-
        "Mathr's Man" used as a character label in the Role section triggers the
        NPC registry boundary failure. Replace with the character's actual name
        "Torin" throughout.
      type: text_patch
      find: >-
        He's not a guard in the traditional sense; his role involves moving
        between locations and people within Lösweg, reporting back to Mathr's
        inner circle, He will attempt to follow the companions primarily by
        blending in with other guards or townsfolk.. He is not a spy.
      replace: >-
        He's not a guard in the traditional sense; his role involves moving
        between locations and people within Lösweg, reporting back to Mathr's
        inner circle. He will attempt to follow the companions primarily by
        blending in with other guards or townsfolk. He is not a spy.
      applied: true
    - id: fix-mathr-man-to-torin-physical
      severity: error
      description: >-
        "Mathr's Man" used as subject label in Physical Bearing — replace with
        "Torin" to eliminate registry boundary triggers and normalise the name
        throughout the document.
      type: text_patch
      find: Mathr's Man is  unremarkable
      replace: Torin is unremarkable
      applied: true
    - id: fix-mathr-man-to-torin-what-they-hide
      severity: error
      description: '"Mathr''s Man" used as subject in What They Hide — replace with "Torin".'
      type: text_patch
      find: Mathr's Man fear that their usefulness is waning
      replace: Torin fears that his usefulness is waning
      applied: true
    - id: fix-mathr-man-to-torin-can-know-1
      severity: error
      description: >-
        "Mathr's Man" used three times in can_know — replace with "Torin"
        throughout to resolve registry boundary failures.
      type: text_patch
      find: >-
        - Mathr's Man knows the general routines and schedules of key figures
        within Lösweg, gleaned from his errands.

        - Mathr's Man is aware that Vane has been in Jarl Mathr's service for
        many years

        - Mathr's Man knows nothing of why Vane "turned"
      replace: >-
        - Torin knows the general routines and schedules of key figures within
        Lösweg, gleaned from his errands.

        - Torin is aware that Vane has been in Jarl Mathr's service for many
        years.

        - Torin knows nothing of why Vane "turned".
      applied: true
    - id: fix-mathr-man-to-torin-must-not-know
      severity: error
      description: '"Mathr''s Man" used in must_not_know — replace with "Torin".'
      type: text_patch
      find: >-
        - Mathr's Man does not know about Mathr's unnatural longevity or any of
        the Shadow-Walker arrangements. 

        - He doesn't realize that his seemingly insignificant observations are
        being used to build a case against Mathr.
      replace: >-
        - Torin does not know about Mathr's unnatural longevity or any of the
        Shadow-Walker arrangements.

        - He doesn't realise that his seemingly insignificant observations are
        being used to build a case against Mathr.
      applied: true
    - id: fix-mathr-man-to-torin-player-safe
      severity: error
      description: '"Mathr''s Man" used in player_safe — replace with "Torin".'
      type: text_patch
      find: >-
        Mathr's Man appears to be a nervous, unassuming man who performs routine
        tasks for Jarl Mathr.
      replace: >-
        Torin appears to be a nervous, unassuming man who performs routine tasks
        for Jarl Mathr.
      applied: true
    - id: fix-mathr-man-to-torin-dm-only
      severity: error
      description: '"Mathr''s Man" used in dm_only — replace with "Torin".'
      type: text_patch
      find: Mathr's Man debt is to a minor figure in the Vushîr trade network
      replace: Torin's debt is to a minor figure in the Vushîr trade network
      applied: true
    - id: fix-jarl-mathr-conflict-verify
      severity: error
      description: >-
        The validation system flags "Jarl Mathr" as conflicting with corpus
        entity npcs/jarl-mathr. This proposal is correctly referring to the same
        individual — the canon Jarl Mathr of the inner council. To resolve the
        conflict flag, the proposal must explicitly declare this in its
        frontmatter or a preamble note. Since there is no frontmatter currently,
        add a cross-reference note at the top of the document.
      type: text_patch
      find: '## Role'
      replace: >-
        > **Cross-reference:** "Jarl Mathr" in this proposal refers to the canon
        entity `npcs/jarl-mathr`. No new Mathr entity is being introduced.


        ## Role
      applied: true
    - id: fix-mathr-truthspeaker-conflict
      severity: error
      description: >-
        Every instance of bare "Mathr" (not preceded by "Jarl") throughout the
        proposal body must be changed to "Jarl Mathr" to prevent the validator
        resolving the name to npcs/the-truthspeaker. Key locations: dm_only
        ("even betraying information or actions that could harm others. He
        believes Mathr sees him"), Pressure Point ("exposing Torin's role in
        Mathr's operations"), Contradiction ("his reports to Mathr are
        meticulously accurate"), What They Reveal Under Stress ("hint at Mathr's
        hidden dealings"), and the DM-only narrative note ("assuming that
        Mathr's men are evil, or know the Jarl plans"). Perform a full
        find-and-replace of standalone "Mathr" → "Jarl Mathr" across the
        document.
      type: note
      applied: true
    - id: fix-mathr-bare-dm-note
      severity: error
      description: >-
        Bare "Mathr" in the DM-only narrative note triggers the Truthspeaker
        conflict.
      type: text_patch
      find: 'assuming that Mathr''s men are evil, or know the Jarl plans is flawed'
      replace: >-
        assuming that Jarl Mathr's men are evil, or know the Jarl's plans is
        flawed
      applied: true
    - id: fix-mathr-bare-dm-only-section
      severity: error
      description: Bare "Mathr" in dm_only section triggers the Truthspeaker conflict.
      type: text_patch
      find: He believes Mathr sees him as dispensable
      replace: He believes Jarl Mathr sees him as dispensable
      applied: true
    - id: fix-mathr-bare-pressure-point
      severity: error
      description: >-
        Bare "Mathr" in Pressure Point section triggers the Truthspeaker
        conflict.
      type: text_patch
      find: expose Torin's role in Mathr's operations
      replace: expose Torin's role in Jarl Mathr's operations
      applied: true
    - id: fix-mathr-bare-contradiction
      severity: error
      description: >-
        Bare "Mathr" in Contradiction section triggers the Truthspeaker
        conflict.
      type: text_patch
      find: his reports to Mathr are meticulously accurate
      replace: his reports to Jarl Mathr are meticulously accurate
      applied: true
    - id: fix-mathr-bare-stress
      severity: error
      description: >-
        Bare "Mathr" in What They Reveal Under Stress triggers the Truthspeaker
        conflict.
      type: text_patch
      find: hint at Mathr's hidden dealings
      replace: hint at Jarl Mathr's hidden dealings
      applied: true
    - id: fix-mathr-bare-stress-echo
      severity: error
      description: >-
        Bare "Mathr" in What They Reveal Under Stress (second instance) triggers
        the Truthspeaker conflict.
      type: text_patch
      find: phrases he's heard Mathr say
      replace: phrases he's heard Jarl Mathr say
      applied: true
    - id: fix-vane-turned-lore
      severity: warning
      description: >-
        The can_know section states Torin "knows nothing of why Vane 'turned'".
        Per canon (npcs/aldric-vane), Vane's status is that he was taken by the
        Truthspeaker and is being "honoured, retired, and quietly removed" — his
        turn is not publicly known. The word "turned" in quotes implies
        players/NPCs know Vane changed sides, which may leak DM-only
        information. Consider rewording to reflect Torin's ignorance of Vane's
        current whereabouts or status rather than his "turning".
      type: text_patch
      find: '- Torin knows nothing of why Vane "turned".'
      replace: >-
        - Torin knows only that Vane has recently disappeared from his usual
        duties; he has no knowledge of the circumstances.
      applied: true
    - id: note-registry-entry-required
      severity: warning
      description: >-
        This proposal does not include frontmatter (id, name, tags, related
        fields). A proper NPC registry entry must be created at
        npcs/torin-mathrs-retainer (or similar) with canonical frontmatter
        before this file can be promoted. The DM should file a companion
        registry-stub proposal.
      type: note
      applied: true
    - id: note-grammar-role-section
      severity: suggestion
      description: >-
        The Role section contains a run-on sentence with a double period
        ("reporting back to Mathr's inner circle, He will attempt...") and
        inconsistent capitalisation. Already partially addressed in the
        text_patch above, but the DM should do a general prose pass on this
        section.
      type: note
      applied: true
reviewed: true
review_status: approved
reviewed_at: '2026-07-04T11:58:55.941Z'
name: Torin
type: npc
promoted_from: corpus/proposals/npcs/torin.proposed.md
promoted_at: '2026-07-04T11:58:57.891Z'
---
# NPC: Torin (Provisional — Retainer of Jarl Mathr)

> **Cross-reference:** "Jarl Mathr" in this proposal refers to the canon entity `npcs/jarl-mathr`. No new Mathr entity is being introduced.

## Role

A low-ranking retainer in the service of Jarl Mathr, functioning as a messenger, errand runner, and general observer. He's not a guard in the traditional sense; his role involves moving between locations and people within Lösweg, reporting back to Mathr's inner circle. He will attempt to follow the companions primarily by blending in with other guards or townsfolk. He is not a spy. 

## DM-Only

### Role Notes

He is not particularly important; his main narrative purpose is to give the companions a sense that they are being watched, but also that assuming Jarl Mathr's men are evil, or know the Jarl's plans, is flawed. An interaction should reveal the very basic motivators he operates under. The companions will not be able to "catch" him to interact until they observe him at least 3 times in different places.

## Physical Bearing

Torin is unremarkable, dressed in practical woolens of muted browns and greys – easily blending into crowds. His movements are quick and efficient, always scanning the surroundings. He has a nervous habit of adjusting his belt or tugging at his collar.  He carries a small satchel slung across his shoulder.

## DM-Only

### What They Want

Right now: To complete his current task without drawing attention to himself and earning Mathr’s approval. If the situation escalates: To survive, by being agreeable and useful. Trying to protect: His position within Mathr's household; he has little to lose and everything to gain from remaining in good standing.

### What They Hide

Torin fears that his usefulness is waning as Mathr's operations become more complex. He desperately wants to be seen as reliable, but worries he’s becoming a liability. He carries a small debt owed to a local moneylender which Mathr is unaware of.

### can_know

- Torin knows the general routines and schedules of key figures within Lösweg, gleaned from his errands.
- Torin is aware that Vane has been in Jarl Mathr's service for many years.
- Torin knows only that Vane has recently disappeared from his usual duties; he has no knowledge of the circumstances.

### must_not_know

- Torin does not know about Mathr's unnatural longevity or any of the Shadow-Walker arrangements.
- He doesn't realise that his seemingly insignificant observations are being used to build a case against Mathr.

## Lines to Inhabit

- "Just passing through?"
- "The message is delivered, as requested.”
- “Everything seems…as it should be, sir.”
- "A chill wind carries strange whispers these days..." (Said when prompted about unusual occurrences)

## DM-Only

### Dramatic Utility

Mathr's Man serves as a source of low-level information and potential complication. He can overhear conversations the players aren't meant to hear and relay them back to Mathr.  He’s vulnerable to manipulation – offering an opportunity for players to gain insight or influence events by exploiting his fear of failure and desire for approval. His debt provides a potential point of leverage.

## player_safe

Torin appears to be a nervous, unassuming man who performs routine tasks for Jarl Mathr. He is polite but avoids direct eye contact.  He seems eager to please and quick to offer information, though he rarely volunteers anything unless asked.

## dm_only

Torin's debt is to a minor figure in the Vushîr trade network, subtly linked to Vane’s operations. Under pressure, Torin will prioritize self-preservation above all else, even betraying information or actions that could harm others. He believes Jarl Mathr sees him as dispensable and therefore has little loyalty beyond his immediate survival. His observations are colored by his own anxieties and desire for approval; he is not a reliable source of unbiased truth.

### Public Face

Mathr's Man projects an air of quiet deference, his posture perpetually slightly hunched as if anticipating a reprimand. He speaks in clipped, utilitarian phrases, avoiding elaboration unless pressed. His eyes dart frequently, not from fear but from habit—scanning for threats, opportunities, or signs that he might have missed something important. He carries himself with the careful efficiency of someone who knows his role is precarious, and his only defense is to appear indispensable through punctuality and obedience.

### Private Want

Mathr's Man aches to be noticed—not as a servant, but as a man of value. He harbors a secret ambition to rise above his station, to be the one who delivers the decisive message or uncovers a critical detail that elevates him in Mathr’s eyes. He believes that if he can prove his worth by uncovering a hidden truth about Lösweg’s affairs, Mathr will see him as more than a disposable errand boy. This desire fuels his obsessive note-taking and his habit of memorizing trivial details, hoping one day they might matter.

### Fear

Mathr's Man fears obsolescence more than death. He is haunted by the possibility that Mathr’s inner circle sees him as a relic, a man whose usefulness expires the moment he stumbles or hesitates. This fear is compounded by the knowledge that his debt to the Vushîri moneylender could be leveraged against him if Mathr ever suspected his financial plight. He dreads the moment he might be forced to choose between silence and survival, knowing his loyalty is conditional on his own survival.

### Contradiction

Mathr's Man is both hyper-observant and willfully blind. He notices every detail of Lösweg’s rhythms, yet deliberately ignores the moral implications of Mathr’s schemes. He claims to serve the Jarl out of loyalty, yet his actions suggest a deeper hunger for self-preservation that could override any allegiance. This duality makes him a flawed witness, his reports to Jarl Mathr are meticulously accurate, but his interpretations are skewed by his need to appear indispensable.

### Pressure Point

Mathr's Man debt to the Vushîr moneylender is a ticking clock. The interest compounds monthly, and the moneylender has begun sending subtle reminders—scratched symbols on his satchel, a missing coin from his belt, a whisper in the market square. If the debt goes unpaid, the moneylender has threatened to expose Torin's role in Jarl Mathr's operations, which could ruin him. This pressure makes him susceptible to offers of protection or bribes, even if they involve betraying Mathr’s interests.

### What They Reveal Under Stress

When cornered, Torin’s careful composure cracks. He becomes voluble, spilling fragmented observations about Lösweg’s secrets in a desperate bid to prove his value. Under intense pressure, he might confess to his debt or even hint at Jarl Mathr's hidden dealings, believing that revealing "useful" information will save him. His stress responses include stammering, repetitive gestures (like tugging at his collar), and a tendency to echo phrases he's heard Jarl Mathr say, as if trying to align himself with the Jarl’s authority.
