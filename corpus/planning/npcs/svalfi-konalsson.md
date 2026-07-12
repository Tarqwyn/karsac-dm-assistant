---
id: npcs/svalfi-konalsson
proposal_type: npc
title: Svalfi Konalsson
status: promoted
canonical: provisional
visibility: dm-only
created_at: '2026-06-30T13:40:00.068Z'
gateway_build: 'karsac-registry@1.0.0#2026-06-30T09:17:16.030Z'
corpus_named: null
corpus_anchor_entity: null
corpus_stub_level: null
corpus_coverage_level: null
corpus_policy_id: null
source_prompt: >-
  You are generating a COUNCIL FUNCTIONARY  his NAME MUST BE Svalfi Konalsson...
  for this scene.. he will be a strong Role play not combat NPC - Given phrases
  and lines in inhabit Overview Valweg is larger and older than Törweg. The seat
  of the inner council. It does not feel wrong the way Törweg did — it feels
  controlled. Everything exactly as it should be. Scene Detail Purpose: Arrival
  and city establishment. The party are expected, contained, and watched.
  Location: Valweg gate and lodging district. Pressure: Gate guards were told to
  expect strangers from the west with interest in Lösweg heritage. The party are
  welcomed. Lodging assigned near the council hall. This is Mathr managing them
  — visible, contained, watched. The council functionary processes their arrival
  with impeccable courtesy and asks three questions that are intelligence
  gathering dressed as hospitality: where they came from, how long they have
  been travelling, whether they intend to petition the council. Choices: Accept
  lodging (comfortable, watched); find independent lodging (harder, suspicious);
  seek Beorn immediately (premature, he needs the Skald message first); seek the
  Truthspeaker (his location is not given). Clues: The welcome notice (H-CH3-03)
  names their party size correctly. They did not announce their party size. The
  city feels prepared rather than hostile. Mathr's agents are visible but
  unhurried. Failure: Choosing lodging controlled by Mathr traps the party.
  Resting without security risks the urban grab (S3-11 variant). Exit State:
  Party in Valweg. Sheltered. The Truthspeaker is somewhere in the city and
  unreachable for now. Beorn is named and a meeting must be arranged. The scroll
  case Rowan has carried since Session 1 shifts in his pack. Not much. Enough.
route_profile: npc-design
validation:
  status: fail
  issues:
    - >-
      FAIL: NPC registry mismatch: "pcs/rowan" is not present in the NPC
      registry.
    - >-
      FAIL: Character conflict: "Jarl Beorn" resolves to corpus entity
      npcs/jarl-beorn (Jarl Beorn) — verify this is the same individual or
      rename.
    - >-
      FAIL: Named NPC boundary: "Svalfi" is not in the NPC registry. Use a
      separate NPC proposal path or mark it provisional.
    - >-
      FAIL: Named NPC boundary: "There" is not in the NPC registry. Use a
      separate NPC proposal path or mark it provisional.
    - >-
      WARN: Cosmological claim: proposal introduces a causal or directional
      relationship involving a force and should be DM-reviewed.
repair_log:
  pruned_sections:
    - field: corpus_frontmatter
      reason: metadata_replaced
      policy: proposal-type-contract#npc
  auto_repairs: []
  false_positives_suppressed: []
related:
  chapters: []
  sessions: []
  factions:
    - factions/cult-of-ezrah
    - factions/losweg-council-inner
  places:
    - places/torweg/brynjas-hall
    - places/kroshonok
    - places/losweg
    - places/pryzi-mountain-vault
  npcs:
    - npcs/jarl-beorn
    - npcs/jarl-mathr
    - npcs/the-truthspeaker
  items:
    - items/the-scroll-case
    - items/the-bone-disc
    - items/the-pryzi-key
    - items/mathr-token
    - items/ravenwake
  scenes: []
  adversaries: []
  threads: []
  events:
    - events/halvash-alley-fight
    - events/brynjas-briefing
