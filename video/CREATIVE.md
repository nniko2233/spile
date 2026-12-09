# Promo film — brief, decisions and storyline (v3)

Status: **research and proposal**. Nothing here is decided until Kurt and Niko
agree it and it is copied into `PROJECT.md`. Sources: the WED Hackathon
Information Kit 2027 (PDF), the Challenge 4 text and the evaluation criteria
Kurt pasted, and the reference film (Apple, "Intention", 1:31).

---

## 1. Hard facts from the organisers

| What | Fact | Consequence for us |
|---|---|---|
| Deadline | **12 December 2026, 23:59 UTC** | Three days from 9 Dec. Plan below. |
| Deliverables | a 5-minute video, a team photo, a written submission (English) | The film is one of three pieces; the text carries the detail. |
| Team | **3 to 5 participants**, led by an engineering student or young engineer under 30 | Kurt, Niko and Danilo Di Berard. |
| Language | video may be in another language, but then with English subtitles | Music plus English on-screen type avoids subtitles altogether. |
| Copyright | original material where possible; music and stock must be copyright-free or licensed | Music is a real task: licensed track or our own. No Apple audio. |
| AI | allowed, also for visualisations, but must not mislead about potential or feasibility | Keep the "demo data" honesty of the app: 50 ha reference scenario, plans precomputed from a formulated optimisation. No overclaiming. |
| IP | we keep ownership; WFEO may reuse the video to promote the Hackathon | Whatever is in the film (Spile's photo, our faces) may be shown publicly. |

## 2. Audience

Judges of the WFEO, the world federation of national engineering bodies,
judging four challenges with **one scoring grid**. Engineers from every
discipline, international, reading English as a second language in many cases.
The frame is the UN SDGs (3, 7, 9, 11) and the **UN Decade of Sustainable
Transport 2026–2035**. Winners are announced in Rome on World Engineering Day,
4 March 2027. They will watch many videos; ours should be the calm one that is
easy to follow and impossible to forget.

## 3. Challenge 4, and why SPILE answers it

**Resilient Urban and Territorial Transport Systems** — "Build mobility systems
that keep moving through shocks and stresses." SDG 11.

Their words, and our answer:

| Challenge text | SPILE |
|---|---|
| "Transport networks are the circulatory system of cities and regions … their failure has cascading consequences." | One tree on a wire can stop a railway, cut a village off, start a fire. We map where that can happen. |
| "a single flooded underpass, an overloaded grid, or an extreme heat event can paralyze mobility" | Our risk types are exactly these: flash flood and debris flow onto the road, power service interruption, wildfire ignition from a line fault. |
| "institutional capacity and maintenance investment make the difference between a system that recovers quickly and one that does not" | SPILE *is* the maintenance-investment decision: it prices risk, compares plans against an acceptable risk level, and hands the job from risk manager to operator to procurement. |
| "Explore the resilience of a transport network you know" | Verbania, on Lake Maggiore: the lakeside roads, the railway, the lines along the slopes. Our territory. |
| "practical and affordable for areas with limited resources" · "predictive maintenance" · "rapid infrastructure assessment" | Free open data only (OSM, ESA WorldCover, Copernicus DEM, canopy height), no API key, any municipality. Act before the failure, not after. |
| "withstand, adapt to, and recover from chronic stresses and acute shocks" | Growing trees are the chronic stress; the storm, the fire and the flood are the acute shocks. |

**The framing risk.** The demo leads with power lines; the judges will ask
"where is the transport?". The film should lead with **mobility** — the road,
the train, the village that gets cut off — and show the grid as one of the
networks that mobility depends on (electrified rail, signalling, lighting,
pumps). The model already scores rail and roads (`risk.rail`, `risk.road`) and
the demo zone's torrent drains onto the provincial road, so this is a shift of
emphasis, not of substance.

**Interconnectedness** is the heart of it, and the challenge text hands it to
us: a forest, a slope, a torrent, a wire, a road and a hospital are one system.
A single tree travels through all of them.

## 4. The evaluation grid → where the minutes go

| Criterion | Weight | What the film must show |
|---|---|---|
| Innovation and creativity | 15% | the idea: risk is geometry (d ≤ h), priced in euros, decided by a threshold, not a budget |
| Engineering design and technical quality | 20% | the model in one clear chain: data → risk = likelihood × consequence → euros → plan |
| Technical feasibility and practical implementation | 20% | it runs today on free data; three roles, one job, real workflow |
| Affordability and sustainability | 15% | 45 k€/yr of risk vs a 30 k€/yr optimised plan; targeted cuts instead of clear-cutting, forest kept |
| Inclusiveness, scalability and societal impact | 20% | any municipality, no licence; who gets cut off when the road closes |
| Prototype functionality and demonstration | 10% | a short, real look at the app |

60% sits on engineering, feasibility and impact. The film has to explain, not
only move. The prototype is 10%: show it briefly but for real.

## 5. What the reference film does (measured from the MP4)

Apple, "Intention", 91 s, 1280×720, music only.

- **One short phrase at a time**, centred, lowercase, small (about 2% of frame
  height), revealed word by word from grey to black. A sentence runs across
  several shots: *"if everyone / is busy making everything / how can anyone
  perfect anything?"* About 22 phrases in 91 s: **one every ~4 s**.
- **No hard cuts.** Every change is a morph: polygons collapse into dots, dots
  scatter, gather into a heap, roll away, become a particle cloud, two dots
  join with a line, a thousand dots send lines to one, a line straightens, a
  dot grows into a filled circle that becomes the next background.
- **The shape literalises the word**: "busy making everything" = overlapping
  polygons; "abundance" = a heap of circles; "focus" = one sharp dot among
  blurred ones; "connection" = two dots and a line; "a thousand no's for every
  yes" = many lines converging on one dot; "we simplify" = a single line;
  "we perfect" = a circle.
- **Two grounds only**, warm light grey and near-black, switched at the act
  breaks (three times in the film). Strictly monochrome.
- Ends on a quiet signature line, no logo animation.

**How we adapt it, not copy it.** Same grammar (phrase + morphing dots and
lines, no cuts), our own palette and type: misty grey-green ground and near-
black, Outfit, and **colour that is earned** — red, amber, green appear only
when risk is computed, and they always mean risk. No Apple wording, no
"Designed by … in …" line.

The dot-and-line grammar is *already* a network diagram. That is our
interconnectedness for free: nodes (villages, stations, substations), links
(roads, rails, wires), and the one link a tree breaks.

## 6. The Spile thread

SPILE is named after Niko's dog, who has just died. The trial (`SpileTrial`)
shows the mechanism: her photo fills the screen, a line traces her, the photo
dissolves, the outline stays. Traced automatically, the outline reads less as
a dog than as **a piece of land on a map**. That can be the bridge:

> Spile → her outline → the outline becomes a territory border → dots fill it
> (the 443 zones) → lines cross it (road, rail, wire) → the network.

Then the acronym, with the joke: **S**ecure **P**rogramming **I**n **L**and
**(E)**Assets — "the E stays, it's part of the brand." At the end, a quiet
dedication ("for Spile"). If she should stay recognisable as a dog, the
outline is redrawn by hand instead.

Niko has agreed to the personal thread and Kurt decides how far it goes
(9 Dec). Decided: Spile is shown as a real dog who gets up and walks, not only
as territory. The photo stays out of git until we agree it may be public.

## 7. How to use the five minutes — three options

**A. A 3-minute film only.** Purest, most memorable; leaves two minutes the
rules allow unused and shows little of the prototype.

**B. Film + demo, 5 minutes (recommended).**
- 0:00–3:00 the film: why, and how it works, in the reference grammar.
- 3:00–4:30 the prototype, recorded from the real app (`?auto` already plays
  all ten screens), framed in the same ground colour, one caption per beat.
- 4:30–5:00 Kurt and Niko (and the third member) on camera, the team photo,
  the close.
The film can be finished first and stand alone; the demo block is cheap
because the autoplay exists.

**C. One integrated 5 minutes**, app shots woven into the film. Strongest
if it works, riskiest in three days.

## 8. Decisions (Kurt, 9 Dec; Niko agreed to the personal thread)

| # | Question | Decision |
|---|---|---|
| 1 | Third member | **Danilo Di Berard**, Niko's brother, electrical engineer |
| 2 | Shape of the 5 minutes | **Option B**: film, then the real demo, then the team |
| 3 | On camera | Kurt and Niko, filmed on 11 Dec or the morning of 12 Dec (Italian time) |
| 4 | Sound | copyright-free music in the background, no voice, English on-screen type |
| 5 | Look | the pitch deck's: **near-black ground** with its teal-violet-pink glow, neon rings, Outfit and JetBrains Mono; switch to a light ground at act breaks, as the reference does |
| 6 | Spile | **a real dog**: he gets up out of the photo, trots, crosses roads and rails, meets the grid. He is the guide through the film |
| 7 | Framing | transport first; the grid is what transport runs on |

Source of the look: `docs/pitch/SPILE-pitch-deck.pptx`. Palette in
`src/brand/palette.ts`: ground `#0c0f0c`, type `#f3f5ef`, secondary `#8e938b`,
role accents cyan `#5ac8fa` (Risk Manager), violet `#b48cff` (Operator), pink
`#ff7ab8` (Procurement), risk red / amber / green only for risk.

## 8b. Storyline v1 — the film (3:00), Spile as the guide

Ground: **D** near-black, **L** light (`#c5c8c1`). Type: one phrase at a time,
lowercase, word by word. Example type only; wording to be agreed.

| Time | Gr. | Act | Picture | Type |
|---|---|---|---|---|
| 0:00–0:12 | D | Spile | the photo fills the screen; a line traces him; the photo dissolves | — |
| 0:12–0:20 | D | | the outline breaks into dots; the dots gather; Spile stands up | *this is spile* |
| 0:20–0:35 | D | His territory | he trots: a road (a car passes), a railway (a train passes), the power lines | *every day, a road / a railway / and the lines that keep them running* |
| 0:35–0:55 | D | The network | the side view tilts up into a map: villages as dots, roads, rail and wires as lines, pulses of traffic travelling along them; Spile is a small dot moving with them | *a region moves on a few lines / transport is its circulatory system* |
| 0:55–1:20 | D | One tree | Verbania, November 2019. Snow falls as dots. One tree leans, tips like a clock hand, touches the wire. The link snaps; the dark spreads node by node; a road closes, a train stops. Spile stops and sits | *verbania, november 2019 / 5,000 customers without power / up to 48 hours* |
| 1:20–1:30 | D→L | The question | the whole frame fills with one white circle; the ground turns light | *what if we knew which tree?* |
| 1:30–2:00 | L | Measure | a tree and a line; the tree swings down: if its height reaches the line, it is in reach (**d ≤ h**). Spile sits beside it for scale. One tree becomes 146 on a hillside, then dots across Verbania's 14 km block; the colour arrives: red, amber, green | *taller than its distance to the line / risk = likelihood × consequence* |
| 2:00–2:30 | L | Price and decide | the red zone becomes a number; four bars; one bright threshold line; the optimum lands under it; red turns green; the trees that do not matter stay | *45 k€ a year of risk / a 30 k€ plan clears it / the forest stays* |
| 2:30–2:50 | D | Act together | the ring fills in three colours: Plan (cyan), Request (violet), Procurement (pink); three roles look at one pin. Spile trots across the network again, everything running | *one pin. three roles. / free data. any municipality.* |
| 2:50–3:00 | D | Close | the ring slows into a tree's growth ring; Spile lies down beside it, as in the photo | *SPILE — For Reliable Infrastructure / for spile* |

Then **3:00–4:30** the demo, recorded from the real app with `?auto`, framed on
the near-black ground with the deck's eyebrows, and **4:30–5:00** Kurt and
Niko on camera, Danilo named, team photo, the close.

Numbers in the film: the 2019 outage figures come from the pitch deck (slide 2;
source to be confirmed before we show them). The 45 / 30 k€ and 146 trees are
the app's 50 ha reference scenario (PROJECT.md) and are labelled as such.

## 9. Three-day plan (proposal)

| Day | Film | Around it |
|---|---|---|
| 9 Dec | decisions taken; storyline v1; Spile walk trial | music shortlist |
| 10 Dec | build the film scenes in Remotion; first full render in the evening | record the app with `?auto` |
| 11 Dec | polish, music edit, demo block assembled; render v1 | team filmed (or 12 Dec morning); written submission drafted |
| 12 Dec | team footage cut in; final render; upload well before 23:59 UTC | team photo; submit |
