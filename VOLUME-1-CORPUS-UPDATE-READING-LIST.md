# Volume One Corpus Update — Reading List

_Backfilled 2026-12-16 from `E:\Karsac-DnD-Campaign\Records\Session Write-Ups\Word Versions` write-ups 08–15 (Chapter 3 Sessions 2–3, Chapter 4 Sessions 1–8)._

**Safety net:** `corpus-pre-volume1-update-2026-12-16.zip` (repo root) is a full copy of `corpus/` taken before any edit. Your ~200 pre-existing uncommitted changes were left untouched, so `git diff` mixes theirs and mine — diff against the zip instead, or use the file lists below.

**Counts:** 48 new files, 57 edited files in `corpus/`; 1 line added to `karsac-registry/src/predicates.ts`; registry index rebuilt (791 entities). State validator: no new failures (the same 20 pre-existing failures as before). Registry tests: all pass (some need `--testTimeout`/`--hookTimeout` raised on this machine).

## 1. Decisions only you can make (read first)

- **The missing session.** There is no write-up #11 (table "Session 6") and no transcript (the zip has no `Session 10` folder). `session-2-chapter-4` is a clearly marked *reconstructed* stub built only from facts later sessions assume: the Truthspeaker rescued, Eydis Varr as the drugger, the exchequer's representative murdered, Council standing. Please fill in how the rescue went and whether the Council audience happened.
- **Chapter/session numbering.** I mapped write-ups 08–09 to Chapter 3 Sessions 2–3 and 10–15 to Chapter 4 Sessions 1–8, in narrative order. The write-up filenames disagree with each other (two "12"s, two "14"s, Word vs PDF labels for *The Weary Witness*), so the files are ordered by story, not by filename.
- **Item states.** I set Ravenwake, the Black Question, Caeli's Vigil and the Oath-Ring to `awakened` (your Ch3 S1 close used that word) and added Thorlakk's transformed catch-pin. I didn't guess the mechanics; each item has a `[As played — confirm mechanics]` note.
- **Spelling normalisation.** In the write-ups, "Bjorn" is Jarl Beorn, "Vyugasir/Vugarsir" is Vushhir, "Pryzobek/Pryz" is Prizober/Pryzi, and "Vashari" is Vishara. Correct me if Vyugasir is really a different place from Vushhir. It matters for Mathr's creditors.
- **Planned vs played.** Played facts sit in new "Volume One — As Played" sections; your DM-layer text was not deleted. The main divergences: Mathr made a knowing bargain rather than being "shaped" by Vishara; the planned scroll-case banishment never happened (that file is now marked superseded); the paladin was played as Thorlakk, not Mira Varek; Skuli was the Vigil captain, not an unwitting informant; Erik's surname was never given.
- **Skuli id collision.** The new canon file `npcs/skuli` shares its id with your promoted planning file `corpus/planning/npcs/skuli.md` (the pre-play "unwitting informant"). The index now resolves `npcs/skuli` to the as-played canon file, and the planning version drops out of retrieval. Rename or retire the planning file if you want both.
- **Rohan / Rowahn.** The book's "Rohan" (Pariana, near Yazdan) is very likely your DM-note "mad king Rowahn". I flagged it rather than merging them.
- **Korvann's secret.** The Western Records passage is recorded as a player secret. Nothing says what he read, because the write-up doesn't.

## 2. State layer — what the assistant treats as "now"

Read in this order:

- `corpus/state/campaign-state.json` — Session 8 / Chapter 4, Valweg, chapters 3–4 locked
- `corpus/state/world-threads.json` — 17 existing threads re-statused with a [Vol 1 outcome] note; 14 new Volume Two threads
- `corpus/state/npcs-state.json` — 11 NPCs updated (Vishara, Mathr, Beorn, Erik, Vane, Maret, Dugweb, Shadow-Walkers, Pell, Pryzi vault, Floki); 5 added (Truthspeaker, Skuli, Eydis Varr, Brynja, ash-bound commanders)
- `corpus/state/party-state.json` — Thorlakk added as fifth member; Volume One threads prepended for each PC
- `corpus/state/items-state.json` — four holdings set to awakened, plus Thorlakk's catch-pin
- `corpus/state/player-knowledge.json` — activeThreads regenerated; unresolvedQuestions rewritten per player
- `corpus/state/state-log.ndjson` — 13 entries appended at the end (session.close ×10, chapter.lock ×2, session.set)

