# UNCOMMON FORM — Stage 1 review

Three responsive editorial prototypes for the same fictional Melbourne label. All include brand navigation, hero, featured collection, three-frame lookbook, Offset Coat detail disclosures, manifesto and footer. No direction has been selected or rejected. Creative and final visual approval remain with the human creative director.

日本語: 3案を比較できるように作ったでね。採用案はまだ決めとらんよ。

Simple English: Three directions are ready to compare. You choose the direction.

## Preview

Run `npm run dev`, then use the actual URL printed by Vite. This session uses:

- [Compare all three](http://127.0.0.1:5173/exploration.html)
- [A — RAW FORM](http://127.0.0.1:5173/exploration.html?concept=raw)
- [B — LIVING SCULPTURE](http://127.0.0.1:5173/exploration.html?concept=sculpture)
- [C — BEAUTIFUL CHAOS](http://127.0.0.1:5173/exploration.html?concept=chaos)
- [Preserved showcase](http://127.0.0.1:5173/)

The comparison bar switches between complete pages at the current viewport size. Browser Back returns to the previous direction. Lookbook buttons switch image, caption and selected state; Tab then Enter or Space operates them. Garment disclosures use the existing Accordion and its keyboard behaviour. Brand navigation uses real section anchors. There is deliberately no basket, checkout, account or simulated message delivery.

`npm run storybook` also exposes **Project 08 → Design Exploration** with Raw Form, Living Sculpture and Beautiful Chaos stories and interaction checks. The native MCP available in this session exposed documentation tools only; story-instruction, preview and test-run tools were not exposed. Standard repository test commands and Playwright were used for verification.

Both HTML entries are included in `npm run build`. `npm run preview` serves the same `/exploration.html` paths from the build; use its printed port.

## Directions

| | A — RAW FORM | B — LIVING SCULPTURE | C — BEAUTIFUL CHAOS |
| --- | --- | --- | --- |
| Audience fit | Fashion readers drawn to an independent, confrontational voice | Fashion and art readers who want to study form and material | Culture-led readers drawn to expressive styling and poster art |
| Composition | Oversized headline cuts across a monochrome architectural photograph; displaced collection frame | Gallery composition, paired text and image, inset photographs, long pauses | Rotated photographic collage, poster-scale typography, cobalt hero and manifesto, yellow collection and pink lookbook |
| Type | Heavy Arial/Helvetica system sans, compact tracking, uppercase displays | Georgia system serif and italic displays, quiet sans captions | Heavy system sans mixed with large italic serif, changes in proportion |
| Palette | Paper `#efede6`, ink `#181818`, red `#b82f22`, light red `#ee7463` | Ivory `#f3f0e8`, charcoal `#39392f`, stone `#e7e3d9`, muted brown `#746b5d` | Cobalt `#203dd0`, yellow `#eff053`, pink `#f1a8bf`, paper `#ece9df`, ink `#141414` |
| Photography | Hard side light, concrete, grain and tension | Soft daylight, limestone, warm gallery space | Hard flash, painted warehouse surfaces, angular poses |
| Lookbook treatment | Side-by-side image and compact commentary on desktop | Inset image with a caption below and more empty space | Wider stage on a pink field with stronger caption contrast |
| Mobile | Stacked headline followed by an offset image and red annotation | Text-led introduction and inset exhibition photograph | Re-composed layered photographs below the headline; clear navigation outside the collage |

The photographic subject, collection, garment and core copy remain consistent. Visual treatments change; no concept gets extra shopping features or an unfair content advantage. Lookbook behaviour is intentionally comparable across all three. Motion is restrained: no autoplay, parallax or decorative looping animation; reduced-motion styles are included.

## Assets and provenance

All photographic content was generated specifically for this exploration with the built-in `image_gen` tool on 7 December 2026 Melbourne time. No reference campaign images were supplied. No external image URLs, stock substitutions, remote fonts, or hotlinked assets are used. System fonts require no downloaded font files.

| Asset files under `src/website/exploration/assets/` | Source | Status |
| --- | --- | --- |
| `raw.jpg` | Original generated triptych; output ID `exec-9ea84d87-f5d3-406f-bb8f-ef775ecc2469.png` | Prototype candidate |
| `sculpture.jpg` | Original generated triptych; output ID `exec-b95653b4-b4e4-42d0-acee-7d7d9dba76e0.png` | Prototype candidate |
| `chaos.jpg` | Original generated triptych; output ID `exec-576159de-c5c9-477b-8d6d-6fbda5b0a9c2.png` | Prototype candidate |
| Each concept's `-0.jpg`, `-1.jpg`, `-2.jpg` | Locally extracted 512 × 1024 frames | Silhouette, movement, material |
| Each concept's `-0-small.jpg`, `-1-small.jpg`, `-2-small.jpg` | Locally resized 320 × 640 variants | Responsive `srcset` |

Source triptychs are retained locally as JPEG masters. The generation tool also retains the original PNG outputs in its generated-images store; runtime files depend only on this repo. macOS `sips` performed JPEG encoding, mechanical frame extraction and resizing. A one-pixel left inset avoids `sips` treating zero offset as automatic centering. All three frame hashes are distinct per concept. Images have intrinsic dimensions, descriptive alt text, eager hero loading and lazy lower-page loading. The full-silhouette lookbook view uses contain sizing so it shows the whole outfit without changing the stage dimensions.

Licensing record: these are AI-generated outputs, not licensed third-party photographs; no stock attribution or stock licence applies. No claim of exclusive copyright or a real model release is made. They are not approved production assets. Clothing details vary between generated frames and directions, so these are art-direction studies, not exact product documentation or manufacturing claims. Single frames are 512 pixels wide; a selected production direction should obtain higher-resolution consistent imagery. No independent legal clearance or commercial asset approval is claimed.

### Exact generation prompts

**A**

> Use case: photorealistic-natural. Create an original fashion editorial photographic triptych, three equal vertical panels edge to edge, no borders or text, landscape 3:2 image. Fictional Melbourne gender-neutral label UNCOMMON FORM, collection Off Centre. Same adult androgynous model with short dark hair in three panels: left full length dramatic walking pose in oversized charcoal asymmetric cotton coat and wide trousers against raw concrete brutalist wall; middle seated sculptural pose in same coat, sleeve volume and fabric tension; right extreme close-up of charcoal cotton coat folded seam and sculptural sleeve, no face. Monochrome black white, hard side light, gritty analog grain, rebellious architectural fashion editorial. Original invented garments, no logos, no existing campaign references, fully clothed.

**B**

> Use case: photorealistic-natural. Original fashion editorial photographic triptych with three exactly equal vertical panels, no gaps, no words, landscape 3:2. Fictional Melbourne gender-neutral label, collection Off Centre. Left panel full-length adult androgynous model with short dark hair wearing oversized charcoal cotton asymmetric coat with sculpted sleeve and wide charcoal trousers, standing in a warm ivory art gallery with limestone floor and daylight. Middle panel same adult model seated on low stone plinth with coat sleeve folded, sculptural cloth volume, generous negative space. Right panel close-up of sculpted charcoal cotton sleeve and shifted seam in warm soft daylight. Gallery exhibition feeling, restrained earth tones, warm ivory, charcoal, beautiful fabric texture, refined editorial photography, original invented garment not based on any brand, no logos or watermarks, fully clothed.

**C**

> Use case: photorealistic-natural. Original independent fashion editorial photographic triptych, three exactly equal vertical panels, no gaps and no text, landscape 3:2. Fictional Melbourne gender-neutral label UNCOMMON FORM collection Off Centre. Same adult androgynous model with short black hair wearing charcoal asymmetric oversized cotton coat, sculpted sleeve and wide charcoal trousers. Left full length energetic angular leaning pose against cobalt blue painted warehouse wall with a sliver of acid yellow floor. Middle seated sideways on cobalt block, playful angular pose, same coat with voluminous sleeve, bright pink wall and yellow floor. Right extreme close-up charcoal sculptural sleeve fold and shifted seam on cobalt backdrop. Hard flash fashion photography, tactile cotton, expressive attitude, contemporary art and street culture, strong crisp shadows, stylish unconventional silhouettes, physically plausible anatomy. Original invented garment no existing brand or campaign, no lettering, no watermark, fully clothed.

## Architecture and changed files

日本語: `Button` と `Accordion` の操作を再利用して、ページ専用の見た目は別フォルダにまとめたでね。

Simple English: Existing Button and Accordion handle actions. The prototype styles and images stay in their own folder.

- `exploration.html`: separate development and build entry.
- `src/website/exploration/main.tsx`: mounts the exploration; existing `src/main.tsx` is unchanged.
- `src/website/exploration/Exploration.tsx`: comparison page, three art directions and limited local interactions; shared imports use the public entry point.
- `src/website/exploration/exploration.css`: scoped editorial composition, semantic token overrides, responsive rules, focus and reduced-motion treatment.
- `src/website/exploration/Exploration.stories.tsx`: three documented stories with keyboard lookbook and disclosure checks.
- `src/website/exploration/assets/`: 3 source sheets and 18 responsive frame files.
- `vite.config.ts`: adds an explicit second HTML build input; original entry and test configuration retained.
- `docs/template-history/`: verbatim snapshots of the inherited roadmap and progress log.
- `docs/ROADMAP.md`, `docs/PROGRESS.md`: active project records.
- `docs/uncommon-form/REVIEW.md`, `verify.mjs`, `evidence/`: review, reproducible browser checks, JSON results and desktop/mobile screenshots.

Existing shared components, APIs, examples, stories, test settings, package files, CI workflow and archives are preserved. No packages were installed. The only existing implementation/config file changed is the Vite multi-entry build declaration.

## Evidence and limits

Run `node docs/uncommon-form/verify.mjs` with the Vite server running. `UF_PREVIEW_URL` can target a build preview server instead. The script uses the already installed Playwright and transitive axe-core; no dependency was added.

[Browser results](evidence/browser-results.json) record 15 concept/viewport cases at 320, 375, 768, 1024 and 1440px. Checks cover document and heading/control bounds, image loading, keyboard selection, visible focus, hover, disclosures, section navigation, motion preferences, axe WCAG A/AA findings and console errors. [Evidence folder](evidence/) includes full-page and normal-viewport screenshots for all three directions at 375 and 1440px, plus the desktop comparison page. Screenshots support review; they do not constitute human design acceptance.

Fresh test/build results and retries are recorded in [PROGRESS.md](../PROGRESS.md). Chromium automation and screenshot inspection are not physical-device, Safari/Firefox or screen-reader verification. Local build metrics are not field performance measurements. Remote CI was inspected as configuration only; no new GitHub Actions run, commit, push or deployment occurred.

No production implementation should begin until the human selects or refines a direction and explicitly approves the next scope.
