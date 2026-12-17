# Chapter 4, Session 1 — Tracker Artefact Implementation Plan

## Purpose

Create a complete, internally linked set of tracker artefacts for the six-hour session **The Account Given**, the first session of Chapter 4 in Valweg.

This is an implementation brief for a coding agent. It is not permission to redesign the session, resolve open campaign mysteries, or replace existing canonical records. The coding agent should translate the agreed storyboard into the repository's established tracker formats, validate the resulting graph, and report any conflicts rather than silently inventing around them.

The session's central idea is:

> Valweg does not suppress the party's account. It accepts the facts, removes the connections between them, and returns the story in a form that protects Mathr.

The emotional progression is:

> **Welcome → opportunity → danger → absence → public appropriation.**

## Intended play outcome

At the end of the session the players should understand that:

- Valweg intends to manage them rather than expel or openly threaten them.
- The Truthspeaker discovered that Vane's southern shipments were part of Mathr's operation, not a private theft.
- The Stormwatch objects are anchors whose absence matters; recovering them without restoring them to the correct positions is insufficient.
- The Truthspeaker has disappeared after arranging a private meeting.
- organised operatives within Valweg were prepared to kill a messenger from Dugweb.
- Dugweb will arrive in three weeks and this year's audience arrangements have been altered.
- Mathr has constructed a persuasive public account in which Vane acted alone.
- Mathr wants the party's participation in his account more than he wants their silence.

The session must finish with Mathr still publicly legitimate, courteous, useful and difficult to accuse with admissible evidence.

---

## 1. Repository discovery before editing

Before creating files, inspect the tracker repository and establish its actual conventions. Do not assume that examples in this plan override repository schemas.

1. Read the repository's `AGENTS.md`, contributor instructions, schema documentation, validators and build scripts.
2. Locate the current Chapter 3 tracker state and at least one promoted example of every artefact type needed here.
3. Identify:
   - required frontmatter fields;
   - allowed `proposal_type` values;
   - ID and filename conventions;
   - required body headings for each type;
   - relationship syntax and permitted relationship targets;
   - visibility values and how player-safe material is separated from DM material;
   - whether sessions and scenes are individual proposal files, embedded objects, or both;
   - whether choices, clues and clocks have their own artefact types;
   - how promoted corpus entries are referenced without duplicating them;
   - the canonical validation and tracker-build commands.
4. Search for existing records for all named people, places, factions, objects and concepts listed below.
5. Reuse an existing entity ID whenever the record refers to the same entity. Create a new proposal only when no suitable entity exists.
6. Record any schema mismatch or ambiguous identity in a short implementation note. Do not create parallel IDs merely to avoid resolving a conflict.

### Required search terms

Search exact and spelling variants where necessary:

- Valweg
- Mathr / Jarl Mathr
- Aldric Vane
- Truthspeaker
- Dugweb
- Thorlakk
- Ragnfridd
- Xyrrath
- Rowan
- Korvann
- Maret
- Skalds' Academy
- old speaking court
- the Maw
- Stormwatch artefacts / Stormwatch objects
- Oath-keepers
- Qathar
- Maharuq
- Instrument / Instruments / Yantravaq
- Brynja
- anchor / anchors

### Canonical spellings

- **Ragnfridd** — preserve the double `d` used in the supplied character background unless the tracker has an explicitly canonical promoted ID with a different display name.
- **Xyrrath** — two `r`s and one `h`. Do not propagate the `Xyrathh` or `xyrathh` filename mistakes from source notes.
- **Lösweg**, **Zörsdkog** and **Törweg** — preserve diacritics in display text. Follow repository conventions for ASCII-safe IDs.

---

## 2. Source-of-truth order

Use this precedence when details conflict:

1. Existing promoted canonical tracker/corpus entries.
2. The final agreed Session 1 storyboard and corrections in this brief.
3. `Karsac_Sourcebook.docx`, including its DM-only cosmology and fragment-placement material.
4. `Karsac Chp1.docx` and the existing chapter tracker state.
5. Individual character backgrounds and player notes.
6. Earlier provisional proposals.

Do not overwrite a canonical fact with a newer provisional idea without flagging the conflict.

### Supplied background files relevant to this session

- `skald_background.docx`: Ragnfridd is a poet, oath-witness and keeper of names; his work is to remember what others simplify, bury or reshape.
- `korvann_background.docx`: Korvann once helped follow an intentionally legible trail while the true attack fell elsewhere. The rope-yard beat gives him a chance to recognise the same construction before committing.
- `Xyrrath-backgorund.txt`: Xyrrath treats knowledge as armour and records what others fear.
- `xyrathh-diappointment.txt`: the destruction of the Salsvault research and evidence seriously damaged Xyrrath's trust in his companions' and institutions' stewardship of knowledge. Maret's copying request must engage this wound.
- `Rowan-Bio.txt`: Rowan's personal history should inform roleplay, but this session's active clue is recognition of an architectural thought found in the Törweg book. It is not a magical resonance or a claim about his bloodline.
- `Karsac_Sourcebook.docx`: Dugweb's relationship with Lösweg is one of admiration and honour rather than coerced vassalage; Qathar has prepared a political threshold over sixty years; Dugweb's annual visit is that threshold; Maret directs the party towards Valweg archive material.

---

## 3. Canon and design guardrails

These constraints must be represented in the tracker and must not be contradicted by generated artefacts.

### Mathr's operation

- Mathr arranged for the original Stormwatch objects to be removed from their positions in the Maw and shipped south.
- He is **not** recalling the objects to Valweg and does not need them assembled beneath the council complex.
- The original positions matter. The objects act as anchors within an older structure that resists the Instruments' influence.
- Replacements were installed because visibly emptying the Maw would have announced the operation. The replacements conceal absence but do not perform the originals' function.
- The southern route is partly a laundering mechanism but profit is not the primary objective. It disperses the originals, hides the operation inside trade and creates the plausible story of Vane trafficking cultural property.
- The party have damaged the plan by exposing the route, preventing the final removal from proceeding cleanly and leaving at least one genuine anchor beyond Mathr's knowledge in Brynja's keeping.
- They have not undone the damage. Recovered objects must be identified and restored to their correct positions.
- The weakened structure does not power the audience ceremony. Its weakening removes resistance to Qathar's influence.
- Dugweb's forthcoming visit is a historical and political threshold that Qathar has been preparing for through Mathr's sixty-year management of custom.

### Valweg's mode of control

- Valweg is outwardly welcoming, informed and competent.
- Surveillance is distributed and procedural, not a single furtive tail.
- The city rarely forbids an action outright. Rooms become unavailable, officials volunteer to help, records are in use and witnesses produce calm, compatible explanations.
- The atmosphere can echo the managed normality of Ba Sing Se, but tracker prose must not copy names, dialogue or setting material from *Avatar: The Last Airbender*.
- Do not describe the entire population as magically dominated. Mathr's account works because it is reasonable, comforting and almost entirely true.

