# UNCOMMON FORM — Stage 3 review

**Current photography update:** the seven supplied photographs have now been inspected, renamed, optimised and curated into the production site. See [photography review, mapping, current checks and screenshots](photography/REVIEW.md). The provisional-photo inventory and verification below are the preserved initial Stage 3 checkpoint; the linked photography record supersedes them for current assets and results.


The human creative director selected **Claude’s revised A — RAW FORM** from nine prototypes. Approved reference: `/exploration-claude.html?concept=raw`. This implementation promotes that composition to `/`; it does not select a new direction. Final visual and functional acceptance remains pending.

日本語: 承認されたRAW FORMを本番の入口へ移したでね。新しい写真と最終の見た目の承認は、まだ待っとるよ。

Simple English: The approved RAW FORM now runs at the main URL. New photographs and final human approval are still pending.

## Preview

- **Built production preview:** [http://127.0.0.1:4173/](http://127.0.0.1:4173/)
- Development: [http://127.0.0.1:5173/](http://127.0.0.1:5173/)
- Approved reference: [revised RAW FORM](http://127.0.0.1:5173/exploration-claude.html?concept=raw)
- All retained sets: `/exploration.html`, `/exploration-claude.html`, `/independent.html`.

Restart with `npm run dev` for development, or `npm run build` followed by `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` for the built site. Use the actual printed URL if the port changes. No deployment was performed.

## Implementation

The oversized OFF CENTRE title, asymmetric photograph/type layers, black/off-white/red palette, collection index, horizontal filmstrip with its typographic interruption, annotated garment, staggered manifesto and strike-through, cropped footer wordmark and full-screen mobile index are retained. The approved base layout CSS is present intact in the production stylesheet; feature-specific additions follow it. Exploration comparison chrome is absent from the production DOM.

The existing shared **Button** is reused through the public entry point. No shared APIs, source, stories or tests changed. Other primitives would impose a different composition; the full-screen navigation and photograph annotations remain local to the page. No packages were installed. All nine previous prototypes and assets remain available and byte-identical to the start-of-stage baseline.

Production refinements:

- Menu opens with focus on its first link; Escape returns focus to Index. Tab/Shift-Tab stay inside the visible menu controls. Main content and footer become inert, body scrolling is locked, and resizing to desktop closes the menu. Selecting a section focuses its destination. The menu is anchored to the actual header height.
- Filmstrip supports pointer controls, native horizontal/touch scrolling, Arrow Left/Right and Home/End. Reduced motion uses immediate scrolling and removes transitions. No automatic motion added.
- Photograph markers are actual 44px hit-target buttons, keeping the approved smaller visible squares. Markers and legend buttons share selection and a polite live description. The seam marker is aligned to the currently displayed crop (11% from top, 64% from left); sleeve and fabric markers remain on those visible areas. New photographs will require a fresh position review.
- Small captions, garment notes and disclaimers increase from 12 to 13px; mobile header metadata increases from 10 to 11px. Display type size, weight, line-height and tracking retain the approved treatment.
- Main page title, description and a separate brand favicon replace the starter metadata. The original favicon, App showcase source and showcase stories remain preserved. Historical exploration links labelled as the former root showcase now lead to the production homepage; their archived source has not been rewritten.

日本語: 操作は既存のButtonを使って、ページの構成は承認版のまま保っとるよ。

Simple English: Shared buttons handle the actions. The page keeps the approved layout.

## Asset inventory and pending photographs

New photography was not present in the checkout during implementation. The user’s separately prepared assets remain pending; no new image generation was commissioned and no stock images were substituted. Current production imagery is derived from the approved original AI-generated RAW FORM photographs. Generation prompts and original provenance remain in [the Stage 1 ledger](../uncommon-form/REVIEW.md#assets-and-provenance).

| Production asset in `src/website/production/assets/` | Pixels | Bytes | Source and subject |
| --- | --- | ---: | --- |
| `coat-0-320.webp` | 320 × 640 | 50,900 | `exploration-claude/assets/raw-0.jpg`; model walking in the coat |
| `coat-0-512.webp` | 512 × 1024 | 125,886 | Same, native source width |
| `coat-1-320.webp` | 320 × 640 | 38,314 | `raw-1.jpg`; seated coat study |
| `coat-1-512.webp` | 512 × 1024 | 103,644 | Same, native source width |
| `coat-2-320.webp` | 320 × 640 | 38,386 | `raw-2.jpg`; sleeve seam/fabric detail |
| `coat-2-512.webp` | 512 × 1024 | 106,668 | Same, native source width |

All six files total **463,798 bytes**, 21.96% less than the six corresponding approved JPEG variants (594,272 bytes). This is file-size comparison, not a page-transfer or field-performance measurement. Encoding uses WebP quality 0.90 through the installed Chromium canvas encoder, with no crop or upscaling. The source width is **512px**, not native high resolution. Visual inspection checked composition and texture after encoding.

`content.ts` owns the production image imports and `srcset`. Figures retain the approved aspect ratios and images have intrinsic width/height. The hero is eager with high fetch priority; appropriate lower images are lazy. All alt text describes the actual coat photos. The collection image is explicitly captioned **Look 02 — Offset Coat**. Wide Trouser and Shifted Layer remain text entries: neither has a dedicated photograph, and no coat frame is presented as one. Replacement work should update imports, intrinsic sizes/srcset, alt text and marker coordinates, then repeat crop and keyboard checks.

The generated photographs carry no third-party stock licence or real-model-release claim. They remain provisional production assets pending the new shoot and human review. Their garment details are not verified manufacturing specifications. No exclusive copyright or independent legal clearance is asserted.

### Fonts

The approved Helvetica Neue/Helvetica display remains first in the stack. **Arimo** is a locally hosted fallback before Arial where those system fonts are absent; no remote font request occurs at runtime. Arimo is described by its author as Arial-metric-compatible. It is supplied under the **SIL Open Font License 1.1**, with the full licence included. Font files are unmodified official distributions; no proprietary Helvetica file is redistributed.

| File under `public/fonts/` | Bytes | SHA-256 |
| --- | ---: | --- |
| `Arimo-Regular.woff2` | 180,164 | `e8bcd8a8d8686ccf4918fe42cfae32a207c8d5cbe9e2e470b452df7e50ddc79c` |
| `Arimo-Bold.woff2` | 182,332 | `aa46ca497a25f3c52fc71f4d92cc8565a38bad9b435c3941ce19bfeaca2ca068` |
| `Arimo-OFL.txt` | 4,383 | `c46fda6859efb80c0a3c1faa868908a3d2fcb26eb7fd9602d73bebeec21bca3a` |

Verified 7 December 2026 against [the author’s repository](https://github.com/googlefonts/Arimo), [official licence](https://github.com/googlefonts/Arimo/blob/main/OFL.txt), and [official webfont directory](https://github.com/googlefonts/Arimo/tree/main/fonts/webfonts). The exact downloaded font bytes are identified above. The local fallback is deliberately not preloaded on platforms using the approved system face; `font-display: swap` applies when needed. The mono captions keep the approved system mono stack.

## Verification and coverage

All inherited tests remain, with two new production interaction stories. Fresh results are in [PROGRESS.md](../PROGRESS.md); complete counts are below. The native Storybook documentation tools were used for discovery, Button Docs and the selected RAW FORM story. Story-instruction/preview/test-run MCP tools were not exposed; repository commands and Playwright supplied verification.

| Check | Result |
| --- | --- |
| ESLint before and after builds | Passed |
| Standalone TypeScript `tsc -b` | Passed |
| All tests | 30 files / **79 tests passed**, including all 77 inherited tests |
| All-project coverage | 30 files / 79 tests passed; no thresholds lowered |
| Production build | Passed; root production and all three exploration entries emitted |
| Storybook build | Passed; existing empty MDX glob and generated large-chunk warnings remain |
| Browser verification | Chromium, Firefox and WebKit × 320, 375, 768, 1024, 1440px; 15 cases passed in development **and 15 against the built preview**; results saved separately |
| Axe WCAG A/AA checks | No violations in tested page and open-menu states |
| Console/page errors | None in completed browser runs |
| Preservation | 123 source/asset/config files match recorded SHA-256 baseline |
| CI | Actual workflow inspected; no remote run triggered |

Coverage is derived from one full coverage run, without excluding earlier explorations or unexecuted mounts:

| Scope | Statements | Branches | Functions | Lines |
| --- | ---: | ---: | ---: | ---: |
| Production feature **and root mount** | 97.59% | 81.57% | 100% | **98.48%** |
| Production runtime including shared Button | 97.70% | 85.10% | 100% | **98.57%** |
| Entire configured repository scope | 83.06% | 77.21% | 79.78% | **85.95%** |

The production statements and lines exceed the 90% aim. Branch coverage is below 90%; the remaining branches include reference/null guards, menu-event alternatives and motion/layout edge paths. Browser runs exercise both motion preferences but are not added to the instrumented totals. The root `src/main.tsx` mount is **0% in story coverage** and remains explicitly included. Historical comparison pages and exploration mounts also remain in repository totals. [Machine-readable coverage summary](coverage-summary.json) lists the exact files and counts. The aggregation script checks its line totals against the runner’s Clover report; no package was added to compute summaries.

Browser scripts verify keyboard skip navigation, desktop/mobile links, focus destination and trapping/restoration, resize cleanup, filmstrip controls and keys, all markers and live descriptions, 44px hit targets, marker bounds, image loading/srcset, no unintended heading/control/document overflow, hover, both motion preferences, contrast through axe, local font loading and continued exploration access. WebKit on macOS uses Option-Tab to include links, matching that platform’s keyboard setting; ordinary Tab is also used within the menu trap. These are automation-engine results, not physical-device or VoiceOver certification.

## Screenshots and reproduction

Built production screenshots are in [built-evidence](built-evidence/), with desktop/full mobile pages, normal viewport heroes and the open mobile menu for each browser. Development evidence is in [evidence](evidence/).

- [Desktop page](built-evidence/chromium-1440.png)
- [Mobile page](built-evidence/chromium-375.png)
- [Mobile navigation](built-evidence/chromium-375-menu.png)
- [Built browser results](built-evidence/browser-results.json)
- [Development browser results](evidence/browser-results.json)

Run:

```bash
node docs/production/verify.mjs
node docs/production/verify.mjs http://127.0.0.1:4173 ./built-evidence/
node docs/production/coverage-summary.mjs
```

`prepare-images.mjs` can reproduce the provisional WebP variants from the preserved JPEGs. `asset-inventory.json` records dimensions, sizes, sources and no-upscale status. `preserved-baseline.json` records the starting hashes.

## Files created and modified

Created:

- `src/website/production/RawFormPage.tsx`, `content.ts`, `raw-form.css`, `RawFormPage.stories.tsx` and six WebP files under `assets/`.
- `public/uncommon-form.svg`; `public/fonts/Arimo-Regular.woff2`, `Arimo-Bold.woff2`, `Arimo-OFL.txt`.
- `docs/production/REVIEW.md`, `prepare-images.mjs`, `verify.mjs`, `coverage-summary.mjs`, `asset-inventory.json`, `coverage-summary.json`, `preserved-baseline.json`, and screenshot/JSON evidence directories.

Modified:

- `src/main.tsx`: production mount.
- `index.html`: production metadata and separate favicon.
- `vite.config.ts`: adds `src/main.tsx` to coverage; preserves every existing test project and build input.
- `docs/ROADMAP.md`, `docs/PROGRESS.md`: current approval and implementation record; historical entries retained.

## Remaining limits and review gate

New original photographs, dedicated Wide Trouser and Shifted Layer photographs and final asset approval are pending. Current coat frames are only 512px wide and vary in generated garment detail. No artificial enlargement was used. A final image replacement needs marker/crop review and fresh affected tests.

Screen-reader, physical-device and field-performance testing remain unverified. WebKit automation is not a full Safari release test. System-font rendering can vary across platforms. The multi-entry build retains a shared JS chunk (363.66kB, 111.90kB gzip); this is a local build measurement, not field performance. Existing Storybook chunk warnings remain. No authentication, commerce or backend was introduced.

Stop for human review. No commit, push or deployment is authorised or performed.
