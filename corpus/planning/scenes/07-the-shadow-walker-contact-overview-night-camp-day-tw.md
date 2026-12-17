---
id: scenes/07-shadow-walker-contact
proposal_type: scene
chapter: chapters/the-road-north
sequence: 7
title: 07 — The Shadow-Walker Contact
status: promoted
canonical: provisional
visibility: dm-only
tags: {}
table_order_note: >-
  Outline sequence lists this as Scene 8, after The Messenger. At table this
  session, it is being run immediately after Scene 5 (The Smoothed Settlement)
  and before The Helpful Local / The Messenger, per the session-pacing decision
  to end the night on this beat as a cliffhanger. The Helpful Local and The
  Messenger move to after Scene 9 (Combat) next session. Flagging the deviation
  rather than silently renumbering the master outline.
related:
  chapters:
    - the-road-north
  places: []
  npcs: []
  factions:
    - factions/shadow-walkers
  items:
    - items/the-bone-disc
  adversaries:
    - adversaries/yngondi-shadow-walker
  events: []
promote_target: corpus/planning/scenes
reviewed: true
review_status: approved
last_updated: '2026-07-16T00:00:00.000Z'
summary: 07 — The Shadow-Walker Contact
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-07-17T12:51:58.619Z'
  verdict: fail
  summary: >-
    Three blocking validation failures must be resolved before promotion: the
    frontmatter ID lacks the required "proposals/" prefix, the source_prompt
    field is empty, and the scene implies a state change for "Aldric's Letter of
    Authority" that has no corpus support. The provisional reference to "Yngondi
    Shadow-Walker" is a minor additional concern.
  recommendations:
    - id: fix-frontmatter-id
      severity: error
      description: >-
        FAIL: frontmatter.id must start with 'proposals/'. The current ID does
        not include this prefix, which means the file will not be correctly
        routed or indexed in the corpus. The ID should be updated to follow the
        pattern 'proposals/scenes/07-shadow-walker-contact' (or equivalent).
      type: metadata
      field: id
      value: proposals/scenes/07-shadow-walker-contact
      applied: true
    - id: fix-source-prompt
      severity: error
      description: >-
        FAIL: frontmatter.source_prompt is empty. Every proposal must record the
        prompt or brief that generated it so the corpus can trace provenance.
        Fill this in with the actual prompt used, or at minimum a descriptive
        summary of the commissioning intent.
      type: metadata
      field: source_prompt
      value: >-
        Scene brief: the party's first encounter with a Shadow-Walker operating
        entirely outside Mathr's authority, used as a session-ending cliffhanger
        on the road to Valweg. The figure recognises the bone disc; no
        resolution tonight.
      applied: true
    - id: fix-aldric-letter-state-change
      severity: error
      description: >-
        FAIL: The proposal implies a new state for 'Aldric's Letter of
        Authority' — specifically, the repeated framing that Mathr's name,
        token, and authority produce no reaction from the Shadow-Walker
        implicitly deprecates or undermines whatever authority the Letter
        confers on the party. No canon entry establishes what state the Letter
        is currently in, what it grants, or that it has been used by the party
        as leverage on this road. Either (a) remove the implication that the
        party has been using Mathr's authority as leverage (since the Letter's
        current state is not corpus-established), or (b) add an explicit note
        that this scene does not alter the Letter's physical state or granted
        permissions — only the Shadow-Walker's indifference to it.
      type: text_patch
      find: >-
        It does not respond to anything that would matter to one of Mathr's
        people.
      replace: >-
        It does not respond to anything that would matter to one of Mathr's
        people. *(Note: this indifference is the Shadow-Walker's own disposition
        and does not alter the status or validity of any authority document the
        party carries — Aldric's Letter of Authority remains in whatever state
        it held before this scene.)*
      applied: true
    - id: fix-aldric-letter-leverage-reference
      severity: error
      description: >-
        FAIL (supporting patch): A second passage asserts the party has been
        actively using Mathr's authority as leverage for two days, which implies
        the Letter has been in active use — a state change not established in
        the corpus. Soften the claim so it describes the party's general
        experience of Mathr's reach rather than asserting their own exercise of
        his authority.
      type: text_patch
      find: >-
        the party have spent two days learning what it looks like when someone
        fears or respects or defers to Mathr's reach. This is what it looks like
        when none of that applies.
      replace: >-
        the party have spent two days travelling through territory where Mathr's
        reach is visible — waymarkers, maintained roads, checkpoints, people who
        lower their eyes at the name. This is what it looks like when none of
        that registers at all.
      applied: true
    - id: warn-yngondi-shadow-walker-provisional
      severity: warning
      description: >-
        WARN: 'Yngondi Shadow-Walker' is referenced in the Facts section and the
        Handouts section (e.g. 'Yngondi Shadow-Walker Portrait') as though it is
        a named canonical entity type, but it exists only in unpromoted
        proposals. Until that entity is promoted, do not treat the name as
        canonical. The canon file uses 'Shadow-Walkers'
        (factions/shadow-walkers). Rename all references in this proposal to
        match the canonical entity name.
      type: text_patch
      find: It speaks Yngondi only — see adversary card.
      replace: >-
        It speaks the proto-Yngondi tongue only — see adversary card. *(Entity
        name: Shadow-Walker, per factions/shadow-walkers. Do not use 'Yngondi
        Shadow-Walker' as a canonical label until that entity proposal is
        promoted.)*
      applied: true
    - id: warn-yngondi-portrait-handout
      severity: warning
      description: >-
        WARN: The Handouts section references a 'Yngondi Shadow-Walker Portrait'
        by that exact name. This uses the non-canonical label. Update the
        reference to use the corpus-canonical entity name 'Shadow-Walker' to
        avoid embedding a provisional label in the handout description.
      type: text_patch
      find: >-
        Chapter 1's handout sequence already includes a "Yngondi Shadow-Walker
        Portrait,"
      replace: >-
        Chapter 1's handout sequence already includes a "Shadow-Walker Portrait"
        (filed under the Halvash archive scene),
      applied: true