**Session-close summaries** (each a `.md` plus a generated `.json`; reading the `.md` is enough):

- `corpus/state/session-close/session-2-chapter-3.summary.md` — The Road Had Counted Four
- `corpus/state/session-close/session-3-chapter-3.summary.md` — The Road Remembered Five
- `corpus/state/session-close/session-1-chapter-4.summary.md` — What Is Said Cannot Be Unsaid
- `corpus/state/session-close/session-2-chapter-4.summary.md` — [Reconstructed] The Missing Session — Rescue of the Truthspeaker
- `corpus/state/session-close/session-3-chapter-4.summary.md` — What the Fire Could Not Keep
- `corpus/state/session-close/session-4-chapter-4.summary.md` — The Man Who Had to Live
- `corpus/state/session-close/session-5-chapter-4.summary.md` — The Weary Witness
- `corpus/state/session-close/session-6-chapter-4.summary.md` — The Orders He Gave
- `corpus/state/session-close/session-7-chapter-4.summary.md` — The Promise He Kept
- `corpus/state/session-close/session-8-chapter-4.summary.md` — Epilogue: A Table Waiting

## 3. Canon — new files (all `canonical: provisional`, tagged `as-played`, `volume-1`)

**NPCs:** `collections/karsac-major-npcs/skuli.md`, `collections/karsac-minor-npcs/eydis-varr.md`, `collections/karsac-major-npcs/the-custodian.md`

**Items:** `collections/karsac-items-artifacts/dugwebs-sword.md`, `collections/karsac-items-artifacts/xyrrathhs-cube.md`, `collections/karsac-items-artifacts/speaking-house-records.md`

**Places:** `collections/karsac-places/valweg__old-speaking-house.md`, `collections/karsac-places/valweg__old-speaking-court.md`, `collections/karsac-places/valweg__off-records-annex.md`, `collections/karsac-places/valweg__skald-academy.md`, `collections/karsac-places/north-road-witness-post.md`, `collections/karsac-places/the-smiling-village.md`

**Concepts:** `collections/karsac-concepts/the-five-offices.md`

**Events:** `collections/karsac-events/north-road-roadblock.md`, `collections/karsac-events/valweg-road-vigil-reveal.md`, `collections/karsac-events/rope-yard-fight.md`, `collections/karsac-events/truthspeaker-abduction.md`, `collections/karsac-events/annex-fire.md`, `collections/karsac-events/rescue-of-aldric-vane.md`, `collections/karsac-events/mathr-confession-and-arrest.md`, `collections/karsac-events/vishara-tether-severed.md`, `collections/karsac-events/volume-1-close.md`

**Entity cards:** `collections/karsac-entity-cards/npcs/skuli.md`, `collections/karsac-entity-cards/npcs/eydis-varr.md`, `collections/karsac-entity-cards/npcs/the-custodian.md`, `collections/karsac-entity-cards/items/dugwebs-sword.md`, `collections/karsac-entity-cards/events/vishara-tether-severed.md`, `collections/karsac-entity-cards/events/volume-1-close.md`

## 4. Canon — existing files edited

Each detail file gained a `## Volume One — As Played` section at the end, plus a bumped `last_updated` and the `as-played, volume-1` tags. Files marked ★ also had their `summary:` / Retrieval Summary rewritten, because the old one is now wrong.

