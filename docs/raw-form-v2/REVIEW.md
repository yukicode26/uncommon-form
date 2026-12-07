# RAW FORM V2 — human design review

This is a separate colour exploration, not an approved production replacement. No commit or deployment has been made.

## Preview and direction

Run `npm run dev` and open **http://127.0.0.1:5173/raw-form-v2.html**. For the built version, run `npm run build` and `npm run preview -- --host 127.0.0.1`; open **http://127.0.0.1:4173/raw-form-v2.html**. The monochrome website remains at `/`; all nine earlier explorations retain their existing entry points.

The supplied website mockup guides the oversized deep-red condensed type, seated campaign hero, warm paper, moss/concrete setting, photographic collection and large footer. It is rebuilt as responsive HTML, never displayed as a flat website image. Natural photographic colour is retained. The header and mobile title placement provide readable navigation and keep the model's face clear. Mobile collection studies form a horizontal strip rather than a long stack.

Collection studies select contextual editorial copy. The six-frame lookbook supports thumbnails, previous/next, wraparound and Arrow/Home/End keys. Fabric/Collar/Back tabs reveal real collage crops with qualified descriptions. The mobile navigation supports Escape and focus restoration; native anchors handle destination focus. There is no autoplay, decorative zoom or invented shopping functionality. Reduced motion disables transitions.

日本語: 自然な色、深い赤の文字、コンクリートの質感でまとめた別案だがね。今の本番は変えとらんよ。

Simple English: This separate version uses natural colour, deep red type and concrete textures. The current production site is unchanged.

## Asset inventory

All eight supplied files were visually inspected. Their renamed, byte-identical originals are preserved in [originals](originals/). [Source inventory](source-inventory.json) maps original filenames and hashes; [asset inventory](asset-inventory.json) records dimensions, crop rectangles, output sizes and hashes.

| Preserved descriptive name | Purpose |
| --- | --- |
| raw-form-v2-design-mockup.png | Primary visual reference only; no runtime image |
| campaign-detail-collage.png | Three isolated fabric/collar/back crops; never rendered whole |
| campaign-seated-steps.png | Priority hero and lookbook frame 01 |
| campaign-seated-hand-portrait.png | Lookbook frame 02 |
| campaign-standing-full-length.png | Structure collection study and frame 03 |
| campaign-column-lean.png | Volume collection study and frame 04 |
| campaign-sculptural-mid-portrait.png | Drape collection study and frame 05 |
| campaign-high-collar-close-up.png | Manifesto portrait and frame 06 |

Six individual sources measure 1024×1536; collage 1536×1024; mockup 1184×1328. WebP quality is 0.90, with 320/640/1024px full-frame variants and 320/native-width detail crops, never upscaled. There are 24 outputs, totalling 2,431,834 bytes. The six source-size WebPs total 1,413,044 bytes versus 14,736,591 bytes for the corresponding PNGs (90.41% smaller). This is an encoding comparison, not a page-load measurement. Intrinsic dimensions, responsive sources, hero priority and lower-image lazy loading are provided. Reproduce with `node docs/raw-form-v2/prepare-assets.mjs`.

Supplied images are user-described AI-generated originals. Generation prompts, model, native render resolution and additional rights documentation were not supplied. No third-party fashion campaign images were added. Collar, buttons, panel construction and drape vary between generated views: these are editorial studies, not a claim that every image depicts an identical product. No dedicated Wide Trouser or Shifted Layer image is assigned. Fibre composition is unspecified. The 417–625px-wide collage crops are suitable for these previews; larger dedicated detail photographs would be needed for enlarged product inspection.

Anton is hosted locally with its SIL Open Font License: [official license](https://github.com/google/fonts/blob/main/ofl/anton/OFL.txt), [upstream metadata](https://github.com/google/fonts/blob/main/ofl/anton/METADATA.pb). Copyright 2020 The Anton Project Authors. Font and license are isolated under `public/fashion-assets-v2/fonts/`; body text uses system fonts. No remote font request is required.

## Changes

- Added `raw-form-v2.html` and the isolated `src/website/raw-form-v2/` page, styles, generated image data, mount and interaction stories.
- Reused Button and Tabs through the shared public component entry. Shared APIs, styles and tests were not changed; page composition stays outside the library.
- Added Vite's `rawFormV2` build input, without replacing existing entries or changing coverage scope.
- Added V2 asset originals, optimized files, inventories, reproducible preparation/verification/coverage scripts and review evidence. Updated the active roadmap and progress log.
- Verified hashes for 258 pre-existing production, exploration, shared-library and archive files against the pre-change baseline.

## Verification

Fresh final source checks: ESLint, standalone TypeScript, `npm test` (31 files / 83 tests; 11.78s), coverage (83 tests; 23.95s), production build and Storybook build passed. Final lint is also run after builds. Storybook retains existing no-MDX and generated chunk-size warnings. The actual CI workflow was inspected, unchanged; no remote CI run is claimed.

| Instrumented scope | Statements | Branches | Functions | Lines |
| --- | ---: | ---: | ---: | ---: |
| V2 feature plus its entry | 97.91% | 86.66% | 100% | 97.05% |
| V2 including shared Button/Tabs | 98.27% | 88.09% | 100% | 97.67% |
| Whole repository | 84.33% | 78.27% | 81.55% | 86.77% |

[Coverage details](coverage-summary.json) retain unexecuted entry mounts and earlier exploration gaps; no code was excluded to raise these figures. The existing production implementation is unchanged; its prior dedicated coverage evidence is retained in `docs/production/`.

Built Chromium and WebKit are checked at 320, 375, 768, 1024 and 1440px: menu, focus, collection selection, all six frames, keyboard control, all detail tabs, responsive image loading, reduced motion, automated axe checks, overflow and console errors. [Final browser report](final-evidence/browser-results.json) records results and versions. Automated axe checks do not establish complete accessibility conformance, particularly text over photography.

**Firefox remains unresolved:** its installed Playwright engine repeatedly crashes at 320px after collection selection while moving into the lookbook (`locator.evaluate: Page crashed`, verification line 87). A smaller navigation/selection/scroll diagnostic completed, but the full sequence did not. Firefox is not marked passed or unavailable. Chromium/WebKit results do not substitute for this failure. A delayed native-anchor focus race found during testing was fixed; assertions were retained. An accessible-name mismatch between visible `01` and `Frame 1` was corrected to `Frame 01`.

## Screenshots and remaining review

- [Desktop hero](final-evidence/chromium-1440-hero.png) · [Desktop full page](final-evidence/chromium-1440.png)
- [Mobile hero](final-evidence/chromium-375-hero.png) · [Mobile full page](final-evidence/chromium-375.png) · [Mobile menu](final-evidence/chromium-375-menu.png)

Human design acceptance is pending. Firefox full-sequence verification, physical devices, screen readers, the full Safari application and field performance remain unverified. Supplied image resolution, construction consistency and missing dedicated product photos remain asset limitations. Stop here for human review; production replacement, commit and deployment require explicit approval.
