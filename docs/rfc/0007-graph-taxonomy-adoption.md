# RFC-0007: Graph Taxonomy Adoption

**Date:** 2026-07-10
**Status:** Draft
**Scope:** Assess feasibility of adopting the externally-designed graph taxonomy (`karsac-graph-taxonomy-design.md`) against the real `karsac-dm-assistant` codebase. Answer the DM's four adoption questions with file/code grounding. Propose an incremental, non-breaking adoption sequence.

---

## Purpose

A graph-shaped taxonomy for the corpus (node families, eleven edge predicates, four state axes, a hierarchical `Info_class` permission layer) was designed in `karsac-graph-taxonomy-design.md`, deliberately *without* reading this codebase, to avoid risking the running tracker/DM-assistant while the design was still fluid. That document is the target shape. This RFC is the grounding pass: what of that shape already exists, under what names, where it would require new work, and what an adoption path that never breaks the running system looks like.

Four questions were asked verbatim by the corpus owner and are answered in full below:

- (a) How do we keep the tracker and the DM-assistant working?
- (b) How do we keep content hand-editable *and* support system-written state transitions?
- (c) How do we avoid a heavy migration and new dependencies — does `.karsac-index/` already do this?
- (d) What's the value case for planning/running sessions via richer relationship data and visualization?

---

## Headline finding (relevant to all four questions)

The derived index is not a side artifact. It is the **runtime read path**. `ask.ts`, the gateway's `corpusApi.ts` (backing `/api/v1/corpus`, which `karsac-ui` calls), and `proposalEntityRegistry.ts` (the corpus-anchor detector that governs what the generation pipeline is allowed to say about a named entity) all load `entities.json` / `aliases.json` from `INDEX_DIR` on demand. There is no live corpus scan in the request path — the index *is* the graph the running system already queries against.

The important correction is path ownership. The runtime default is not the repository-root `.karsac-index/`; `karsac-registry/src/paths.ts` resolves `PROJECT_ROOT` to `karsac-registry/`, so the default `INDEX_DIR` is `karsac-registry/.karsac-index/` unless `KARSAC_INDEX_DIR` overrides it. That registry-local index is the default live artifact: its `index-report.md` reports 666 indexed entities, 3 skipped files, 3554 aliases, 348 relationships, and 3651 sections, generated on 2026-07-09.

There is also a repository-root `.karsac-index/`, and that one is badly stale: its report shows 4 indexed entities, all `type: unknown`, generated on 2026-06-29. That root copy should be treated as legacy/stray unless an environment override explicitly points at it. The real operational risk is not "the live index has only four entities"; it is that two derived index directories now exist and are easy to confuse in reviews, scripts, and manual maintenance.

**Practical consequence:** independent of any taxonomy decision, Phase 0 must standardize the authoritative index path, document or remove the stale root copy, and make sure rebuild commands target the same index the runtime reads. It must also treat rebuild-and-verify as recurring maintenance after hand-edited corpus work, not a one-time repair. Once that is settled, graph adoption should extend the existing derived index rather than introduce a second graph store.

---

## Question (a) — Keeping the tracker and DM-assistant working

**The real read/write contract**, grounded in code:

| Surface | Reads | Writes |
|---|---|---|
| Gateway chat (`ask.ts`) | `INDEX_DIR/{entities,aliases}.json` for `canon`/`prose`/`rules`/`deep-lore`/`design` profiles; direct JSON load of `corpus/state/*` for `state` profile; direct file load of `corpus/adversary-corpus/` + `corpus/encounter-patterns/` for `encounter-design`/`adversary-design` | none (retrieval only) |
| Gateway REST API (`corpusApi.ts`, `proposalApi.ts`, `stateApi.ts`, `chapterApi.ts`) — the primary interface per ADR-0003 | `INDEX_DIR/*` (corpus browse/search), `corpus/proposals/*` (proposal CRUD), `corpus/state/chapters/<id>/plan.json` (chapter plan), `corpus/state/*` (tracker reads) | `corpus/proposals/*` (proposal writer), `corpus/planning/` or type-specific promote targets (promoter), `corpus/state/*` via `src/state/service.ts` (atomic writes + append to `state/state-log.ndjson`), `corpus/state/session-close/*` (session-close export) |
| `karsac-ui` (React) | Talks to the REST API only — no direct filesystem access | Same — all writes go through the REST API |
| Index build (`build-index.ts`) | Scans `corpus/collections/` + `corpus/planning/` | Writes `INDEX_DIR/{entities,aliases,relationships,sections}.json` + `index-report.md` (atomic tmp-file + rename; default currently `karsac-registry/.karsac-index/`) |

The UI never touches corpus files directly (confirmed: no filesystem imports in `karsac-ui/src`, only `api.ts` fetch calls) — every mutation is API-mediated, atomic, and — for tracker mutations specifically — logged to `state-log.ndjson` as `{ts, action, targetType, targetId, value}`. This event-sourcing pattern the taxonomy doc cites as grounding evidence is real and current (confirmed directly against `corpus/state/state-log.ndjson`).

**What the taxonomy would touch vs. leave alone:**

- **Leaves alone entirely:** the write mechanics. `state/service.ts`'s atomic-write + log-append pattern, the REST API surface, the promotion pipeline's validate-then-write gate, and the UI's API-only access model are all orthogonal to node/edge/state-axis modeling. Nothing in the taxonomy design implies changing *how* writes happen — only what shape the written data eventually takes.
- **Touches, additively:** the shape of frontmatter (new edge-predicate vocabulary alongside the existing flat `related.*` bag — see (c)), the shape of `entities.json`/`relationships.json` (richer predicate typing instead of target-type-only bucketing), and potentially new JSON Schema fields under `schemas/design/` and `schemas/state/` for `Info_class` and any renamed state axes.
- **Touches, and is the main risk surface:** the corpus-anchor governance check in `proposalEntityRegistry.ts` reads the same `entities.json` the chat path reads. Any change to what `buildIndex` emits per entity must keep the fields that governance depends on (`id`, `type`, `canonical`, `doNotConfuseWith`, snippet-extraction inputs) intact, or the generation pipeline's guardrails silently weaken. This is a real constraint on how aggressively the index schema can change, not just an abstract compatibility concern.