- `collections/karsac-major-npcs/jarl-mathr.md` ★
- `collections/karsac-entity-cards/npcs/jarl-mathr.md` ★
- `collections/karsac-major-npcs/aldric-vane.md` ★
- `collections/karsac-entity-cards/npcs/aldric-vane.md` ★
- `collections/karsac-major-npcs/the-truthspeaker.md` ★
- `collections/karsac-entity-cards/npcs/the-truthspeaker.md` ★
- `collections/karsac-major-npcs/jarl-beorn.md` ★
- `collections/karsac-entity-cards/npcs/jarl-beorn.md` ★
- `collections/karsac-major-npcs/king-dugweb.md`
- `collections/karsac-entity-cards/npcs/king-dugweb.md`
- `collections/karsac-major-npcs/erik-mathr.md`
- `collections/karsac-entity-cards/npcs/erik-mathr.md`
- `collections/karsac-major-npcs/brynja-thorgrimsdotter.md`
- `collections/karsac-entity-cards/npcs/brynja-thorgrimsdotter.md`
- `collections/karsac-minor-npcs/maret.md` ★
- `collections/karsac-entity-cards/npcs/maret.md` ★
- `collections/karsac-forces-cosmology/vishara.md` ★
- `collections/karsac-entity-cards/forces/vishara.md` ★
- `collections/karsac-forces-cosmology/qathar.md`
- `collections/karsac-entity-cards/forces/qathar.md`
- `collections/karsac-forces-cosmology/sukaveth.md`
- `collections/karsac-entity-cards/forces/sukaveth.md`
- `collections/karsac-forces-cosmology/maharuq.md`
- `collections/karsac-entity-cards/forces/maharuq.md`
- `collections/karsac-forces-cosmology/dhurvaq.md`
- `collections/karsac-entity-cards/forces/dhurvaq.md`
- `collections/karsac-factions/shadow-walkers.md`
- `collections/karsac-entity-cards/factions/shadow-walkers.md`
- `collections/karsac-events/session-6-vishara-banishment.md`
- `collections/karsac-entity-cards/events/session-6-vishara-banishment.md`
- `collections/karsac-places/valweg.md`
- `collections/karsac-entity-cards/places/valweg.md`
- `collections/karsac-pcs/paladin.md`
- `collections/karsac-pcs/korvann.md`
- `collections/karsac-entity-cards/pcs/korvann.md`
- `collections/karsac-pcs/ragnfrid.md`
- `collections/karsac-entity-cards/pcs/ragnfrid.md`
- `collections/karsac-pcs/rowan.md`
- `collections/karsac-entity-cards/pcs/rowan.md`
- `collections/karsac-pcs/xyrrathh.md`
- `collections/karsac-entity-cards/pcs/xyrrathh.md`
- `collections/karsac-concepts/thornvael-book-decoding.md`
- `collections/karsac-concepts/xyrrathh-whispers.md`
- `collections/karsac-items-artifacts/the-wax-tablet-yngondi-report.md`
- `collections/karsac-items-artifacts/the-bone-disc.md`
- `collections/karsac-entity-cards/items/the-bone-disc.md`
- `collections/karsac-items-artifacts/the-dark-vessel.md`
- `collections/karsac-entity-cards/items/the-dark-vessel.md`
- `collections/karsac-items-artifacts/the-pryzi-key.md`
- `collections/karsac-entity-cards/items/the-pryzi-key.md`

## 5. Outside `corpus/`

- `karsac-registry/src/predicates.ts` — one line: `thorlakk: 'pcs/paladin'` in `PARTY_ID_TO_PC_ENTITY_ID`, so the party-membership edge resolves.
- `karsac-registry/.karsac-index/` — rebuilt with `npm run karsac:index` (git-ignored).
- Test-run debris: your test suite creates temporary proposals and deletes them afterwards. My first runs couldn't delete them, so they left 2 temp proposals and 4 vitest timestamp files behind. All six have since been removed; nothing else was deleted.

## 6. Spot checks to run in the tool

- "Where is Mathr now and what is he charged with?"
- "What did Skuli tell the party about the Vigil?"
- "Who are the five offices?"
- "What happened to Vishara?"
- "What are the open threads for Volume Two?"
- "What does Brynja's letter say?"

---

## Addendum 2026-12-17: player-visibility fixes (structure only, no canon text rewritten)

Backup of `corpus/collections/` taken just before these edits: `collections-pre-visibility-fix-2026-12-17.tgz` (repo root). Audit: `python3 corpus/scripts/audit_player_visibility.py --json`, report in `corpus/state/reports/audit-player-visibility.md`.

**Headings demoted under `## DM-Only` (so players no longer see them).** About 45 sections moved from `##` to `###` directly after the DM section: every `Ambiguities`, `Recent Events` and `Sources` that followed a `## DM-Only`, plus `Party Item State At Close` in chapter-2-close. You may want some public again, especially `Recent Events` for Törweg, Fiska, Karveld and Mira Varek (paladin). To undo one, promote it back to `##` and move it above `## DM-Only`.

**Sections moved above `## DM-Only` (still public, now by design).** `Related Rules` in caelis-vigil, ravenwake, the-black-question and the-oath-ring-of-veyr; `What The Party Know` and `Dormant PCs` in chapter-2-close.

**Visibility changes.** `pcs/paladin`: `mixed` to `player-safe` (its sections are labelled player-safe; please confirm). `items/eriks-sealed-packet`: stays `dm-only` (was `mixed`) until you decide what is public.