source_prompt: >-
  Scene brief: the party's first encounter with a Shadow-Walker operating
  entirely outside Mathr's authority, used as a session-ending cliffhanger on
  the road to Valweg. The figure recognises the bone disc; no resolution
  tonight.
reviewed_at: '2026-07-17T12:53:42.989Z'
name: 07 — The Shadow-Walker Contact
type: scene
promoted_from: >-
  corpus/proposals/scenes/07-the-shadow-walker-contact-overview-night-camp-day-tw.proposed.md
promoted_at: '2026-07-17T12:53:45.767Z'
---
# 07 — The Shadow-Walker Contact

> Something older than Mathr, and unimpressed by him, finds the party alone on the road. This session ends the moment it's seen — not a scene to resolve tonight, a scene to end tonight.

## Purpose

Tension and recognition, not combat. The party's first proof that Mathr is not the apex of what's moving against them. One figure, one look, one confirmation that the bone disc is not just valuable — it's *known* to something that has no interest in Mathr's authority at all.

## Location

The road, isolated, on the approach to Valweg — after the last of Mathr's road maintenance has visibly given out and before Valweg's walls or lights are in sight. No settlement, no checkpoint, no help within shouting distance.

## Pressure

A single figure at the treeline, still, watching — not threatening in posture, not hiding, simply present in a way that makes it clear it was waiting rather than passing through. It does not respond to anything that would matter to one of Mathr's people. *(Note: this indifference is the Shadow-Walker's own disposition and does not alter the status or validity of any authority document the party carries — Aldric's Letter of Authority remains in whatever state it held before this scene.)* Its attention is on the bone disc, not on the party as a group.

## Choices

*(For next session, once the cliffhanger resolves — not exercised tonight.)*
Fight / negotiate / flee / surrender the bone disc. All four are live. None are wrong. The Shadow-Walker's own tactical doctrine (see adversary card) means it will not force the issue immediately — it is here to assess, not to open with violence.

## Clues

It recognises the bone disc on sight — no check required, no ambiguity in its reaction, the same way Floki's people reacted to it back in Halvash. It carries itself like a soldier, not a bandit. It shows no fear of Mathr's territory, Mathr's name, or anything the party has used as leverage so far. Whatever authority runs this stretch of road, it isn't relevant to this creature.

