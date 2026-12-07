# UNCOMMON FORM — Independent creative exploration

Three concepts built from scratch for the fictional Melbourne label UNCOMMON FORM ("Wear what you are. Not what you're told."). No earlier prototype, layout, asset or concept was reused or consulted. No direction has been selected; the creative director decides.

## Preview

Run `npm run dev`, then open the URLs below. If Vite prints a different port, use that one.

- Comparison: http://127.0.0.1:5173/independent.html
- A — Cut to You: http://127.0.0.1:5173/independent.html?concept=cut
- B — Lamplight: http://127.0.0.1:5173/independent.html?concept=lamplight
- C — Unclaimed: http://127.0.0.1:5173/independent.html?concept=unclaimed

In Storybook, the stories are under **Project 08 → Independent Exploration**. `npm run build` emits `independent.html`.

## A — CUT TO YOU

**Concept:** the website is a tailor's cutting table, and the brand statement is taken literally. The hero is a live pattern draft. The visitor moves four sliders (chest, shoulder, length, sleeve), and the Unfixed Coat's front, back and sleeve redraw to the centimetre. The coat has no size; it has you.

- **Personality:** precise, generous and quietly radical. A tailor who refuses the size chart.
- **Art direction:** working documents rather than glossy images: pattern paper with a centimetre grid, kraft envelopes, technical flats, a printed selvedge.
- **Palette:**

  | Role | Colour |
  | --- | --- |
  | Pattern paper | `#f3f0e6` |
  | Graphite | `#1e1e1c` |
  | Tailor's-chalk blue | `#2652b8` |
  | Tracing-wheel red | `#c8321f` |
  | Tape-measure yellow | `#f2c230` |
  | Kraft | `#c9a676` |

- **Type:** Futura bold capitals for display, Avenir Next for body and a monospace for measurements. All are system fonts.
- **Composition:**
  - **Hero:** split between the brief and the drafting table.
  - **Patterns:** four pattern envelopes laid at angles.
  - **Fittings:** a grading nest beside the fitting chooser.
  - **Reading a piece:** a single enlarged piece with a legend.
  - **Method:** a full-bleed chalk-blue instruction sheet.
- **Navigation:** a sticky tape measure. Each section is a 30 cm segment, numbered at its major tick (0, 30, 60, 90, 120). It scrolls sideways on small screens.
- **Collection:** four pattern envelopes. Each is marked "Sizes 1 (yours)".
- **Lookbook:** **Fittings**. The same coat is drafted for four fictional Melburnians (a cellist, a retired tram driver, a line cook, a skater) and overlaid as a grading nest of people rather than standard sizes. Choosing a fitting uses the shared **RadioGroup**. "Draft X's coat" loads their measurements into the hero draft.
- **Garment:** "How to read a piece". Legend buttons highlight the grainline, notches, off-centre overlap and dipped hem on your own drafted front.
- **Philosophy:** a six-step method printed like the instruction sheet inside every envelope.
- **Motion:** the pattern draws itself once, like a pencil line. Changing a slider redraws it immediately, and the grading nest changes colour. Nothing loops.
- **Mobile:** the table moves above the copy, so the sliders sit directly under the drawing.

## B — LAMPLIGHT

**Concept:** a shadow theatre. The visitor holds the lamp: moving the pointer, or a stage-console fader, moves the light, and every silhouette's shadow stretches and skews across the back wall. The collection is presented as the shape each garment throws into the world.

- **Personality:** theatrical, intimate and a little mysterious.
- **Art direction:** a black box stage with one warm source. Costumes are reduced to silhouettes, like a costume designer's cut-paper studies.
- **Palette:**

  | Role | Colour |
  | --- | --- |
  | Stage black | `#0d0b0a` |
  | Wall | `#1c1814` |
  | Lamp amber | `#ffb648` |
  | Bone | `#efe5d3` |
  | Oxblood curtain | `#6b1a1d` |

- **Type:** Baskerville and Big Caslon roman and italic, with Gill Sans letter-spaced capitals for stage directions.
- **Composition:** five acts, each staged differently:
  - **Prologue:** a full-screen stage. The title is lit only where the lamp falls.
  - **Act I:** the company lined up across the stage.
  - **Act II:** a proscenium with curtains.
  - **Act III:** a spotlit specimen.
  - **Epilogue:** lines stepping across the stage, each in its own pool of light.
