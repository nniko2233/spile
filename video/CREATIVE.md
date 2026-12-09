# Promo film — brief, decisions and storyline (v5)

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
(9 Dec). Tried and dropped: the traced outline and a walking line-drawn dog,
both too literal for the reference's abstraction. Decided: the photo closes
into **a single dot**, and that dot is Spile for the rest of the film. The
photo stays out of git until we agree it may be public.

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
| 5 | Look | the pitch deck's: **near-black ground** (plain, no glow; the teal-violet-pink gradient only rings out when the tree hits the line), neon rings, Outfit and JetBrains Mono; switch to a light ground at act breaks, as the reference does |
| 6 | Spile | ~~a real dog who walks~~, ~~his photo~~ (both dropped). **Spile is one dot**, the first thing on screen and the one light that stays on |
| 7 | Framing | transport first; the grid is what transport runs on |

Source of the look: `docs/pitch/SPILE-pitch-deck.pptx`. Palette in
`src/brand/palette.ts`: ground `#0c0f0c`, type `#f3f5ef`, secondary `#8e938b`,
role accents cyan `#5ac8fa` (Risk Manager), violet `#b48cff` (Operator), pink
`#ff7ab8` (Procurement), risk red / amber / green only for risk.

## 8b. The film as built (v1 render, 3:00, `Film` composition)

Rule: **only dots, lines and circles**. No photograph. Ground: **D** plain
near-black, **L** light `#c5c8c1`. Each act is its own composition in Studio
(`Acts/…`) and its own file in `src/scenes/`.

| Time | Act (file) | Gr. | Shapes | Type |
|---|---|---|---|---|
| 0:00–0:21 | 1 Opening | D→L | one dot (Spile); the network appears, white pulses run; a short line tips onto a link; gradient rings ring out from the impact; the dark spreads node by node; Spile's dot grows into the light | *this is spile / a region moves on a few lines / it takes one tree / to stop them all / what if we knew which one?* |
| 0:21–0:51 | 2 Measure | L | an upright line and a tree beside it; d and h; the fall circle reaches the line (d ≤ h); many trees, many circles; the reaching ones gather into 146 dots | *every tree has a height / and a distance to the line / if it falls, it lands inside this circle / taller than its distance: in reach / so we measured the whole forest, from space / most can fall without touching anything / on one hillside, 146 can not / canopy height, terrain, network: all open data* |
| 0:51–1:19 | 3 Risk | L | the dots spread by likelihood, then by consequence; a 4 × 4 grid; the first colour (red, amber, green); the whole territory as a field of zones | *how likely is it to fall? / and what would it stop … / risk = likelihood × consequence / the same question, for a whole territory / 443 zones. 196 red. / and none of it yet has a price* |
| 1:19–1:45 | 4 Price | L | red zones fall into a heap; a ring for one fire; the acceptable level drops across the heap; what is above it turns red | *risk has a price / on one 50 ha hillside: 45 k€ a year … / 450 k€ for a single fire / and a level of risk we can accept / everything above it, a plan must remove …* |
| 1:45–2:15 | 5 Decide | L→D | four plans as lines: cost to the left, risk left to the right; the acceptable level stands upright; two fail, one is dearer, one clears it; red turns green; a dark circle closes the act | *four ways to act / … two leave too much / one costs more than it has to / one clears the line for the least: 30 k€ a year / the red turns green / and the rest of the forest stays* |
| 2:15–2:40 | 6 Together | D | three arcs close into one ring, cyan, violet, pink, with the role names; the ring settles on Spile's dot; the network returns, lit | *the risk manager saves a plan / the operator asks for the cut / procurement sends the work order / one pin. three roles. / and the region keeps moving / free data. any municipality.* |
| 2:40–3:00 | 7 Close | D | growth rings open around Spile's dot; SPILE, the acronym with its (E), the slogan | *for spile* |

Numbers on screen are the app's 50 ha reference scenario and zone counts
(PROJECT.md). The 2019 outage figures are not used (no source yet).

Then **3:00–4:30** the demo (`?auto`) and **4:30–5:00** Kurt and Niko on
camera, Danilo named, the team photo.

## 9. Three-day plan (proposal)

| Day | Film | Around it |
|---|---|---|
| 9 Dec | decisions taken; all seven acts built; film v1 rendered (3:00, no music) | music shortlist |
| 10 Dec | build the film scenes in Remotion; first full render in the evening | record the app with `?auto` |
| 11 Dec | polish, music edit, demo block assembled; render v1 | team filmed (or 12 Dec morning); written submission drafted |
| 12 Dec | team footage cut in; final render; upload well before 23:59 UTC | team photo; submit |