### Mathr

- Mathr remains calm and courteous when challenged.
- He does not need to prove innocence. He exposes the distance between what the party suspect, what they know and what they can establish before the council.
- His goal at the council is to obtain precise corrections inside his chosen frame. Each true correction makes his account more credible.
- He throws Vane under the bus without needing Vane to be wholly innocent.
- He offers useful official access to the search for Vane. The offer should create a genuine strategic choice, not an obvious trap.

### Truthspeaker

- The Truthspeaker genuinely reported concerns about Vane, the strangers and possible council knowledge.
- Mathr's public claim is built from that genuine report but changes its conclusion.
- The Truthspeaker arranged a private meeting because the reason the annual words matter was too dangerous to write.
- The Truthspeaker reached the speaking court early, met someone trusted, was drugged, briefly struggled and was removed through the lower route.
- Session 1 should provide evidence of disappearance, not reveal the current holding place or complete rescue route.

### Character beats

- **Ragnfridd:** must choose what account to lodge and what cost he is willing to attach to his name. The oath-ring responds to accepting the cost, not to a mechanically correct choice.
- **Korvann:** recognises the rope-yard approach as a constructed trail before initiative or commitment. Do not hide this behind a failed skill check.
- **Xyrrath:** the whispers have become something he may deliberately attend to and then release. This is a changed relationship, not full control or silence. Maret's request to copy notes is a genuine knowledge-stewardship dilemma.
- **Rowan:** recognises an architectural idea in Valweg's oldest stonework that resembles a marginal form from the Törweg book. There is no warmth, pulse, supernatural pull or transfer of ownership of Xyrrath's scroll-case thread.
- **Thorlakk:** recognises an Oath-keeper route mark through his maternal line, receives Dugweb's discreet charge and notices a missing ceremonial response. Do not reveal the complete Oath-keeper history in this session.

### Secrecy and visibility

The following are DM-only unless the existing tracker has a stricter rule:

- Qathar's identity and exact role.
- The anchors' full cosmological function.
- Mathr's knowledge, motives and operational authorship.
- What actually happened to the Truthspeaker.
- The operatives' true chain of command.
- The intended consequences of Dugweb's audience.
- Conditional outcomes and failure-state instructions.

Player-facing handouts may contain only information that the characters receive directly.

---

## 4. Artefact inventory

Create or update the following logical artefacts. Map them to the repository's real proposal types rather than inventing new types. A type in parentheses is a suggested logical category only.

### A. Chapter and session structure

1. **Chapter 4 — The City That Agreed** (chapter/arc)
   - Three-session arc summary.
   - Session 1 active; Sessions 2 and 3 may remain concise forward pointers.
   - Core question: who controls the account?
   - Chapter clock: Dugweb arrives in three weeks.
   - Links to Valweg, Mathr, Truthspeaker, Dugweb, the Maw, Stormwatch anchors and relevant character threads.

2. **Session 1 — The Account Given** (session)
   - Six-hour target duration.
   - Emotional progression and end state.
   - Starting state: morning after arrival in Valweg, following the Shadow-Walker/Skuli encounter.
   - Scene order, expected timings, optional compression points and failure continuity.
   - Required closing image and Mathr's final offer.
   - Session-level clue and consequence summary.

### B. Scene artefacts

Create one scene artefact per playable unit if the tracker supports scene proposals. Otherwise embed the same data in the session record.

Every scene must contain the repository's required headings. Where applicable include: purpose, location, pressure, entry state, beats, NPC intent, choices, clues, checks, failure/continuation, exit, timing, links and DM notes.

1. **A City Already Informed** — 20 minutes
   - Assigned lodging; comfort and prior knowledge are the threat.
   - Party discussion space.
   - Xyrrath chooses whether to listen to the changed whispers.
   - Exit on the low bell.

2. **The Walk Through Valweg** — 25 minutes
   - Distributed surveillance for Korvann.
   - Architectural recognition for Rowan.
   - Optional vendor repeats the emerging Vane narrative.
   - Academy reveal as a visibly older civic institution.

3. **The Skalds' Academy** — 65 minutes
   - Truthspeaker message release.
   - Ragnfridd's formal-account choice.
   - Parallel Maret/Xyrrath copying dilemma.
   - Establish that the Truthspeaker has not returned for two days.

4. **The Oath-keeper Sign** — 20 minutes
   - Fresh route sign outside the Academy.
   - Choice between the apparent meeting timetable and following someone under pursuit.
   - If ignored, the messenger dies but the packet and investigation continue.

5. **The Rope Yard** — 60 minutes
   - Layered combat/rescue encounter.
   - Korvann automatically recognises the constructed trail.
   - Timed threat to messenger and enemy withdrawal behaviour.
   - Evidence establishes organisation but not Mathr's command.

6. **Dugweb's Charge** — 30 minutes after the break
   - Messenger briefing and partial Oath-keeper revelation.
   - Written packet.
   - Choice of where to conceal or entrust the messenger.
   - Low bell confirms that following the sign made the party late.

7. **The Meeting That Does Not Happen** — 35 minutes
   - Old speaking court investigation.
   - Evidence of preparation, drugging, struggle and lower-route removal.
   - Calm but collectively impossible witness accounts.
   - Helpful procedural containment.

8. **The Summons and Preparation** — 20 minutes
   - Formal council invitation bearing the appropriated Truthspeaker account.
   - Explicit preparation decisions.
   - Refusal branch: council proceeds without them; Mathr sends a personal invitation.

9. **The Council of Valweg** — 60 minutes
   - Public gratitude, official account, invitation to correct, direct challenge, Truthspeaker question, character revelations and Mathr's offer.
   - Two empty seats: Vane and Truthspeaker.
   - Record Mathr's evidence-testing questions as prompts, not boxed dialogue that must all be spoken.

10. **Valweg's Rightful Conclusion** — 10 minutes
    - Mathr's closing public statement.
    - Record the session end state and outstanding decisions.
    - The doors close because of rain, not imprisonment.

### C. NPC and faction artefacts

Reuse existing promoted entries where present; otherwise create provisional proposals.

