# UNCOMMON FORM — Stage 1 revised exploration (Claude)

This is a second set of three prototypes, built so the creative director can compare it with the original Codex set. Each direction is a separate page component with its own section structure, typography, rhythm and interactions. Only the copy is shared, from `content.ts`, so the comparison stays fair. No direction has been selected. The Codex prototypes are preserved unchanged at `/exploration.html`.

## Preview

Run `npm run dev`, then open the URLs below. If Vite prints a different port, use that one.

- Index: http://127.0.0.1:5173/exploration-claude.html
- A — RAW FORM: http://127.0.0.1:5173/exploration-claude.html?concept=raw
- B — LIVING SCULPTURE: http://127.0.0.1:5173/exploration-claude.html?concept=sculpture
- C — BEAUTIFUL CHAOS: http://127.0.0.1:5173/exploration-claude.html?concept=chaos
- Original Codex set (unchanged): http://127.0.0.1:5173/exploration.html

In Storybook, the stories are under **Project 08 → Revised Exploration**. `npm run build` emits `exploration-claude.html` alongside the existing entries.

## Directions

| | A — RAW FORM | B — LIVING SCULPTURE | C — BEAUTIFUL CHAOS |
| --- | --- | --- | --- |
| Metaphor | Brutalist broadsheet | Exhibition catalogue (rooms, wall labels) | Street zine (cut-and-paste, flash photography) |
| Navigation | Sticky bar: inverted wordmark block, numbered mono index; full-screen black index on mobile (Esc closes, focus returns) | Static, unsticky header; letter-spaced serif wordmark; rooms numbered I–IV | Ransom-letter wordmark; tilted sticker links with hard shadows |
| Hero | "OFF" behind the photo and "CENTRE." in front of it, displaced to opposite corners; red tape statement; coordinates | One small work hung off-centre in a large wall, with a museum wall label; italic serif title low left | Cobalt collage: yellow "OFF", pink serif "Centre", two taped polaroids, star sticker, tilted ticker band |
| Collection | Index table of three pieces with rule lines, beside a tall frame with a red "Look 02" tag | Room I: three works hung at different heights and sizes, each with a wall label; curator's text with drop cap | Rotated, colour-coded tickets with perforated edges, beside a framed cut-out with an offset shadow |
| Lookbook | Black horizontal contact strip with scroll snap; a red type card between frames; previous/next buttons and a progress line; the strip is focusable for arrow-key scrolling | Room II: one work at a time, crossfaded; roman-numeral counter; thumbnail group with roving arrow-key focus | Contact sheet of the full 1536 px triptych with sprocket holes; marking a frame draws a grease-pencil circle and "prints" it in a loupe polaroid |
| Garment | Annotated object: numbered pins on the photo driven by a legend of toggle buttons; live annotation | Room III: mounted image with passe-partout; catalogue entry (`dl`) and the shared **Accordion** as curatorial notes | Torn-edge photograph on cobalt; the shared **Tabs** restyled as sticker tabs |
| Manifesto | Staggered black spread; "you're told" struck through in red | Room IV: statement with hanging indent, essay in two columns | Ransom note: each word cut from a different page; memo on a yellow note |
| Footer | Wordmark cropped by the page edge | Colophon on stone | Ransom wordmark on cobalt |
| Type (system fonts only) | Helvetica Neue 800–900, monospace annotations | Iowan Old Style / Palatino serif, Avenir small captions | Arial Black, Bodoni/Didot italic, American Typewriter |
| Palette | Paper `#ecebe5`, ink `#121212`, red `#c4261b` / `#f04a37` on black | Ivory `#f2ede3`, stone `#e5ddcf`, charcoal `#2d2a25`, clay `#74563d` | Cobalt `#1f3fd6`, acid `#e8f229`, pink `#ff8fb8`, tomato `#ff4d2e`, paper |
| Motion | Short hover shifts and pin scale; progress line | 0.9 s lookbook crossfade | Circle draws in; loupe print develops |

In all three, motion is driven only by interaction. Nothing autoplays, loops or uses parallax, and `prefers-reduced-motion` removes all transitions and animations.

Shared design-system primitives are used where they fit: **Button** in RAW (menu, strip controls, garment legend), **Accordion** in LIVING SCULPTURE, and **Tabs** in BEAUTIFUL CHAOS. Each is imported through `src/components`, and its tokens or classes are overridden by scoped CSS. The other controls are native buttons that carry `aria-pressed` and keyboard handling. No shared component, API or story was changed.

## Assets, resolution and garment consistency

- The photographs are the same nine original AI-generated frames and three source triptychs that the Codex session created on 7 December 2026 with its `image_gen` tool. The prompts and provenance are in [the original review](../uncommon-form/REVIEW.md#assets-and-provenance). The files are byte-for-byte copies in `src/website/exploration-claude/assets/`, so the two sets do not share files. Nothing is hotlinked, and no stock or campaign images are used.
- **Resolution:** this session had no image-generation or upscaling tool, so I could not obtain higher-resolution images. To limit softness:
  - Single frames (512 × 1024) are mostly displayed at or below 512 CSS px.
  - BEAUTIFUL CHAOS shows the 1536 × 1024 source triptych at full width on its contact sheet. This is the sharpest use of the existing material.
  - On 2× displays, large frames (the RAW hero and lookbook, the SCULPTURE stage) still look soft.
  - A selected direction needs re-shot or re-generated imagery at 2048 px or more before production.
- **Garment consistency:** the coat is consistent within each concept but differs between concepts. RAW shows a trench-like coat, SCULPTURE a wrap coat with a shoulder button, and CHAOS a layered shirt-coat. This could not be fixed without new imagery. As a mitigation, the shared copy only describes features visible in all three (an asymmetric front, a sculpted sleeve, a shifted seam, charcoal cotton), and the alt text is written per concept. The Shifted Layer and Wide Trouser pieces have no photograph of their own: the trouser uses a crop of the full-length frame, and the layer uses the seated frame.
- No exclusive rights, model release or production clearance is claimed. The images remain art-direction studies.

## Files

New (isolated):
- `exploration-claude.html`
- `src/website/exploration-claude/`:
  - `main.tsx`, `Review.tsx`, `review.css`
  - `content.ts`
  - `RawForm.tsx` + `raw-form.css`
  - `LivingSculpture.tsx` + `living-sculpture.css`
  - `BeautifulChaos.tsx` + `beautiful-chaos.css`
  - `RevisedExploration.stories.tsx`
  - `assets/` (21 copied JPEGs)
- `docs/uncommon-form-claude/REVIEW.md`, `verify.mjs`, `evidence/`

Modified:
- `vite.config.ts`: one added build input
- `docs/PROGRESS.md`, `docs/ROADMAP.md`

Unchanged: the Codex prototype files (`exploration.html`, `src/website/exploration/`, `docs/uncommon-form/`), shared components, package files and CI.