## Failure

There is no failure state for this beat as written — the scene's job is to land the image, not to be survived or won. The real stakes begin in Scene 9 next session.

## Exit State (once played to resolution, next session)

The party understand, concretely, that Mathr is not the top of this. They carry proof that the bone disc is a beacon, not just a curiosity. Depending on the choice made, they enter Valweg either bloodied, having made an enemy of something old, or having bought themselves a very temporary and very strange peace.

## Exit State (tonight — the actual cut point)

The party sees the figure. It sees them — specifically, whichever of them is visibly carrying the bone disc. Nobody has spoken. Nobody has drawn a weapon. That's where the session ends.

---

## Beats (prose)

The road stops behaving like Mathr's road somewhere past the last waymarker. It's a small thing at first — the cobbles give out to packed earth, the verges go unmanaged, bramble instead of the tended hedgerow they've had at their shoulder for two days. Nobody says anything about it, but the change registers. Mathr's order has an edge, and they've walked past it without ceremony.

The light goes with the road. What's left of the day thins out sideways through the trees, gold going to grey, and the cold that comes up off the ground has a different quality to it than the cold they've been travelling in — older, less lived-in. There's no birdsong. There hasn't been for a while, though it takes a beat to notice its absence rather than its presence. The wind moves through the treeline without quite reaching the road.

It's already there by the time anyone sees it. That's worth playing straight — not stalked up on, not stepped out dramatically. Just present, at the edge of where the trees start, still enough that the eye slides past it once before catching. Dark travelling clothes, nothing about the silhouette that reads as ceremonial or theatrical. No weapon drawn. It isn't moving toward them and it isn't moving away. It is simply looking — and not at the party as a whole. At whoever is carrying the bone disc. The attention has weight to it, the specific kind of being *seen* that makes a person aware of exactly where their hands are.

Nothing about Mathr's name, his token, his authority, or his territory registers on this thing at all, and that absence is its own kind of information — the party have spent two days travelling through territory where Mathr's reach is visible — waymarkers, maintained roads, checkpoints, people who lower their eyes at the name. This is what it looks like when none of that registers at all.

Hold it here. Let the silence run a beat longer than feels comfortable. If a player asks what it's doing, the honest answer is *nothing, yet.* If someone wants to speak first, let them — but do not let the Shadow-Walker answer in words it doesn't have reason to spend. This is the point to stop, mid-breath, without resolving into initiative or dialogue. Don't narrate a cut to black; just close the description on the eye contact and end the session there.

*(Optional, not scripted: if Korvann's player pushes for more in the moment, this is the first time in ten years they've seen unaltered, uncorrupted markings on someone actually carrying them — not a rubbing, not a forged copy. That's a personal beat worth letting land if they reach for it themselves. Don't offer it unprompted.)*

---

## Facts (can land any time this beat — no roll required, per campaign convention against dice-gated reveals)

- It has not drawn a weapon.
- Its attention is fixed on whoever is visibly holding or wearing the bone disc — not on the party as a whole.
- Nothing associated with Mathr — name, token, territory — produces any visible reaction from it.
- It has not spoken, in Common or otherwise, and gives no sign it intends to. *(It speaks the proto-Yngondi tongue only — see adversary card. *(Entity name: Shadow-Walker, per factions/shadow-walkers. Do not use 'Yngondi Shadow-Walker' as a canonical label until that entity proposal is promoted.)* There is no translator present. This is not fixable in the moment; lean into it.)*
- It arrived first. Whatever it's doing here, it was waiting, not passing through.

## Handouts

Chapter 1's handout sequence already includes a "Shadow-Walker Portrait" (filed under the Halvash archive scene), posted the moment the figures step from shadow in the Halvash archive scene — reusing that same image here would create a strong visual callback (same people, same iconography, different context) if it's still in your asset folder. It isn't among the files in this project, so I'm not asserting it exists here — just flagging it as the natural reuse if you still have it, rather than commissioning a new image for what is, narratively, the same culture appearing again.

If you'd rather have something new for this specific moment — the treeline at dusk, the figure mid-recognition — that doesn't exist yet either. Flagging as an open item, not inventing a placeholder.
