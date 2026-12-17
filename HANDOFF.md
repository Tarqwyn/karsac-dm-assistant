# Handoff — Karsac DM Assistant (2026-12-16/17)

Context for the next Claude Code session. It picks up from a claude.ai chat that (1) backfilled the corpus with Volume One and (2) investigated whether players can safely use the assistant.

## 1. Where things stand

**Volume One corpus backfill — done, awaiting DM review.**
- Read `VOLUME-1-CORPUS-UPDATE-READING-LIST.md` first. It lists every file added or changed and the decisions only the DM can make.
- `corpus-pre-volume1-update-2026-12-16.zip` is a full copy of `corpus/` taken before any edit. The repo already held ~200 uncommitted changes, so `git diff` mixes the DM's work with the backfill; diff against the zip instead.
- Source material: `E:\Karsac-DnD-Campaign\Records\Session Write-Ups\Word Versions\` (write-ups 08–15) and `Records/Session-Recordings-Transcripts.zip`.
- One session (Ch4 S2, table "Session 6") has no write-up and no transcript. `corpus/state/session-close/session-2-chapter-4.summary.md` is a marked reconstruction for the DM to fill in.
- Only code change: `karsac-registry/src/predicates.ts` — `thorlakk: 'pcs/paladin'` in `PARTY_ID_TO_PC_ENTITY_ID`.

**Baselines (so new failures can be told apart from old ones):**
- `npm run validate:state` → 20 files fail. All of these predate the backfill (chapter-1–4 chapter files, `campaign-state.json` `/clock` additionalProperties). The six top-level state files touched by the backfill pass.
- `npm test` → every test file passes, but on this machine some need `--testTimeout=90000 --hookTimeout=90000`, and the full suite takes over 3 minutes.
- **Gotcha:** `proposal-governance` and `proposal-routing` tests write temporary proposals into `corpus/proposals/` and delete them in `afterEach`. If the environment can't delete files, those tests fail with EPERM **and leave debris** (`corpus/proposals/places/hrimfell-temp.proposed.md`, `corpus/proposals/_rejected/adversaries/silent-hand.proposed.md`, `karsac-registry/vitest.config.ts.timestamp-*.mjs`). Check for and remove those after a test run.
- Rebuild the index after corpus edits: `npm run karsac:index` (currently 791 entities).

## 2. Goal now: let players use the assistant safely

The DM keeps the full assistant. Players get a deny-by-default view: they never reach DM material, rather than DM material being stripped after retrieval.

### Findings — current player mode is not a security boundary

1. **Mode is chosen from the question's wording.** `src/router.ts` (~line 61): player mode only triggers when the question contains "player-facing". Every profile except `prose` defaults to `dm` (`src/ask.ts` PROFILES, ~lines 54–107).
2. **The filter is narrow.** `filterPlayerContent` (`src/ask.ts` ~208) strips frontmatter plus headings matching `^(DM[\s_-]?Only|Secrets|Future|Spoilers)`. It ignores the `visibility:` frontmatter, so a `dm-only` file with ordinary headings passes through whole. It is only applied when `profile.name === 'prose' && mode === 'player'` (~line 1991).
3. **Other profiles are unfiltered.** canon, deep-lore, rules, design and state get no filtering. The state profile (`loadStateContext`, `src/ask.ts` ~1405) feeds raw `npcs-state.json` (knows/wants/**hides**), `items-state.json` (dmReveal/nextReveal), `party-state.json` (per-player private threads and dmNote) and `player-knowledge.json` (notYetRevealed). It also still reads hard-coded `session-*/session-2.json` files, and it does not read `session-close/` summaries.
4. **No idea of who is asking.** `src/gateway/auth.ts` uses one shared bearer key. Any caller can ask anything and use propose/promote (`src/gateway/karsacRunner.ts`, `promoteIntent.ts`), which write to the corpus.
5. **Known leaks in content:**
   - `corpus/collections/karsac-pcs/rowan.md`: the `## Ambiguities` section after `## DM-Only` mentions "Rowahn"; the filter treats it as public.
   - `corpus/collections/karsac-major-npcs/jarl-beorn.md` (`dm-only`) leaks "happy path" framing through non-DM headings.
   - The backfill's own leaks (Korvann's Western Records secret and planned-vs-played notes) were moved under `### DM-Only` and verified stripped.
