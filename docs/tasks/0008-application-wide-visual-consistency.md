# Task 0008: Application-wide Visual Treatment — Atelier Consistency Pass

Status: Ready for review

## Goal

Lift the visual language of the application so the functional Atelier v1 from Task 0007 feels like part of one coherent tool rather than a styled section bolted onto an older shell. The pass aligns colour, typography, card treatment, chip styling, and operational panel treatment across Corpus, Proposals, Chapters, Tracker, and Session.

No API, data contract, lifecycle, proposal workflow, tracker behavior, or chapter-composition behavior changes in this task. Presentation-only React changes are allowed where class names, glyph labels, or wrapper components need updating. Business logic and data flow are not changed.

---

## What is currently inconsistent

This task exists because the following divergences are visible today:

1. **Accent colour** — Blue (`#2563a8`) everywhere except inside `.atelier`, which uses green (`#2e7d56`). Switching between sections produces a colour jump.

2. **Four separate chip systems** — `status-chip` (blue), `entity-type` (pill-shaped, per-type colours), `proposal-promoted / proposal-reviewed / proposal-proposed` (blue/orange/green), and `validation-pass / validation-warning / validation-fail` are all independent. The Atelier uses `pchip pchip-{status}` and `pchip pchip-{val}`. None of these are interchangeable.

3. **Typography** — Lora and IBM Plex Mono are loaded only inside `.atelier`. The rest of the app uses system UI throughout, including for entity titles, proposal names, and metadata.

4. **Tracker section** — Facts, beats, handouts, and threads are wrapped in `.content-block.markdown-block` (yellow-tinted `#fdfaf0` background, yellow border). This treatment reads as "document content" rather than operational data.

5. **Action buttons** — `.nav-item` is reused as an action button class throughout (review, promote, mark beat, reveal fact, etc.). The active and hover states use blue. There is no distinction between navigation items and action buttons.

6. **Entity and proposal cards** — Corpus entity cards and proposal cards are plain white with a blue left-highlight on selection. The Atelier's left-border status colour (green for promoted, amber for reviewed, gray for proposed) is not applied.

7. **Type indicators** — The Atelier uses type glyphs (◉ ◈ ▷ ◆ ◎ ◐) inline on cards. The rest of the app uses pill-shaped `.entity-type` badges. Both exist side by side.

8. **CSS variable scope** — The `.atelier` scope defines its own variables (`--atelier-green`, `--atelier-warn`, `--atelier-border`, etc.) that duplicate and conflict with the root variables. The root and the Atelier should share one token set.

---

## Architectural decisions in force

- **ADR-0008** — Atelier CSS approach: shared theme variables should live at `:root`; Atelier-specific layout classes remain scoped to `.atelier`
- **RFC-0005** — The Atelier visual language is the reference direction for chapter authoring
- **Task 0007 close-out** — Functional wiring is complete; density, hierarchy, drag affordance polish, and app-wide visual consistency are known post-v1 UX debt

---

## Design constraints

- This is a visual treatment pass only. Presentation-level React changes are allowed; API calls, mutations, query structure, lifecycle rules, and data flows do not change
- The information architecture (sections, navigation, layout grids) is not changed
- The Tracker section remains operationally dense; it adopts the shared tokens but its grid layout and interaction density do not change
- The Atelier layout classes (`.atelier-grid`, `.atelier-canvas`, `.atelier-scene-card`, `.atelier-drop-zone`, etc.) remain scoped to `.atelier` and are not globalised
- Existing class names used in `App.tsx` and `ChapterCompositionWorkspace.tsx` should be updated in place where practical; do not introduce a second competing visual system
- The `Karsac Atelier.dc.html` prototype is the visual reference for card treatment, chip vocabulary, and spacing
- Mobile breakpoints are preserved; the responsive grid rules are not changed
- Compatibility CSS aliases may remain temporarily when removing them would create broad low-value churn; active call sites should move toward the shared vocabulary

---

## Pre-development decisions — locked

### 1. Root token alignment — locked

The `:root` block in `styles.css` is updated to the Atelier warm palette. Existing semantic token names should be reused where possible so older classes inherit the new treatment without broad rewrites. Add explicit lifecycle and validation tokens.

```css
:root {
  --bg:          #f0ece4;
  --surface:     #ffffff;
  --surface-2:   #faf7f3;
  --surface-3:   #f3ede3;
  --text:        #1c1814;
  --text-2:      #3a322c;
  --muted:       #7a6f62;
  --faint:       #b5a898;
  --accent:      #2e7d56;
  --accent-soft: #e6f3ec;
  --border:      #e0d8cc;
  --shadow:      0 1px 4px rgba(28,24,20,.07);

  /* Lifecycle status */
  --promoted:    #2e7d56;
  --reviewed:    #b06c22;
  --proposed:    #8a7a6e;

  /* Validation */
  --pass:        #2e7d56;
  --warn:        #b06c22;
  --fail:        #b83030;
}
```