1. **Jarl Mathr** — update with Session 1 role, public objective, private objective, council tactics, evidence boundaries and reaction matrix.
2. **The Truthspeaker** — role, genuine report, private message, disappearance timeline and knowledge boundary.
3. **Maret, records-keeper** — sincere knowledge-preservation motive; offer to copy Xyrrath's notes; route to uncatalogued Valweg archive fragments; Session 2 follow-up states.
4. **Senior Academy Skald** — may remain a role NPC if naming is unnecessary. Must not be written as a simple Mathr loyalist.
5. **Dugweb's messenger** — mission, identification of Thorlakk, information limit, combat state and survival/death branches. Name only if a name already exists or the scene materially benefits from one.
6. **Council speaker** — public framing function.
7. **Council officer/attendant** — summons and procedural management role; may be a generic role.
8. **Valweg operatives** — adversary organisation used in the rope yard. Their immediate mission is known; authorisation is not.
9. **Skalds' Academy** — faction/institution if not already present; internal tension between disciplined evidential restraint and the duty to preserve dangerous testimony.
10. **Council of Valweg** — faction/institution if not already present; not uniformly corrupt and not reducible to Mathr's personal servants.
11. **Oath-keepers of Zörsdkog** — link or provisional thread record; reveal only the fragment needed for Thorlakk.

### D. Place artefacts

Create only missing places; otherwise add Session 1 relationships to existing entries.

1. **Valweg** — welcoming managed atmosphere, distributed observation and distinction between old structural forms and newer decoration.
2. **Assigned lodging** — scene location with staff knowledge and council hospitality.
3. **Skalds' Academy** — older than Mathr's government; archive, court of record and debating institution rather than an ordinary school.
4. **Lower waterfront rope yard** — encounter map brief and interactable terrain.
5. **Old speaking court** — three surface exits and a lower route; evidence scene.
6. **Council chamber** — public controlled meeting, old foundation beneath Mathr's seat and two empty places.
7. **Valweg archive / civic archive** — forward link only in Session 1 unless an existing entry already establishes it.

### E. Handouts

Produce player-facing handout proposals using the tracker's handout schema. Each must have a clean player version and, if supported, separate DM delivery notes.

1. **Truthspeaker's message to Ragnfridd**

   Preserve this meaning:

   > Vane was moving what Mathr ordered moved.  
   > I was wrong about the destination. The road south was not where the work ended. It was how the work disappeared.  
   > The objects are anchors. Their replacements conceal absence; they do not repair it. Recovery is not enough. They must be returned to their proper places.  
   > I have discovered why the annual words matter. That must be said in person.  
   > Come at the low bell to the old speaking court. Bring those who stood with you. Tell no officer of the council.

2. **Oath-keeper route mark**
   - Visual/physical description plus Thorlakk-only interpretation.
   - Meaning: “One of us passed here under pursuit. Follow only if you are prepared to be known.”

3. **Dugweb's written charge**

   > Observe the Jarl. Learn who speaks before him and who is no longer permitted to speak. Learn what has changed in the welcome prepared for me. Commit nothing to an official record until you know whose record it is.

4. **Council summons**
   - Party described as preventing Vane's unlawful removal and misappropriation of protected cultural objects.
   - Claims the preliminary account was supplied and affirmed by the office of the Truthspeaker.

5. **Ragnfridd's account options**
   - Prefer a DM quick-reference card rather than an in-world player handout unless the tracker distinguishes these.
   - Restrained account, Right of Contradiction and refusal, with immediate and delayed consequences.

6. **Rope-yard evidence summary**
   - DM quick-reference first.
   - Do not give a complete evidence handout until players have found the relevant items.

7. **Mathr's official account**
   - DM performance/reference handout or a formal council record if the campaign convention supports giving it to players after the hearing.

Do not commission finished illustrative art as part of this coding task unless the repository explicitly treats art prompts as tracker artefacts. It is acceptable to create art briefs/placeholders for later Roll20 production.

### F. Encounter and rules support

1. **Rope-yard encounter**
   - Party assumption: five level-4 characters unless the current tracker says otherwise.
   - Design goal: urgent rescue and evidence preservation, not a lethal set-piece intended to exhaust all resources.
   - Use the repository's existing adversary-building conventions and house rules.
   - Operatives are trained, coordinated and willing to withdraw; they are not fanatics.
   - Include scalable knobs for four or five PCs and for a depleted party.
   - Include messenger state, barricade state and packet state separately so failure can be partial.

2. **Battlefield features**
   - Waist-high rope-drying frames.
   - Storage shed and failing barricade.
   - Raised wall walkway.
   - Coiled-rope difficult terrain.
   - Crane and releasable cargo net.
   - Obvious entrance and concealed timber route.

3. **Round pressure**
   - Opening: two attackers pressure the messenger; two control the yard; one controls the raised route.
   - End of round 1: an operative starts moving to the shed roof with oil.
   - End of round 2: the barricade begins to fail.
   - If the party dominate: an operative attempts escape with the packet or identifying evidence.

4. **Continuity on failure**
   - Messenger death does not block Dugweb's charge; the packet remains in a waxed coat lining.
   - Operative escape does not erase all evidence.
   - Party delay does not make the Truthspeaker available; it changes only how late they arrive and how the scene feels.
   - Capture yields operational knowledge but no proof of Mathr's direct order.

Do not fabricate final stat numbers until the coding agent has found the campaign's current adversary schema, party state and house rules. If those cannot be found, create a clearly marked balancing placeholder rather than presenting guessed numbers as ready to play.

---

## 5. Clue and revelation graph

Represent these as clue artefacts if supported; otherwise place them in scene and session clue sections with explicit dependencies.

### Core investigation chain

1. Truthspeaker message establishes that Mathr ordered Vane's movement and that replacements conceal missing anchors.
2. Maret's fragment indicates **twelve positions**, not merely twelve objects.
3. Rope-yard evidence establishes organised state-adjacent operatives without establishing their commander.
4. Dugweb's messenger establishes altered audience personnel and the three-week deadline.
5. Speaking-court evidence establishes that the Truthspeaker intended to attend and did not simply leave Valweg normally.
6. Council summons proves his office's account has already been appropriated.
7. Council hearing demonstrates Mathr's frame: Vane's acts are accepted, Mathr's authorship is separated from them.
8. Character-specific observations show the same strategy from different angles:
   - Ragnfridd: institutional language has already travelled.
   - Korvann: Vane is the conspicuous trail.
   - Xyrrath: the decisive action was removal from the positions.
   - Rowan: Mathr's seat stands over an older structural line.
   - Thorlakk: the recognised answering role is missing from the audience form.

### Information boundaries

By session end, players may reasonably infer that Mathr arranged the removal and Truthspeaker's disappearance. They should **not** yet possess decisive proof of either.

Do not reveal in Session 1:

- the Truthspeaker's exact present location;
- the full mechanism or intended legal/metaphysical effect of the annual words;
- Qathar's name as the active Instrument unless already revealed canonically in play;
- the complete list of anchor positions;
- whether every council member knowingly serves Mathr;
- whether Vane acted willingly, under influence or through mixed motives;
- the final use of the missing anchor held by Brynja.

---

## 6. Choice and consequence state

If the tracker supports variables, flags or clocks, create the following. Otherwise include a consistent consequence table in the session artefact and affected scenes.

### Ragnfridd's Academy record