**Maret.** `npcs/maret` had an HTML comment above the frontmatter, so the file looked like it had none. The comment now sits below the frontmatter. Note its `summary` says "Erik's secret collaborator" and the file is `player-safe`.

**Decisions only you can make.**
1. 16 `Volume One — As Played` sections follow a DM heading. The filter treats them as public. Decide public or DM-only per file (audit code V3p).
2. 15 confirmed leaks where player-visible text repeats DM-only text (audit code V7): Rowan, Ragnfrid, Floki (summary: the seventh object), the Truthspeaker, dhurvaq, the-divine-gate, the-hiding, the-bone-disc, paladin, isle-of-mist, salsvault, plus the cards for aldric-letter, floki, ragnfrid and rowan. Rewrite or move under DM-Only.
3. Heuristic candidates (V4 28 summaries, V5 61 preambles, V6 32 inline markers) need a skim; many are false positives.

---

## Addendum 2 2026-12-17: one-by-one review of player-bundle overlaps (canon text edited, DM decisions)

The player bundle (`npm run karsac:player-bundle`) contains only player-visible text. `npm run karsac:player-overlaps` lists phrases in it that also occur in DM-only material (Tier A = copied from a DM section of a player-visible file; Tier B = also in a dm-only file). Tier A went from 25 to 11; the remaining 11 are all reviewed and accepted. The backup tgz above holds the original text of everything deleted or changed here. A decision log is at the end of this addendum.

**Decisions that change canon (DM-confirmed):**
1. **The Truthspeaker is a real ally, not thinned.** As played (sessions 2 and 3 onward): Mathr had him abducted (Eydis helped), and he later witnesses Mathr's arrest. His tradition is intact; the Ashvein pin shields him (DM-only). Removed the "thinned / wrong cadence / advanced stage" text from `skalds`, `skald-tradition`, `the-threshold-caught`, `tor-ashfen`, `ragnfrid` (DM section) and four entity cards.
2. **The scroll case is NOT a key or map to the binding.** It is an enchanted object of limited power, designed to encourage its holder to find Karsac. The old key/map text is kept under `## DM-Only` as "Superseded" in `the-scroll-case` and `salsvault`. Public mentions removed from `stormwatch-vault-opening`, `the-bone-disc`, `the-twelve-artefacts`, `the-maw`. Updated `vishara.md` (How Vishara Is Defeated), `dm-secret-policy.md` row, `karsac.md`, and the `session-6-vishara-banishment` summaries (marked planned/superseded; Volume One ended as in `vishara-tether-severed`). The `aeorian-maw-fragment` "same hand as the scroll case margin" line was kept. **Open for you:** whether that margin hand still means anything now.
3. **`the-threshold-caught`, `the-holding` and `the-waking` set to `dm-only`** (with their entity cards). `the-hiding` and its card also `dm-only`.
4. **`items/the-scroll-case`, `places/salsvault`:** deleted the "players carry the answer since Session 1 / no intelligence arranged this" text (it contradicted decision 2 anyway).
5. **`pcs/paladin` is now Thorlakk.** The page was the pre-play brief for guest PC "Mira Varek"; it is retitled Thorlakk (as played), the brief is under `## DM-Only` as superseded. The brief's authentication line and Yngondi-mark recognition depended on the dropped key/map idea.

**Text deleted or moved to `## DM-Only` (nothing lost; originals in the backup):** `session-1-salsvault` (two paragraphs deleted), `losweg-council-inner` (Vishara/Qathar sentences), `shadow-walkers` (Yngondi Roots section, rune sentence), `skalds` (Truthspeaker Wrongness), `dhurvaq` (Current Expression deleted; uncertainty, gods' withdrawal and the Hiding moved), `vishara` (rune origin paragraph), `ashvein` (pin-shielding and Truthspeaker sentences), `the-truthspeaker` (Private Concern and the Chapter 4 plan moved; Yngondi clauses cut from Known To), `exandria-boundary` and `halvash` (Dhurvaq/Hiding sentences), `the-divergence` and `the-divine-gate` (the Hiding's "second layer"), `yantravaq-collective` (The Paradox of the Instruments, Dark Captains lines), `glossary` (Divine Gate sentence).

