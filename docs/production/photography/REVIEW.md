# RAW FORM — supplied photography integration

All seven supplied PNGs were opened and visually inspected individually. Four are integrated into the existing production composition; three are optimised editorial reserves. No section, filmstrip frame, navigation control or product card was added to force extra photographs into the approved layout.

日本語: 7枚を見て、4枚を本番に使ったでね。残り3枚は予備候補として保管しとるよ。承認版の構成と操作は保ったままだよ。

Simple English: All seven photos were reviewed. Four are in use and three are reserves. The approved layout and interactions stay the same.

Production preview: **[http://127.0.0.1:4173/](http://127.0.0.1:4173/)**. No commit, push or deployment has been performed. Final human review is pending.

## Visual inspection and renaming

| Supplied filename | New descriptive stem | Visual finding and purpose |
| --- | --- | --- |
| `Brutalist Shadow Couture.png` | `offset-coat-walking-silhouette` | Full-length stride, asymmetric charcoal coat, wide trousers, hard concrete shadows. Closest match to the approved hero’s gesture and lighting. **Hero and filmstrip frame 1**. |
| `Monochrome Concrete Couture.png` | `offset-coat-seated-editorial` | Seated model, raised knee, hands and folded sleeves; wider, nearly square composition. **Collection photo**, explicitly captioned Offset Coat. Crop position is 70% horizontally so the face stays inside the approved tall frame. |
| `Monochrome Architectural Walkaway.png` | `offset-coat-rear-walk` | Rear view, walking foot, layered back panels and diagonal architectural light. **Filmstrip frame 2**, captioned as movement rather than the former seated pose. Editorial rear view, not a dedicated trouser or layer product image. |
| `Textured Wool Coat Stitching.png` | `offset-coat-stitching-close-up` | Angled seam with contrasting stitches, a dark fold and conspicuous fibrous texture. **Garment detail and filmstrip frame 3**. Fibre composition cannot be verified from the filename or generated photograph. |
| `Monochrome High-Collar Editorial Portrait.png` | `offset-coat-high-collar-landscape` | Wide portrait with negative space, raised collar and visible shoulder seam. **Reserve** for a future wide editorial slot. Forcing it into the approved narrow full-length slots would cut the face or garment unnecessarily. |
| `Monochrome Dramatic Coat Portrait.png` | `offset-coat-wall-portrait` | Vertical portrait against concrete; high collar, dropped shoulder and pronounced sleeve folds. **Reserve editorial portrait**. Neckline/construction differ from other views; not substituted for exact product-detail photography. |
| `Architectural Shadows, Sculpted Silhouette.png` | `offset-coat-sculptural-sleeve-portrait` | Over-shoulder portrait with a cape-like, open sculptural sleeve and different collar/hem treatment. **Reserve art-direction image**; strongest silhouette inconsistency with the walking coat. |

The original bytes are retained under `docs/production/photography/originals/<stem>.png`. Their SHA-256 hashes match the files as supplied, and `source-inventory.json` maps every former name to its new stem. Originals were moved outside `public/` so the large PNGs are not shipped in the production build. `public/fashion-assets/` contains the 23 descriptively named WebP derivatives. No originals were deleted or overwritten.

## Encoding and inventory

| Stem | Supplied dimensions | Derivative widths | Source-size WebP bytes |
| --- | --- | --- | ---: |
| `offset-coat-walking-silhouette` | 1024 × 1536 | 320, 640, 1024 | 195,518 |
| `offset-coat-seated-editorial` | 1182 × 1330 | 320, 640, 1024, 1182 | 181,056 |
| `offset-coat-rear-walk` | 1024 × 1536 | 320, 640, 1024 | 152,912 |
| `offset-coat-stitching-close-up` | 1024 × 1536 | 320, 640, 1024 | 374,108 |
| `offset-coat-high-collar-landscape` | 1536 × 1024 | 320, 640, 1024, 1536 | 92,640 |
| `offset-coat-wall-portrait` | 1024 × 1536 | 320, 640, 1024 | 220,976 |
| `offset-coat-sculptural-sleeve-portrait` | 1024 × 1536 | 320, 640, 1024 | 144,256 |

`<stem>-<width>.webp` uses the existing Chromium canvas encoder at quality **0.90**, with high-quality resizing and no source cropping. No image is enlarged. Original aspect ratios are preserved in every derivative; the approved site frames perform their existing `object-fit: cover` crops. The narrow hero/first filmstrip frame crop some horizontal context from the 2:3 walking image, retaining the model’s face and central silhouette. This is a display crop, not a new source file or claimed generation resolution.

Seven supplied PNGs total **16,165,895 bytes**. Seven source-size WebPs total **1,361,466 bytes**, a **91.58% file-size reduction**. All 23 responsive variants total **2,267,454 bytes**. These are file-storage comparisons, not page-transfer or field-performance scores. The four active source-size assets total 903,594 bytes; browser choice depends on slot size and pixel density. Reserve files are available locally but are not requested by the production page.

The measured dimensions describe the supplied files only. Their generation model, prompts, native generation resolution, generation date and any upstream resizing were not provided. No claim of native high-resolution generation, exclusive copyright, stock licence or real-model release is added. Provenance is the user’s statement that these are AI-generated fashion photographs. Compression preserves the visible monochrome treatment; the existing approved contrast filter remains.

`photographs.ts` contains the generated responsive metadata for the four selected files. Intrinsic dimensions and meaningful alt text now travel with each image. The hero retains high fetch priority and eager loading; appropriate lower images remain lazy. Old provisional WebPs and all nine explorations are retained, but the production page no longer requests those provisional images.

## Garment markers and truthful descriptions

The same three numbered controls and legend/live-description interaction remain. Visible squares, 44px hit areas, selection styles, keyboard behaviour and focus states are unchanged.

| Marker | Visible feature | Position in the approved displayed detail frame |
| --- | --- | --- |
| 1 — Angled seam | Contrasting stitches along the diagonal seam | top 34%, left 57% |
| 2 — Folded volume | Dark recessed fold below the stitched edge | top 53%, left 46% |
| 3 — Fabric texture | Fibrous charcoal panel at lower right | top 83%, left 76% |

Positions were checked in desktop and mobile screenshots of the actual crop, not inferred from the source filename. Marker screenshots are in the evidence folders. The old shoulder-seam and dry-cotton descriptions were replaced because this macro does not establish a shoulder location or cotton composition. The coat’s collection note now says **charcoal fabric**. Existing fictional trouser/layer descriptions were not inferred from these coat pictures.

## Remaining assets and inconsistencies

- **Wide Trouser:** no dedicated, isolated product photograph. Walking pictures include trousers only as part of the styled outfit. No coat photograph is labelled as a trouser product image.
- **Shifted Layer:** no confirmed dedicated image. Layered coat panels do not prove that the separate named piece is pictured.
- The portraits and rear view vary in collar shape, sleeve opening, panel layout, hem length and apparent fabric grain. They support a fictional editorial collection, not verified views of a manufactured SKU. The two most divergent vertical portraits are reserved rather than used as exact detail views.
- The source name says wool, while earlier invented copy said cotton. Neither is reliable proof of fibre composition. Current coat/detail copy describes what can be seen and leaves fibre content unspecified.
- Final human acceptance, physical devices, screen readers, actual Safari application testing and field performance remain unverified. Automated WebKit is reported as an engine test.

## Verification

Fresh checks after integration:

- ESLint, standalone TypeScript, all tests, coverage, production build and Storybook build passed. **30 files / 80 tests**, including all 79 prior tests and one new photograph-role regression story. The first new role test used a RegExp attribute expectation that the test bridge did not match; replaced with explicit URL and text checks. No product defect or check bypass was involved.
- Three browser engines × 320, 375, 768, 1024 and 1440px passed in development and against the built preview. Checks cover photo URLs/widths/srcsets, original and derivative hashes, no upscaling, loaded images, marker selection/geometry/focus, menu, filmstrip, reduced motion, axe A/AA/contrast, overflow, local fonts, console errors and retained explorations.
- 123 baseline source/asset/config hashes and the approved base layout CSS remain intact. No shared API, dependency, package lockfile, production metadata, navigation or manifesto changes.
- The actual CI workflow was re-inspected and remains unchanged. No remote run was triggered. Existing Storybook empty-MDX and generated-chunk warnings remain.

| Coverage scope | Statements | Branches | Functions | Lines |
| --- | ---: | ---: | ---: | ---: |
| Production feature + root entry | 97.56% | 81.57% | 100% | 98.46% |
| Production runtime including Button | 97.67% | 85.10% | 100% | 98.55% |
| Repository-wide | 83.03% | 77.21% | 79.78% | 85.92% |

Root mount and historical exploration gaps remain included. Browser verification is not merged into instrumented coverage. Branch coverage remains below 90% and is not hidden. [Raw scope summary](coverage-summary.json) and the prior [baseline summary](baseline-coverage.json) are retained separately.

Screenshots: [desktop](built-evidence/chromium-1440.png), [mobile](built-evidence/chromium-375.png), [desktop markers](built-evidence/chromium-1440-markers.png), [mobile markers](built-evidence/chromium-375-markers.png). [Built results](built-evidence/browser-results.json); [development results](dev-evidence/browser-results.json).

## Changed files and reproduction

- Renamed/archived 7 originals, added 23 WebPs and `src/website/production/photographs.ts`.
- Updated `content.ts`, `RawFormPage.tsx`, `raw-form.css` and production stories for correct photographs, dimensions, alt text, marker positions and descriptions.
- Updated `docs/production/verify.mjs` with new asset/hash/format checks, current descriptions and marker screenshots.
- Added this review, source/asset inventories, preparation script, coverage snapshots and new evidence under `docs/production/photography/`.
- Updated the active roadmap/progress, production-review pointer and latest coverage summary. Earlier reviews, originals, tests and evidence remain available.

```bash
node docs/production/photography/prepare-images.mjs
node docs/production/verify.mjs http://127.0.0.1:4173 ./photography/built-evidence/
node docs/production/coverage-summary.mjs
```

The preparation script verifies original hashes, rejects upscaling and writes both the WebPs and their production metadata. No additional package is required.

Stop for human review. No commit, push or deployment without explicit approval.
