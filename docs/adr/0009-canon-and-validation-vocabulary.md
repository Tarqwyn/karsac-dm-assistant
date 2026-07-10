# ADR-0009: Canon and Validation Vocabulary

**Status:** Accepted
**Date:** 2026-07-10
**Agreed by:** Claude (Sonnet 5), designed by project owner
**Implements:** RFC-0007 Phase 2, in lockstep with RFC-0006 (Accepted 2026-07-10)

---

## Context

Three separate vocabulary gaps were flagged by RFC-0007's grounding pass (Contradictions #3 and #4):

1. **The Canon axis's blessed-value spelling is inconsistent in the real codebase.** `entity-taxonomy.yaml`'s `status_values.canonical_status` lists `[provisional, canonical]`. The one real precedent to date — `corpus/proposals/adversaries/mathr-patrol-rider.proposed.md`, the first proposal ever promoted past the canonical gate (`corpus/registry/canonical-promotion-criteria.yaml`'s `precedent_log`) — used `canonical: canonical` on the proposal file. RFC-0006 (Session Closeout Canonization) independently proposed a third variant, `canonical: canon`. No writer in the codebase has ever emitted a boolean `canonical: true`, despite ADR-0002's table describing that as the blessed value — it appears to have been an assumption in ADR-0002's design, never actually implemented.

2. **`proposal_status` folds lifecycle stage and validation outcome into one field.** `entity-taxonomy.yaml`'s `status_values.proposal_status` is `[proposed, promoted, superseded, resolved, warn, fail]`. `warn`/`fail`/`resolved` are validation outcomes, not lifecycle stages — this conflates "where in the promotion pipeline is this" with "did it pass mechanical validation," which are genuinely different questions (the latter already has a dedicated type, `ValidationStatus = 'pass' | 'warning' | 'fail'`, in `packages/karsac-shared/src/index.ts`, used by proposal review UI in `karsac-ui/src/App.tsx`).

3. **`rejected` is a real, actively-used lifecycle value** in `karsac-ui/src/App.tsx` (proposal review/promote/reject gating, the status-filter dropdown) that neither `entity-taxonomy.yaml`'s current list nor RFC-0007's originally-considered 3-value Pipeline model (`proposed → promoted → superseded`) accounts for.

**Grounding check on blast radius:** the actual live/planning visibility gate, `canonicalIsVisibleInLiveMode` (`karsac-registry/src/corpusPaths.ts:64-69`), is an **exclusion** check, not an inclusion check:

```ts
const canonical = entity.canonical?.trim().toLowerCase()
if (canonical && canonical !== 'provisional') return true
```

Any non-empty value other than `provisional` is already treated as "blessed" at read time. This means the literal chosen below does not require a corresponding code change to the visibility gate — it already accepts `canon`, `canonical`, or any other future spelling equally. This lowers the risk of this decision considerably relative to how RFC-0007 originally scoped it: the vocabulary decision below is real (for consistency, tooling, and future validation), but it is not a live-system migration.

---

## Decision

### Canon axis

The blessed value is the string **`canonical: "canon"`**, matching RFC-0006. This supersedes both the boolean `true` (never actually implemented) and the string `"canonical"` (the one real precedent, but not the value RFC-0006's canonization CLI will write going forward).

- `entity-taxonomy.yaml`'s `status_values.canonical_status` becomes `[provisional, canon]`.
- The existing `mathr-patrol-rider.proposed.md` precedent (`canonical: canonical`) is grandfathered, not rewritten as part of this ADR — it stays `canonical` until it is next hand-edited or passes through RFC-0006's canonize command, at which point it should be updated to `canon`. No urgency: `corpusPaths.ts`'s gate already treats `canonical` and `canon` identically (both are "not provisional").
- No code change is required in `corpusPaths.ts` for this decision alone. A future documentation/lint pass (not scoped here) could add a warning for any `canonical` value outside `[provisional, canon]`, to catch typos going forward, but this is optional tooling, not a blocking requirement.

### Pipeline vocabulary

`proposal_status` splits into two independent fields, matching the pattern `entity-taxonomy.yaml` already documents as "independent axes":

- **`proposal_status`** (lifecycle stage): `proposed | promoted | canon | superseded | rejected`
  - `canon` replaces the RFC-0006-proposed lifecycle-stage overlap with the Canon axis — see RFC-0006's Naming decision: canonized collections files get `status: canon`, planning-source files superseded by canonization get `status: superseded` plus a `canonized_to` pointer.
  - `rejected` is kept distinct from `superseded`: `rejected` is an editorial decision not to promote a proposal; `superseded` means replaced by something newer. `karsac-ui`'s reject workflow treats these as different DM intents and must keep doing so.
- **`validation_status`** (mechanical validation outcome): reuses the existing `ValidationStatus = 'pass' | 'warning' | 'fail'` type from `packages/karsac-shared/src/index.ts`. No new value is added to this type.
  - `resolved` (the sixth original `proposal_status` value) maps onto `validation_status: pass` — a resolved validation concern is, semantically, one that no longer blocks anything, which is what `pass` already means.

`entity-taxonomy.yaml`'s `status_values` section becomes:

```yaml
status_values:
  proposal_status: [proposed, promoted, canon, superseded, rejected]
  validation_status: [pass, warning, fail]
  canonical_status: [provisional, canon]
  note: >-
    proposal_status, validation_status, and canonical_status are three
    independent axes. A file can be status: promoted, validation_status:
    warning, canonical: provisional simultaneously — lifecycle stage,
    mechanical validation outcome, and canon-blessing are tracked
    separately, not folded into one field.
```

---

## Migration notes

- **No corpus files need to change immediately.** This is a vocabulary decision for new writes going forward (RFC-0006's canonize command, any future validation tooling), not a retroactive rewrite. Existing files using the old folded `proposal_status` values (`warn`, `fail`, `resolved`) or the old canonical spelling (`canonical`) remain valid and readable — `corpusPaths.ts`'s gate and `parser.ts`'s field reads are unaffected either way, since neither does strict enum validation against these lists today.
- **`entity-taxonomy.yaml` is updated by this ADR** (see Decision above) — it is the living spec, per RFC-0007's Consequences section, that `build-index.ts`/`parser.ts` should eventually be checked against.
- **RFC-0007 Phase 2.5** (UI insulation) and **Phase 3.5** (reader migration) are the places where `karsac-ui` and the index/governance readers actually adopt this vocabulary — this ADR records the target vocabulary; it does not itself change `App.tsx`, `build-index.ts`, or `proposalEntityRegistry.ts`.
- If a future validation pass wants to enforce this vocabulary strictly (reject unknown `proposal_status`/`canonical` values), that is new work, not implied by this ADR, and should be scoped separately.

---

## Consequences

- Closes RFC-0007 Phase 2 and RFC-0007's Contradictions #3 and #4.
- RFC-0006 and this ADR are now mutually consistent on the `canon`/`superseded` literals.
- The `rejected` gap identified during RFC-0007's UX-impact check (Phase 2.5) is resolved — `karsac-ui`'s existing reject workflow's assumptions are now reflected in the documented vocabulary instead of being an undocumented UI-only value.
- Because the live-mode gate is exclusion-based, not inclusion-based, this decision carries materially lower implementation risk than RFC-0007 originally assumed before this grounding check — worth noting for anyone reviewing Phase 3's "medium risk" rating, since that risk is about the predicate-edge migration, not this vocabulary change.
