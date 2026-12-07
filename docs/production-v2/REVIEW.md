# RAW FORM — final production review

The human creative director approved RAW FORM V2's visual direction and authorised promotion. The colour experience now runs at `/`. The human creative director has now approved the final design and functionality and authorised the final local commit. Push and deployment remain unauthorised.

[Final approval and fresh pre-commit checks](COMMIT-REVIEW.md). Earlier implementation timings below are retained as historical verification.

## Preview and preservation

**Current built preview: http://127.0.0.1:4174/**. Run `npm run dev` for development, or `npm run build` followed by `npm run preview -- --host 127.0.0.1` for a built preview; use the actual port printed by Vite. Port4173 was already occupied in this session, so the new preview uses 4174.

| Route | Purpose |
| --- | --- |
| `/` | Approved colour production experience |
| `/monochrome.html` | Archived previous monochrome production experience |
| `/raw-form-v2.html` | Retained colour exploration entry |
| `/exploration.html` | Original three concepts |
| `/exploration-claude.html` | Revised three concepts |
| `/independent.html` | Independent three concepts |

The production page reuses the approved V2 component and its unchanged CSS, assets, typography and layout. The only visible removal is the exploration/archive link in the production footer; the exploration entry retains it with the correct archive URL. Accessible navigation names no longer include the internal version number. Shared Button/Tabs APIs and all earlier tests are preserved. No new dependency or shared-component refactor.

[Hero comparison](visual-comparison.json): final Chromium screenshots at 375px and1440px are byte-identical to the approved V2 hero screenshots. Desktop and mobile full pages were also visually inspected. [Preservation baseline](preserved-baseline.json) verifies 325 earlier source, asset and evidence files, including the monochrome composition/styles, shared library, all earlier explorations and archived review evidence. Root HTML/mount are intentionally promoted; a new mount/HTML retains the monochrome experience.

日本語: 承認された見た目をそのまま本番の入口にしたでね。モノクロ版は別URLに残したよ。

Simple English: The approved design now runs at the main URL. The monochrome version has its own archive URL.

## Firefox investigation and resolution

Reproduced the earlier 320px crash on unchanged V2. Firefox 159.0's content process exited with signal 11 while Playwright resolved the **page-wide** `getByRole('region', { name: /Cinematic lookbook/ })` query after collection selection. A DOM locator completed the same interaction and scroll. Disabling scroll snapping, changing `display: contents`, removing hero isolation and disabling Ion compilation did not resolve the page-wide query crash. An exact accessible-name query also failed.

Scoping the same accessible-role query to `#v2-lookbook` resolved the automation crash with **default Firefox settings**. The region's accessible name, role, keyboard interaction, focus and axe checks remain tested; no website CSS or accessibility semantics were removed to hide the issue. This is a verification-tool/engine trigger isolated experimentally, not a claim to have patched Gecko itself. Retained [diagnostic script](diagnose-firefox.mjs), `firefox-*.json` before/after results and [five-width Firefox report](firefox-evidence/browser-results.json). The final complete three-engine run also passed at 320px. A new 320px production interaction story covers collection-to-lookbook keyboard use; the browser script is the Firefox regression check.

## Verification results

| Fresh check | Result |
| --- | --- |
| ESLint before and after builds | Passed |
| Standalone `npm exec --no -- tsc -b` | Passed |
| `npm test` |31 files / **85 tests passed**, 10.94s |
| `npm run test:coverage` |31 files /85 tests passed, 18.71s |
| `npm run build` | Passed; all six HTML entries included |
| `npm run build-storybook` | Passed; inherited no-MDX and generated large-chunk warnings remain |
| Final built browser verification | **15 passed cases**, Chromium 159.0.8154.6, Firefox 159.0, WebKit 27.2 at 320/375/768/1024/1440px |
| Browser scope | Mobile disclosure/Escape, native anchor focus, visible focus, collection selection, all six frames, wraparound/arrows/Home/End, detail tabs, axe, reduced motion, natural-colour responsive WebPs, image loading, stable frame geometry, overflow, console errors and retained routes |
| Preservation |325 pre-existing file hashes plus all eight original-image and 24 derivative hashes match; no upscale |
| Actual CI workflow | Inspected and unchanged; no remote CI run claimed |

[Final browser evidence and versions](built-evidence/browser-results.json). Browser automation is separate from instrumented coverage. Automated axe checks reported no violations in the tested states; this does not establish full accessibility conformance or measure every contrast boundary over photography.