`ragnfridd_account_state`:

- `restrained`: continued institutional access; Mathr can cite the absence of a substantiated accusation.
- `contradiction`: full account preserved beside the institutional account; Ragnfridd's name and reputation are attached to the accusation.
- `withheld`: no institutional capture of his account; Mathr's public version remains the principal formal record.

### Xyrrath's notes

`xyrrath_maret_access`:

- `complete_copy`: Maret becomes an active ally; Academy exposure increases.
- `selected_copy`: access continues but Maret may lack essential context.
- `supervised_only`: safer but slower and more visible.
- `refused`: Maret still supplies the “twelve positions” clue but archive access is cooler/slower.

### Messenger

`dugweb_messenger_state`:

- `alive_hidden_lodging`
- `alive_academy`
- `alive_maret`
- `alive_local_contact`
- `alive_independent`
- `dead_packet_recovered`
- `dead_packet_compromised`

Track separately:

- whether the attackers know the messenger survived;
- whether Valweg's watch knows the party intervened;
- whether Mathr is told of the packet;
- whether the party invoke Dugweb publicly.

### Council response

`mathr_offer_state`:

- `accepted`
- `accepted_with_conditions`
- `delayed`
- `refused`

Track whether the party:

- reveal the private Truthspeaker message;
- accuse Mathr directly;
- mention the rope-yard operatives;
- reveal the messenger;
- reveal or conceal the phial;
- provide corrections to the official account;
- agree to help locate Vane.

### Three-week clock

Create or update `dugweb_arrival_clock` with an initial value of three weeks. This session should establish the clock; do not advance it merely because the session occurs unless the campaign calendar confirms a full day has passed.

---

## 7. Relationship requirements

Every new artefact must be reachable from the Chapter 4 or Session 1 record. Avoid orphaned proposals.

Minimum relationship expectations:

- Chapter 4 → all three session records or forward placeholders.
- Session 1 → every scene, handout, encounter, NPC and active thread used in play.
- Each scene → its place, present NPCs, delivered clues, handouts and exit scene.
- Each handout → its delivering scene and relevant NPC/object/thread.
- Rope-yard encounter → messenger, operatives, rope-yard place, evidence and Dugweb thread.
- Academy scene → Ragnfridd, Truthspeaker, Maret, Xyrrath, Academy faction and account state.
- Council scene → Mathr, Truthspeaker, Vane, council faction, all five character observation threads and Mathr's offer state.
- Stormwatch anchor thread → the Maw, Vane, Mathr, Brynja's missing anchor and Qathar/Instrument material at DM-only visibility.
- Dugweb arrival clock → Dugweb, Thorlakk, Mathr, annual audience thread and Chapter 4.

Use bidirectional relationships only where the repository convention requires them. Do not hand-edit promoted corpus files merely to add reverse links unless the schema and workflow explicitly call for it.

---

## 8. Scene-level usability requirements

The generated tracker should be usable during play rather than merely complete as lore.

Each scene should make the following scannable:

- what starts the scene;
- what the opposition or institution wants;
- what information must be delivered without a roll;
- what checks can add detail without blocking progress;
- what the players can choose;
- how failure changes the situation rather than ending the session;
- the expected exit and next scene;
- the intended time budget;
- what can be shortened if play runs late.

### Compression guidance

If the session is running long:

- Compress the opening lodging details to three examples.
- Combine vendor interaction with the walk.
- Deliver Maret's offer while the Academy prepares Ragnfridd's record.
- Resolve messenger concealment with one explicit party decision.
- Use three strong speaking-court clues rather than every listed clue.
- Do **not** cut the Ragnfridd choice, Korvann's recognition, Dugweb's charge, the missing meeting or Mathr's council reframing.

If the session is running short:

- Let the party test Valweg's distributed observation.
- Expand Academy debate around witnessed fact versus inference.
- Allow interrogation of a captured operative while preserving the authorisation boundary.
- Give each character a chance to state their council observation before Mathr's final offer.

---

## 9. Dialogue and prose controls

- Preserve supplied handout wording where quoted in this plan unless a canonical tracker version already exists.
- Treat Mathr's question list as a flexible performance tool, not a compulsory monologue.
- Do not invent player-character dialogue or predetermine their decisions.
- Avoid making institutional NPCs speak as villains. Their language should be calm, evidential and civic.
- Avoid exposition that names Qathar or fully explains the anchors to the players.
- Keep boxed read-aloud text short. Put detailed description in DM notes.
- Use UK English throughout.
- Maintain the campaign's register: old obligations, institutional memory, precise hospitality and truths altered through framing rather than melodramatic deceit.

### Required closing idea

The final scene must preserve this meaning:

> Valweg had not denied their account. It had listened carefully, corrected the details, thanked them for their courage—and made Mathr its rightful conclusion.

This may be included as DM narration, not as an in-world fact automatically understood by every character.

### Required tracker implementation for table-facing text

The coding agent must add the material in Section 9A to the same Session 1 tracker artefacts. It is not a separate prose document and must not be reduced to a link back to this brief.

Map the content to the repository's established fields. If exact equivalents do not exist, preserve it under clearly labelled Markdown headings within the relevant scene or NPC body:

- `Read aloud` or equivalent: text the DM may read verbatim.
- `Character prompt`: information addressed privately to a particular player; never read to the whole table unless the player shares it.
- `NPC performance`: voice, immediate want, what the NPC avoids saying and three to six adaptable lines.
- `Response bank`: likely replies to common player questions or accusations. These are options, not a dialogue tree that constrains play.
- `Transition`: a short line that moves play into the next beat.

For table usability:

- Put read-aloud text beside the beat where it is used, not in a remote lore file.
- Keep each default read-aloud passage below about 120 words. Longer descriptions must be split at the moment when players can act.
- Put private character prompts behind the tracker's DM-only visibility boundary.
- Link an NPC's full voice card from every scene in which that NPC speaks, but repeat the two- or three-line quick voice cue inside the scene so the DM does not have to navigate away.
- Preserve the wording below unless tracker validation requires a mechanical formatting change. Small changes for canonical names are permitted; changes that alter meaning are not.
- Do not generate dialogue for player characters or describe their emotions as predetermined facts.

---

## 9A. Table-ready prose and NPC performance material

This section supplies the playable voice layer for all ten scenes. The prose is a tool, not a script: read a passage, stop, and let the players act. Use the NPC lines selectively and adapt them to the players' wording.

### Scene 1 — A City Already Informed

#### Opening read-aloud

> Rain whispers against the shutters. Beneath it, Valweg is already awake: gulls crying over the fjord, rope creaking at the quays and boots passing over wet boards below. Your rooms are warm. Your clothes have been dried. Breakfast waits beside a small jar of salve, the sort used for wounds that have been closed but not yet forgiven by the body. Beside the door lies a neat card giving the quickest route to the Skalds' Academy. None of you asked for it.