### 2. Atelier CSS scope retained for layout only — locked

The `.atelier` class is retained as a structural scope for Atelier-specific layout classes (`.atelier-grid`, `.atelier-canvas`, `.atelier-prop-list`, `.atelier-scene-rail`, `.atelier-drop-zone`, etc.). The redundant variable overrides within `.atelier` (all `--atelier-*` variables) are removed; the `.atelier` scope inherits from the updated `:root`. The `.atelier` background gradient and border-radius are also removed — the Atelier workspace sits inside the standard app shell, not inside a styled card.

### 3. Unified chip vocabulary — locked

The following chip systems move toward one visual vocabulary:

| Old classes | Replaced by |
|---|---|
| `.status-chip`, `.status-chip.subtle` | `.chip` (neutral), `.chip-promoted`, `.chip-reviewed`, `.chip-proposed` |
| `.proposal-promoted`, `.proposal-reviewed`, `.proposal-proposed`, `.proposal-missing` | `.chip-promoted`, `.chip-reviewed`, `.chip-proposed`, `.chip-missing` |
| `.validation-pass`, `.validation-warning`, `.validation-fail` | `.chip-pass`, `.chip-warn`, `.chip-fail` |
| `.pchip`, `.pchip-promoted`, `.pchip-reviewed`, `.pchip-proposed`, `.pchip-pass`, `.pchip-warn`, `.pchip-fail` | Same as above; `.pchip` is removed; `.chip` replaces it |
| `.source-chip`, `.source-collections`, `.source-planning` | `.chip-source-canon`, `.chip-source-planning` |
| `.meta-pill` | Retained but restyled to match chip visual baseline |

All chip classes share the same base: `font-size: 9px; font-weight: 700; padding: 2px 6px; border-radius: 3px; letter-spacing: .04em; font-family: 'IBM Plex Mono', monospace`.

Compatibility aliases may remain in `styles.css` for existing class names if they map directly to the new visual treatment. Active rendering call sites should use the shared classes where they are already being touched.

### 4. Type glyphs in card lists — locked

Entity and proposal list cards should use compact type glyphs matching the Atelier pattern. Detail views may retain explicit text labels where they improve clarity. The goal is list density and visual rhythm, not removing every textual type label from the app.

| Type | Glyph |
|---|---|
| npc / character / adversary | ◉ |
| place / scene | ◈ / ▷ |
| adversary | ◆ |
| item | ◎ |
| encounter | ◐ |
| faction / thread / event / clue | ○ |

The `typeClassName()` utility in `App.tsx` may be replaced or supplemented by a `typeGlyph()` helper. Use whichever produces the least risky presentation-only change.

### 5. Left-border status colour on primary cards — locked

Entity cards (`.entity-card`) and proposal cards (`.proposal-card`) gain a `border-left: 3px solid` in the relevant status colour, matching the Atelier proposal-card pattern. Selection highlight should preserve the left-border meaning.

### 6. Fonts applied globally — locked

`index.html` already loads Google Fonts. Ensure `Lora` and `IBM Plex Mono` are in the families list. In `styles.css`:

- `font-family: 'Lora', Georgia, serif` applies to: all `h3` titles in entity detail, proposal detail, and chapter detail panels; entity/proposal card titles; chapter names in the Tracker and Session headers
- `font-family: 'IBM Plex Mono', monospace` applies to: all chip classes, `.entity-id`, `.meta-pill`, IDs, path strings, stat/coverage numbers
- `font-family: 'DM Sans', system-ui, sans-serif` applies to: body, all other UI text, labels, buttons

### 7. Action buttons distinguished from nav items — locked

`.nav-item` retains its role as a navigation button. A new class `.action-btn` is introduced for all non-navigation button actions (review, promote, reveal, mark, post, etc.). `.action-btn` shares the same base shape as `.chapter-mini-btn` but uses the updated green accent. `.chapter-mini-btn` is retained and restyled to match; both `.action-btn` and `.chapter-mini-btn` are valid in this task — do not force a rename of every `.chapter-mini-btn` in `App.tsx` if the visual result is correct.

Do not turn this into a full button architecture refactor. Rename only high-visibility action buttons where it improves readability; otherwise restyle existing button classes through shared CSS.

### 8. Tracker content sections — locked

The `.content-block.markdown-block` wrappers used in the Tracker section to group Facts, Handouts, Beats, and World Threads are replaced with `.tracker-section` (a simple bordered card, `background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 12px`). The yellow-tinted background (`#fdfaf0`) and yellow border are removed. The markdown display in Corpus and Proposal detail panels retains `.content-block.markdown-block` but the background is updated to `var(--surface-2)` and border to `var(--border)`.

