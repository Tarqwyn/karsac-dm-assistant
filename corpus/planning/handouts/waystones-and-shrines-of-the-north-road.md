---
id: handout/waystones-and-shrines-of-the-north-road
proposal_type: handout
title: Waystones and Shrines of the North Road
canonical: provisional
visibility: dm-only
tags:
  - ambient
  - the-thinning
  - north-road
  - chapter-3-onwards
  - waystone
  - shrine
  - ragnfrid
related: {}
sources:
  - null
summary: >-
  General visual reference for the small waystones and shrines the party
  encounters along the road north — variations on a single worn, half-forgotten
  form. One instance, the crow shrine north-east of Törweg, carries a symbol
  matching the Maw carving geometry.
last_updated: '2026-07-04T00:00:00.000Z'
status: promoted
created_at: '2026-07-04T14:05:24.761Z'
promote_target: corpus/planning/handouts
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-07-04T14:06:25.091Z'
  verdict: warn
  summary: >-
    The proposal is structurally sound and lore-consistent, with rich,
    table-ready content. One blocking validation failure must be resolved (empty
    `source_prompt`), and the visibility/content mismatch warning deserves
    deliberate confirmation from the DM before promotion.
  recommendations:
    - id: fix-source-prompt
      severity: error
      description: >-
        frontmatter.source_prompt is empty, which is a blocking validation
        failure. This field must record the prompt or brief that generated this
        proposal so the corpus can trace its origin. Fill it with a concise
        description of the creative brief.
      type: metadata
      field: source_prompt
      value: >-
        Create a handout describing the recurring roadside waystones and shrines
        of the North Road, including their physical description, narrative
        significance as background texture, and the deliberate reveal at the
        crow shrine north-east of Törweg linking the waystone network to the Maw
        geometry — felt by Ragnfrid alone.
      applied: true
    - id: warn-visibility-mismatch
      severity: warning
      description: >-
        This proposal is marked dm-only in its frontmatter but contains an
        explicit `player_safe` section intended to be read aloud or handed to
        players. These visibility settings contradict each other. The DM must
        decide: if this document is ever shown to players (even in part), the
        frontmatter visibility should be set to `mixed` or `player_safe` with
        the dm_only block clearly gated. If it is strictly a DM reference
        document and the player_safe text is only quoted internally, the
        `player_safe` section heading should be renamed (e.g. `read_aloud`) to
        avoid triggering the mismatch. No automated patch can make this call —
        it requires a deliberate authorial decision.
      type: note
      applied: true
    - id: suggest-scene-ref-format
      severity: suggestion
      description: >-
        The dm_only section references 'Ch2 BETA Thread B' as a parenthetical.
        For corpus consistency and future searchability, cross-references to
        other documents should use the canonical slug format (e.g.
        `scenes/torweg-maw-thread-b`) rather than an informal label. This
        prevents the reference from becoming orphaned if the chapter structure
        changes.
      type: text_patch
      find: the bone disc carving at the Törweg Maw (Ch2 BETA Thread B)
      replace: the bone disc carving at the Törweg Maw (`scenes/torweg-maw-thread-b`)
      applied: true
    - id: suggest-hesla-ref-format
      severity: suggestion
      description: >-
        The inline reference to `npcs/hesla` is correctly slug-formatted — good.
        However, 'Hesla's waystone' is mentioned as a separate unresolved
        instance with no further cross-reference to a scene or object document.
        If such a document exists or is planned, a slug reference should be
        added here for traceability.
      type: text_patch
      find: >-
        Hesla's waystone (see `npcs/hesla`) remains a separate, unresolved
        instance
      replace: >-
        Hesla's waystone (see `npcs/hesla`; cf. `objects/hesla-waystone` if
        documented) remains a separate, unresolved instance
      applied: true
source_prompt: >-
  Create a handout describing the recurring roadside waystones and shrines of
  the North Road, including their physical description, narrative significance
  as background texture, and the deliberate reveal at the crow shrine north-east
  of Törweg linking the waystone network to the Maw geometry — felt by Ragnfrid
  alone.
reviewed: true
review_status: approved
reviewed_at: '2026-07-04T14:09:06.650Z'
name: Waystones and Shrines of the North Road
type: handout
promoted_from: corpus/proposals/handouts/waystones-and-shrines-of-the-north-road.proposed.md
promoted_at: '2026-07-04T14:09:09.338Z'
---
# Waystones and Shrines of the North Road