Pause here. Let the party inspect the room, question the host and discuss what they will disclose in Valweg.

#### If they examine the hospitality

> Nothing has been searched carelessly. Nothing is missing. The unease lies in the opposite direction: whoever prepared this welcome knew enough to get almost everything right.

#### Xyrrath-only prompt if he deliberately listens

> The whispers do not seize the silence. They wait at its edge. When you turn towards them, one thought separates from the rest: **Open places. Empty places. Something taken out, not brought in.** When you release your attention, it recedes. It does not pursue you.

#### Lodging host — quick voice card

**Voice:** Warm, practical and unhurried. Answers the question asked without volunteering who supplied the information. The host is proud of Valweg's hospitality, not knowingly menacing.

**Wants:** The guests fed, presentable and passed safely into the council's care.

**Avoids:** Naming a specific informant because, to the host, “the council” is sufficient explanation.

Adaptable lines:

- “The council likes its guests properly received.”
- “No charge. You have already done Lösweg a service, so I am told.”
- “A guide can be here before the next bell. If you prefer your own road, nobody will be offended.”
- “Your names? They came with the room instructions.”
- “I could ask who wrote them, but I doubt the answer would improve your breakfast.”

#### Transition

> Across the roofs, a low bell sounds once. Conversation in the street does not stop, but its pace changes. The Academy receives petitioners after the next bell.

---

### Scene 2 — The Walk Through Valweg

#### Street read-aloud

> Valweg descends towards the fjord in dark timber, wet stone and narrow flashes of cold water. Smoke lies low between steep roofs. Nets hang like grey curtains. Everywhere there is evidence of age without neglect: old beams repaired rather than replaced, old names cut again where weather has softened them. People notice you. They do not stare for long. A porter looks up as you pass; at the next turning a cloth seller does the same; beyond her, a clerk has paused beside a noticeboard. No single gaze follows you. Taken together, they never quite leave.

#### Korvann-only prompt

> This is not a tail. It is a boundary patrol turned inward. Each watcher holds an area and passes responsibility to the next. No one of them needs to follow you, and no one of them could truthfully say that they did.

If Korvann tests the pattern, confirm that the watchers adjust calmly. A useful additional line is:

> The response is neither alarm nor pursuit. Someone simply becomes interested in the street you have chosen.

#### Rowan-only prompt

> In the oldest stone, two structural lines meet. One continues around the weight of the building; the other turns inward and stops before the centre. You have seen that thought before, drawn as a marginal form in the Törweg book. Here it is not decoration. It is holding the building up.

#### Optional vendor — quick voice card

**Voice:** Direct, friendly, easily embarrassed by correction.

Adaptable lines:

- “For the strangers from Törweg? Take one. You stopped Vane stripping the Maw, didn't you?”
- “That was what was announced. I did not mean to put words in your mouths.”
- “The notice named Vane. It did not name whoever named him.”
- “If the council has it wrong, you are walking towards the right people to correct it.”

#### Academy reveal

> The Skalds' Academy stands above the civic roofs, broad and severe. One wing refuses the line of the surrounding streets; Valweg appears to have grown around it and learnt to call the inconvenience tradition.

---

### Scene 3 — The Skalds' Academy

#### Arrival read-aloud

> Inside, the Academy is quieter than a temple and less peaceful. Voices carry from unseen chambers: a lineage recited without hesitation, two people disputing the exact order of a promise, a blade striking a practice post somewhere below. Names cover the walls. Some are carved deeply. Some have been cut through and then carefully restored. When Ragnfridd gives his name, nobody welcomes him home. They make room for his account.

#### Senior Academy Skald — full performance card

**Voice:** Precise, patient and grave. Separates observation, testimony and inference in ordinary speech. Never sneers at Ragnfridd and never sounds like Mathr's functionary.

**Physical habit:** Before answering, touches one finger to the table as if marking where the sentence will enter the record.

**Wants:** To preserve an account that will survive hostile scrutiny. Also wants Ragnfridd to understand that attaching his name to an inference is a serious act, not a forbidden one.

**Avoids:** Claiming Mathr is innocent; offering institutional protection the Academy may not be able to provide.

Opening lines:

- “You have returned with events following you. Sit. Tell me first what you saw, then what you were told, then what you believe joins the two.”
- “The Truthspeaker left this under witness-form. The form names you. Complete it, and the words are yours.”
- “He lodged it two days ago. He has not crossed this threshold since.”

During Ragnfridd's choice:

- “I am not asking you to soften the truth. I am asking which part of it you can place beneath your own name.”
- “We witnessed Vane's movement through the accounts of others. We have signs of Mathr's authority. We do not yet possess Mathr's command.”
- “An accusation may be true and still be badly preserved.”
- “If you invoke Contradiction, your account will stand beside ours. It will not be hidden, and neither will you.”
- “Silence protects a witness for a little while. It protects the first account for much longer.”
- “There is no clean choice here. There is only the cost you mean to carry.”

If accused of protecting Mathr:

- “If I wished to protect Mathr, I would refuse the account. I am trying to make it difficult for him to kill with a question.”
- “A record that cannot survive doubt is a gift to the person it accuses.”

#### Delivery of the Truthspeaker's message

Do not paraphrase it. Present the handout specified in Section 4E. After the players read it, add only:

> The final line is pressed more deeply into the page than the rest. Either the pen was failing, or the writer's hand had begun to shake.

#### Maret — full performance card

**Voice:** Quietly eager, candid about uncertainty, protective of copies rather than ownership. Her curiosity is sincere and occasionally outruns her social caution.

**Physical habit:** Uses scraps to trace shapes while thinking; turns the paper so the other person can see it.

**Wants:** To compare Xyrrath's records with an uncatalogued fragment beneath the civic archive and ensure neither remains a single vulnerable copy.

**Avoids:** Asking for the phial, claiming expertise she lacks or pretending the Academy is secure from Mathr.

Opening lines:

- “That form above the door—you were not looking at the words. You were looking at the space they leave.”
- “I have seen a related construction below the civic archive. Related, not identical. I would rather be honest before I become interesting.”
- “Let me copy your notes. Not keep them. Copy them. Knowledge with one custodian is only a future absence.”

If Xyrrath distrusts the Academy:

- “Good. Trust is a poor preservation method.”
- “You may watch every stroke of my pen.”
- “If you give me only selected pages, tell me where the gaps are. A known gap is safer than a false whole.”
- “Refuse if you must. I will still give you this: the fragment marks twelve positions. It does not say twelve objects.”

If asked who else can reach the copy:

- “Anyone with the correct authority, enough patience or the wrong friend. I will not lie to make the offer easier.”

#### Scene transition

> By the time the formalities are complete, the low bell is near. Outside, rainwater runs from the eaves in silver cords. Beneath the direction post, a fresh cut in the wood has not yet darkened.