- **Navigation:** a **Programme** button opens the shared **Dialog**, restyled as a playbill, listing the acts. Choosing an act closes the dialog and jumps there.
- **Collection:** Act I, "The Company". Five silhouettes (The Cocoon, The Cape That Isn't, Tall Collar, Balloon, Neither) are toggle buttons. The selected one takes the spotlight, and its description appears.
- **Lookbook:** Act II, "Tableaux". Five scenes of the company in different groupings, each with a stage direction. Oxblood curtains close and open between scenes.
- **Garment:** Act III, "Under the Lamp". The Cocoon in darkness, with a spotlight that reveals the quilted wool. The spotlight follows the pointer, or moves to three named details from buttons.
- **Philosophy:** "Monologue", four lines.
- **Footer:** a curtain call with credits (Lighting: you).
- **Motion:** shadows track the lamp, the curtains wipe between scenes, and selected figures glow. All of it comes from the visitor's input.
- **Mobile:** the fader drives the lamp, the company row scrolls sideways, and the scene controls stack.

## C — UNCLAIMED

**Concept:** a Melbourne lost property office. Every piece in Collection 01 arrives as if somebody already lived in it: mended, altered, worn their own way. Nothing is "claimed" until it fits who you are. The places are real Melbourne locations (the Route 86 tram, Flinders Street platform 10, the State Library reading room, Queen Victoria Market, St Kilda Pier).

- **Personality:** warm, wry, humane and local.
- **Art direction:** archive material: ruled intake ledgers, manila catalogue cards, violet rubber stamps, luggage tags, a conservation report, onion-skin paper, a claim ticket.
- **Palette:**

  | Role | Colour |
  | --- | --- |
  | Manila | `#ead9b0` |
  | Archive board | `#d7cfbe` |
  | Cream | `#f7f0de` |
  | Ink | `#24211d` |
  | Stamp violet | `#4b3896` |
  | Ledger red | `#a42f27` |
  | Tram green | `#2d5b3f` |
  | Brass | `#b48a3c` |

- **Type:** DIN Condensed for labels, American Typewriter for body and Bradley Hand for handwriting.
- **Composition:**
  - **Ledger hero:** an intake ledger set as a real data table, with a stamp.
  - **Drawer:** filed cards.
  - **Claimants:** tags hanging on strings.
  - **Report:** a form beside a loupe.
  - **Letter:** a folded letter.
  - **Footer:** a claim ticket.
- **Navigation:** a cabinet of drawer fronts with brass label holders.
- **Collection:** "The Items". Catalogue cards filed behind divider tabs, using the shared **Tabs** with arrow-key navigation. Each card shows a drawn fabric swatch, where the item was found, and its condition, with an "Unclaimed" stamp.
- **Lookbook:** "Claimants". Luggage tags for four fictional people. Turning a tag over shows, in their handwriting, how they wear it ("Monday it is a skirt. Thursday it is a cape."). The hidden face is `inert`.
- **Garment:** a conservation report on the coat. A loupe magnifies the felt ×1, ×4 or ×12 and shows the visible mending.
- **Philosophy:** "To whoever finds this," a typed letter signed by hand.
- **Motion:** the stamp lands once, tags turn in 3D, and the loupe re-scales.
- **Mobile:** the drawers collapse to two columns, the ledger drops its date column, and the tags stack.

## How the three differ

| | A | B | C |
| --- | --- | --- | --- |
| The visitor is | Being measured | Holding the light | Claiming something |
| Primary interaction | Range sliders that redraft geometry | Pointer or fader moving a light source | Filing tabs, turning tags, magnifying |
| Navigation | Tape measure | Playbill dialog | Cabinet drawers |
| Mood | Daylight, workroom | Night, stage | Archive, afternoon |
| Shared primitive | RadioGroup | Dialog | Tabs |

## Assets, photography and limitations

- **No photography is included.** This session had no image-generation tool and no licensed shoot. Rather than use stock or hotlinked images, each concept carries its visuals in drawings it owns:
  - parametric pattern pieces and technical flats (A);
  - hand-authored costume silhouettes and a procedural quilt pattern (B);
  - procedural SVG fabric swatches with noise grain and drawn mending (C).
- All visuals are original code in this repository. No external images or remote fonts are used.
- **Fonts:** all fonts are system fonts, so the typography varies on machines without Futura, Baskerville, Gill Sans, DIN Condensed, American Typewriter or Bradley Hand. Production would need licensed web fonts.
- **Garments are illustrative.** The patterns are not tested for construction, and the swatches and garments are drawn proposals.

### Photography needed per direction

**A — Cut to You: workroom documentary**
- Overhead shots of real paper patterns being cut on a table in daylight.
- Hands with tape measures and chalk.
- Four portrait fittings: the real people behind the grading nest, photographed standing the way they actually stand. Full length, 4:5, natural window light, no retouching of the body.
- A garment flat-lay on pattern paper, plus a detail of the off-centre overlap.
- Minimum 2400 px on the long edge. Model releases needed. Ideally the brand's own community, not agency models.

**B — Lamplight: theatrical silhouette**
- Shoot in a black box with a single tungsten source at floor height. Each garment worn by a performer and shot against a lime-washed wall, so the shadow is as present as the body.
- Per garment: a full-length frame and a shadow-only frame. Act III needs one raking-light macro of the quilting.
- Optional: a 6–10 second silent loop of the light moving, shot locked-off, used only when motion is allowed.
- Shoot RAW. Deep blacks must survive compression, so use AVIF/WebP with controlled grain.

**C — Unclaimed: archival still life and found portraits**
- Garments photographed as found objects: on a lost-property counter, on tram seats, folded on archive shelves, with handwritten tags attached. Location permissions for real Melbourne places, or convincing sets.
- Claimant portraits taken on 35 mm, wearing the item their own way.
- Macro photography of the visible mending, to replace the drawn swatches.
- Instant-film or 35 mm grain, overcast light, no studio sweep.

## Files

New:
- `independent.html`
- `src/website/independent/`:
  - `main.tsx`, `Compare.tsx`, `compare.css`
  - `cut/` (`CutToYou.tsx`, `draft.ts`, `cut.css`)
  - `lamplight/` (`Lamplight.tsx`, `figures.ts`, `lamplight.css`)
  - `unclaimed/` (`Unclaimed.tsx`, `unclaimed.css`)
  - `Independent.stories.tsx`
- `docs/independent/`: this review, `verify.mjs`, `evidence/`

Modified:
- `vite.config.ts`: one added build input
- `docs/PROGRESS.md`, `docs/ROADMAP.md`

Earlier prototype files, shared components, package files and CI were not modified.
