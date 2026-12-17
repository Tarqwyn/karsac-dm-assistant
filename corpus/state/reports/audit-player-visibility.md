# Player visibility audit

Scanned 678 files under `corpus/collections`.

Levels: dm-only 105, player-safe 573

Findings: V0 3, V2 70, V3p 15, V4 28, V5 59, V6 31, V7 12

V0, V2 and V3p are informational. V1, V3, V7 and V8 are errors to fix. V4-V6 are heuristic candidates for review.

## V0 Non-entity documents (no frontmatter; excluded from the player index) (3)

- `collections/karsac-entity-cards/entity-card-report-phase2.md` [(missing)] no frontmatter: non-entity document, excluded from the player index
- `collections/karsac-entity-cards/entity-card-report.md` [(missing)] no frontmatter: non-entity document, excluded from the player index
- `collections/karsac-monsters-karsac/README.md` [(missing)] no frontmatter: non-entity document, excluded from the player index

## V2 Player-safe files relying on the DM-section filter (70)

- `collections/karsac-concepts/kindred-speech.md:44` [player-safe] DM section 'DM-Only' relies on the section filter
- `collections/karsac-concepts/the-crow.md:27` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-concepts/xyrrathh-whispers.md:43` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-events/chapter-2-close.md:37` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-events/dugweb-annual-visit.md:30` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-events/maw-investigation.md:28` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-events/south-dock-confrontation.md:28` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-events/stormwatch-vault-opening.md:37` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-events/the-divergence.md:24` [player-safe] DM section 'DM-Only' relies on the section filter
- `collections/karsac-factions/house-vane-mathr.md:51` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-factions/losweg-council-inner.md:48` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-factions/shadow-walkers.md:42` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-factions/torweg-council.md:46` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-forces-cosmology/dhurvaq.md:57` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-forces-cosmology/ezrah.md:61` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-forces-cosmology/maharuq.md:70` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-forces-cosmology/the-divine-gate.md:50` [player-safe] DM section 'DM-Only' relies on the section filter
- `collections/karsac-forces-cosmology/vishara.md:80` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-forces-cosmology/yantravaq-collective.md:56` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-items-artifacts/aldric-letter.md:27` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-items-artifacts/ashvein.md:52` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-items-artifacts/brynjas-hidden-artefact.md:35` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-items-artifacts/mathr-family-archive-page.md:30` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-items-artifacts/mathr-token.md:27` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-items-artifacts/the-bone-disc.md:45` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-items-artifacts/the-coded-message.md:34` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-items-artifacts/the-dark-vessel.md:33` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-items-artifacts/the-scroll-case.md:35` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-items-artifacts/the-spiral-carvers-whittlings.md:29` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-items-artifacts/the-twelve-artefacts.md:55` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-major-npcs/aldric-vane.md:78` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-major-npcs/brynja-thorgrimsdotter.md:77` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-major-npcs/floki.md:56` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-major-npcs/pell-duvash.md:63` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-major-npcs/the-carver.md:57` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-major-npcs/the-truthspeaker.md:134` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-meta/canonical-conventions.md:72` [player-safe] DM section 'Future Decisions' relies on the section filter
- `collections/karsac-meta/identity-prompt.md:56` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-minor-npcs/erwing.md:44` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-minor-npcs/hesla.md:52` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-minor-npcs/oddvar.md:49` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-minor-npcs/steinar.md:49` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-minor-npcs/tor-ashfen.md:26` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-pcs/korvann.md:53` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-pcs/korvann.md:81` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-pcs/paladin.md:34` [player-safe] DM section 'DM-Only' relies on the section filter
- `collections/karsac-pcs/ragnfrid.md:51` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-pcs/rowan.md:48` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-pcs/xyrrathh.md:54` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/exandria-boundary.md:39` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/fiska.md:75` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/halvash.md:60` [player-safe] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/isle-of-mist.md:44` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/karsac.md:61` [player-safe] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/karveld.md:66` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/salsvault.md:48` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/the-maw.md:88` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/torweg.md:71` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/torweg__brynjas-hall.md:46` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/torweg__council-archives.md:47` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/torweg__pell-duvashs-trading-house.md:46` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/torweg__south-dock.md:54` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/torweg__the-cooperage.md:41` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/torweg__western-dock.md:41` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/valweg.md:56` [player-safe] DM section 'DM-Only' relies on the section filter
- `collections/karsac-places/yngondi-wastes.md:49` [player-facing] DM section 'DM-Only' relies on the section filter
- `collections/karsac-rules-items/caelis-vigil.md:48` [dm-and-player] DM section 'DM-Only — Future Growth' relies on the section filter
- `collections/karsac-rules-items/ravenwake.md:50` [dm-and-player] DM section 'DM-Only — Future Growth' relies on the section filter
- `collections/karsac-rules-items/the-black-question.md:56` [dm-and-player] DM section 'DM-Only — Future Growth' relies on the section filter
- `collections/karsac-rules-items/the-oath-ring-of-veyr.md:60` [dm-and-player] DM section 'DM-Only — Future Growth' relies on the section filter

## V3p 'Volume One - As Played' after a DM heading: DM decision pending (15)

- `collections/karsac-concepts/xyrrathh-whispers.md:68` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-factions/shadow-walkers.md:54` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-forces-cosmology/dhurvaq.md:96` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-forces-cosmology/maharuq.md:91` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-forces-cosmology/vishara.md:103` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-items-artifacts/the-bone-disc.md:63` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-items-artifacts/the-dark-vessel.md:37` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-major-npcs/aldric-vane.md:84` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-major-npcs/brynja-thorgrimsdotter.md:87` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-major-npcs/the-truthspeaker.md:175` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-pcs/korvann.md:73` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-pcs/ragnfrid.md:67` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-pcs/rowan.md:71` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-pcs/xyrrathh.md:87` [player-facing] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public
- `collections/karsac-places/valweg.md:66` [player-safe] 'Volume One — As Played' (h2) follows DM section 'DM-Only' (h2) and is treated as public