**DM-only names removed from public text.** "the Hiding", "the Waking", "the Dark Captains", "the Threshold-Caught" and "the Paradox of the Instruments" never occur in the session write-ups, so players do not know them. About 20 sentences across ~11 public pages were reworded (for example "the Hiding's fragments" became "the fragments of Karsac scattered through Exandrian records"; "the Waking" became "rising pressure"). `meta/style-guide` set to `dm-only`. A new test (`tests/player-leak.test.ts`, "no dm-only page title appears in any player entity") guards this, with an allowlist of names players do know (the Holding, the Balance, Qathar, Sukaveth).

**Accepted with no edit:** `old-people`, `the-thinning-of-the-particular`, `session-3-the-silence-has-a-shape`, `maharuq`, `aeorian-maw-fragment`, `the-maw-carving`, `the-twelve-artefacts`, `aldric-vane`, `south-dock`, `the-divergence`, `exandria-boundary`, `losweg-council-inner` (second match), `skalds` (second match).

**Still open:** the 46 Tier B overlaps (mostly benign restatements); the 16 V3p `Volume One — As Played` sections after DM-Only; the V7, V4, V5 and V6 audit items; `items/eriks-sealed-packet`; whether `Recent Events` sections demoted earlier should be public; shared versus per-player views.

### Decision log
- 1 concepts/old-people ACCEPT
- 2 the-thinning-of-the-particular ACCEPT
- 3 the-threshold-caught -> dm-only (changed)
- 4 session-1-salsvault: deleted 2 leaking paragraphs (backup tgz has them)
- 5 session-3 ACCEPT
- 6 losweg-council-inner: deleted Vishara + Qathar sentences
- 7 shadow-walkers: deleted Yngondi Roots section, 2 overview sentences->1, '(the Threshold-Caught)'
- 8 skalds: ACCEPT overlap; deleted 4 Truthspeaker-thinned spots + 'running out of time'. SWEEP requested: Truthspeaker 'thinned/wrong cadence' contradicts as-played (ally, abductee)
- sweep: fixed skald-tradition, tor-ashfen, ragnfrid DM, threshold-caught line, 4 cards
- 9 dhurvaq: deleted Current Expression; moved uncertainty/gods-withdrawal/Hiding under DM-Only
- 10 maharuq ACCEPT
- 11 the-holding -> dm-only (+card)
- 12 the-waking -> dm-only (+card)
- 13 vishara: cut rune origin paragraph
- 14 aeorian-maw-fragment ACCEPT
- 15 ashvein: cut pin-shield sentence + truthspeaker xref
- 16 maw-carving ACCEPT
- 17 scroll-case step1: deleted 3 sentences; step2 diff pending
- 17 scroll-case step2 (DM decision): removed open-on-its-own; key/map dropped -> enchanted, limited, nudges holder to Karsac; old key/map kept as Superseded in DM-Only. CONFLICTS TO FIX: Full Secret in same file, frontmatter summary/retrieval/blockquote, salsvault, aeorian-maw-fragment, timeline
- 17 scroll-case summary lines fixed; sweep of other files pending
- 17 sweep applied: stormwatch, bone-disc, twelve-artefacts, the-maw (L47), salsvault (public key/binding moved to DM-Only superseded), scroll-case Full Secret marked superseded. LEFT: maw-investigation/the-maw/serris 'same hand as margin', karsac.md L39, dm-secret-policy L63, session-6-vishara-banishment (already marked superseded by play), the-hiding, dhurvaq, vishara, aeorian-maw-fragment
- 17 follow-ups applied: vishara, dm-secret-policy, karsac.md, session-6 summaries. the-hiding L71 left (still true)
- 18 twelve-artefacts ACCEPT
- 19 aldric-vane ACCEPT
- 20 truthspeaker: moved Private Concern + Chapter 4 Status under DM-Only; trimmed Known To Yngondi clauses
- 21,22 exandria-boundary + halvash: cut Dhurvaq/Hiding sentences, moved to DM-Only
- 25 south-dock ACCEPT; 23,24 resolved by edits
- 26-28 divergence, divine-gate, the-hiding(dm-only file+card): cut second-layer text to DM-Only
- 29 divergence, 30 exandria-boundary ACCEPT
- 31 losweg-council-inner, 32 skalds ACCEPT
- 33 maharuq ACCEPT; 34 truthspeaker clause moved; 35 glossary Divine Gate sentence cut
- Hiding/Waking name rewrites applied across 9 public pages
- name-leak test added; Hiding/Waking/Captains/Paradox/Threshold-Caught names removed from public pages; style-guide set dm-only
- paladin.md restructured as Thorlakk; Mira brief -> DM-Only superseded