---

## Expected file changes

| File | Change |
|---|---|
| `karsac-ui/index.html` | Ensure Lora and IBM Plex Mono are in the Google Fonts URL |
| `karsac-ui/src/styles.css` | Root token update; unified chip classes; typography rules; card border-left; button class; Tracker section class; Atelier scope cleanup |
| `karsac-ui/src/App.tsx` | Replace per-section chip class names; update `typeClassName()` and `validationClassName()` utilities; replace `.nav-item` used as action button where needed; update Tracker section class wrappers |
| `karsac-ui/src/ChapterCompositionWorkspace.tsx` | Remove `.pchip` references in favour of `.chip`; verify Atelier layout classes still function after scope cleanup |
| `karsac-ui/src/ProposalForm.tsx` / `ProposalFormShell.tsx` | Update any chip or button class names to the unified system |

---

## Epic Breakdown

### Epic 1 — Root tokens and font imports

Update the CSS token foundation and ensure fonts are globally available.

Acceptance criteria:
- `:root` variables updated to warm palette per pre-development decision #1
- `--promoted`, `--reviewed`, `--proposed`, `--pass`, `--warn`, `--fail` tokens exist in `:root`
- `index.html` Google Fonts URL includes Lora and IBM Plex Mono
- `font-family: 'DM Sans', system-ui, sans-serif` is set on `body`
- `--bg`, `--surface`, `--accent` cascade correctly to all existing classes that reference them
- The navigation active state (`nav-item.active`, `mode-tabs button.active`, `chapter-tab.active`) now renders in green
- No visual regressions in sections not yet touched by other epics

### Epic 2 — Unified chip system

Replace the four separate chip/badge systems with one.

Acceptance criteria:
- A single set of chip base and modifier classes exists (`.chip`, `.chip-promoted`, `.chip-reviewed`, `.chip-proposed`, `.chip-missing`, `.chip-pass`, `.chip-warn`, `.chip-fail`, `.chip-source-canon`, `.chip-source-planning`)
- All chips use IBM Plex Mono, 9px, 700 weight, 3px border-radius
- `.pchip` and `pchip-*` classes are removed from active call sites, or mapped as compatibility aliases if removal creates unrelated churn
- `proposal-promoted`, `proposal-reviewed`, `proposal-proposed`, `proposal-missing` classes are removed from active call sites, or mapped as compatibility aliases
- `validation-pass`, `validation-warning`, `validation-fail` classes are removed from active call sites, or mapped as compatibility aliases
- `status-chip` is replaced by `.chip` in touched surfaces, or restyled as a compatibility alias
- `typeClassName()` and `validationClassName()` in `App.tsx` are updated to return the new class names
- Chips render correctly in Corpus, Proposals, Chapters, Tracker, and Session sections

### Epic 3 — Typography

Apply Lora and IBM Plex Mono consistently across all sections.

Acceptance criteria:
- Entity titles in the Corpus detail panel use Lora
- Proposal titles in the Proposals list and detail panel use Lora
- Chapter names in the Tracker and Session panels use Lora
- Entity and proposal card titles use Lora
- `.entity-id`, all chip classes, `.meta-pill`, stat numbers, path strings use IBM Plex Mono
- Section heading `h2` elements in the workspace (`workspace h2`) remain DM Sans
- No text is rendered in a serif font that was not a content/entity title

### Epic 4 — Card visual language: Corpus and Proposals

Apply left-border status colour and type glyphs to entity and proposal cards.

Acceptance criteria:
- Entity cards in the Corpus section have a 3px left border in the status/canonical colour (green for canonical, amber for provisional, gray for unknown)
- Proposal cards have a 3px left border in the lifecycle status colour (green for promoted, amber for reviewed, gray for proposed, red for missing/fail)
- Active/selected card state preserves the left-border colour (does not override it)
- Type is shown as a glyph character inline on list cards
- `.entity-type` pill classes are removed from entity and proposal list cards where practical; detail headers may keep explicit readable type labels
- Card titles use Lora
- Card IDs use IBM Plex Mono

### Epic 5 — Navigation and shell

Apply green accent and warm palette to the application shell.

Acceptance criteria:
- `.topbar` background uses `var(--surface)`; border uses `var(--border)`
- Mode tabs (`.mode-tabs button.active`) use green accent
- Nav sidebar (`.nav-item.active`) uses green accent
- Read mode switch (`.mode-switch button.active`) uses green accent
- `.chapter-tab.active` uses green accent
- `.status-chip` (used in workspace head) is replaced by `.chip` with appropriate modifier
- The eyebrow / kicker text (`workspace-kicker`, `eyebrow`) uses IBM Plex Mono
- The toolbar info chip (`.toolbar-chip`) uses warm `var(--surface-2)` background

### Epic 6 — Tracker section