## V4 Secret-sounding frontmatter summaries (28)

- `collections/karsac-entity-cards/events/genealogical-reveal.md` [player-facing] summary: The Genealogical Reveal is Thread D: players find in the council archives that House Mathr appeared in 1263 with no antecedent; the Vane lineage is real and con
- `collections/karsac-entity-cards/items/brynjas-hidden-artefact.md` [player-facing] summary: One of the twelve artefacts; hidden by Brynja behind a stone in her hearth; she does not know what it is, only that it should not leave.
- `collections/karsac-entity-cards/items/the-coded-message.md` [player-facing] summary: The Coded Message is carried by Erwing from a dying Cobalt monk to Serris; decoded text names 'the Cleric' and warns they are discovered; Serris does not know w
- `collections/karsac-entity-cards/items/the-spiral-carvers-whittlings.md` [player-facing] summary: The Spiral Carver's Whittlings are scraps of wood carved by the Carver every afternoon; the spiral matches the bone disc geometry; he does not know why he carve
- `collections/karsac-entity-cards/npcs/aldric-vane.md` [player-facing] summary: Mathr's sworn man who ran the Törweg removals on Mathr's orders; betrayed by his own housecarls and hunted by Instrument-touched assassins; rescued by the compa
- `collections/karsac-entity-cards/npcs/erwing.md` [player-facing] summary: Erwing is a Cobalt Soul halfling monk who arrives in Törweg carrying a coded message from a dying monk for Serris; does not know what it says.
- `collections/karsac-entity-cards/npcs/maret.md` [player-safe] summary: Skald Academy recorder and preserver in Valweg (not a Skald) and Erik's secret collaborator; copies and safeguards evidence, translated Rowan's book, delivered 
- `collections/karsac-entity-cards/npcs/the-carver.md` [player-facing] summary: The Carver is a Cooperage worker in Törweg's upper market who carves the same spiral every afternoon and does not know why; his brother Hjalmar went into the Ma
- `collections/karsac-entity-cards/pcs/rowan.md` [player-facing] summary: Rowan Thornevale is a human Fighter/Sorcerer Noble Exile; carries a name he does not know he shares with a dead king; the Crow marks his thresholds.
- `collections/karsac-items-artifacts/brynjas-hidden-artefact.md` [player-facing] summary: One of the twelve artefacts; hidden by Brynja behind a stone in her hearth; she does not know what it is, only that it should not leave
- `collections/karsac-items-artifacts/the-coded-message.md` [player-facing] summary: A coded message carried by Erwing from a dying Cobalt monk to Serris; decoded text names 'the Cleric' and warns they are discovered; Serris does not know who th
- `collections/karsac-items-artifacts/the-spiral-carvers-whittlings.md` [player-facing] summary: Scraps of wood carved by the Carver every afternoon; the spiral matches the bone disc geometry fragment; he does not know why he carves
- `collections/karsac-major-npcs/aldric-vane.md` [player-facing] summary: Mathr's sworn man who ran the Törweg removals on Mathr's orders; betrayed by his own housecarls and hunted by Instrument-touched assassins; rescued by the compa
- `collections/karsac-major-npcs/the-carver.md` [player-facing] summary: Cooperage carver; his brother Hjalmar went into the Maw and came out wrong; carves the same spiral every afternoon and does not know why
- `collections/karsac-minor-npcs/erwing.md` [player-facing] summary: Cobalt Soul halfling monk; arrives in Törweg by a separate vessel if the player attends; carries a coded message from a dying Cobalt monk for Serris; does not k
- `collections/karsac-minor-npcs/maret.md` [player-safe] summary: Skald Academy recorder and preserver in Valweg (not a Skald) and Erik's secret collaborator; copies and safeguards evidence, translated Rowan's book, delivered 
- `collections/karsac-monsters-srd-2014/berserker.md` [dm-and-player] summary: Berserker is a CR 2 medium humanoid (any race) with AC 13 (hide armor), 67 hp, and a skirmisher, raider, sentry profile; signature actions include Greataxe.
- `collections/karsac-monsters-srd-2014/bugbear.md` [dm-and-player] summary: Bugbear is a CR 1 medium humanoid (goblinoid) with AC 16 (hide armor, shield), 27 hp, and a skirmisher, raider, sentry profile; signature actions include Mornin
- `collections/karsac-monsters-srd-2014/gnoll.md` [dm-and-player] summary: Gnoll is a CR 1/2 medium humanoid (gnoll) with AC 15 (hide armor, shield), 22 hp, and a skirmisher, raider, sentry profile; signature actions include Bite, Spea
- `collections/karsac-monsters-srd-2014/ogre.md` [dm-and-player] summary: Ogre is a CR 2 large giant with AC 11 (hide armor), 59 hp, and a bruiser, siege, territorial-threat profile; signature actions include Greatclub, Javelin.
- `collections/karsac-monsters-srd-2014/orc.md` [dm-and-player] summary: Orc is a CR 1/2 medium humanoid (orc) with AC 13 (hide armor), 15 hp, and a skirmisher, raider, sentry profile; signature actions include Greataxe, Javelin.
- `collections/karsac-monsters-srd-2014/tribal-warrior.md` [dm-and-player] summary: Tribal Warrior is a CR 1/8 medium humanoid (any race) with AC 12 (hide armor), 11 hp, and a skirmisher, raider, sentry profile; signature actions include Spear,
- `collections/karsac-pcs/rowan.md` [player-facing] summary: Human Fighter/Sorcerer; Noble Exile / Mercenary; carries a name he does not know he shares with a dead king; the Crow is a promise; magic erupted late and viole
- `collections/karsac-places/salsvault.md` [player-facing] summary: Aeorian pre-Calamity weapons facility under the ice of Eiselcross; where the scroll case was hidden as ordinary stock; where the campaign began
- `collections/karsac-places/torweg__council-archives.md` [player-facing] summary: Old trade ledgers and Lösweg oral histories Brynja keeps for the council; site of the Mathr–Vane genealogical reveal
- `collections/karsac-places/torweg__the-cooperage.md` [player-facing] summary: The Spiral Carver works here; he carves the same spiral every afternoon and does not know why; his brother went into the Maw and came out wrong
- `collections/karsac-rules-dnd-2014-core/dash-disengage-dodge-help-hide-ready.md` [dm-and-player] summary: Dash adds movement, Disengage prevents opportunity attacks, Dodge defends, Help grants advantage, Hide starts a Stealth attempt, and Ready prepares a reaction.
- `collections/karsac-rules-karsac-house/player-safe-rulings.md` [dm-and-player] summary: Player-safe Karsac rulings should answer the rules question directly without exposing DM-only campaign facts unless the table has already revealed them.