---

### Scene 4 — The Oath-keeper Sign

#### Discovery read-aloud

> The carving is small enough to miss and fresh enough to smell of sap. Three cuts form a broken path beneath the ordinary street marks. It points away from the old speaking court, down towards the waterfront. The low bell has not yet sounded, but there is little generosity left in the hour.

#### Thorlakk-only prompt

> You know this mark before you remember learning it. It was cut inside your mother's old chest, drawn beside family prayers and worked into a clasp she told you never to sell. The meaning rises with the memory: **One of us passed here under pursuit. Follow only if you are prepared to be known.**

Do not say that Thorlakk feels compelled. Ask what he tells the others and what he does.

If the party follow, use:

> The marks do not lead by the quickest streets. They choose covered passages, service stairs and lanes where a person might break a line of sight. Whoever made them was not guiding a visitor. They were trying to stay alive.

If the party do not follow, do not punish the choice with hidden content. Record the messenger's failure branch and let later evidence show what the choice cost.

---

### Scene 5 — The Rope Yard

#### Approach read-aloud

> The lane opens on a long yard striped with drying frames. Wet rope hangs between them, thick as a wrist. A storage shed leans against the far wall. Its door jumps once under a blow from the other side, then holds. Five figures in dockside coats move through the yard with none of the noise or confusion of dockside thieves. One watches the raised walkway. Two are working at the shed. A third has placed himself where the obvious entrance leaves you exposed. He is already looking towards you.

#### Korvann-only prompt before initiative

> The trail into the yard is meant to be read: a dropped knife, blood at the obvious entrance, a clear boot-print turning towards movement behind the frames. You have followed a trail like this before. Its purpose is not concealment. It is to decide where the rescuer will look while the true attack approaches elsewhere. The raised walkway and the timber stacks are the danger.

This information is automatic. Give Korvann a moment to warn the party or act before initiative is rolled.

#### Messenger lines during combat

- “If you are with them, come through the door and earn it!”
- “There are two on the roofward side!”
- “The packet does not leave this yard!”
- “Thorlakk! If that name is yours, answer me!”

#### Operative voice cue

**Voice:** Clipped, professional and impersonal. They use short commands, not threats or ideological slogans.

- “Finish the charge.”
- “Upper route. Now.”
- “Leave the bodies. Take the coat.”
- “Witnesses in the yard. Withdraw by pairs.”
- “You were not named. Walk away.”

If captured:

- “I was given the yard, the man and the packet. No name came with them.”
- “Council stores issue to half the city. You have proved I own boots.”
- “Kill me, release me or give me to the watch. I cannot manufacture the answer you want.”

#### Round escalation prose

End of round 1:

> Above the shed, an operative swings a small clay flask from beneath his coat. Even before it breaks, the smell of lamp oil reaches the yard.

End of round 2:

> Wood tears from the shed door with a report like a snapped bone. Through the widening gap you see the messenger brace himself for the next blow.

If the operatives begin withdrawing:

> Their retreat is not a rout. One moves; another covers. The yard empties in measured pieces.

#### Aftermath read-aloud

> When the last weapon falls quiet, the yard fills again with ordinary sounds: rain ticking on the frames, rope shifting in the wind and someone inside the shed trying not to let you hear how hard they are breathing. Then the low bell sounds across Valweg.

---

### Scene 6 — Dugweb's Charge

#### Messenger — full performance card

**Voice:** Controlled urgency from a person trained to carry authority without displaying it. Gives precise answers, then checks how much he has exposed.

**Physical habit:** Presses two fingers to his inner coat to confirm the packet remains there.

**Wants:** To place Dugweb's charge in Thorlakk's hands and survive without turning the party into a public royal delegation.

**Avoids:** Naming his contacts, claiming that Dugweb has already judged Mathr or explaining the complete Oath-keeper lineage.

Opening lines:

- “Your mother's full name was [use canonical name if established]. If I have the wrong man, say so and I will die embarrassed.”
- “I was told to find an Oath-keeper. I found an ambush and hoped the Oath-keeper might find me.”
- “Dugweb sends a question, not a verdict.”

Core briefing lines:

- “The reports from Lösweg have become more consistent every year and less useful with every agreement.”
- “Different witnesses now remember the same phrases. None remembers learning them.”
- “Mathr has arranged the annual welcome for sixty years. This year, people who have always spoken will not be there.”
- “Dugweb arrives in three weeks.”
- “Learn what Mathr intends. Do not accuse him on Dugweb's authority merely because suspicion has found a royal seal.”
- “He may be disloyal. He may be compromised. He may believe he is preventing something worse. Your task is to know before others decide what you saw.”

On Thorlakk's lineage:

- “You and Dugweb carry surviving branches of an older obligation.”
- “There are words Mathr can place in another man's mouth. There are words he can make a council remember differently. Some things must still be answered by one who carries the line.”
- “That is all I was authorised to explain. It is also all I know without pretending.”

If the party ask who attacked him:

- “Men who expected the watch to arrive after they had gone.”
- “They knew my route, not my name. That troubles me more.”

#### Delivery instruction

Give the written charge as a player handout. Then ask the party where the messenger will go. Record the answer immediately in `dugweb_messenger_state` and record separately who knows he survived.

---

### Scene 7 — The Meeting That Does Not Happen

#### Arrival read-aloud

> The old speaking court is open to the rain on three sides, its roof held above a circle of worn stone benches. Nobody waits within it. A small fire has been laid beneath the shelter but never lit. Two cups stand under an overturned bowl. One place on the nearest bench is cleaner than the stone around it. The Truthspeaker prepared to meet you. The Truthspeaker is not here.

After the players begin investigating, reveal details in response to where they look. Do not front-load all clues.

#### Strong clue prose

Bench and floor:

> A dark strand is pinched beneath the bench: part of a formal witness-cord. The stone beside it has been wiped. In one narrow crack, where cloth could not reach, something rust-brown remains.

Cups:

> One cup smells faintly bitter beneath the rainwater. Not poison: a calming draught, strong enough to slow a frightened or struggling person.

Lower door:

> The side door fits the old stone so closely that it disappears when shut. Its lower edge has recently scraped through settled grit. The passage beyond descends towards the older foundations.

#### Nearby witnesses — voice cues and lines

The witnesses are not knowingly lying. Each is calm, helpful and slightly relieved when an official explanation is offered.

Market porter:

- “He left alone. I remember the witness-cord against his coat.”
- “Which direction? Towards the civic road, I think. I was lifting by then.”

Court cleaner:

- “Two Academy servants helped him. He had taken ill.”
- “Their faces? Academy faces. You know the sort.”

Clerk:

- “There was a council carriage. Or perhaps I heard one. The court carries sound strangely.”
- “The departure entry says this morning. If the book says it, someone saw him.”