Replace markdown-block wrappers and apply unified card and chip language to the Tracker.

Acceptance criteria:
- Facts, Beats, Handouts, and World Threads sections replace `.content-block.markdown-block` wrappers with `.tracker-section` (warm white, `var(--border)`, 8px radius)
- Individual fact/beat/handout/thread items adopt the shared card tone and chip styling, without changing tracker layout or operational density
- Revealed/completed state uses green chip (`.chip-promoted` or `.chip-pass`)
- Unposted/pending/hidden state uses gray chip (`.chip-proposed`)
- Thread status chips (`hot`, `simmering`, `dormant`, `closed`, `abandoned`) use the chip system with appropriate status colours
- Clock and checkpoint displays use IBM Plex Mono for numbers
- Operational density is preserved — no new whitespace introduced that reduces content density

### Epic 7 — Proposals section

Apply left-border card treatment, Lora titles, and unified chips to the Proposals section.

Acceptance criteria:
- Proposal list cards use left-border status colour (matching Epic 4 card language)
- Proposal detail panel title uses Lora
- Validation issue summaries use the shared chip/status treatment; long proposal body/frontmatter rendering may remain in markdown/content panels
- ProposalForm / ProposalFormShell uses the unified button and chip classes
- The inline contextual creation banner uses the warm palette

### Epic 8 — Session and Corpus markdown display

Align remaining sections and fix the content-block background.

Acceptance criteria:
- Session section panels use the warm palette and unified chips for coverage stats and thread status
- Session confirm/cancel buttons use `.action-btn` style
- Corpus entity detail markdown display (`content-block markdown-block`) uses `var(--surface-2)` background and `var(--border)` border (not yellow)
- Proposal body markdown display uses the same treatment
- `code` inline elements in markdown use IBM Plex Mono

---

## Done When

- Switching between all five sections produces no colour or typographic jump
- Green accent is consistent in all navigation, active, and action states
- All chips across all sections use the unified vocabulary and IBM Plex Mono
- All entity, proposal, and scene card titles use Lora
- All cards use left-border status colour
- The Tracker does not have yellow-tinted content blocks
- The `.atelier` scope contains only structural layout classes, no duplicate token overrides
- `npm run karsac-ui:build` passes with no TypeScript errors
- Visual inspection confirms the application reads as one tool

## Visual Review Checklist

After implementation, inspect these surfaces in the running UI:

- **Corpus:** list cards, selected card state, source badge, entity detail title, markdown body treatment.
- **Proposals:** list cards, proposal detail header, validation chips, review/promote buttons, create/edit form.
- **Chapters / Atelier:** working-set catalog cards, chapter-outline drop zone, scene cards, artifact/joins drop zones, readiness chips, enrol modal, inline drawer.
- **Tracker:** facts, beats, handouts, world threads, clock/checkpoint summary, mutation buttons, dense operational rows.
- **Session:** close-preview summary, confirmation buttons, thread/status summaries.

Pass criteria:
- No section visually reverts to blue as the dominant accent.
- Chips have the same size, radius, font, and colour logic everywhere.
- Cards share border, radius, title typography, and status-border treatment.
- Tracker is cleaner but not less dense.
- Atelier still functions as Task 0007 specified; no workflow behavior regresses.

## Out of scope

- Redesigning the information architecture or layout grids
- Changing API/data flows, mutations, query behavior, lifecycle rules, or proposal/chapter semantics
- Adding new sections or navigation items
- Animation or transition work, except preserving existing Atelier drawer/drag affordances
- Dark mode
- Mobile-first redesign (existing breakpoints are preserved, not expanded)
- Iconography beyond the type glyph set

## Notes

The reference for card treatment, chip sizing, and spacing is `Karsac Atelier.dc.html`. When a decision is not covered by the pre-development rulings above, match the prototype.

The `.atelier` scope must not be deleted wholesale — it contains genuine Atelier-specific layout classes (drop zones, scene rail, drawer animation) that do not belong globally. Remove only the `--atelier-*` variable overrides and the background gradient/border-radius from the `.atelier` rule; leave all structural layout classes under it intact.

`typeClassName()` in `App.tsx` is currently used to generate CSS class names for entity-type pill badges. After Epic 2 removes those pill classes, `typeClassName()` should return the glyph string directly for inline rendering rather than a CSS class name. Update call sites accordingly — or rename the function to `typeGlyph()` to make the intent explicit.

## Related

- [RFC-0005 — Atelier Chapter Authoring UX](../rfc/0005-atelier-chapter-authoring-ux.md)
- [ADR-0008 — Chapter Composition DnD and Inline Authoring](../adr/0008-chapter-composition-dnd-and-inline-authoring.md)
- [Task 0007 — Atelier Chapter Composition Workspace](0007-atelier-chapter-composition-workspace.md)