## V5 Secret-sounding body preambles (59)

- `collections/karsac-entity-cards/events/chapter-2-close.md:26` [player-facing] preamble: **Retrieval Summary:** Party intervened at the south dock; five of Mathr's housecarls dispatched (see `npcs/aldric-vane` for the actual play reconciliation — hi
- `collections/karsac-entity-cards/events/genealogical-reveal.md:21` [player-facing] preamble: **Canon File ID:** `events/genealogical-reveal`
- `collections/karsac-entity-cards/events/genealogical-reveal.md:23` [player-facing] preamble: **Entity Card ID:** `entity-cards/events/genealogical-reveal`
- `collections/karsac-entity-cards/events/genealogical-reveal.md:29` [player-facing] preamble: **Use For:** Identifying the Genealogical Reveal as the Thread D discovery event and the proof of House Mathr's structural impossibility.
- `collections/karsac-entity-cards/events/genealogical-reveal.md:31` [player-facing] preamble: **Primary Detail File:** `events/genealogical-reveal`
- `collections/karsac-entity-cards/events/session-3-the-silence-has-a-shape.md:25` [player-facing] preamble: **Retrieval Summary:** Street-level investigation of the Smoothing across Törweg (the fisherman, the woman with the flag, the two arguing fishermen) establishes
- `collections/karsac-entity-cards/events/session-3-the-silence-has-a-shape.md:37` [player-facing] preamble: **Visibility Note:** Mixed. The nature of the presence at the back of the Maw chamber is not yet identified — DM discretion on reveal pacing.
- `collections/karsac-entity-cards/events/south-dock-confrontation.md:28` [player-facing] preamble: **Use For:** Identifying the South Dock Confrontation as the Scene 5 convergence and the Mathr-reveal event, routing to the token and letter evidence items.
- `collections/karsac-entity-cards/forces/dhurvaq.md:32` [player-facing] preamble: **Do Not Confuse With:** Maharuq (the opposing primordial; dissolution vs boundary), The Hiding (Dhurvaq's instrument that keeps Karsac hidden; a distinct entit
- `collections/karsac-entity-cards/items/brynjas-hidden-artefact.md:20` [player-facing] preamble: **Canon File ID:** `items/brynjas-hidden-artefact`
- `collections/karsac-entity-cards/items/brynjas-hidden-artefact.md:22` [player-facing] preamble: **Entity Card ID:** `entity-cards/items/brynjas-hidden-artefact`
- `collections/karsac-entity-cards/items/brynjas-hidden-artefact.md:26` [player-facing] preamble: **Retrieval Summary:** One of the twelve artefacts from the Stormwatch vault, kept by Brynja Thorgrimsdotter behind a stone in her hearth. She does not know wha
- `collections/karsac-entity-cards/items/brynjas-hidden-artefact.md:30` [player-facing] preamble: **Primary Detail File:** `items/brynjas-hidden-artefact`
- `collections/karsac-entity-cards/items/brynjas-hidden-artefact.md:35` [player-facing] preamble: - Brynja — holds it; does not know what it is; has told no one.
- `collections/karsac-entity-cards/items/brynjas-ledger.md:28` [player-safe] preamble: **Use For:** Identifying Brynja's Ledger as the cargo record handout, distinguishing it from Brynja's Hidden Artefact and from Aldric's Letter.
- `collections/karsac-entity-cards/items/brynjas-ledger.md:32` [player-safe] preamble: **Do Not Confuse With:** Brynja's Hidden Artefact (the artefact behind the hearthstone; a physical object, not a document), Aldric's Letter (Vane's letter of au
- `collections/karsac-entity-cards/items/mathr-family-archive-page.md:29` [player-facing] preamble: **Use For:** Identifying the archive page as the genealogical-reveal handout and the proof of House Mathr's structural impossibility.
- `collections/karsac-entity-cards/items/the-spiral-carvers-whittlings.md:26` [player-facing] preamble: **Retrieval Summary:** Scraps of wood produced each afternoon by the Carver at the Cooperage in Törweg's upper market. The spiral he carves is structurally iden
- `collections/karsac-entity-cards/items/the-twelve-artefacts.md:34` [player-facing] preamble: **Do Not Confuse With:** Brynja's Hidden Artefact (one specific artefact of the twelve, held by Brynja; file at items/brynjas-hidden-artefact), The Pierced Rive
- `collections/karsac-entity-cards/npcs/aldric-vane.md:27` [player-facing] preamble: **Retrieval Summary:** Mathr's sworn man who ran the Törweg removals on Mathr's orders; betrayed by his own housecarls and hunted by Instrument-touched assassin
- `collections/karsac-entity-cards/npcs/archivist-h-d.md:27` [player-facing] preamble: **Use For:** Identifying the initials H-D on the archive page, routing to the genealogical reveal.
- `collections/karsac-entity-cards/npcs/brynja-thorgrimsdotter.md:27` [player-facing] preamble: **Retrieval Summary:** Brynja Thorgrimsdotter is the sixty-two-year-old head of the Törweg council. She has been on the council since her thirties, widowed fort
- `collections/karsac-entity-cards/npcs/brynja-thorgrimsdotter.md:38` [player-facing] preamble: - Brynjas Hidden Artefact — held behind a stone in her hearth; reacted at the session close.
- `collections/karsac-entity-cards/npcs/brynjar-vane.md:36` [player-facing] preamble: - Thread D / Genealogical Reveal — the event in which players discover this record.
- `collections/karsac-entity-cards/npcs/erwing.md:26` [player-facing] preamble: **Retrieval Summary:** Erwing is a Cobalt Soul halfling monk who arrives in Törweg by a separate vessel — present if the player attends. He carries a coded mess
- `collections/karsac-entity-cards/npcs/halvor-vane.md:36` [player-facing] preamble: - Thread D / Genealogical Reveal — the event in which players discover this record.
- `collections/karsac-entity-cards/npcs/kjald-vane.md:36` [player-facing] preamble: - Thread D / Genealogical Reveal — the event in which players discover this record.
- `collections/karsac-entity-cards/npcs/maret.md:24` [player-safe] preamble: **Retrieval Summary:** Skald Academy recorder and preserver in Valweg (not a Skald) and Erik's secret collaborator; copies and safeguards evidence, translated R
- `collections/karsac-entity-cards/npcs/oddvar.md:36` [player-facing] preamble: **Visibility Note:** Mixed. He genuinely does not know about the scroll case theft in advance — do not let players' suspicion of him pay off.
- `collections/karsac-entity-cards/npcs/ragnar-vane.md:36` [player-facing] preamble: - Thread D / Genealogical Reveal — the event in which players discover this record.
- `collections/karsac-entity-cards/npcs/torger-vane.md:36` [player-facing] preamble: - Thread D / Genealogical Reveal — the event in which players discover this record.
- `collections/karsac-entity-cards/pcs/rowan.md:26` [player-facing] preamble: **Retrieval Summary:** Rowan Thornevale is a human Fighter/Sorcerer, Noble Exile and Mercenary. He carries a name he does not know he shares with a dead king. H
- `collections/karsac-events/genealogical-reveal.md:18` [player-facing] preamble: **Canon File ID:** `events/genealogical-reveal`
- `collections/karsac-items-artifacts/brynjas-hidden-artefact.md:18` [player-facing] preamble: **Canon File ID:** `items/brynjas-hidden-artefact`
- `collections/karsac-items-artifacts/brynjas-hidden-artefact.md:19` [player-facing] preamble: **Retrieval Summary:** One of the twelve artefacts; hidden by Brynja behind a stone in her hearth; she does not know what it is, only that it should not leave.
- `collections/karsac-items-artifacts/brynjas-hidden-artefact.md:21` [player-facing] preamble: > One of the twelve artefacts; behind a stone in Brynja's hearth; she does not know what it is.
- `collections/karsac-items-artifacts/the-coded-message.md:18` [player-facing] preamble: **Retrieval Summary:** A coded message carried by Erwing from a dying Cobalt monk to Serris; decoded text names 'the Cleric' and warns they are discovered; Serr
- `collections/karsac-items-artifacts/the-spiral-carvers-whittlings.md:19` [player-facing] preamble: **Retrieval Summary:** Scraps of wood carved by the Carver every afternoon; the spiral matches the bone disc geometry fragment; he does not know why he carves.
- `collections/karsac-major-npcs/aldric-vane.md:20` [player-facing] preamble: **Retrieval Summary:** Mathr's sworn man who ran the Törweg removals on Mathr's orders; betrayed by his own housecarls and hunted by Instrument-touched assassin
- `collections/karsac-major-npcs/brynja-thorgrimsdotter.md:22` [player-facing] preamble: **Retrieval Summary:** Brynja Thorgrimsdotter is the sixty-two-year-old head of the Törweg council. She has served on the council since her thirties, was widowe
- `collections/karsac-major-npcs/brynja-thorgrimsdotter.md:26` [player-facing] preamble: > Sixty-two; head of the Törweg council; Vishara's fog has not reached her; holds one of the twelve artefacts and does not know what it is.
- `collections/karsac-major-npcs/the-carver.md:18` [player-facing] preamble: **Retrieval Summary:** Cooperage carver; his brother Hjalmar went into the Maw and came out wrong; carves the same spiral every afternoon and does not know why.
- `collections/karsac-major-npcs/the-carver.md:20` [player-facing] preamble: > Cooperage carver; his brother went into the Maw and came out wrong; carves the same spiral every afternoon and does not know why.
- `collections/karsac-minor-npcs/erwing.md:18` [player-facing] preamble: **Retrieval Summary:** Cobalt Soul halfling monk; arrives in Törweg by a separate vessel if the player attends; carries a coded message from a dying Cobalt monk
- `collections/karsac-minor-npcs/erwing.md:20` [player-facing] preamble: > Cobalt Soul halfling monk; carries a coded message for Serris; does not know what it says.
- `collections/karsac-minor-npcs/maret.md:19` [player-safe] preamble: **Retrieval Summary:** Skald Academy recorder and preserver in Valweg (not a Skald) and Erik's secret collaborator; copies and safeguards evidence, translated R
- `collections/karsac-monsters-srd-2014/berserker.md:111` [dm-and-player] preamble: **Retrieval Summary:** Berserker is a CR 2 medium humanoid (any race) with AC 13 (hide armor), 67 hp, and a skirmisher, raider, sentry profile; signature action
- `collections/karsac-monsters-srd-2014/bugbear.md:114` [dm-and-player] preamble: **Retrieval Summary:** Bugbear is a CR 1 medium humanoid (goblinoid) with AC 16 (hide armor, shield), 27 hp, and a skirmisher, raider, sentry profile; signature
- `collections/karsac-monsters-srd-2014/gnoll.md:113` [dm-and-player] preamble: **Retrieval Summary:** Gnoll is a CR 1/2 medium humanoid (gnoll) with AC 15 (hide armor, shield), 22 hp, and a skirmisher, raider, sentry profile; signature act
- `collections/karsac-monsters-srd-2014/ogre.md:112` [dm-and-player] preamble: **Retrieval Summary:** Ogre is a CR 2 large giant with AC 11 (hide armor), 59 hp, and a bruiser, siege, territorial-threat profile; signature actions include Gr
- `collections/karsac-monsters-srd-2014/orc.md:113` [dm-and-player] preamble: **Retrieval Summary:** Orc is a CR 1/2 medium humanoid (orc) with AC 13 (hide armor), 15 hp, and a skirmisher, raider, sentry profile; signature actions include
- `collections/karsac-monsters-srd-2014/tribal-warrior.md:113` [dm-and-player] preamble: **Retrieval Summary:** Tribal Warrior is a CR 1/8 medium humanoid (any race) with AC 12 (hide armor), 11 hp, and a skirmisher, raider, sentry profile; signature
- `collections/karsac-pcs/rowan.md:19` [player-facing] preamble: **Retrieval Summary:** Human Fighter/Sorcerer; Noble Exile / Mercenary; carries a name he does not know he shares with a dead king; the Crow is a promise; magic
- `collections/karsac-places/torweg__council-archives.md:21` [player-facing] preamble: **Retrieval Summary:** Old trade ledgers and Lösweg oral histories Brynja keeps for the council; site of the Mathr–Vane genealogical reveal.
- `collections/karsac-places/torweg__the-cooperage.md:19` [player-facing] preamble: **Retrieval Summary:** The Spiral Carver works here; he carves the same spiral every afternoon and does not know why; his brother went into the Maw and came out
- `collections/karsac-places/torweg__the-cooperage.md:21` [player-facing] preamble: > Where the Spiral Carver works every afternoon; he carves the same pattern and does not know why.
- `collections/karsac-rules-dnd-2014-core/dash-disengage-dodge-help-hide-ready.md:18` [dm-and-player] preamble: **Rule ID:** `rules/core/dash-disengage-dodge-help-hide-ready`
- `collections/karsac-rules-dnd-2014-core/dash-disengage-dodge-help-hide-ready.md:20` [dm-and-player] preamble: **Retrieval Summary:** Dash adds movement, Disengage prevents opportunity attacks, Dodge defends, Help grants advantage, Hide starts a Stealth attempt, and Read
- `collections/karsac-rules-karsac-house/player-safe-rulings.md:20` [dm-and-player] preamble: **Retrieval Summary:** Player-safe Karsac rulings should answer the rules question directly without exposing DM-only campaign facts unless the table has already

## V6 DM markers in player sections (31)

- `collections/karsac-entity-cards/events/chapter-2-close.md:39` [player-facing] inline marker: **Visibility Note:** Mixed. Mathr's continued ignorance of the turn is DM-only.
- `collections/karsac-entity-cards/events/duvash-attack.md:35` [player-safe] inline marker: - Erik Mathr — DM-only: identified Duvash as a node; someone else noticed.
- `collections/karsac-entity-cards/events/south-dock-confrontation.md:39` [player-facing] inline marker: **Visibility Note:** Mixed. Vane's fate after the scene is DM-only.
- `collections/karsac-entity-cards/items/caelis-vigil.md:38` [player-facing] inline marker: **Visibility Note:** Mixed. Growth mechanics are DM-only.
- `collections/karsac-entity-cards/items/ragnfrids-arm-ring.md:39` [player-facing] inline marker: **Visibility Note:** Mixed. Growth mechanics are DM-only.
- `collections/karsac-entity-cards/items/ravenwake.md:36` [player-facing] inline marker: **Visibility Note:** Mixed. Future Growth tiers are DM-only until their story triggers occur at the table.
- `collections/karsac-entity-cards/items/the-black-question.md:37` [player-facing] inline marker: **Visibility Note:** Mixed. Future Growth tiers are DM-only until their story triggers occur at the table.
- `collections/karsac-entity-cards/items/the-coded-message.md:25` [player-facing] inline marker: **Retrieval Summary:** A coded message carried by Erwing from a dying Cobalt Soul monk to Serris. Decoded: "Get word to the Cleric. I am discovered, trust no on
- `collections/karsac-entity-cards/items/the-coded-message.md:38` [player-facing] inline marker: **Visibility Note:** Mixed. The decoded text is player-accessible; the Cleric's identity is DM-only.
- `collections/karsac-entity-cards/items/the-twelve-artefacts.md:34` [player-facing] inline marker: **Do Not Confuse With:** Brynja's Hidden Artefact (one specific artefact of the twelve, held by Brynja; file at items/brynjas-hidden-artefact), The Pierced Rive
- `collections/karsac-entity-cards/npcs/aldric-vane.md:41` [player-facing] inline marker: **Visibility Note:** Mixed. Aldric's DM-only fate (death or forced retirement) is in the full canon file.
- `collections/karsac-entity-cards/npcs/brynja-thorgrimsdotter.md:27` [player-facing] inline marker: **Retrieval Summary:** Brynja Thorgrimsdotter is the sixty-two-year-old head of the Törweg council. She has been on the council since her thirties, widowed fort
- `collections/karsac-entity-cards/npcs/brynja-thorgrimsdotter.md:41` [player-facing] inline marker: **Visibility Note:** Mixed. Player-known identity and role; DM-only connection to the Holding and artefact pulse detail are in the full canon file.
- `collections/karsac-entity-cards/npcs/erwing.md:39` [player-facing] inline marker: **Visibility Note:** Mixed. Erik's identity as the Cleric is DM-only.
- `collections/karsac-entity-cards/npcs/floki.md:36` [player-facing] inline marker: - The pierced river-stone — the seventh object, kept separate in his coat; DM-only.
- `collections/karsac-entity-cards/npcs/floki.md:40` [player-facing] inline marker: **Visibility Note:** Mixed. The second half of the grandmother's prophecy is DM-only.
- `collections/karsac-entity-cards/npcs/hesla.md:36` [player-facing] inline marker: **Visibility Note:** Mixed. Nothing DM-only beyond the instruction not to resolve or seed a later connection.
- `collections/karsac-entity-cards/npcs/pell-duvash.md:40` [player-facing] inline marker: **Visibility Note:** Mixed. Erik Mathr's identity as the note-leaver is DM-only.
- `collections/karsac-entity-cards/npcs/the-carver.md:26` [player-facing] inline marker: **Retrieval Summary:** The Carver is an unnamed male worker at the Cooperage in Törweg's upper market. His brother Hjalmar went into the Maw three months ago an
- `collections/karsac-entity-cards/npcs/the-truthspeaker.md:42` [player-facing] inline marker: **Visibility Note:** Mixed. The Ashvein-pin shielding behind his intact tradition is DM-only.
- `collections/karsac-major-npcs/brynja-thorgrimsdotter.md:22` [player-facing] inline marker: **Retrieval Summary:** Brynja Thorgrimsdotter is the sixty-two-year-old head of the Törweg council. She has served on the council since her thirties, was widowe
- `collections/karsac-meta/identity-prompt.md:58` [player-facing] heading 'DM-Mode System Prompt Addition' looks DM-facing but is not matched by the filter
- `collections/karsac-meta/identity-prompt.md:27` [player-facing] inline marker: narrative consistency for the DM and players.
- `collections/karsac-meta/identity-prompt.md:35` [player-facing] inline marker: tagged visibility: dm-only or contained within a ## DM-Only section of any file.
- `collections/karsac-rules-items/caelis-vigil.md:36` [dm-and-player] inline marker: Use this card for all current mechanical questions. Consult the Future Growth section below only for planning ahead — do not reveal or apply these until their s
- `collections/karsac-rules-items/ravenwake.md:34` [dm-and-player] inline marker: Use this card for all current mechanical questions. Consult the Future Growth section below only for planning ahead — do not reveal or apply these until their s
- `collections/karsac-rules-items/the-black-question.md:39` [dm-and-player] inline marker: Use this card for all current mechanical questions. Consult the Future Growth section below only for planning ahead — do not reveal or apply these until their s
- `collections/karsac-rules-items/the-oath-ring-of-veyr.md:44` [dm-and-player] inline marker: Use this card for all current mechanical questions. Consult the Future Growth section below only for planning ahead — do not reveal or apply these until their s
- `collections/karsac-rules-karsac-house/player-safe-rulings.md:20` [dm-and-player] inline marker: **Retrieval Summary:** Player-safe Karsac rulings should answer the rules question directly without exposing DM-only campaign facts unless the table has already
- `collections/karsac-rules-karsac-house/player-safe-rulings.md:30` [dm-and-player] inline marker: 3. Leave out DM-only item states, unrevealed lore, hidden triggers, and secret consequences.
- `collections/karsac-rules-karsac-house/player-safe-rulings.md:35` [dm-and-player] inline marker: Use this when answering a player-facing rules question from the shared profile or when preparing text that should stay spoiler-safe.

## V7 CONFIRMED leaks: public text repeats DM-only text (12)

- `collections/karsac-forces-cosmology/yantravaq-collective.md` [player-facing] summary repeats DM-only text: "serve a nature that abhors everything they are"
- `collections/karsac-major-npcs/floki.md` [player-facing] summary repeats DM-only text: "the seventh object is the pierced river stone"
- `collections/karsac-major-npcs/the-truthspeaker.md` [player-facing] public section repeats DM-only text: "he arrived in t rweg the day before"
- `collections/karsac-pcs/ragnfrid.md` [player-facing] summary repeats DM-only text: "at the edge of a tradition responding to"
- `collections/karsac-pcs/rowan.md` [player-facing] summary repeats DM-only text: "carries a name he does not know he"
- `collections/karsac-places/isle-of-mist.md` [player-facing] public section repeats DM-only text: "whether the old people are mythic extinct or"
- `collections/karsac-places/salsvault.md` [player-facing] public section repeats DM-only text: "priced at fifteen gold see items the scroll"
- `collections/karsac-entity-cards/forces/the-divine-gate.md` [player-safe] card repeats DM-only text of collections/karsac-forces-cosmology/the-divine-gate.md: "in the noise of every boundary being redrawn"
- `collections/karsac-entity-cards/items/aldric-letter.md` [player-facing] card repeats DM-only text of collections/karsac-items-artifacts/aldric-letter.md: "seal is correct the signature is correct the"
- `collections/karsac-entity-cards/npcs/floki.md` [player-facing] card repeats DM-only text of collections/karsac-major-npcs/floki.md: "the seventh object is the pierced river stone"
- `collections/karsac-entity-cards/pcs/ragnfrid.md` [player-facing] card repeats DM-only text of collections/karsac-pcs/ragnfrid.md: "at the edge of a tradition responding to"
- `collections/karsac-entity-cards/pcs/rowan.md` [player-facing] card repeats DM-only text of collections/karsac-pcs/rowan.md: "carries a name he does not know he"