| Coverage scope | Statements | Branches | Functions | Lines |
| --- | ---: | ---: | ---: | ---: |
| Current production feature, root mount and retained V2 preview mount |95.91% |87.87% |100% |94.28% |
| Above including shared Button/Tabs |96.61% |88.88% |100% |95.45% |
| Whole repository, including archives |84.18% |78.51% |81.55% |86.57% |

[Coverage summary and exact file lists](coverage-summary.json). No exclusions were added. Both current entry mounts remain unexecuted by component stories and are counted. Repository scope also includes the archived monochrome mount and historical untested code. Branch coverage remains below 90%; defensive thumbnail-ref guards and some event/motion alternatives remain uncovered by instrumentation. Browser reduced-motion checks are not added to these percentages. The 85 tests comprise the previous 83 plus320px production and preserved-exploration tests.

## Images, performance and stability

The existing 24 WebPs and local Anton/OFL files are unchanged. Responsive hero preloading now starts the selected 640px or 1024px request from HTML, before React mounts. Its `imagesrcset`/`imagesizes` match the rendered image. Other images retain lazy loading and explicit intrinsic dimensions. No mockup, whole collage, remote image or remote font is requested by production.

[Cold-load lab evidence](performance-results.json), Chromium DPR 1, 40ms latency and 1.6Mbps download, cache disabled, no CPU throttle:

| Width | LCP sample | CLS session score | Initial resource transfer | Section geometry after lazy images |
| --- | ---: | ---: | ---: | --- |
|375px |1932ms |0.00405 |714,053 bytes | Stable within 1px |
|1440px |4352ms |0.01281 |852,029 bytes | Stable within 1px |

Hero request starts at 71/56ms respectively, versus 1359/1363ms in the earlier non-preloaded samples. Only one selected hero resource is downloaded; below-fold loading is browser-scheduled. No failed or external requests. The cold desktop sample remains slow on this constrained connection; it is a performance limitation, not a passing field Core Web Vitals claim. These are single local samples with other checks running, not a controlled benchmark or a guaranteed before/after speed gain. Small initial layout shifts remain. The initially loaded image count depends on lazy-loading distance and cache reuse within the page. No image-load-induced section displacement was measured.

## Photography limitations

[Original-name mapping, dimensions, roles and hashes](../raw-form-v2/source-inventory.json) · [WebP and crop inventory](../raw-form-v2/asset-inventory.json) · [Preserved originals](../raw-form-v2/originals/).

Six supplied campaign photographs measure 1024×1536; collage crops are only 417–625px wide. They can look soft at larger/high-DPR display sizes; no artificial upscaling or native high-resolution generation claim is made. All originals remain preserved. Dedicated Wide Trouser and Shifted Layer photographs are missing. Collection images are named Structure/Volume/Drape studies, not falsely assigned product SKUs. Collar, buttons, layered panels and drape vary across the generated photographs; the back study is not claimed as the exact reverse of every look. Fibre content is unspecified. Generation model, prompts, native generation resolution and additional rights documentation were not supplied. No new third-party fashion imagery was added. The local Anton font retains its supplied SIL OFL attribution and license.

## Screenshots

- [Desktop hero](built-evidence/chromium-1440-hero.png) · [Desktop full page](built-evidence/chromium-1440.png)
- [Mobile hero](built-evidence/chromium-375-hero.png) · [Mobile full page](built-evidence/chromium-375.png) · [Mobile menu](built-evidence/chromium-375-menu.png)
- [Firefox mobile](built-evidence/firefox-375.png) · [WebKit mobile](built-evidence/webkit-375.png)

## Files changed in this step

- Promoted `src/main.tsx` and `index.html`; added responsive hero/font preload to production HTML.
- Added `monochrome.html` and `src/website/production/main.tsx`; registered the archive in `vite.config.ts`. Previous monochrome component/assets/stories remain unchanged.
- Updated `src/website/raw-form-v2/RawFormV2.tsx`, its preview `main.tsx` and colocated stories: optional exploration footer, customer-facing navigation names, two interaction stories and current docs. No CSS/image/font changes.
- Updated `README.md`, `docs/PROGRESS.md`, `docs/ROADMAP.md`; added this `docs/production-v2/` review, preservation baseline, diagnostics, browser/performance/coverage scripts and evidence. Existing V2/production review records remain historical and unchanged.

Final human visual and functional approval has been received. Physical-device checks, screen readers, the full Safari application, field performance and an upstream fix for the Firefox page-wide-query trigger are unverified. No authentication, checkout or backend was added. The final local commit is authorised; do not push or deploy.