**How to keep both working while adopting:** every phase in the adoption sequence (below) is additive to `entities.json`'s shape and to frontmatter, never a rename-in-place of a field `ask.ts`/`corpusApi.ts`/`proposalEntityRegistry.ts` currently reads positionally. New predicate/state-axis data rides alongside `related.*`, not instead of it, until every reader is migrated.

---

## Question (b) — Hand-edit maintainability vs. system-written state transitions

The codebase already draws this line explicitly, in three ADRs:

1. **ADR-0005** (proposals as primary authoring unit): anything that becomes a *promoted corpus entity* — NPCs, places, factions, items, chapter outlines, scenes-as-entities — must originate as a proposal (`corpus/proposals/`). Chapter-*local* assembly data (beat ordering, trigger conditions, joins) may be authored directly in the chapter plan without the proposal lifecycle, because it isn't meant to outlive that chapter's composition.
2. **ADR-0006** (chapter composition model): the chapter plan (`corpus/state/chapters/<id>/plan.json`) sits *between* `promoted` and `materialised` in the lifecycle. It's DM-editable, revisable, and explicitly **not** read by the tracker directly — only the materialiser consumes it, producing the tracker-facing files (`progress.json`, `facts.json`, `beats.json`, `handouts.json`, `radar.json`, `triggers.json`, `scenes.json`).
3. **RFC-0006** (session closeout canonization, currently Draft/unimplemented): defines the missing step between "promoted, still provisional" and "durable canon" — `corpus/planning → canonize → corpus/collections`, intended to happen at session closeout when the DM decides what actually became true at the table.

So the real, current line is:

```
corpus/proposals/     — high mutability, hand or AI authored, disposable
corpus/planning/      — promoted, DM-editable, still provisional (canonical: provisional)
corpus/state/chapters/<id>/plan.json — DM-editable assembly document, never tracker-read
corpus/state/*        — materialised, low mutability, tracker/API-owned, derived from plan.json
tracker runtime        — session-driven, exported back only via explicit session-close
corpus/collections/    — legacy hand-authored canon; also the eventual canonization target (RFC-0006)
```

The README's framing — "`seed.json` is tracker-driving data" — is the same line stated from the chapter-outline angle: proposal → promoted planning file → auto-derived `seed.json` (write-once at promotion) → materialized runtime state (derived, low-mutability) → tracker (session-driven, explicit export back).

**Does the taxonomy's node/edge model map onto this cleanly, or fight it?**

Mostly clean, with one real friction point:

- The **Content family** (Campaign/Chapter/Scene/Beat/Session, Checkpoint-as-metadata) maps almost one-to-one onto the existing `ChapterPlan` → materialized-chapter-state pair. `ChapterScene.played`/`playedAt`, `ChapterBeat.completed`, and `ChapterPlanCheckpoint{id, index, label, sceneIds, pauseLabel}` (`packages/karsac-shared/src/index.ts`) already implement exactly what the taxonomy calls Execution and Checkpoint — see the Contradictions section for the naming gap.
- The **Entity family** maps onto the existing proposal → planning → collections pipeline without friction — npcs/places/items/factions/adversaries/events/concepts/forces/mechanics/threads are already the declared entity types in `corpus/registry/entity-taxonomy.yaml` (written during the mechanical-integrity audit this session), and that file is the natural local spec to keep aligned with the taxonomy doc's §1 "Entity" section.
- **Where it fights:** the taxonomy's model implicitly assumes state-axis fields (Pipeline/Canon/Execution/Priority) are clean, singular, already-settled vocabularies ready to receive new predicate-typed edges on top. They aren't quite — `proposal_status` in the real corpus has six values, not three (see Contradictions #3), and `canonical`'s blessed-value spelling is not yet internally consistent across the codebase (Contradictions #4). Layering the taxonomy's edge/predicate model on top of *that* without first settling those vocabularies would bake ambiguity into the graph layer from day one.

The hand-edit vs. system-write boundary itself doesn't need to move for taxonomy adoption — node/edge/state-axis data added under this design belongs entirely on the corpus-content side of that boundary (frontmatter, `related.*`-equivalent fields, `entity-taxonomy.yaml`-style registries), never inside `corpus/state/`. The materialiser's job (deriving tracker state from DM-authored planning content) is unaffected; it would simply have richer typed input to draw from.

---

## Question (c) — Avoiding migration and new dependencies: does `.karsac-index/` already do this?

**Yes, in miniature, and it should be extended rather than replaced.**

`entities.json` already stores, per entity: `id`, `type`, `source` (collections/planning), `canonical`, `visibility`, `summary`, `tags`, `aliases`, **`related: Record<string, string[]>`** (an edge bag keyed by target-entity-type), and `doNotConfuseWith`. `relationships.json` is a derived id → related-map view of the same data. `sections.json` gives per-entity heading lists (the closest existing thing to the taxonomy's Node → Section → Fact addressing scheme). This is a real, working, already-wired derived graph layer — not a stub.

**Is the observed 4-entity, type-`unknown` state stale, scoped-narrowly-on-purpose, or abandoned?**

Stale, but specifically stale in the repository-root `.karsac-index/`, not in the default runtime index. Concretely:

- `build-index.ts` scans `COLLECTIONS_ROOT` (`corpus/collections/`) and `PLANNING_ROOT` (`corpus/planning/`) — both real, current, non-empty directories.
- The registry-local runtime index, `karsac-registry/.karsac-index/`, reports 666 entities. That is the index path `INDEX_DIR` resolves to by default in the registry runtime.
- The root `.karsac-index/` reports only 4 entities. Those entities are all from `corpus/planning/`, and their `type: unknown` is still a useful diagnostic: `corpus/planning/` files use `proposal_type:` + `status:` in frontmatter, not `type:` + `canonical:`. If a runtime rebuild ever emits `unknown` for promoted planning files, the likely cause is this vocabulary mismatch.
- Because `KARSAC_INDEX_DIR` can override the default, the stale root index is still dangerous. A shell, script, or hosted process with that env var set to the root path would silently read the wrong graph.

**Recommendation: extend `.karsac-index/`, do not build a parallel graph store.** Reasons this beats building fresh:

1. It is already the live runtime read path for chat, the REST corpus API, and proposal-pipeline governance (see Headline finding) — a parallel store would mean two graphs to keep in sync, which is exactly the "second canon copy" anti-pattern ADR-0002 explicitly rejected for the collections/planning split. The same reasoning applies here.
2. The auto-rebuild hook (`proposalPromoter.ts` → `buildIndex()`) already exists on the primary write path. Extending the index's *content* doesn't require inventing new rebuild triggers, only widening what one existing function computes per entity.
3. `entity-taxonomy.yaml` (written this session, `corpus/registry/entity-taxonomy.yaml`) declares the entity type list, the `related.*` field vocabulary, and the `status`/`canonical`/`visibility` value sets — it is effectively a hand-written schema for what `buildIndex` should be enforcing/emitting. It should be treated as a local working spec, not as independent validation of the external taxonomy design.
4. No new dependency is implied — `build-index.ts` already uses `fast-glob` and `gray-matter`, both already in the tree; nothing about typed-predicate edges or a `sections`-based Info_class hierarchy requires anything beyond what these already parse.

**What extension concretely means** (detailed as adoption phases below): (1) standardize the authoritative index path and rebuild that path consistently; (2) widen `parser.ts` to resolve `planning/`'s `proposal_type`/`status` into the same `type`/`canonical` fields `collections/` uses, closing the vocabulary gap that can produce `unknown` promoted entities; (3) layer predicate-typed edges into `relationships.json` alongside (not replacing) the existing target-type-bucketed `related.*` shape; (4) add the new/renamed state-axis fields; (5) only then consider a `sections`-based Info_class hierarchy, which is the one genuinely new piece of machinery (see Contradictions #5).

---

## Question (d) — Value case for planning/running sessions via relationship data and visualization

**Existing surface area to plug into:**

- `karsac-ui` now contains functional Corpus, Proposals, Chapters, Tracker, and State surfaces. The Tracker and State workflow are integrated into the React app and talk through the REST API; they are no longer merely future ADR intent.
- The State surface is session-closeout review/publish UI over `corpus/state/session-close/*`, not a general graph browser. It is the right place for reviewed table-state to become publishable corpus/state output, but not the right place to author taxonomy relationships.
- `KarsacMapMaker` — explicitly named in ADR-0004 as the natural home for relationship visualization ("Map geometry stays local, lore comes from the API") — is not present in this monorepo yet (ADR-0004 describes it as "existing" in a sibling repo, to be pulled in as a third workspace app). Its intended integration contract is already spec'd: `GET /api/v1/corpus?mode=live&type=place` merges with local `data.js` geometry by `map_id`.
- The gateway's `CorpusEntitySummary` type (`packages/karsac-shared/src/index.ts`) **already returns `related: Record<string, string[]>` per entity over REST**. This is graph-shaped data, already served, already consumed by `karsac-ui`'s `RelatedEntityPicker.tsx`. A relationship-graph view is not blocked on new backend plumbing to *get* relationship data — it is blocked on richer predicate semantics and a UI surface dedicated to rendering them.

**Is a graph view new surface or does it plug into something?** Both, in proportion: the *data path* (REST API returning `related` per entity, keyed by target type) already exists and a graph view would consume it largely as-is. The *rendering surface* does not exist — neither the Map (not yet in this repo) nor a dedicated relationship-graph route in `karsac-ui`. Building a read-only graph/relationship view is realistically a new page in `karsac-ui` consuming the existing `/api/v1/corpus` endpoints (or a thin new `/api/v1/graph` aggregation endpoint over the same `entities.json`/`relationships.json`), not a new subsystem.

**The genuinely new value, beyond visualization of what already exists:** the taxonomy's `Session -[curates]-> Scene` model (a cross-chapter, ordered pull-list for one sitting at the table) has **no current equivalent**. Today tracker state is chapter-scoped by construction: `session-progress/session-N.json` belongs to whichever chapter is materialized, and `state-log.ndjson`'s session-close key is chapter-qualified. A DM cannot currently pull scenes from chapter 2 and chapter 4 into one sitting's plan; the data model doesn't have a slot for it. That capability can be prototyped before the full predicate-edge and Info_class work lands, because it mainly needs a new cross-chapter session pull-list object. The relationship graph view, by contrast, should wait until the index path and relationship semantics are trustworthy.

---

## Contradictions between the taxonomy doc and the real codebase

These are concrete places where adopting the taxonomy as literally written would either duplicate an existing mechanism under a new name, or collide with a real vocabulary already in use. None of these are blockers — they're reconciliation points to settle before schema work starts.

1. **Execution already exists, under different names and shapes.** The taxonomy proposes a fresh binary `execution: not_played → played` field on Content nodes. The real schema already has this: `ChapterScene.played: boolean` + `playedAt: string | null` (a timestamp, richer than the taxonomy's binary), `ChapterBeat.completed: boolean`, and the same `played`/`playedAt` pair on `ChapterPlanSubscene`/`ChapterPlanEncounter`. Adoption should alias/rename onto these existing fields, not introduce a parallel `execution` field that duplicates `played`.

2. **Priority already exists, as `ThreadStatus` on `WorldThread`.** The real vocabulary — `'hot' | 'simmering' | 'dormant' | 'closed' | 'abandoned'` (`packages/karsac-shared/src/index.ts`) — is nearly identical to the taxonomy's proposed `dormant → simmering → hot → closed/abandoned`, just under the field name `currentStatus`, not `priority`. One real gap: PC-owned personal threads (`party-state.json`'s `characters[].threads: [{hot: boolean, text: string}]`) are free-text objects today, not addressable Thread nodes with ids — the taxonomy's "Thread nodes with an `owner` field" is new modeling work for this subset specifically, even though world-threads already have full Priority-equivalent state.

3. **Pipeline `status` has more values in production than the taxonomy assumes.** The taxonomy specifies a clean 3-stage `proposed → promoted → superseded`. `corpus/registry/entity-taxonomy.yaml`'s `status_values.proposal_status` is `[proposed, promoted, superseded, resolved, warn, fail]` — validation outcomes (`warn`, `fail`) are folded into the same field as lifecycle stage. RFC-0006 (Draft, unimplemented) additionally proposes a `status: canon` or `status: canonized` value for the not-yet-built canonization step (`corpus/planning → corpus/collections`), which the taxonomy doc doesn't address at all — it treats `provisional → canonical` (the Canon axis) as the only "blessing" transition, but the real lifecycle has *two* blessing-adjacent steps (promote, then eventually canonize) that the taxonomy's Pipeline/Canon split doesn't cleanly separate.

4. **The Canon axis's blessed-value spelling is not yet internally consistent in the real codebase**, independent of the taxonomy. ADR-0002 and `corpusPaths.ts` use `canonical: true`; `entity-taxonomy.yaml`'s `status_values.canonical_status` lists the string `canonical`; RFC-0006 (still Draft) proposes a third variant, `canonical: canon`. The taxonomy's `provisional → canonical` vocabulary should pin one literal explicitly during adoption — this is a real, currently-open inconsistency in the source system, not something the taxonomy doc invented.

5. **Info_class's binary `known`/`dm_only` (deliberately dropping "mixed") collides with a real, actively-used third value.** `entity-taxonomy.yaml`'s `visibility_values: [player-facing, dm-only, mixed]` is in live use today as a flat, single-value-per-file field — confirmed against `npcs/aldric-vane.md`'s frontmatter, `visibility: mixed`. The taxonomy's hierarchical Node→Section→Fact model is designed specifically to eliminate the need for "mixed" as a value, but no hierarchy exists yet — every currently-`mixed` entity would need either a migration pass (splitting sensitive sections/facts out with overrides) or a transition period where both the flat and hierarchical models are read simultaneously. This is the single largest actual migration cost in the whole taxonomy, correctly flagged by the taxonomy doc itself as needing validation against real Fact examples before locking in — that validation should happen against `mixed`-tagged entities specifically.

6. **Session-as-cross-chapter-curation is new modeling work, not a rename.** Covered under (d) above — there is no existing analog to migrate from; this part of the taxonomy is genuinely additive.

7. **`related.*` is typed by target-entity-type, not by the taxonomy's eleven semantic predicates.** The real edge mechanism buckets by what kind of thing is on the other end (`npcs`, `places`, `items`, `factions`, `threads`, `events`, `scenes`, `chapters`, `concepts` — enumerated in `entity-taxonomy.yaml`'s `relationship_predicates`), not by relationship semantics. Some taxonomy predicates already have informal homes in different shapes — `ChapterPlanTrigger{on, id, threadId, setStatus}` is functionally the `triggers` edge; `ChapterPlanThread{threadId, hook, cueSceneIds}` is functionally the `surfaces` edge (session-scoped Radar relationship, matching almost exactly); `party-state.json` characters carrying `status: "present"` is functionally the `member_of` edge's membership-status property, already present. But there is no unified predicate-typing layer — `related.*` remains the one flat mechanism everything else routes through informally.

---

## Adoption sequence

Each phase is independently shippable, additive-only to existing schemas/fields, and does not require the running gateway, UI, or tracker to change behavior until the phase that explicitly says so.

### Phase 0 — Standardize the authoritative index path (prerequisite, not a taxonomy change)

Decide and document which derived index path is authoritative. The code's default is currently `karsac-registry/.karsac-index/`; the repository-root `.karsac-index/` is stale and should either be removed from normal use, ignored explicitly, or made authoritative by changing the code and scripts to point there consistently. Check `KARSAC_INDEX_DIR` usage in local/dev/hosted environments so no process silently reads the stale root copy.

Then run `npm run karsac:index` and confirm it regenerates the same path the runtime reads. This is read-only with respect to corpus content (`build-index.ts` only writes into `INDEX_DIR`) and should be done regardless of any taxonomy decision, since the index gates the chat path, REST corpus API, and proposal-pipeline governance. Treat this as a recurring discipline: after direct corpus maintenance, bulk edits, imports, or deletions, rebuild and check the index report before relying on chat, corpus search, or proposal governance. **Risk: low** — the index is regenerated wholesale and atomically (tmp file + rename), and every consumer already tolerates a full-index reload (that's what happens after every promotion today).

### Phase 1 — Close the `planning/` type vocabulary gap

Extend `parser.ts` to resolve `proposal_type`/`status` (the `planning/`-tree convention) into the same `type`/`canonical` fields `collections/`-tree files populate via `type`/`canonical` directly, so `buildIndex` stops emitting `type: unknown` for legitimately-typed promoted content. This directly fixes Question (c)'s diagnosed root cause and requires no schema changes — only broader field-resolution logic in one function. **Risk: low** — purely additive fallback logic; existing `type:`-bearing files are unaffected.

### Phase 2 — Reconcile the Pipeline/Canon vocabularies (design decision, not code)

Decided (see Decisions above): the Canon axis's blessed value is the string `canonical: "canon"`, and `proposal_status` splits into lifecycle-only values (`proposed | promoted | canon | superseded | rejected`) with validation outcome (`warn`/`fail`) moving to the existing `ValidationStatus` type in `packages/karsac-shared/src/index.ts`.

**`rejected` mapping decided:** `karsac-ui`'s `App.tsx` actively uses a `rejected` proposal_status value (`proposalLifecycle()`, the promote/review/edit gating logic, and the status-filter dropdown) that wasn't in the taxonomy doc's original 3-value Pipeline model. It is kept as a fifth `proposal_status` value, distinct from `superseded` — `rejected` is an editorial decision not to promote; `superseded` is being replaced by something newer. Collapsing them would blur two different DM intents that the UI currently treats separately.

**RFC-0006 is now Accepted (2026-07-10)**, resolved in lockstep with this phase — its own line-129 naming gap is closed using the same `proposed | promoted | canon | superseded` vocabulary: canonized collections files get `status: canon`, and the planning-source file left behind gets `status: superseded` plus a `canonized_to` pointer.

**`resolved` mapping decided:** `resolved` is treated as equivalent to `pass`, not added as a fourth `ValidationStatus` value. `ValidationStatus` stays `pass | warning | fail`; any file currently tagged `proposal_status: resolved` maps onto `validation_status: pass` during migration.

**Phase 2 is complete: see ADR-0009 (Canon and Validation Vocabulary).** The ADR also surfaced a grounding correction worth carrying forward — `corpusPaths.ts`'s live-mode visibility gate (`canonicalIsVisibleInLiveMode`) is an exclusion check on `provisional`, not an inclusion check on a specific blessed literal, and no writer in the codebase has ever actually emitted the boolean `canonical: true` ADR-0002 described. This means the vocabulary decision carries materially lower live-system risk than originally scoped: no code change to the visibility gate was required, only a documentation update (`entity-taxonomy.yaml`).

### Phase 2.5 — Insulate `karsac-ui` from the vocabulary and shape changes before they land

A UX-impact check against the running `karsac-ui` code (not just the API/index layer) found that two of the changes above are not backend-only:

- **`proposal_status`/`validation_status` literals are hardcoded directly in `App.tsx` JSX**, not read from a shared type: `proposalLifecycle()` (`=== 'promoted'` / `=== 'rejected'`), the promote/review/edit gating logic (`status !== 'promoted'`/`'rejected'`, `validation.status === 'pass'`), and a status-filter `<select>` with hardcoded options (`proposed | rejected | promoted`, missing `canon`/`superseded`). Every one of these needs updating by hand wherever the literal appears, unless the literals are centralized first.
- **`RelatedEntityPicker.tsx` assumes the bucketed `related: Record<string, string[]>` shape at its core**, not just at its data-fetch boundary: `RELATED_KEYS`/`TYPE_TO_KEY` maps, `Object.values(related).flat()`, and bucket-keyed add/remove/render logic are all built around target-type bucketing. This is a real component rework when predicate-typed edges eventually replace `related.*`, not a relocate.

Before Phase 2's vocabulary changes or Phase 3's edge-shape changes land, do two things, both pure refactors with no behavior change:

1. **Centralize the lifecycle/validation-status literals.** Pull `proposal_status`/`validation_status` string literals out of `App.tsx`'s scattered comparisons into one shared constant/type (in `packages/karsac-shared`, alongside the existing `ValidationStatus` type), and have `App.tsx` reference that shared source everywhere instead of re-typing strings. Once this lands, Phase 2's vocabulary change becomes a one-file edit instead of a hunt through JSX — the UI's *behavior* doesn't change, only where the literals live.
2. **Put a bucketed-shape adapter at the API boundary in front of `RelatedEntityPicker.tsx`.** Once `relationships.json` gains predicate-typed edges (Phase 3), have the API (or a thin client-side adapter) continue emitting the `Record<string, string[]>` shape the picker already expects, translated from the predicate edges underneath. This decouples *when* the backend can gain predicate typing from *when* `RelatedEntityPicker.tsx` has to be redesigned — it does not eliminate that redesign. The picker's bucketed grouping is DM-facing UX, not an implementation detail; the adapter buys scheduling flexibility, not a permanent exemption. The actual picker redesign (to expose predicate semantics like "knows" vs. "member_of" to the DM) remains part of Phase 3.5's scope, tracked there, not skipped.

**Risk: low** — both are refactors of existing UI code with no intended behavior change; the risk is doing them carelessly and introducing a regression in proposal review/promote gating, which is exactly the kind of change that should get manual UI testing (per this project's own testing guidance) before merging, not just a type-check pass.

**Mitigations:**
1. Ship this phase as its own PR, isolated from any Phase 2/3 data change, so a regression can be `git revert`-ed cleanly without unwinding a data-model change at the same time.
2. Manually exercise promote, force-promote, and the related-entity editor through the actual `karsac-ui` UI before merging — not just a typecheck pass, since the risk is JSX conditional logic where a wrong literal still typechecks as a valid string. (Reject could not be included in this pass: manual testing on 2026-07-10 found there is no reject action anywhere in the system — no UI button, no gateway route — `rejected` exists only as a type-level status value. This is a pre-existing product gap, not a Phase 2.5 regression; tracked separately in the UX review backlog.)

### Phase 3 — Add predicate-typed edges, on a path toward replacing `related.*`

Extend `entity-taxonomy.yaml` (new `predicate_edges` section, added alongside `relationship_predicates`) and `build-index.ts` to additionally emit predicate-typed edges (e.g. `member_of`, `knows`, `triggers`, `surfaces`, `belongs_to`, `current_location`) computed from existing structures where they already exist informally (ChapterPlanTrigger → `triggers`, ChapterPlanThread → `surfaces`, party `status` field → `member_of` property) and from new optional frontmatter fields where they don't.

**Implemented 2026-07-10, scoped down on landing:** only the three predicates computable from existing structures (`triggers`, `surfaces`, `member_of`) were built in this pass; `knows`, `belongs_to`, and `current_location` are deferred until a frontmatter convention for them is designed. Two deviations from the text above, decided during implementation:
- **Written to a new `predicates.json` artifact (`src/predicates.ts`), not into `relationships.json`.** Grepping confirmed nothing in the codebase reads `relationships.json` as a file today (`ask.ts`/`corpusApi.ts`/`proposalGovernance.ts` all read `entity.related` in-memory instead) — but `triggers`/`surfaces` edges reference scene/beat composite ids (`chapters/<chapterId>#<sceneOrBeatId>`) that aren't corpus files, and mixing those into `relationships.json` risked a future reader iterating it and expecting entity-file ids. A separate artifact keeps `relationships.json` semantically clean and is genuinely additive either way.
- **`member_of` needed an explicit id-mapping table**, not a straight `pcs/${partyStateId}` join: `party-state.json`'s character ids don't all match their `pcs/*.md` entity id (`ragnfridd`/`xyrrath` vs. file ids `ragnfrid`/`xyrrathh` — a genuine spelling split across the campaign's own state files, confirmed by grep across `player-knowledge.json`/`world-threads.json`/chapter files, not a typo to silently "fix"). Resolved via a small hardcoded map in `predicates.ts` rather than fuzzy-matching proper nouns; ids with no mapping (e.g. `erwing_pc`, which has no `pcs/*.md` file at all) are skipped with a warning, not invented.

**This is no longer a permanent parallel superset** (see Decisions above): `related.*` is planned to eventually be replaced by the predicate layer, not kept indefinitely. That changes this phase's scope in two ways:

- **Phase 3 itself stays additive.** `related.*` stays exactly as-is at first and keeps working for every current reader (`ask.ts`, `corpusApi.ts`, `proposalEntityRegistry.ts`, `RelatedEntityPicker.tsx`) while predicate edges are written in parallel — this part of the original plan is unchanged, because you can't migrate a reader off data that doesn't exist yet.
- **A follow-on migration phase (Phase 3.5) is now implied**, covering: converting each of the four readers above from `related.*` to the predicate-typed edges one at a time, verifying behavior is unchanged at each conversion, and only removing `related.*` emission once all four are converted and no other reader depends on it. `proposalEntityRegistry.ts` is the governance-critical reader and should be converted *last*, with its own explicit sign-off, not bundled in with the others.

**Risk: medium**, for two distinct reasons now — this changes the governance-critical index artifact (as before), and it commits to a future breaking change for every current reader of `related.*`, not just an additive one. Phase 3's implementation must include a regression check asserting `proposalEntityRegistry.ts` still receives the fields it relies on (`id`, `type`, `canonical`, `doNotConfuseWith`, and snippet-extraction inputs) after predicate-edge emission is added — this check should be kept and re-run at each Phase 3.5 reader conversion, not just once.

**Mitigations (this is the highest-consequence risk in the RFC — a mistake here doesn't crash, it silently weakens what the generation pipeline is allowed to say):**
1. **Make the regression check an automated test, not a manual review step.** Snapshot `proposalEntityRegistry.ts`'s actual governance decision for a fixture entity before Phase 3 lands, then assert identical output after predicate-edge emission is added — a CI gate, not a checklist item a reviewer can skip under time pressure.
2. **Land each of Phase 3.5's four reader conversions as separate, independently revertable commits/PRs.** `proposalEntityRegistry.ts` is converted last; if its conversion breaks something, it can be reverted alone without unwinding `ask.ts`/`corpusApi.ts`/`RelatedEntityPicker.tsx`'s already-working conversions.
3. **Keep `related.*` emission alive until all four readers are confirmed converted and a full-corpus rebuild produces identical governance decisions for a sample of real (not just fixture) entities**, before deleting the old field.

**Phase 3.5 implemented 2026-07-10/11, all four readers converted:** `ask.ts` and the gateway's `corpusApi.ts` GET-side entity summary were converted first, each as its own commit with a dedicated regression test asserting bare-slug and already-prefixed-slug resolution is unchanged. `RelatedEntityPicker.tsx` needed **no code change** — it is a pure prop-in/callback-out component that never reads `entity.related`/`relationships.json` directly; the `related` shape it receives for corpus-entity editing (`App.tsx`'s `corpusDetail.related`, sourced from `corpusApi.ts`'s GET response) was already transitively converted once `corpusApi.ts` was. One correction to this document: the governance-critical fourth reader turned out to live in **`proposalGovernance.ts`** (`validateNamedNpcBoundary`'s `anchorEntity.related` allowlist read), not `proposalEntityRegistry.ts` as named above and throughout this RFC — `proposalEntityRegistry.ts` (the corpus-anchor detector) does not read `entity.related` at all. This was confirmed by grep before converting anything, and the conversion (and its explicit sign-off) was done against the actual reader, `proposalGovernance.ts`, converted last as intended. All 837 tests pass, including the existing 79-test `proposal-governance.test.ts` suite exercising this allowlist against real corpus entities (`npcs/jarl-beorn`) unchanged. `related.*` frontmatter emission remains live; no reader depends on it directly for `entity.related` reads any more, but full removal awaits a broader real-corpus spot-check per mitigation 3 above, not yet done.

Also noted in passing but explicitly out of scope for this migration: `ProposalFormShell.tsx` (`proposal.frontmatter.related`) and `ChapterCompositionWorkspace.tsx` (`selectedArtifact.related`, `proposal?.related`) read `.related` too, but from proposal/artifact frontmatter directly — a different data source with no `related_to` predicate equivalent, since `build-index.ts` doesn't scan the proposals directory. These were not among the RFC's four enumerated readers and were left untouched.

### Phase 4 — Rename/alias Execution and Priority onto existing fields

Introduce `execution` and `priority` as read-time derived views over the already-existing `played`/`playedAt`/`completed` and `currentStatus` fields (Contradictions #1, #2) rather than new stored fields — avoids a second source of truth for the same fact. Extend PC-owned personal threads (`party-state.json`) to optionally carry a stable `id` so they can participate as addressable Thread nodes with an `owner` field, closing the one real gap in #2. **Risk: low-medium** — touches `packages/karsac-shared` types (additive fields) and the materialiser if derived views are computed there; no breaking change to tracker mutation shapes.

**Implemented 2026-07-11 (commit `0571021`).** `ExecutionState`/`deriveExecutionState`/`deriveBeatExecutionState` and `Priority`/`deriveThreadPriority` were added to `packages/karsac-shared/src/index.ts` as pure functions over the existing fields, unit-tested directly (`karsac-registry/tests/phase4-execution-priority-derivation.test.ts`, 10 tests). `PartyCharacterThread` gained an optional `id`, mirrored in `schemas/state/party-state.json`. Scoped down on landing, matching the "read-time derived view" framing: **no consumer wires these into the API, index, or materialiser yet** — they exist as a shared vocabulary any future reader can adopt, not as a currently-surfaced feature. The `owner` field on Thread nodes was not added; the optional `id` alone was judged sufficient to make personal threads addressable without also modeling ownership, since every `party-state.json` thread is already implicitly owned by the character record it lives under.

### Phase 5 — Info_class hierarchy (the real migration)

This is the one phase that's a genuine migration, not a read-time addition, because it changes semantics for every currently-`mixed`-tagged entity (Contradiction #5). Sequence: (a) inventory every `visibility: mixed` entity in the corpus (a query against the now-fresh index, not a new tool); (b) for each, decide whether the "mixed" behavior is actually a section- or fact-level override candidate, per the taxonomy's own worked example (Fred/Cleric/King Bill); (c) extract sensitive claims into addressable Facts where prose currently buries them, consistent with the taxonomy doc's own guidance that Info_class overrides should be authoring discipline, not schema-enforced; (d) only remove the flat `mixed` value once all instances are migrated. This phase should not start until the taxonomy doc's own "pending validation" note on Knowledge granularity is resolved, since Fact-level Info_class and Fact-level Knowledge overlap in exactly the entities this phase touches.

**Mitigations (highest DM-facing risk in the RFC — a mistake here means a player sees something meant to stay hidden, or a DM loses information they thought was still flagged sensitive):**
1. **Migrate in small batches (roughly 5–10 entities per pass), not all `mixed` entities at once**, with the DM reviewing each split before starting the next batch — bounds the blast radius of a bad split to a handful of entities rather than the whole corpus.
2. **Don't remove the flat `mixed` value until every batch is done.** Treat "some entities migrated, some still `mixed`" as a normal, safe intermediate state to live in for a while, not something to rush to close out in one sitting.
3. **Spot-check at least one migrated entity through an actual chat session (the `ask.ts` read path) before trusting a batch**, since the real failure mode — wrong information surfaced to players — only shows up at the retrieval layer, not by re-reading the frontmatter.

**Inventory findings 2026-07-12: the feared migration largely doesn't exist.** Step (a) was run against the live index/corpus: 114 files carry `visibility: mixed`. They split into two shapes, neither of which is the "secrets buried inline with no override" case Contradiction #5 worried about:

- **60 are full canon entity files** (`corpus/collections/karsac-major-npcs/`, `karsac-forces-cosmology/`, `karsac-factions/`, etc.) that already carry a working `## DM-Only`-style heading gating their sensitive tail section — i.e. they're already structurally migrated to section-level gating in practice; only the flat frontmatter value hasn't caught up to that reality.
- **54 are `corpus/collections/karsac-entity-cards/*` router/index cards** — a separate, uniformly templated (≤42 lines each, every one carrying a generic non-disclosing `**Visibility Note:** Mixed. ... is in the full canon file.` line) summary-and-routing document. They contain zero DM-only content inline to begin with; the `mixed` value describes the underlying *entity's* overall visibility across its representations, not this file's own content.

Verified empirically, not just by heading presence (per this project's standing rule to check the real `filterPlayerContent()`, not grep alone): a script extracted the literal text block following each of the 60 files' DM-gate heading and confirmed none of it appears in `filterPlayerContent()`'s output — **0 of 60 leaked.** Spot-checked full outputs (`aldric-vane.md`, `forces/vishara.md`) by eye confirmed the gate closes correctly at the next `##`-level heading, including in a file with three `###` subheadings inside the DM-Only block. The 54 entity-cards were checked by template conformity (all ≤42 lines, all sharing the same non-disclosing pointer line) rather than per-file diffing, since there is no secret content in the shape to leak.

**Practical consequence:** Phase 5's batched content-splitting work is not needed — there's nothing left to split. What remains was a documentation/vocabulary decision, not corpus-editing work: whether to retire the flat `mixed` value now, or leave it as a permissive value for future entities that may legitimately need it before they've been given a `## DM-Only` heading.

**Decided and closed out 2026-07-12: `mixed` is retired, not kept permissive.** Explicit DM call: `mixed` should not remain an allowed value under the new taxonomy, since a value that's semantically empty for every current instance would just invite the next entity to reach for it instead of doing the section-gating work up front. All 114 files carrying `visibility: mixed` were migrated to `visibility: player-facing` via individual per-file edits (60 legacy full-entity files with a working `## DM-Only` gate, plus 54 `entity-cards/*` router cards that never carried inline secrets), and `mixed` was removed from `entity-taxonomy.yaml`'s `visibility_values` enum (`corpus/registry/entity-taxonomy.yaml:392`). Verified zero remaining `visibility: mixed` files in the corpus. Phase 5 is complete.

### Phase 6A — Cross-chapter session curation

Prototype the taxonomy's `Session -[curates]-> Scene` model as a new ordered pull-list for one sitting at the table. **Decided (see Decisions above): chapter-plan-adjacent**, not a top-level `corpus/state/sessions/<id>/` artifact — the session data lives near whichever chapter is currently materialized/active, optimizing for the common case over the fully general cross-chapter one.

**Cross-chapter scene reference (resolved 2026-07-10):** every entry in a session's scene pull-list is a qualified `{chapterId, sceneId}` pair, regardless of whether the scene belongs to the chapter the session data lives beside or a different one. No bare/local-vs-foreign distinction — one reference shape for the whole list, which avoids special-casing "home chapter" scenes differently from pulled-in ones and keeps the pull-list trivially reorderable across chapters.

```yaml
# session data, living alongside corpus/state/chapters/<active-id>/plan.json
scenePullList:
  - { chapterId: chapter-2, sceneId: scene-04 }
  - { chapterId: chapter-4, sceneId: scene-01 }
```

This should not wait for predicate-typed edges or the Info_class hierarchy. Its dependency is Phase 0's index-path clarity and the existing chapter/tracker materialisation contract, not the full graph taxonomy. **Risk: medium** — this is new workflow surface and data modeling, but it can be built without changing corpus entity frontmatter or existing tracker state writes.

**Mitigation:** before building the UI, write a throwaway script/test that constructs a `{chapterId, sceneId}` pull-list referencing two *different* real chapters from the current corpus and runs it through whatever the materialiser/tracker read path will eventually consume — a cheap way to surface an implicit single-chapter assumption before investing in the full feature, rather than discovering it mid-build.

### Phase 6B — Relationship graph view

Add a read-only relationship-graph UI surface consuming the by-then-current, predicate-typed `.karsac-index/relationships.json` via a new or extended `/api/v1/graph`-style endpoint. This should wait until Phases 0–5 have made the underlying data trustworthy — a graph view over a stale or ambiguously-typed index would just visualize the problems described above.

---

## Consequences

- No phase above requires changing how `state/service.ts` writes, how the promoter validates and gates, or how the UI talks to the API — the taxonomy's node/edge/state-axis model is additive to corpus content and to the index's output shape, not a rewrite of the write path.
- Phase 0 should happen immediately and independent of any decision on the rest of this RFC — it removes ambiguity around a live derived artifact before further graph work depends on it, and establishes rebuild-and-verify as ordinary corpus maintenance.
- The `Info_class` hierarchy (Phase 5) is the one place real migration effort is required; every other phase is additive or a rename-onto-existing-field.
- `entity-taxonomy.yaml` (this session's audit output) is most of the local working spec `build-index.ts`/`parser.ts` should be checked against — it should be treated as a living document that Phases 1–3 extend, not superseded by a separate taxonomy artifact.

## Decisions (2026-07-10, all resolved — see phase bodies above for current detail)

1. **Canon axis blessed value: `canonical: "canon"`.** RFC-0006 accepted in lockstep, using this same literal (see RFC-0006, Naming decision).

2. **`proposal_status` splits from validation outcome.** Final vocabulary: `proposed | promoted | canon | superseded | rejected` (lifecycle) plus the existing `ValidationStatus` (`pass | warning | fail`) for validation outcome. `resolved` maps onto `pass`; `rejected` is kept as its own lifecycle value, distinct from `superseded`, because `karsac-ui`'s reject workflow treats "decided against" and "replaced by something newer" as different DM intents (see Phase 2).

3. **Index path: `karsac-registry/.karsac-index/` stays canonical.** No code change to `paths.ts`'s default; the repository-root `.karsac-index/` is deleted or marked deprecated in Phase 0.

4. **Session curation (Phase 6A) is chapter-plan-adjacent**, with every scene reference — local or cross-chapter — using a uniform qualified `{chapterId, sceneId}` pair (see Phase 6A).

5. **Predicate-typed edges are planned to eventually replace `related.*`**, not remain a permanent parallel superset. This adds a migration phase (3.5) converting `ask.ts`, `corpusApi.ts`, `proposalEntityRegistry.ts` (last, with explicit sign-off), and `RelatedEntityPicker.tsx` off `related.*` one at a time (see Phase 3). Because `RelatedEntityPicker.tsx`'s bucketed grouping is DM-facing UX and `App.tsx` hardcodes lifecycle/validation literals directly in JSX, Phase 2.5 inserts a UI-insulation step — centralizing the status literals and adding a bucketed-shape adapter at the API boundary — before Phase 2's vocabulary change or Phase 3's edge-shape change lands (see Phase 2.5).