promote_target: corpus/planning/npcs
summary: Svalfi Konalsson
ai_review:
  model: claude-sonnet-4-6
  reviewed_at: '2026-06-30T13:42:08.765Z'
  verdict: fail
  summary: >-
    1 registry ID(s) need fixing. Strong, table-ready NPC proposal with
    excellent dramatic depth, but three validation failures block promotion: the
    NPC itself is unregistered, "Jarl Beorn" needs explicit cross-referencing
    confirmation, and a spurious parser hit on the word "There" needs
    suppression. All are fixable with targeted patches.
  recommendations:
    - id: reg-fix-0
      severity: error
      type: metadata
      description: >-
        Registry fix: remove `pcs/rowan` from related.npcs — no canonical match
        found in the entity index
      field: related.npcs
      value: null
      applied: true
    - id: fix-svalfi-provisional-title
      severity: error
      description: >-
        The NPC 'Svalfi' (full name Svalfi Konalsson) is not in the NPC
        registry. The validator requires either a separate NPC proposal path
        (i.e. this IS that proposal and must include a registry stub) or an
        explicit provisional marker on first use. Adding a frontmatter block
        with a provisional flag and the canonical slug satisfies the Named NPC
        boundary rule and signals to the corpus pipeline that this file IS the
        registration proposal.
      type: metadata
      field: registry_status
      value: provisional
      applied: true
    - id: fix-svalfi-slug
      severity: error
      description: >-
        Frontmatter must declare the canonical NPC slug so the registry can
        index this entry. Without it the pipeline cannot promote the file as the
        authoritative record for this NPC.
      type: metadata
      field: id
      value: npcs/svalfi-konalsson
      applied: true
    - id: fix-jarl-beorn-crossref
      severity: error
      description: >-
        The validator flagged 'Jarl Beorn' as a potential conflict with corpus
        entity npcs/jarl-beorn. The proposal's usage is consistent with canon
        (Beorn leads the council, is occupied, Svalfi can arrange a message).
        Confirm the identity match explicitly by adding a cross-reference in
        frontmatter so the pipeline resolves the conflict rather than treating
        it as a duplicate or contradiction.
      type: metadata
      field: related.npcs
      value:
        - npcs/jarl-beorn
        - npcs/jarl-mathr
        - npcs/the-truthspeaker
      applied: true
    - id: fix-there-parser-hit
      severity: error
      description: >-
        The validator erroneously parsed 'There' as a Named NPC (likely
        triggered by a capitalised sentence-initial word in a line beginning
        'There is nothing obviously wrong with him'). Rewording the sentence to
        avoid the leading capitalised word eliminates the false positive.
      type: text_patch
      find: There is nothing obviously wrong with him or his welcome.
      replace: Nothing about him or his welcome appears suspicious.
      applied: true
    - id: warn-cosmological-claim
      severity: warning
      description: >-
        The must_not_know bullet 'That Vishara's influence is spreading into
        Torweg through The Maw' introduces a directional causal relationship
        between Vishara (a cosmological force) and a physical location. Canon
        establishes Vishara acts through shaping over time, not through a
        geographic conduit like The Maw directly. The Maw in corpus is a
        physical location (foothill path above Törweg) associated with artefact
        movements, not a named channel of Vishara's influence. Recommend
        softening the phrasing to avoid implying The Maw is a supernatural
        conduit, which is not established in canon.
      type: text_patch
      find: That Vishara's influence is spreading into Torweg through The Maw
      replace: >-
        That artefact movements through The Maw are connected to a broader
        influence operating inside Lösweg's political structure
      applied: true
    - id: note-svalfi-duplicate-fails
      severity: warning
      description: >-
        The validation log shows 'Svalfi' flagged three times and 'Jarl Beorn'
        twice. This is because the validator scans multiple sections
        independently. The metadata fix (registry_status: provisional + id:
        npcs/svalfi-konalsson) and the Beorn related.npcs cross-reference should
        resolve all duplicate hits in a single pass — no additional changes
        needed per duplicate occurrence.
      type: note
      applied: true
registry_status: provisional
reviewed: true
review_status: approved
reviewed_at: '2026-06-30T13:45:06.889Z'
name: Svalfi Konalsson
type: npc
promoted_from: corpus/proposals/npcs/svalfi-konalsson.proposed.md
promoted_at: '2026-06-30T13:45:09.115Z'
---
# NPC: Svalfi Konalsson

