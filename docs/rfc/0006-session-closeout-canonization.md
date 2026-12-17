# RFC-0006: Session Closeout Canonization

**Date:** 2026-07-05
**Status:** Accepted (2026-07-10)
**Scope:** Define when and how promoted planning material becomes durable canon corpus.

---

## Purpose

Define the missing lifecycle step between promoted planning material and durable corpus entries.

The current proposal workflow supports:

```text
corpus/proposals -> promote -> corpus/planning
```

Promotion makes material usable by planning and retrieval workflows, but it does not make the material final canon. Promoted planning files usually remain `canonical: provisional`, and the original proposal file remains in `corpus/proposals` as a source/audit record.

This RFC defines a later **canonization** step:

```text
corpus/planning -> canonize -> corpus/collections
```

Canonization should normally happen during session closeout, when the DM can decide what actually became true at the table.

---

## Context

Proposals are useful because they let the DM create material cheaply without prematurely committing it to canon. Promoted planning material is also intentionally provisional: it may contain branches, unused encounters, speculative links, optional NPCs, or content that changes during play.

Treating promotion as canonization would make prep too sticky. Future retrieval would start treating unused or contradicted prep as established campaign fact.

The better boundary is session closeout:

- During prep, create proposals.
- During review, promote useful proposals into `corpus/planning`.
- During play, use planning material and live state freely.
- At session closeout, decide what actually happened or became established.
- Canonize only the material that should become durable corpus.

---

## Decision

Add a distinct **canonization** lifecycle operation.

Canonization is separate from promotion:

| Step | Source | Target | Meaning |
|---|---|---|---|
| Propose | user/AI prompt | `corpus/proposals` | Draft review material |
| Promote | `corpus/proposals` | `corpus/planning` | Approved prep, still provisional |
| Canonize | `corpus/planning` | `corpus/collections` | Durable campaign corpus |

Canonization should be **CLI/API first**, then exposed in the UI.

The CLI/API owns the deterministic operation:

- target collection resolution
- frontmatter normalization
- ID and duplicate checks
- stricter validation
- source trace metadata
- optional planning-source archive/delete behavior
- index rebuild
- tests

The UI should later call the same operation from a session closeout surface rather than implementing separate canonization logic.

---

## Canonization Semantics

Canonization answers this question:

> Is this now true enough that future retrieval should treat it as established campaign fact?

Examples that are good canonization candidates:

- An NPC was met, named, and established at the table.
- A handout was actually given to players.
- A place was visited or materially described.
- A clue was discovered.
- An item entered play.
- A faction action became known or affected the world.

Examples that should usually remain in planning:

- An unused encounter.
- An optional NPC who never appeared.
- A speculative explanation.
- An alternate clue route not taken.
- A DM-only possibility that has not become established.
- Prep that was contradicted or superseded during play.

---

## Proposed CLI/API Contract

Add a command, likely:

```text
npm run karsac:canonize -- <planning-file> [--target <collection>] [--archive-source]
```

The command should:

1. Read a promoted planning file.
2. Validate that it is eligible for canonization.
3. Resolve or require a target collection under `corpus/collections`.
4. Write the canon file.
5. Mark frontmatter as durable canon.
6. Preserve traceability to the planning source.
7. Rebuild the index.

Minimum frontmatter changes, on the new `corpus/collections` file:

```yaml
status: canon
canonical: canon
canonized_from: corpus/planning/...
canonized_at: '...'
type: <normalized from proposal_type>
```

On the planning-source file left behind in `corpus/planning`:

```yaml
status: superseded
canonized_to: corpus/collections/...
```

**Naming decision (resolved 2026-07-10, in lockstep with RFC-0007 Phase 2):** `proposal_status` is `proposed | promoted | canon | superseded`. The canonized collections file gets `status: canon`; the planning-source file it superseded gets `status: superseded` plus a `canonized_to` pointer back to the new collections file, so the planning tree keeps a full audit trail rather than deleting or silently orphaning the source. Fields normalize fully into `type`/`canonical` on the collections copy — `proposal_type` is not preserved in the canonized file, reusing RFC-0007 Phase 1's `proposal_type`/`status` → `type`/`canonical` resolver rather than a second normalization path.

---

## Proposed UI Workflow

Do not put a general-purpose `Canonize` button everywhere as the first UI step.

Instead, build toward a **Session Closeout** surface:

- Show planning material touched or created during the session.
- Show handouts posted, facts revealed, beats completed, and world threads changed.
- For each candidate, offer:
  - Canonize
  - Keep provisional
  - Archive/drop
  - Needs rewrite
- Show a diff or preview before writing to `corpus/collections`.

The UI can expose a narrow canonize action earlier if useful, but the long-term interaction should be closeout-oriented rather than opportunistic.

---

## Non-Goals

- Do not replace proposal promotion.
- Do not make every promoted planning artifact canon by default.
- Do not remove the proposal audit record as part of canonization.
- Do not canonize live state files directly without an explicit corpus artifact.
- Do not infer canon from player exposure alone without DM approval.

---

## Open Questions

Resolved 2026-07-10 (see Decision and Proposed CLI/API Contract above): planning source is kept in place, not copied/moved/archived, marked `status: superseded` with a `canonized_to` pointer; canonized files normalize fully into `type`/`canonical` rather than preserving `proposal_type`.

Still open, deliberately deferred to CLI implementation time rather than decided in the abstract:

- How strict should validation be for different artifact types?
- How should session closeout discover "touched this session" candidates?
- Should canonization support partial extraction from a large planning chapter into several smaller collection entries? (YAGNI until a real chapter needs it.)

---

## Consequences

Positive:

- Keeps prep flexible.
- Prevents unused planning material from polluting canon retrieval.
- Gives the DM an explicit end-of-session truth maintenance step.
- Creates a clean CLI/API operation that the UI can safely call later.

Tradeoffs:

- Adds one more lifecycle state to understand.
- Requires closeout discipline.
- Requires clear UI language so "promoted" and "canon" do not blur together.