## Physical Description

Small roadside markers, spaced irregularly along the north road — never grand, never maintained by any single visible authority. Weathered stone, sometimes squared and sometimes a natural standing rock adopted into use. Carving on the working face is worn soft, in places past legibility, the way stone wears under generations of touch rather than weather alone. Small offerings collect at the base of the ones still in use: bread, thread, a coin, nothing valuable. Some are upright. Some lean. A few have clearly fallen and been propped rather than re-set.

## DM-Only — Narrative Significance

These are meant to feel like a single recurring form, not a single recurring encounter. Their sameness — worn stone, small offerings, no one quite able to explain them — is the point: the party should start to notice the *pattern* of not-knowing before any one instance is treated as special. One instance breaks that pattern deliberately: the crow shrine north-east of Törweg (Scene 3, Rowan's Echo) carries a mark identical to the extended geometry at the Maw. This is the first confirmed node of a wider network — not stated outright, only felt by Ragnfrid.

## player_safe

Weathered stone markers appear at intervals along the road — some no more than a squared rock at the verge, others set with more care, carved on one face in a style too worn to read clearly. Small offerings sit at the base of the ones still tended: bread, thread, the odd coin. No two look quite alike, though something in their shape and wear feels of a piece.

At the isolated shrine on the edge of the road (the one marked with crow carvings), a smaller mark near the base catches Ragnfrid's eye — not the crow everyone else is looking at. He knows it. He doesn't know how he knows it.

## dm_only

The crow shrine's smaller mark is the same geometry found extending the bone disc carving at the Törweg Maw (`scenes/torweg-maw-thread-b`). This is a deliberate reveal — the first hard confirmation that the waystone network and the Maw's geometry are the same system. Trigger a Tradition check (DC 13, or skip the roll if the player is clearly leaning in) when Ragnfrid's attention is drawn to it:

- **Success:** The memory surfaces in pieces — the Stormwatch foothills, standing in front of the wall at the Maw. Same mark. Not similar. He doesn't yet know what it means, only that he's stood in exactly one other place carrying it.
- **Failure:** He knows he's seen it; the specific memory won't surface yet. Let it resolve later — the Valweg archive is a clean place to land it if delayed.

Do not let any NPC confirm this for him — it belongs to Ragnfrid's tradition specifically, not to shared party knowledge. This confirms Törweg's Maw as one of the twelve network positions; do not resolve which other five (or more) are currently active as a result of this scene. Every other waystone the party passes should remain ambiguous background texture — this is the one deliberate thread, not a pattern to start explaining wholesale.

## How Players Encounter It

Passed along the road, unprompted, at DM's chosen intervals — never flagged as significant by any NPC unless a player specifically presses. The crow shrine is the first and only instance carrying a confirmed network mark; treat it as a one-time deliberate beat, not a template for future waystones. Hesla's waystone (see `npcs/hesla`; cf. `objects/hesla-waystone` if documented) remains a separate, unresolved instance — do not connect the two without deciding to.

## Image Generation Prompt

> A small, ancient stone waystone or shrine beside a rough dirt road through open Nordic-inspired highland or scrubland. The stone is roughly hewn, weathered grey-brown, leaning slightly with age. One face bears carved symbols worn nearly smooth by centuries of touch, no longer clearly legible. Small offerings rest at its base: a heel of bread, a length of frayed thread, a single coin. Overcast, low northern light, damp grass and lichen at the stone's foot, sparse birch or pine in the middle distance. Muted, desaturated palette — greys, mosses, pale ochre. Melancholic and quietly ancient rather than menacing; a sense of long neglect rather than danger. No figures in frame. Painterly, semi-realistic illustration style, low contrast, weathered texture throughout.

*Variant note for the crow shrine specifically: include a small, separate carved mark near the base, distinct from the more prominent crow carving on the main face — geometric, angular, worn but with slightly more defined lines than the rest of the stone, as though touched less often than the crow itself. This mark should read as secondary and easy to miss on a first pass.*

*Variant seeds for other instances along the road: vary lean angle, degree of carving legibility, offering type, and upkeep (one clearly tended, one clearly abandoned, one recently toppled and re-propped) so the set reads as related but not identical.*