### Addendum 2 follow-up: V3p, V6, V7 and Tier B triage (2026-12-17)
- **V3p:** all 16 "Volume One — As Played" sections accepted as public (backfilled from write-ups; they record table events).
- **"Does not know" lists moved to DM-Only:** `pcs/rowan`, `pcs/korvann`, `pcs/xyrrathh`, `items/the-bone-disc` (each now has a "Not Yet Known To The Player" subsection). Cut: glossary Rowan clause, the Brynja "Yngondi dimension" sentence, the bone-disc rune-origin sentence, the `yngondi-wastes` Captains movement paragraph and rune-origin lines (moved to DM-Only). `npcs/the-truthspeaker` Status and Known To rewritten as played (ally; abducted; witnessed Mathr's arrest).
- **Left public by your decision:** Brynja kept one of the twelve objects (players know).
- **New tests:** no "does not know:" lists in the bundle; the name test also checks short forms ("the Captains" for "The Dark Captains").
- **Tier B (46):** reviewed; benign (boilerplate headers, facts players know, public facts restated by DM pages). Tier A stays at 11 accepted.
- **Summaries/preambles (V4/V5):** not shipped to players (bundle drops frontmatter and preambles); no action.

### Addendum 3: write-up sweep (2026-12-17)
Decision (user): the session write-ups are handed to the players, so they are a public source of truth. Everything in them is fair game for the player app; DM planning text is not.
- **Mathr:** `npcs/jarl-mathr` and `events/mathr-confession-and-arrest` made player-facing. New public Overview; old Overview/Description/Motivations/Two Paths/Ambiguities moved under `## DM-Only` as "Planning notes". Alias `Mathr`; the confession event gained aliases (confession, confessed). `jarl-mathr` now cites its write-ups so scene retrieval can find them.
- **Beorn:** `npcs/jarl-beorn` made player-facing (title "Beorn", aliases Beorn/Bjorn); planning text moved to DM-Only; the "not yet known to the players" line dropped.
- **Erik:** new public `npcs/erik` (title "Erik") holds the as-played material; `npcs/erik-mathr` stays dm-only and its as-played section was moved, not copied, so "Erik Mathr" never reaches the bundle (the surname was never given at the table).
- **Five stale dm-only files made public with a short Overview + as-played section; planning text moved to DM-Only:** `forces/qathar`, `forces/sukaveth`, `items/the-pryzi-key`, `proposals/items/the-wax-tablet-yngondi-report`, `concepts/thornvael-book-decoding`.
- **Left dm-only:** `events/session-6-vishara-banishment` (unused planning; the scroll case and dead-crossing did not happen).
- **Pure as-played files with a stale dm-only flag, now public:** `npcs/skuli`, `npcs/eydis-varr`, `npcs/the-custodian`, `items/dugwebs-sword`, `places/valweg/old-speaking-house`, `concepts/the-five-offices`, `items/speaking-house-records`, `items/xyrrathhs-cube`. `items/pryzi-manifest` rewritten with a write-up-only Overview; planning text moved to DM-Only.
- **Handouts:** new public `items/truthspeakers-message-to-ragnfrid` and `items/dugwebs-written-charge` (both quoted in the Session 5 write-up). Not published: the comparison rubbings and Skuli's field papers (in none of the 16 write-ups) and Ragnfrid's account options (DM quick reference).
- **Aliases/retrieval (code):** unique last-name aliases for people (Dugweb, Duvash, Solm, Ashfen...), honorifics are no longer aliases (Jarl, Elder), three-letter names allowed (Maw), diacritics folded (Torweg finds Törweg), `Xyrrath` alias for `pcs/xyrrathh`, SRD monster/rules pages rank below campaign pages.
- **Session scenes:** the 16 write-ups are extracted to `corpus/writeups/` and indexed as 195 scenes (`player-scenes.json`); up to two are added to a question's context, ranked by name density and by the write-ups an entity page cites.
- **Closed 2026-12-17:** the "carefully constructed silence" clause was removed from `king-dugweb`, `valweg` and `dugweb-annual-visit` (it is DM characterisation, not in any write-up). Write-ups 01–07 have no entity pages of their own; instead the scene index now computes, at build time, which write-ups mention each entity most (121 entities) and prefers those scenes, so no new canon prose was needed.
- **Overlap baseline:** accepted only boilerplate ("Backfilled" note, "Sources: Word Versions" lines) and as-played quotes verified against the write-ups.