#### Civic officer — quick voice card

**Voice:** Sympathetic, procedural, always turning urgency into an orderly next step.

- “You were right to raise this. We will preserve the court exactly as found.”
- “The lower passage is unsafe until we have a surveyor.”
- “Give me the names of everyone who knew of the meeting.”
- “No, I cannot explain the gate record. That is why it will be examined.”
- “Please do not mistake procedure for indifference. Procedure is how concern becomes useful.”

If the party push past:

- “I will not threaten guests for seeking a missing man. I will ask whether damaging his last known scene helps him.”

#### Transition

> Before the disagreement can settle, measured footsteps enter the court. A council officer in formal dress stops at its edge, looks once at the unlit fire, and presents a sealed invitation in Mathr's name.

---

### Scene 8 — The Summons and Preparation

#### Summons delivery

The formal officer should read only the salutation and request, then hand over the written summons from Section 4E. Use:

> “The Council of Valweg requests the presence of those who acted in defence of Lösweg. The sitting begins at the evening bell. Your attendance is honoured, not compelled.”

If challenged about the wording:

- “I carried the document. I did not compose the account.”
- “The office of the Truthspeaker supplied the preliminary statement. That is what the seal affirms.”
- “If it is wrong, the council is inviting precisely those able to correct it.”

#### Preparation framing

> You have enough time to choose what Valweg will see, not enough time to make every choice safe. The summons is public. The Truthspeaker's message is private. The messenger may still be hunted. Mathr has asked for your account in a room where his version already has a seat.

Then stop speaking. Put the explicit preparation questions from Scene 8 in front of the players and give them real discussion time.

---

### Scene 9 — The Council of Valweg

#### Entrance read-aloud

> The council chamber is warm, crowded and brighter than the rain-dark streets outside. This is no hidden tribunal. Household representatives stand beside civic officers; Academy witnesses sit within sight of the recorders; every word will leave with someone. Two places remain empty. One bears Vane's captain's token. The other is marked by a dark witness-cord. Mathr sits among the councillors rather than above them. When you enter, he stands.

#### Council speaker — quick voice card

**Voice:** Formal, economical and convinced that a stable record is a public good.

- “The council recognises those whose intervention prevented further loss at the Maw.”
- “Captain Aldric Vane supervised the movement. His authority to do so is now disputed.”
- “The office of the Truthspeaker supplied a preliminary account before departing on further enquiry.”
- “The council asks for correction of fact before it considers the matter of responsibility.”

#### Mathr — full performance card

**Voice:** Courteous, attentive and specific. He speaks softly enough that the room must listen. He never mocks weak evidence and never denies a fact he can safely absorb.

**Physical habit:** Turns towards whoever is speaking and lets the recorder finish before responding. When he corrects someone, he corrects the record rather than the person.

**Wants publicly:** Recover the objects, find Vane and the Truthspeaker, thank the party and establish a credible account.

**Wants privately:** Make the party improve his frame with accurate detail; learn what private evidence they possess; place any subsequent investigation within routes he can observe.

**Avoids:** Direct lies that can be disproved, overt threats, premature interest in Thorlakk's lineage and any complete claim about why the anchors matter.

Opening gratitude:

- “You acted in Lösweg when Lösweg's own servants failed to act. Whatever we dispute tonight, that remains worthy of thanks.”
- “I will not ask strangers to carry the embarrassment of our officers.”
- “Correct us freely. A grateful account is still a poor account if it is wrong.”

When the party correct details:

- “Record the correction.”
- “Then we are indebted for precision as well as courage.”
- “That distinction matters. Thank you.”
- “So: the object was already loaded, but its destination was not disclosed to you. Have I understood?”

When accused of ordering Vane:

- “That is a grave claim. I will not insult it by pretending outrage is an answer.”
- “Which order bearing my hand have you seen?”
- “Who heard me give the command?”
- “Did Vane name me, or did he use authority that ought to have served me?”
- “You may be right. But if I enter certainty where you have brought suspicion, I make your account easier to destroy.”
- “Tell the council what you know. Allow the council to distinguish it from what all of us fear may follow.”

When shown the Truthspeaker's private message:

- “Then he believed Vane acted under my authority. That is not the same as hearing my order, but it is not nothing. Enter the wording exactly.”
- “Why did he ask you to conceal this meeting from the council?”
- “I advised him to rest. He rarely mistook advice for instruction.”

When told the Truthspeaker disappeared:

- “He left Valweg under his own authority to continue his enquiries into Vane's movements. I advised him to rest. He did not take my advice.”
- “If he failed an arranged meeting, that changes the matter.”
- “Speaker, issue a search under the council's seal. Ask the Academy to name one observer of its own.”

When challenged with rope-yard evidence:

- “Standard issue proves access to our stores. In this city that narrows the field to an uncomfortable number.”
- “Were any taken alive?”
- “You have evidence of organisation. I agree. Do not weaken it by naming the organiser before we know.”

When Dugweb is invoked:

- “Dugweb is honoured here because he has never needed borrowed certainty.”
- “If you carry his words, speak them. If you carry concern for him, do not dress it in his authority.”
- “His welcome will proceed according to custom.”

When asked about the altered ceremony:

- “Custom is not stillness. Officers age, witnesses travel and forms are amended.”
- “Name the omitted response, and the recorders will find when it last carried force.”

#### Character-specific council prompts

Deliver these privately at natural pauses rather than as a simultaneous list.

**Ragnfridd:**

> You hear phrases from the Academy's restrained formulation in the council account. The wording has travelled faster than you did.

If he invoked Contradiction, Mathr may say:

> “Then Lösweg is fortunate to have two accounts where one would have been easier.”

**Xyrrath:**

> When the objects are named, the whispers align with unusual clarity: **Not carried to the place. Carried from their places.** For an instant the absences seem more definite than the objects themselves.

**Rowan:**

> Beneath Mathr's place, the oldest foundation makes the unfinished inward turn. His seat was positioned over something older than his office.

**Korvann:**

> Vane is visible in every part of this account: his route, his authority, his flight. The pattern is familiar. Vane may be guilty, but he is also the trail Mathr wants followed.

**Thorlakk:**

> When the annual welcome is named, the formal response is abbreviated. A recognised Oath-keeper should answer for those who cannot safely contradict the speaker. That answer has been removed.

#### Mathr's offer

- “Help us find Vane. Use our records, question our officers and travel under the council's protection.”
- “Accept with conditions if you must. Sensible people rarely accept authority without them.”
- “Refuse, and I will not call refusal guilt. But the road will remain, and Vane will remain upon it.”
- “You believe I have shaped the search. Very well. Walk it with your eyes open and tell me where the shape becomes a cage.”

If the party refuse to attend, preserve Mathr's voice through a short private message:

> “I will not compel testimony from those who believe the record compromised. I ask only that you meet me before absence becomes the only correction entered beside your names.”

#### Transition to the closing image

Once the players have answered—or deliberately declined to answer—Mathr turns from them to the room. Do not continue cross-examination after this point unless a player interrupts him.

---

### Scene 10 — Valweg's Rightful Conclusion

#### Mathr's closing statement

> “Lösweg has been fortunate in its strangers. They found a theft we had not yet seen. They preserved what could be preserved. They brought us questions when one of our own gave us only answers.”
>
> He glances towards the Truthspeaker's empty place.
>
> “We shall find Aldric Vane. We shall find our Truthspeaker. And, with the help of those gathered here, we shall return what belongs to Lösweg.”

Allow any immediate player response. Then close with:

> The room accepts this. Not magically. Not unwillingly. Mathr has promised to do exactly what you want: find the missing, recover the stolen and correct the record. Around you, councillors rise as an attendant closes the great doors against the rain.
>
> Valweg had not denied your account. It had listened carefully, corrected the details, thanked you for your courage—and made Mathr its rightful conclusion.

#### Required end-of-session tracker prompt

Before the session artefact is marked complete, the tracker must prompt the DM to record:

- Ragnfridd's account state;
- Xyrrath's decision about Maret's copy;
- the messenger's state and who knows he survived;
- whether the private Truthspeaker message was revealed;
- whether Mathr was directly accused;
- whether Dugweb's authority was invoked;
- whether the phial was exposed;
- Mathr's offer state;
- which rope-yard operatives escaped or were captured;
- which speaking-court clues the party found;
- the party's stated next priority.

---

### Cross-scene NPC voice summary for the session page

The Session 1 overview must contain this quick-reference table or its repository-native equivalent.

| NPC or role | Sound | Wants in the scene | Never default to |
| --- | --- | --- | --- |
| Lodging host | Warm, practical, locally proud | Complete the welcome | Sinister hints or knowing smirks |
| Senior Academy Skald | Exact, patient, grave | Preserve a defensible record | Obedience to Mathr or moral cowardice |
| Maret | Quietly eager, candid | Make resilient copies and compare fragments | Demanding possession or promising perfect secrecy |
| Dugweb's messenger | Controlled urgency | Deliver a question without creating a public delegation | Declaring Mathr guilty or explaining the whole lineage |
| Valweg operatives | Clipped, professional | Complete the limited mission and withdraw | Fanatical speeches or Mathr's name |
| Civic officer | Sympathetic, procedural | Bring events into managed process | Open threats unless the party turns violent |
| Council speaker | Formal, economical | Establish agreed facts before responsibility | Obvious partisanship |
| Mathr | Courteous, attentive, specific | Absorb corrections into his frame | Anger, gloating, flat denial or a villain's monologue |

### Agent acceptance additions for prose and dialogue

The coding agent's completion report must confirm that:

- every one of the ten scenes contains at least one table-facing passage or an explicit note that the scene continues directly without new narration;
- all five player characters receive their private prompts at the correct scene and those prompts are DM-only;
- Mathr, Maret, the senior Skald and Dugweb's messenger have linked NPC performance cards;
- generic role dialogue remains in the relevant scene even if no standalone NPC entity is created;
- no boxed text states what a player character thinks, feels, says or chooses;
- quoted handout text appears only in the corresponding player-safe handout and in DM reference material, never mixed with spoiler metadata;
- dialogue lines are treated as adaptable prompts, not mandatory branches;
- the final tracker view keeps read-aloud text, NPC response lines and state-recording prompts visible without requiring the DM to open source files outside the tracker.

---

## 10. Validation and acceptance criteria

The implementation is complete only when all of the following are true.

### Schema and build

- Every created or modified file passes the repository's canonical schema validator.
- Required body sections exist for every proposal type.
- The tracker state/build completes successfully.
- No dangling relationship IDs, duplicate IDs or case-only ID collisions remain.
- No proposal refers to a file path instead of an entity ID where the schema expects an ID.
- Generated timestamps/build metadata are produced by the repository tooling where possible rather than invented manually.

### Content

- All ten logical scene units are represented and ordered.
- Total target duration is six hours including a 15-minute break.
- Every player character has at least one meaningful, non-cosmetic beat.
- Ragnfridd and Xyrrath have explicit choices with consequences.
- Korvann's recognition is automatic and precedes the combat commitment.
- Rowan's clue is architectural rather than magical.
- Thorlakk's family history remains partial.
- The messenger encounter has at least three non-binary outcomes.
- The Truthspeaker's disappearance remains investigable even if the party skip or lose the combat.
- Mathr's council account contains genuine facts and a false conclusion; he is not written as obviously evasive or openly hostile.
- The artefacts were sent south and are not being reassembled in Valweg.
- Replacements conceal absence rather than maintaining anchor function.
- Dugweb's arrival is a threshold and a three-week clock.
- Qathar and the full cosmological explanation remain DM-only.

### Playability

- Every unavoidable clue has a no-roll delivery route.
- Optional checks add specificity, leverage or speed rather than gating the next scene.
- Failure states point to continuing play.
- The council scene has prompts for likely direct accusations and evidence questions.
- The session record includes compression advice.
- All player-facing handouts are free of DM-only metadata and future spoilers.

### Regression

- Existing promoted entities are not duplicated.
- Existing Chapter 3 end state remains intact.
- No unrelated user changes are reformatted or overwritten.
- The build diff contains only files needed for Chapter 4 Session 1 plus any tool-generated index/state changes.

---

## 11. Recommended implementation sequence

1. Discover schemas, validators and existing entity IDs.
2. Produce a proposed ID/file manifest before writing content.
3. Create or update the Chapter 4 and Session 1 structural records.
4. Create scenes in play order.
5. Link existing NPC, place, faction, object and character records.
6. Create only the genuinely missing supporting proposals.
7. Create player handouts and DM quick-reference material.
8. Add choice states, clue dependencies and the Dugweb clock.
9. Add/adapt the rope-yard encounter after locating current party and adversary rules.
10. Run formatters and schema validation.
11. Build the tracker and inspect generated relationship/state output.
12. Review the final diff for canon, visibility and duplicate entities.

---

## 12. Required coding-agent hand-off report

When finished, report:

1. Files created.
2. Files updated.
3. Existing entities reused.
4. New provisional entities introduced and why they were necessary.
5. Validation/build commands run and their results.
6. Any unresolved schema, canon or balancing questions.
7. Any elements deliberately left as placeholders, especially combat statistics or artwork.
8. A concise ready-to-play checklist showing that the session, scenes, handouts, encounter and consequence states are all reachable from the tracker.

Do not claim the session is ready to play if validation fails, player handouts expose DM-only information, the combat remains unbalanced without a visible placeholder, or any required scene is unreachable from the main session record.