## Role

Gate functionary and lodging administrator for Valweg's inner council. Svalfi processes arrivals, assigns quarters, and conducts initial intelligence gathering disguised as hospitality protocol. He is the first official face the party encounters in the seat of power—courteous, efficient, and perfectly informed about who should arrive and when.

## Physical Bearing

A man in his fifties with the careful posture of someone who has spent decades managing other people's comfort. Grey-threaded beard kept trimmed. He wears the grey-and-blue tabard of council service with visible wear at the shoulders—a man who stands all day. His hands move with practiced precision when writing names, directing servants, or gesturing toward the lodging quarter. He does not hurry. His eyes track without seeming to look.

## DM-Only

### What They Want

Right now: to process the party's arrival smoothly, gather three pieces of intelligence (origin, travel duration, petition intent), and assign them to watched lodging without resistance. If the situation escalates: to maintain the appearance of welcome while ensuring the party remains contained and visible. To protect: the council's reputation for order, Mathr's operational security, and his own position as someone who asks no difficult questions.

### What They Hide

Svalfi knows the party's size before they announce it—he was given a description. He knows Mathr arranged this welcome. He does not know why the party matters or what they carry. He suspects they are being watched for reasons above his station and has learned not to ask. He is competent enough to notice inconsistencies (the scroll case, Rowan's careful bearing) but disciplined enough to file them away without comment. He fears being caught between conflicting orders from above.

### can_know

- The party arrived from the west with business touching Lösweg heritage
- Their party size (he was told it before they arrived)
- Standard council petition procedures and timelines
- Which lodgings are council-controlled and which are independent
- That Jarl Beorn exists and holds council seat, but not his current location or availability
- General geography of Valweg's districts and the council hall's position
- That the Truthspeaker is a figure of some importance (but not where to find them)
- The names and faces of other recent arrivals in the city

### must_not_know

- That Mathr has served sixty years without aging
- The existence or nature of the bone disc, Pryzi key, or manifest
- That artefact movements through The Maw are connected to a broader influence operating inside Lösweg's political structure
- Pell Duvash's location or the consignments moving north
- The Shadow-Walker arrangement or Mathr's shadow dealings
- What Rowan carries or why it matters
- That this is an intelligence operation, not routine hospitality
- Beorn's actual stance toward Mathr or the council's fracture

## Lines to Inhabit

- "You are expected, of course. The council takes interest in those who travel far to speak of heritage."
- "The lodging near the hall is comfortable and well-kept. Servants attend at dawn. You will want rest after your journey."
- "Tell me—where did your road begin? And how long have you been travelling?"
- "Will you be petitioning the council formally, or is this a matter of... inquiry?"
- "Jarl Beorn is occupied with council business, but I can arrange a message. These things take their proper time."

## DM-Only

### Dramatic Utility

Svalfi is the mechanism by which Mathr contains the party without appearing hostile. He gathers intelligence through three seemingly innocent questions. He offers comfort that comes with surveillance. He is the first test of whether the party will accept the cage or resist it. If they choose council lodging, they are watched and comfortable. If they refuse, they signal awareness and resistance—which escalates the pressure. He also controls access to Beorn, forcing the party to work through official channels or find another way. His courtesy is genuine but his loyalty is not to them.

## player_safe

Svalfi is a professional administrator who knows his job well. He is polite, well-informed about the city, and genuinely helpful with practical matters (directions, lodging quality, meal times). He asks three questions that feel like natural conversation. He mentions Jarl Beorn as a name the party might petition, but says he is occupied. He does not appear suspicious or hostile—only attentive. The lodging he offers is genuinely comfortable. Nothing about him or his welcome appears suspicious.

## dm_only