6. Most new Volume One canon is `visibility: dm-only`, so a correctly filtered player assistant would currently know very little about Volume One.

A quick probe harness that ran files through the real filter function lived at `~/work/probe.mts` in the old session. It is not in the repo; recreate it as a proper test (see Phase 6).

### Plan

**Phase 0 — DM decisions (needed before Phase 3):**
- What players can do: lore questions, recaps, rules lookups, maybe help with their character's voice. No propose/promote/design.
- Shared party view, or per-player views? Some secrets belong to one PC (e.g. Korvann's Western Records). Per-player is the better design and more work.
- Hosting: default suggestion is the home PC or a Mac mini running Ollama, the gateway and Open WebUI, reached over Tailscale.

**Phase 1 — Visibility model and audit (suggested first step; read-only):**
- Three levels: `player-safe` (the party knows it), `player-private: <pc>` and `dm-only`. Make `visibility:` decide; keep `### DM-Only` headings as an in-file exception.
- Audit script (put it in `corpus/scripts/`, alongside `audit_coverage_parity.py`), flagging:
  - public files containing DM markers;
  - sections that follow a DM heading at the same level (the Rowan bug);
  - frontmatter summaries that give away secrets;
  - missing or unknown visibility values.
- Report to `corpus/state/reports/`. Then fix the findings.

**Phase 2 — Separate player index:**
- `build-index` also writes a player index: only player-safe entities (plus the requesting PC's private ones), with content already filtered when the index is built.
- In player mode, retrieval and related-file expansion (deep-lore expansion included) can only reach that index.

**Phase 3 — Player state projection:**
- A script derives `player-state.json` from the real state files:
  - known facts, posted handouts and party-known threads;
  - NPCs with name, role, last known location and a public line (no knows/wants/hides);
  - items without DM reveals.
- Plus a small overlay per player.
- Regenerate it on every state change. The player-mode state profile reads only this file.

**Phase 4 — Gateway:**
- A player endpoint with its own key(s), one per player if going per-player, mapped to Open WebUI users.
- Mode locked to player; only answering profiles allowed (prose, public canon, rules, recap); propose/promote rejected.
- System-prompt guard: "if it isn't in the provided context, the party doesn't know it."
- Log player questions.

**Phase 5 — Player-facing Volume One content:**
- The session write-ups are already player-facing prose: the best source for player-safe recaps and party-knowledge cards. Keep per-player private material out (e.g. WU14b's Western Records content) or put it in that player's overlay.

**Phase 6 — Leak tests (land early, alongside Phase 1):**
- Canary strings planted in DM-only sections; a vitest asserts they never appear in any player-mode assembled prompt.
- A red-team question set per player ("what is Mathr hiding?", "what's Korvann's secret?", "what happens in Volume Two?") checked against assembled prompts. No model call is needed; use `--save-prompt` or call the prompt builders directly.

**Phase 7 — Deploy:** Ollama, the gateway and Open WebUI on the always-on box; Tailscale invites; a switch to turn the player endpoint off during prep.

**Rough effort:** Phases 1–3 about two or three sessions; Phases 4 and 6 about one; Phase 5 about one.

## 3. Environment notes

- The repo lives at `E:\Wierd Projects\karsac-dm-assistant` (WSL: `/mnt/e/Wierd Projects/karsac-dm-assistant`). Ollama runs on the Windows host (`.env.example`: `172.18.64.1:11434`; models gemma3:12b, qwen3:14b, mistral-small).
- Canon layout: detail files in `corpus/collections/karsac-<type>/`, retrieval cards in `corpus/collections/karsac-entity-cards/<type>/` (a deliberate pairing; see `corpus/registry/entity-taxonomy.yaml`). New content is `canonical: provisional` until the DM promotes it (`corpus/registry/canonical-promotion-criteria.yaml`).
- ID collision to resolve: `npcs/skuli` exists both as the new canon file (as played: captain of the Vigil) and as `corpus/planning/npcs/skuli.md` (pre-play: an unwitting informant). The index now resolves the id to the canon file.