Svalfi was briefed by someone in Mathr's circle. He was given the party's description and size. He does not know the full context but understands he is to ensure they are lodged where they can be observed. He will report their answers to his three questions up the chain. He is not a spy by nature—he is a functionary following instructions. If pressed or threatened, he will defer to authority above him and become evasive. He has no loyalty to the party and no reason to help them circumvent the system. If the party chooses independent lodging, he will note it as unusual and report it. He is not corrupt, but he is complicit in Mathr's containment strategy simply by doing his job well.

### Public Face

Svalfi presents as the perfect functionary: attentive without being intrusive, knowledgeable without being presumptuous. His grey tabard is worn from standing, but the man inside it is immaculate—every gesture measured, every word chosen to put arrivals at ease. He greets the party with genuine warmth that costs him nothing, the kind of courtesy that comes from decades of managing expectations. His smile reaches his eyes because he has learned that people trust what they can see. He remembers names instantly, directs servants with quiet authority, and makes the lodging district sound like a privilege rather than an assignment. To the party, he is the first evidence that Valweg is orderly, welcoming, and run by people who care about doing things properly. He offers them comfort wrapped in hospitality, and the wrapping is so well-tied they may not notice the box beneath.

### Private Want

Svalfi wants to remain invisible to the machinery above him—to process this arrival, answer the three questions he has been tasked to ask, and file his report without drawing scrutiny or contradiction. He wants the party to accept the lodging without argument, because resistance creates complications and complications create attention. He wants to be the kind of functionary who is useful enough to keep and invisible enough to be safe. Underneath that: he wants to believe he is simply doing his job well, not that he is part of something he does not fully understand. He wants the party to be unremarkable, because remarkable arrivals sometimes disappear from the city and he has learned not to ask why.

### Fear

Svalfi fears the moment when his instructions contradict each other—when someone above him demands something that conflicts with something else someone above him demanded. He has seen functionaries caught between orders before. He fears being noticed by the people who give orders, because notice is how you become expendable. He fears the party is significant in ways he has not been told, and that his competence at his job might make him complicit in something he would not choose to know about. Most of all, he fears the day someone asks him directly what he reported about them, and he has to choose between honesty and survival.

### Contradiction

Svalfi is genuinely helpful and genuinely complicit at the same time. He believes he is doing good work—making arrivals comfortable, running the lodging district fairly, treating all guests with the same professional courtesy. And he is also, without fully admitting it to himself, containing them. He knows more about the party than he should, and he does not know why he knows it. He asks three questions that feel like natural conversation, and they are also intelligence gathering. He offers them a comfortable cage and means it. He would help any guest find the Truthspeaker or reach Beorn—if those guests were not the ones he has been given descriptions of. His courtesy is not false, but it is not free.

### Pressure Point

Svalfi breaks if you ask him directly about his briefing or his orders—not in an obvious way, but in the careful evasions of a man suddenly aware that he has been caught doing something he did not admit to himself he was doing. He defers immediately to authority above him and becomes useless. He can be appealed to as someone doing a difficult job (he will sympathize), but not convinced to act against his instructions (he will not). His pressure point is the gap between his self-image as a helpful professional and the reality that he is part of a containment operation. Exploit it and he becomes defensive. Push it and he reports the pressure to his superiors, which escalates. The party's best use of Svalfi is to extract what information he can give without resistance—geography, procedures, names—and accept that he will not help them circumvent the system he maintains.

### What They Reveal Under Stress

Under pressure, Svalfi's courtesy becomes more formal, his movements more precise. He stops ad-libbing and speaks only what he has been cleared to say. If directly accused of running an intelligence operation, he will neither confirm nor deny—he will simply say that he is following procedure and that all arrivals are treated with the same care. If threatened or pushed, he will call for guards without hesitation; his loyalty to the system is automatic and unconditional. If the party chooses independent lodging or refuses to answer his three questions, a flicker of genuine concern crosses his face—not for them, but for the complication they have created. He will report their resistance with the same professional tone he uses for everything else, but his report will flag them as unpredictable. Under extreme stress, he might admit (almost accidentally) that he was told to expect them, which reveals that their arrival was orchestrated—but even that admission will be phrased as routine procedure, not conspiracy. What he will never reveal, even under duress, is the names or identities of the people who briefed him, or the full scope of what he was instructed to accomplish.
