# UNCOMMON FORM — Project 08 progress

## Current state

**Final cinematic motion and enhanced parallax are approved by the human creative director.** The local commit is authorised with the exact message `feat: enhance cinematic motion and parallax effects`. [Approved motion, frames and results](motion/parallax-v2/REVIEW.md). Baseline `9ce3978` remains preserved in history; previous monochrome production, static V2 preview, all nine explorations, assets, shared APIs and accessibility features are retained. No push or deployment is authorised.

## Final motion approval and commit — 8 December 2026 Melbourne

- User explicitly approved the final motion refinement including enhanced parallax, requested documentation updates and the exact commit message above, and required a clean working tree after committing. No runtime, visual, interaction or accessibility changes during closeout. Human correction rounds remain 1; this step records final acceptance, not another redesign.
- Reviewed actual Git state/history, current roadmap/progress, approved animation snapshots, source diff, stored browser/coverage results and actual CI workflow. The current motion verifier now checks that the approved commit is an ancestor of HEAD rather than requiring exact HEAD equality, so it remains usable after this authorised commit. Historical first-round verifier/evidence remain identified as snapshots. No baseline hashes removed or exclusions added.
- Prior approved verification: 87 tests; motion 15 plus production regression 15 cases in Chromium/Firefox/WebKit at all five requested widths; preserved hero/type/hover rules, live reduced-motion and keyboard/focus/overflow checks. Fresh commit checks and remaining limits are recorded in [commit review](motion/parallax-v2/COMMIT-REVIEW.md). Photo limits, constrained-network performance, device/screen-reader/full-Safari gaps and earlier setup retry remain documented.
- Fresh closeout: 31 files/87 tests passed (12.60s), coverage 87 tests passed (30.01s), lint before/after builds, standalone TypeScript, production build and Storybook build passed. Repository S/B/F/L 85.57/80/82.56/87.78%; no exclusions added. Browser evidence is reused from the approved review, not labelled fresh. 454 baseline hashes and 8 approved motion rules match; targeted credential/artifact scan had no findings. Existing warnings remain. Baseline/photo/shared-component preservation and staged-content/secret/artifact/whitespace review accompany the final commit. Build, dependency and coverage outputs remain ignored. No packages installed or Git configuration changed. Git metadata writes use the environment's required permission; the user has explicitly authorised this local commit. Start recorded 2026-12-07 21:19:38 UTC (8 December 08:19:38 Melbourne); actual earlier start, active duration and permission-dialog count unrecorded. No push, deployment or remote CI run. **Next: confirm clean working tree; separately authorised release only.**

日本語: 強めたパララックスも最終承認をもらったでね。承認済みの見た目と操作は変えず、指定のメッセージでローカルに保存するよ。

Simple English: Final motion is approved. The authorised commit preserves the design, interactions and accessibility. No push or deployment.

## Parallax correction — 8 December 2026 Melbourne

- User approved hero/type/hover, rejected parallax as too subtle, and requested approximately 60–100px movement on larger screens, additional editorial use, safe image edges/crops/layout and preserved mobile/reduced-motion support. Read current roadmap/progress, actual Git/source state, exports/guide and existing tests. Reused Button/Tabs; no shared API, dependency, photography, typography, layout-size or colour changes. Protected approved CSS rules/keyframes verbatim in a snapshot; headline normal/reduced-motion hero frames still match approved production at 375/1440px.
- Replaced section-centre 24px scaling with image-centre progress across 70% viewport height. Full travel: construction 100px (−24…+76, tab clearance 10px); manifesto 80px (±40, supporting copy follows to keep 45px gap); newly added lookbook 60px (±30, opposite direction, filmstrip gap at least 5px). Previous translation is removed from geometry to avoid feedback. Existing IO/passive-scroll/coalesced rAF machinery retained; native scrolling, no idle loop, no scaling/extra crop. Mobile/touch gate and live reduced-motion/resize cleanup unchanged. Images move intact within existing whitespace; controls stay stationary.
- Fresh focused 7 stories pass. Final full 31 files/**87 tests passed**, 8.59s; coverage 87 tests passed, 18.50s. An earlier full run failed at iframe initialisation after 60s (25 files/63 tests completed), while other checks ran; standalone retry passed without assertion/timeout changes. Final lint, standalone TypeScript, production and Storybook builds pass; inherited no-MDX/large generated-chunk warnings remain.
- Final motion 15 and production-regression 15 cases pass in Chromium 159.0.8154.6, Firefox 159.0, WebKit 27.2 at 320/375/768/1024/1440px. Added measured travel, native scroll differential, unit image scale/frame coverage, adjacent-content clearance and unchanged document-height assertions. At 1440px all engines measure ~100/80/60px. Final desktop endpoints visually inspected; first local review found tight nonoverlapping caption/tab gaps, refined spacing and reran all browser checks. Hero/type/hover rules preserved; 325 original and 454 baseline file hashes pass. HEAD unchanged; no remote CI run. Existing CI/configuration preserved by hash.
- Production S/B/F/L 98.03/92.45/100/97.46%; including shared Button/Tabs 98.21/92.30/100/97.72%; repository 85.57/80/82.56/87.78%, same scope/no new exclusions. Existing story now requires >10px differential on 120px scroll. New evidence under `docs/motion/parallax-v2/`; initial motion review/evidence retained as history. Canonical Chromium screenshots retained; other new browser screenshots moved to temporary storage to avoid redundant assets.
- Final cold local Chromium sample 40ms/1.6Mbps, DPR 1:375px LCP1972ms/CLS0.00382;1440px LCP4368ms/CLS0.01213; no failed/external requests or measured image-load displacement. Initial transfer +274 bytes versus first motion sample; no new images/dependencies. Single-sample/field/device limitations and photography limits remain documented.
- First recorded time **2026-12-07 13:25:59 UTC** (8 December 00:25:59 Melbourne); final evidence recorded **13:34:43 UTC**, 8m44s including tools/waits; actual earlier start, active time and permission-dialog count unrecorded. Human design correction rounds: **1** (parallax too subtle), separate from test/setup retry and local spacing refinement. Approved local browser execution used. No installation, commit, push or deployment. **Next: human parallax review.**

日本語: ヒーローとホバーは承認どおりに保って、写真の動きだけ100・80・60pxに強めたでね。切り抜きと注釈の間隔を保って、レビューを待っとるよ。

Simple English: Approved animations are unchanged. Parallax now travels 100, 80 and 60px. Human review is pending.

## Motion refinement — 8 December 2026 Melbourne

- User requested subtle hero entrance, selected image parallax and slow collection hover zoom while preserving the approved visual design, accessibility and mobile performance. Read actual Git state/history, roadmap/progress, public exports/guide, Storybook docs and source; working tree started clean at `9ce39786d2e3e2fed099db7adc700358d577a972`. Baseline manifest protects 454 unchanged files. GitHub push is user-reported, not newly fetched/verified. No Git mutation this task.
- Reused public Button/Tabs without API changes; no new dependency or shared primitive. Production opts into a local `motion` prop. CSS: 900ms image reveal/1.8% initial scale and visible 760ms title lines with 80/180ms starts; 1.6s hover to 1.025 scale. Local IntersectionObserver/passive-scroll/rAF effect moves construction/manifesto photographs by at most 12px without changing layout/crops. Only visible desktop fine-pointer sections update; no idle loop or scroll interception. Mobile/touch omits parallax/hover. Live reduced-motion and resize clean up work/offsets; reduced motion keeps the static design. Existing exploration remains motion-free.
- Fresh checks: focused 7 V2 stories pass; full 31 files/**87 tests** pass, 19.94s; coverage 87 tests, 25.63s. ESLint before/after builds, standalone TypeScript, production build, Storybook build passed; inherited no-MDX/generated-chunk warnings remain. Existing production regression 15 cases and motion-specific 15 cases pass in Chromium 159.0.8154.6/Firefox 159.0/WebKit 27.2 at 320/375/768/1024/1440px. Keyboard/menu access during entrance, actual CSS timing/opacity, hover reversal, parallax/tab replacement, native scroll, touch/reduced-motion/resize cleanup, axes/overflow, console and archives checked. Actual CI workflow inspected unchanged; no remote run claimed.
- Production S/B/F/L **97.93/91.83/100/97.29%**; including shared Button/Tabs **98.13/91.80/100/97.59%**; repository **85.45/79.72/82.56/87.65%**, same scope with mounts/archive gaps retained and no new exclusions. Two new interaction stories; previous 85 retained. Existing 325 and additional 454 preservation hashes pass. Chromium 375/1440 hero screenshots are byte-identical to approved production both after normal entrance and with reduced motion. Sampled desktop/mobile frames visually inspected; timing/intensity acceptance remains human-owned.
- Motion-enabled cold lab at 40ms/1.6Mbps, DPR 1:375px LCP1944ms/CLS0.00382;1440px LCP4364ms/CLS0.01213; no failed/external requests or measured lazy-image section displacement. Initial transfer increased 840 bytes; no additional photos/dependencies. Single local samples, no controlled speed or field-performance claim. Desktop constrained-network limitation and original photo resolution/construction/missing-product limits remain. Physical devices, low-end GPU/battery, screen readers and full Safari unverified.
- Verification fixes only: screenshot URL pathname encoded the space in the project folder; changed to fileURLToPath, moved only generated screenshots to the correct folder and reran all 15 motion cases. Moved pointer off the desktop nav before pixel comparison so its hover underline did not create a false difference. No runtime test failure, design correction round or weakened assertion. New evidence is isolated under `docs/motion/`; prior records unchanged.
- First recorded time **2026-12-07 13:10:18 UTC** (8 December 00:10:18 Melbourne); final verification recorded **13:19:45 UTC**, 9m27s including tools/waits; actual earlier start and active coding time unrecorded. Approved outside-sandbox browser execution and moving mistakenly saved generated screenshots used; permission-dialog count unrecorded. No installation, commit, push or deployment. **Next: human motion review.**

日本語: 承認済みの見た目を保ったまま、控えめな動きを足したでね。元のコミットはそのまま残して、レビューを待っとるよ。

Simple English: Subtle motion is ready for review. The approved baseline is unchanged. Nothing new has been committed or deployed.

## Final approval and commit checks — 8 December 2026 Melbourne

- User explicitly approved final production design/functionality and requested the final commit, with documentation/assets/tests current, temporary-file/secret/build-artifact checks and archives preserved. The approved design is frozen; no runtime or visual changes in this closeout.
- Fresh lint before/after builds, standalone TypeScript, production and Storybook builds passed. `npm test`:31 files/85 tests,16.18s; coverage:85 tests,12.86s. Production S/B/F/L95.91/87.87/100/94.28%; including shared Button/Tabs96.61/88.88/100/95.45%; repository84.18/78.51/81.55/86.57%. No exclusions or dependency/lockfile/CI changes.
- Fresh three-engine built verification:15 cases at320/375/768/1024/1440px passed;325 preserved-file hashes and all image hashes/no-upscale checks passed. Existing screenshots remain; redundant new verification screenshots moved to temporary storage outside the repository, retaining the final JSON. Performance numbers remain the earlier measured lab samples, not rerun or field results.
- Reviewed Git candidate paths/content for temporary/build files, common credential tokens, private keys and credential URLs: no findings. Build/dependency/coverage output remains ignored. Photo originals and historical evidence are intentional archives, not accidental build artifacts. All previous explorations and shared tests preserved. No active Git hooks/custom hooks path found. Final staged-content audit and whitespace check accompany the local commit.
- Staged audit initially found original trailing spaces in the two upstream OFL notices and CRLF normalisation of Anton. Added `.gitattributes` rules scoped to those licenses, refreshed their staged content, and verified all325 baseline hashes directly against Git's index with zero mismatches. Both licenses preserve exact original bytes; staged whitespace check then passed. No source whitespace checks were suppressed.
- Final approval resolves the previous human-review gate. Photography resolution/construction/missing-product limitations, constrained-network performance, coverage gaps and unverified physical-device/screen-reader/full-Safari checks remain documented. Existing Storybook warnings retained. No upstream Gecko fix or remote CI claim.
- First recorded time2026-12-07 12:59:29 UTC (23:59:29 Melbourne); fresh browser checks completed13:01:32 UTC (8 December00:01:32); final staged preservation checks passed after13:03:58 UTC. Actual earlier start, active coding time and permission-dialog count unrecorded. Git staging/commit requires the environment's protected-repository permission; user has explicitly authorised the commit. No package installation or new design correction round. **Next: separately authorised release work only; do not push or deploy.**

日本語: 見た目と動作の最終承認をもらったでね。残る制限を記録して、ローカルの最終コミットにまとめるよ。デプロイはせんよ。

Simple English: The final design and functionality are approved. The local commit is authorised. Deployment is not authorised.

## Final colour production — 7 December 2026

- **Approval and scope:** user approved the V2 visual direction and explicitly authorised promotion, a monochrome archive, removal of exploration controls, Firefox investigation and full QA. Read actual Git state/history (`edd6a6c`; extensive pre-existing uncommitted work), roadmap/progress, public exports/guide, current source and Storybook Button/Tabs docs. Reused public Button/Tabs; no shared API, dependency or CSS changes. Final human visual/functional acceptance is still pending; no new human design correction round.
- **Implementation:** root mount renders the approved V2 component. New `monochrome.html` and archived composition mount preserve previous production; Vite builds all six entries. Optional exploration footer is off by default and remains on the retained V2 preview, linking to the correct archive. Removed internal V2 wording from accessible navigation names. Added responsive hero preload beside local-font preload. Desktop 1440/mobile 375 hero screenshots are byte-identical to the approved exploration.325 pre-existing source/asset/evidence hashes and all eight originals/24 WebPs verified unchanged; shared components, previous tests and all explorations retained.
- **Firefox:** reproduced signal11 on the unchanged build. Disabling mobile scroll snap, `display: contents`, hero isolation and Ion compilation, and using exact names did not fix the page-wide role query. DOM/scoped-role diagnostics passed. Limited the same semantic query to the lookbook section; no website layout or accessibility semantics removed. Default Firefox now passes320/375/768/1024/1440px. This resolves the test-harness trigger, without claiming an upstream Gecko patch. Before/after JSON and diagnostic script retained.
- **Fresh checks:** lint before/after builds and standalone TypeScript passed. `npm test`: 31 files/**85 tests**, 10.94s. Coverage: 85 tests, 18.71s. Production build and Storybook build passed; inherited no-MDX/large generated-chunk warnings remain. Final browser run: **15 passed cases** across Chromium 159.0.8154.6, Firefox 159.0 and WebKit 27.2, all five widths, all main navigation destinations and focus, mobile disclosure/Escape, collection, six frames and keyboard controls, detail tabs, axe, motion, image loading, frame stability, overflow, console and archives. Final `git diff --check` passed. Actual CI workflow inspected unchanged; no remote run claimed.
- **Coverage S/B/F/L:** production feature + root/retained V2 mounts **95.91/87.87/100/94.28%**; including shared Button/Tabs **96.61/88.88/100/95.45%**; repository **84.18/78.51/81.55/86.57%**. No new exclusions; unexecuted root/preview/archive mounts and historical gaps remain. Branch coverage remains below 90%, with defensive guards and event/motion alternatives uninstrumented; cross-browser results are separate. Two new stories cover 320px production use and the preserved exploration footer; previous 83 tests retained.
- **Performance/assets:** final cold Chromium lab samples at 40ms/1.6Mbps, DPR 1:375px LCP1932ms/CLS0.00405;1440px LCP4352ms/CLS0.01281. Responsive hero now starts from HTML, no duplicate selected resource, no failed/external requests, no measured lazy-image section displacement. Slow-network desktop LCP remains a limitation; single local samples are not field/controlled-benchmark claims. Sources remain 1024px-wide campaign images and 417–625px detail crops, with construction differences, unspecified fibres and no dedicated Wide Trouser/Shifted Layer images. No upscaling or invented product match.
- **Execution record:** first recorded time **2026-12-07 12:45:19 UTC** (23:45:19 Melbourne); final checks recorded **12:56:06 UTC** (23:56:06), 10m47s including tools/waits; actual earlier start/active coding time and permission-dialog count unrecorded. Approved outside-sandbox preview/browser execution used after local network restrictions. No package installation or unrequested refactor. Physical devices, screen readers, full Safari application and field performance unverified. **Next: final human approval; no commit or deployment.**

日本語: 承認されたV2を本番にしたでね。旧版は保存して、Firefoxを含む全15ケースを確認したよ。最後の人の確認を待っとるよ。

Simple English: The approved V2 now runs at the main URL. The old version is archived. All 15 browser cases passed. Final human approval is pending.

## RAW FORM V2 — previous exploration record, 7 December 2026

- User authorised a new mockup-led colour exploration with layout freedom, preserving production and all earlier work. Read roadmap/progress, actual Git state/history, public component exports/guide and Storybook Button/Tabs docs before implementing. Reused public Button/Tabs; new isolated page composition, CSS, HTML entry and stories. No dependency installation, shared API refactor or production-entry change. Vite gains a separate build input.
- Individually inspected all eight supplied images. Preserved exact originals with descriptive names outside public; six campaign photos plus three useful collage crops produce 24 responsive WebPs without upscaling or grayscale. Mockup guides HTML composition only. Inventories record original names, hashes, dimensions, roles and crop rectangles. Locally hosted Anton with OFL license. Detail copy documents garment-construction variations, unspecified fibre and missing dedicated trouser/layer images.
- Final fresh checks: lint before/after builds, standalone TypeScript, production and Storybook builds passed. `npm test`: 31 files /83 tests, 11.78s. Coverage:83 tests,23.95s. V2 plus entry S/B/F/L **97.91/86.66/100/97.05%**; including shared Button/Tabs **98.27/88.09/100/97.67%**; repository **84.33/78.27/81.55/86.77%**. Nothing excluded; unexecuted mounts/historical gaps remain. Prior production-specific evidence preserved unchanged. Actual CI inspected, no remote run.
- Final built Chromium/WebKit: all five requested widths each, **10 passed cases**, with axe, menu, keyboard/focus, collection, six-frame lookbook, detail tabs, motion, loaded responsive images, overflow and console checks. Screenshots saved and desktop/mobile manually inspected. Preservation check confirms258 pre-existing files and all original-image hashes. Firefox repeatedly crashed at320px during the complete collection-to-lookbook sequence; smaller diagnostic completed but full verification remains **failed/unresolved**, not unavailable. Final report records only the two passed engines. No full Safari app, physical-device, screen-reader or field-performance claim.
- Test refinements: fixed native-anchor delayed focus race and Frame01 accessible-name mismatch; TypeScript rejected a Testing Library `exact` option, removed it. Kept browser assertions while isolating Firefox crash; retries did not resolve it. Storybook inherits no-MDX/chunk warnings. Browser/test/encoding commands used approved outside-sandbox execution after local restrictions; permission-dialog count unrecorded. No new package installed. Human design correction rounds:0; final visual acceptance pending.
- First recorded time **2026-12-07 12:05:53 UTC**; final evidence recorded **12:40:33 UTC** (Melbourne23:05:53–23:40:33), window34m40s including tools/waits; actual earlier start and active coding time unrecorded. **Next: human design review, then resolve Firefox verification before any production approval.**

日本語: V2は別の入口で見られるでね。既存版はそのまま。Firefoxの確認は残っとるよ。

Simple English: V2 has a separate preview. The existing site is unchanged. Firefox verification remains unresolved.

## Previous production state (retained)

Stage 3 production implementation is ready for human review at **http://127.0.0.1:4173/** (built preview). The human creative director selected **Claude’s revised A — RAW FORM** after nine prototypes; approved reference is `/exploration-claude.html?concept=raw`. The supplied photographs are integrated; dedicated Wide Trouser/Shifted Layer images and final visual/functional acceptance remain pending. No commit, push or deployment is authorised or performed.

[Production review, files, assets and screenshots](production/REVIEW.md) · [Built browser results](production/built-evidence/browser-results.json) · [Coverage scopes](production/coverage-summary.json)

日本語: 承認版を本番の入口にしたでね。新しい写真を入れたでね。人の目での最終確認を待っとるよ。

Simple English: The approved design now runs at the main URL. The supplied photos are integrated. Final human review is pending.

## Supplied photography — 7 December 2026

**Current review:** [photo-by-photo decisions, filenames, assets and screenshots](production/photography/REVIEW.md). [Built browser results](production/photography/built-evidence/browser-results.json) · [Coverage](production/photography/coverage-summary.json).

- **User scope:** visually inspect each newly supplied file in `public/fashion-assets/`; assign purposes, rename, WebP-optimise and integrate appropriate images; align detail markers; preserve the approved RAW FORM design and interactions; document omissions/inconsistencies; run relevant checks; stop before commit/deploy.
- **Inspected all seven individually**, including re-opening images omitted by the tool’s multi-image output cap. Selected walking silhouette (hero + first strip frame), seated editorial (collection), rear walk (second strip frame), and stitching macro (garment + third strip frame). Three portraits are optimised reserves: one is landscape; two vary more strongly in neckline/sleeve construction. No extra frame/section was added to force them into the layout.
- **Original preservation:** renamed 7 PNGs to meaningful lowercase stems and moved them into `docs/production/photography/originals/`; exact starting SHA-256 hashes are retained and verified. Original-name mapping/source/variant inventories and a reproducible encoder are beside them. `public/fashion-assets/` now has 23 full-frame WebPs at 320/640/1024px plus source widths where different, never larger than the supplied files. No raw PNGs are shipped in the build.
- **Measured sizes:** supplied PNGs 16,165,895 bytes; seven source-size WebPs 1,361,466 bytes (91.58% less); all responsive variants 2,267,454 bytes. Not a field-performance or page-transfer claim. Supplied portrait width is 1024px; seated image 1182×1330; reserved landscape 1536×1024. Generation model/prompt/native-render resolution were not supplied; no artificial upscaling or high-resolution generation claim.
- **Integration:** generated `photographs.ts` supplies intrinsic dimensions, srcset and descriptive alt text; existing frame function now selects the correct four assets. Hero priority and lower-image lazy loading preserved. Collection crop uses 70% horizontal placement to keep the face in the approved narrow frame. Existing Button/legend/live-region/menu/strip interactions retained; no shared component/API/dependency/config changes.
- **Markers:** labels now describe visible features: Angled seam (top34/left57%), Folded volume (top53/left46%), Fabric texture (top83/left76%). Existing 44px hit areas and visual states preserved. Self-review refined the seam/fold positions using actual desktop/mobile screenshots. These are technical/asset alignment rounds, not human design corrections.
- **Truthfulness:** removed coat cotton assertions and unsupported shoulder/sleeve claims from macro descriptions. The wool-named source is not proof of fibre content; copy leaves it unspecified. No dedicated Wide Trouser or Shifted Layer image exists. The collection image remains explicitly captioned Offset Coat; no unrelated image is assigned to those named products. Collar, sleeve, hem/panel and grain differences across generated views are documented; not a manufacturing SKU record.

### Fresh photo-integration checks

| Check | Result |
| --- | --- |
| Lint before/after builds; standalone TypeScript | Passed |
| `npm test` | 30 files / **80 tests passed**, 14.68s; all previous 79 plus photograph-role regression |
| `npm run test:coverage` | 30 files / 80 tests passed, 12.51s |
| Production feature + root entry: statements/branches/functions/lines | **97.56/81.57/100/98.46%** |
| Production runtime including Button | **97.67/85.10/100/98.55%** |
| Repository-wide | **83.03/77.21/79.78/85.92%**; same scope, root mount and historical gaps still included |
| Production + Storybook builds | Passed; all entries retained; existing MDX/chunk warnings remain |
| Browser verification | Development and built preview: Chromium/Firefox/WebKit at 320/375/768/1024/1440px, 15 passed cases each; source/derivative hashes, no-upscale checks, WebP URLs/srcsets, image loading, marker selection/hit bounds/focus, navigation/strip, axe, motion, overflow, console and retained explorations |
| Preservation | 123 original baseline hashes and approved base CSS intact; original PNG hashes match; prior explorations/evidence/provisional assets retained |
| CI | Workflow re-inspected unchanged; no new remote run claimed |

The initial new photograph-role test used a RegExp attribute expectation that the test bridge did not match, despite the correct image URL. Replaced it with exact URL/text checks; all final tests passed. No product behaviour or accessibility check was removed. Encoding/browser/tests used approved outside-sandbox Chromium/Playwright execution; no packages installed. Actual permission-dialog count is unrecorded. Coverage snapshot from before this update is preserved separately. Final seam-position-only CSS refinement was checked through rebuilt application/Storybook and fresh built-browser verification; instrumented TS coverage remains valid for unchanged runtime logic.

First recorded time **2026-12-07 10:06:08 UTC** (21:06:08 Melbourne); actual start before that is unrecorded. Finished **2026-12-07 10:19:36 UTC** (21:19:36 Melbourne); recorded window **13m 28s**, including tools and permission waits. Human design correction rounds this update: **0**; final human visual/asset acceptance pending. Active coding/human wait duration and productivity savings unrecorded. Physical-device, screen-reader, full Safari application and field performance remain unverified. No commit, push or deployment. **Next: human review of the photos and crop/marker treatment.**

## Stage 3 — Production implementation, 7 December 2026

- **Authorisation:** selected revised RAW FORM, preserve its visual/interaction identity, keep all explorations, remove production comparison chrome, optimise available images, investigate licensed local fonts, add meaningful interaction tests, report production/repository coverage separately, check five widths and three available browser engines. No new design selection, commit or deployment.
- **Baseline:** checkout still has only `edd6a6c` in Git history, with prior work uncommitted. Recorded SHA-256 baseline of 123 exploration/shared/example/token/package/CI files; all remain identical. Approved base layout CSS is retained intact in the copied production stylesheet. No restoration/deletion of earlier work.
- **Implementation:** `src/website/production/` retains the approved oversized title, asymmetric imagery, collection index, black horizontal filmstrip, garment annotations, manifesto strike-through, cropped footer and full-screen mobile index. Root `src/main.tsx` now renders it; index metadata/favicon updated. Existing App/showcase stories remain. Reused shared **Button** via the public entry point; no shared component/API/test changes or package installs. Added root mount to coverage instead of hiding it.
- **Interactions:** menu focus entry/trap/Escape restoration, inert background, scroll lock/cleanup, section focus and desktop-resize closure; filmstrip arrows/Home/End and pointer controls; real 44px photograph marker buttons synchronised with the legend and live annotation. Header-relative menu position prevents overlap as metadata wraps. Small text readability improved while display typography/layout remain approved.
- **Assets:** no newly supplied images found; user was asked asynchronously for their location and no answer has arrived at this record. Existing approved coat images are provisional, with no artificial upscaling. Six WebP variants total 463,798 bytes (21.96% less than corresponding JPEG variants). Source maximum width is 512px. The collection photo explicitly names the Offset Coat; no dedicated Wide Trouser/Shifted Layer photography is claimed. Marker positions reviewed for the current crop; replacements need fresh alignment checks. Prompts/provenance remain in Stage 1; exact inventory in the production review/JSON.
- **Fonts:** official Arimo Regular/Bold WOFF2 and OFL 1.1 downloaded and hosted locally as a fallback after the approved Helvetica family. No proprietary font redistribution or external runtime font requests. Author/licence verified through official sources; files and hashes are in the review. Native system mono retained. No new decorative motion.
- **Skills and discovery:** website-builder and ponytail; inspected current instructions, roadmap/progress, actual Git state, public exports/component guide, accepted source/CSS/content/stories, examples and actual CI. Native Storybook docs-list, Button docs-show and selected RAW story docs-show-story succeeded. Native story preview/test-run tools were not exposed; repository commands and Playwright used.

### Fresh Stage 3 verification

| Check | Result |
| --- | --- |
| ESLint before and after builds | Passed |
| Standalone TypeScript `npm exec --no -- tsc -b` | Passed; production build also type-checks |
| `npm test` | Passed: 30 files / 79 tests, including 77 inherited + 2 new production interaction stories; 11.46s |
| Final `npm run test:coverage` | Passed: 30 files / 79 tests; 14.63s |
| Production feature + root entry: statements / branches / functions / lines | **97.59 / 81.57 / 100 / 98.48%** |
| Production runtime including shared Button | **97.70 / 85.10 / 100 / 98.57%** |
| Repository-wide coverage | **83.06 / 77.21 / 79.78 / 85.95%**; all previous scopes retained and root mount added |
| `npm run build` | Passed; production plus all three exploration HTML entries emitted |
| `npm run build-storybook` | Passed; existing MDX glob and generated large-chunk warnings remain |
| Development browser script | Passed: Chromium/Firefox/WebKit × 320, 375, 768, 1024, 1440px = 15 cases; no console/page errors |
| Built preview browser script | Passed: same 15 cases against port 4173, including local font loading and retained exploration URLs; no console/page errors |
| Browser checks | Keyboard skip, mobile menu/focus/scroll lock, resize cleanup, section focus, filmstrip controls/keys, markers/legend/live descriptions, hit targets, images/srcset, overflow, both motion settings, axe A/AA/contrast, hover |
| Preservation | 123 starting file hashes match, including all nine prototypes/assets and shared code, packages/lockfile and CI. Approved base CSS inclusion assertion passes |
| Actual CI workflow | Inspected separately: Node 24, npm ci, lint/types, Chromium install, all-project coverage, both builds/final lint, coverage upload/read-only permissions; no new remote run claimed |

Coverage summaries use the same raw JSON run and cross-check line totals against Clover. Production mount is 0% in the story suite and explicitly included; actual browser mounting is checked separately, not merged into coverage. Production branch coverage is below 90% and reported honestly (guards/motion/menu alternatives); production lines/statements exceed the aim. Historical comparison/mount and pointer paths keep repository totals below 90%; nothing was excluded to raise percentages.

Desktop/mobile full-page, hero and menu screenshots are under `docs/production/built-evidence/`; development counterparts under `evidence/`. Inspected full desktop composition and mobile hero/menu views; automated checks are separate from human acceptance. macOS WebKit uses Option-Tab to include links; ordinary Tab trapping is also checked. Browser engine/version details are in each JSON report. Screen readers, real devices, full Safari application and field performance remain unverified. New-photo quality/consistency, dedicated trouser/layer shots and final asset approval remain open.

### Stage 3 retries and execution record

- Network font fetches initially failed sandbox DNS; approved curl retries succeeded. Pillow and an assumed coverage aggregation package were unavailable; neither was installed. Used existing Chromium for WebP encoding and a small raw-coverage aggregation script with a Clover self-check. Its initial variable-order error was corrected before final summary output.
- Interaction test iterations corrected hidden-element queries and Shift modifier syntax. The simulated native strip arrow did not move; explicit cross-browser Arrow/Home/End support was added. A menu anchor escaped the Storybook test iframe due to its base target, interrupting tests/coverage; explicit `_self` preserves in-page navigation and all final tests passed. Interrupted/partial runs were not treated as passes.
- Browser verification corrected restored focus across reused pages (fresh page per viewport), a snap-distance assumption (Previous must move backwards, while Home returns to start), Firefox keyboard-modality setup for focus-visible, and macOS WebKit Option-Tab for links. These were test-method fixes; final browser runs passed. No quality assertion was removed to hide a product failure.
- Sandboxed built-preview startup failed loopback `EPERM`; approved outside-sandbox retry succeeded. Browser/coverage executions used approved outside-sandbox access. Actual human permission-dialog count is unrecorded.
- **Human design correction rounds during Stage 3: 0.** Earlier revision-round count is unrecorded. Direction approval is explicit in the user’s Stage 3 brief; final implementation visual/functional approval is pending. No silent redesign or new direction proposed.
- First recorded time **2026-12-07 09:16:33 UTC** (20:16:33 Melbourne); actual task start before that is unrecorded. Finished **2026-12-07 09:43:16 UTC** (20:43:16 Melbourne). Recorded window: **26m 43s**, including tools and permission waits; actual task start before the first timestamp is unrecorded. Active coding time, human review wait and productivity savings are unrecorded.

**Next:** human review and supply of new photographs; then only approved asset/refinement work. No commit or deployment. Suggested future commit message, after explicit approval: `feat: implement approved UNCOMMON FORM RAW FORM website`.

## Independent exploration — 7 December 2026

- **User instruction:** a new brief asked for three radically different concepts, made from scratch, with no reference to or reuse of earlier prototypes, layouts, assets or concepts. It also asked for a comparison page, per-concept URLs, rationale, asset requirements and verification. No winner is to be chosen, and nothing is to be committed, deployed or taken to production. I did not open the earlier prototype files during this build; I only checked their modification times to confirm they were untouched.
- **Built:**
  - `independent.html` and `src/website/independent/`: **Cut to You** (`cut/`), **Lamplight** (`lamplight/`), **Unclaimed** (`unclaimed/`), the comparison page and stories.
  - `docs/independent/`: review, `verify.mjs` and evidence.
  - `vite.config.ts`: one added build input.
- **Components:** reused **RadioGroup** (A), **Dialog** (B) and **Tabs** (C) through the public entry point, restyled with scoped CSS. No shared component or API changes. No packages installed.
- **Assets:** no photography, because no image-generation tool or licensed shoot was available. All visuals are original SVG and CSS drawn in code. Shot lists for each concept are in the review.
- **Self-review corrections (not human design rounds):**
  - Wordmark specificity in A, on desktop and in the mobile override.
  - Draft strokes stopped partway, because `pathLength` dashes break with non-scaling strokes; changed to user-unit strokes.
  - The cutting table stretched to the full column height.
  - B's Epilogue label was styled as a large heading, and its shadow opacity was reduced.
  - B's brand statement was hidden on mobile.
  - C's brand statement was visually hidden; it is now visible beside the stamp.
  - C's "Received" stamp overlapped the letter heading on mobile.
- **Human design correction rounds:** 0. **Creative approval and final visual acceptance:** pending.
- **Fresh checks:**

  | Check | Result |
  | --- | --- |
  | `npm run lint` (before and after builds) | Passed |
  | `npm exec --no -- tsc -b` | Passed |
  | `npm test` | Passed: 29 files, 77 tests |
  | `npm run test:coverage` | Passed: 29 files, 77 tests. All files 80.19% statements, 76.38% branches, 76.68% functions, 83.57% lines. `Compare.tsx` and the pointer, curtain and spot paths in `Lamplight.tsx` are untested in stories; the browser script covers them |
  | `npm run build` | Passed: four HTML entries |
  | `npm run build-storybook` | Passed |
  | `git diff --check` | Passed |
  | `node docs/independent/verify.mjs` | Passed: 15 cases (3 concepts × 320, 375, 768, 1024, 1440 px) plus the comparison page |

  The browser script checks overflow, each concept's own interactions, visible focus, axe WCAG A/AA, that nothing moves under reduced motion, and that there are no console errors.
- **Retries:** the verify script's focus check needed keyboard modality before programmatic focus, and its "Lamp" label query matched three elements. Both were test fixes; there were no product failures.
- **Timing:** the last check finished at 2026-12-07 07:11 UTC. The start time is unrecorded.
- **Unverified:** Safari, Firefox, screen readers, physical devices and field performance. Remote CI was not run.

## Revised exploration (Claude) — 7 December 2026

- **User instruction:** the user agreed with the review finding that the Codex set below the hero is one template restyled. They asked for three genuinely independent directions in a separate, isolated directory and entry point, with the Codex prototypes and their URLs preserved. They also asked for image resolution and garment consistency to be reviewed. No winner is to be chosen, and nothing is to be committed or deployed.
- **Built:**
  - `exploration-claude.html` and `src/website/exploration-claude/`: one page component and CSS file per concept, shared copy in `content.ts`, a review shell, and stories.
  - `docs/uncommon-form-claude/`: review, `verify.mjs` and evidence.
  - `vite.config.ts`: one added build input.
- **Components:** reused **Button** (RAW), **Accordion** (SCULPTURE) and **Tabs** (CHAOS) through the public entry point. No new shared components and no shared API changes. No packages installed.
- **Assets:** byte-for-byte copies of the Codex-generated images. Higher resolution and cross-concept garment consistency could not be achieved, because this session had no image-generation tool. Mitigations and limits are in the review.
- **Self-review corrections (not human design rounds):**
  - The RAW wordmark was invisible because of selector specificity.
  - The RAW "CENTRE" difference blend was invisible against the transparent isolated hero. Replaced with solid ink after a visual check, because the blend read as a glitch.
  - Mobile overlaps were reduced in RAW and CHAOS.
  - The strip snap padding, the SCULPTURE wall-label line break, contact-sheet frame numbers, the CHAOS tab wrapping and the index card letters were fixed.
  - The RAW menu accessible name was kept stable as "Index".
  - The CHAOS wordmark had an axe `label-content-name-mismatch` violation; fixed with visually hidden text.
- **Human design correction rounds:** 0. **Creative approval and final visual acceptance:** pending.
- **Fresh checks:**

  | Check | Result |
  | --- | --- |
  | `npm run lint` (before and after builds) | Passed |
  | `npm exec --no -- tsc -b` | Passed |
  | `npm test` | Passed: 28 files, 74 tests (3 new stories) |
  | `npm run test:coverage` | Passed: 28 files, 74 tests. All files 82.26% statements, 80.95% branches, 79.79% functions, 86.81% lines. The lower total is from the untested review shell, mount files and RAW menu/strip paths; the browser script covers these instead |
  | `npm run build` | Passed: three HTML entries |
  | `npm run build-storybook` | Passed; existing chunk-size warning |
  | `git diff --check` | Passed |
  | `node docs/uncommon-form-claude/verify.mjs` | Passed: 15 cases (3 concepts × 320, 375, 768, 1024, 1440 px) |

  The browser script checks overflow, image loading, each concept's own keyboard interaction, visible focus, axe WCAG A/AA, reduced-motion transitions, anchors, the index page, that the original Codex pages still render, and that there are no console errors.
- **Retries:** the first verify run timed out because the menu's accessible name changed to "Close". The second run failed the axe check on the CHAOS wordmark. Both were fixed, and the third run passed. Tests, browser checks and the Storybook build needed approved runs outside the sandbox.
- **Timing:** the earlier review turn's start is unrecorded. The last check finished at 2026-12-07 00:30 UTC.
- **Unverified:** Safari, Firefox, screen readers, physical devices and field performance. Remote CI was not run.

## Codex Stage 1 record (preserved)

Stage 1 (Codex) was complete for technical review: three responsive prototypes, with no concept selected.

[Preview, design comparison, assets and files](uncommon-form/REVIEW.md) · [Roadmap](ROADMAP.md) · [Browser evidence](uncommon-form/evidence/browser-results.json)

日本語: 3案と技術確認はできたでね。次は人の目でデザインを確認してもらう段階だよ。

Simple English: Three prototypes and technical checks are ready. Human design review is next.

## Scope and provenance

- User authorised Stage 1 exploration of RAW FORM, LIVING SCULPTURE and BEAUTIFUL CHAOS with identical fictional content, original or verified assets, mobile layouts and limited interactions. The human retains creative approval. No winner, checkout, payments, accounts, backend or production implementation.
- Checkout began clean at `edd6a6c` (Initial commit); no previous project implementations or archives are present in this checkout. Inherited records describe prior projects but are historical evidence, not fresh results. Upstream template URL/source commit are unrecorded.
- Inherited [roadmap](template-history/ROADMAP.md) and [progress](template-history/PROGRESS.md) copied verbatim before active records were initialised; byte equality against HEAD verified. All 80 other existing tracked files outside the two active records and Vite config are byte-identical to HEAD.
- Read repository instructions, roadmap/progress, public exports, component guide, starter workflow, examples, source/stories, README and actual CI. Applied website-builder, ponytail, frontend-design and imagegen skills. Native Storybook MCP docs-list and Button/Accordion docs-show succeeded. Story-instruction/preview/test-run tools were not available in the exposed inventory; standard checks and Playwright supplied verification.

## Implementation and creative record

- Separate `exploration.html` and feature-local `src/website/exploration/` preserve existing `index.html`, `src/main.tsx`, App, examples and shared library. Vite receives only a second build input; test configuration, dependencies, lockfile and CI stay unchanged.
- Reused **Button** and **Accordion**, imported through the public component entry point. No new shared components or shared API changes. Local composition provides identity, concept-specific heroes, editorial sections and comparison navigation. No package installs or shared refactors.
- Same collection (Off Centre), garment (Offset Coat), copy and frame interactions across three visually distinct treatments. Local scoped CSS overrides semantic roles while retaining focus and keyboard behaviour. Responsive local images, reduced-motion support and no decorative automatic motion.
- Original generated photographic triptychs for all three directions, nine frames with responsive variants; exact prompts and provenance in the review. Three JPEG sources plus 18 frame files. Responsive frames total 1,654,107 bytes on disk; this is asset storage, not a measured page transfer or field performance score. No hotlinks, stock/campaign images or remote fonts. Assets remain prototype candidates; AI garment details are not exact manufacturing evidence. Frame source width is 512px, a production-resolution limitation.
- Human design correction rounds: **0**. Automated/self-review corrections: fixed `sips` zero-offset centering that duplicated frames; set crop offset before dimensions and verified three distinct hashes per concept; corrected excessive face cropping, preserved full lookbook silhouette, and restored spaces around hidden manifesto line breaks. No human approval inferred from these fixes.
- Design choices accepted/rejected by human: **none yet**. Evidence: desktop/mobile full-page and viewport screenshots plus comparison page in `docs/uncommon-form/evidence/`. Final human visual acceptance: **pending**.

## Fresh verification — 7 December 2026 Melbourne

Node 24.22.1; Chromium/Playwright; no quality checks weakened.

| Check | Result |
| --- | --- |
| Lint before and after builds | Passed |
| Standalone TypeScript `npm exec --no -- tsc -b` | Passed; final application build also type-checked |
| `npm test` | Passed: 27 files / 71 tests, including 68 inherited and 3 new interactive stories; final standalone run 11.43s; later minor presentation fixes also passed final coverage run |
| `npm run test:coverage` | Final run passed: 27 files / 71 tests, 10.55s |
| Coverage statements / branches / functions / lines | 91.87 / 90.37 / 90.38 / 94.89%; comparison/mount branches are browser-reviewed but not instrumented by the story suite. Historical starter percentages are not current-project results |
| `npm run build` | Passed; both `index.html` and `exploration.html` emitted |
| `npm run build-storybook` | Passed; 71 stories / 22 Docs pages; inherited empty MDX glob and large generated-chunk warnings remain |
| Browser script | 15 passed cases: each direction at 320, 375, 768, 1024, 1440px; bounds/overflow, all images loaded, keyboard lookbook, selected states, visible focus, hover, garment disclosures, anchor destinations, reduced/no-preference motion, axe WCAG A/AA checks |
| Browser console / runtime | No console errors or page errors observed during verification |
| Comparison | Three linked directions, desktop screenshot, 320px overflow check passed |
| Visual inspection | Inspected generated images, desktop hero screenshots and full mobile screenshots for all three directions; human acceptance remains pending |
| Integrity | 80 retained tracked files unchanged; historical snapshots exact; shared APIs/source/stories, package/lockfile and CI unchanged; `git diff --check` passed |
| Actual CI workflow | Inspected separately: Node 24, npm ci, lint/types, Chromium install, all-project coverage, both builds, final lint, coverage upload and read-only permissions. No remote run triggered or claimed |

## Execution, permissions and retries

First recorded timestamp: **2026-12-06 23:42:04 UTC** (7 Dec 10:42:04 Melbourne); task start before that is unrecorded. Finished **2026-12-06 23:56:34 UTC** (7 Dec 10:56:34 Melbourne). The recorded window is 14m 30s and includes tooling and permissions, not measured active coding or productivity savings. Human review wait time and actual permission-dialog count are unrecorded.

- Sandboxed Vite startup failed `listen EPERM` on loopback 5173. Approved outside-sandbox retry succeeded; local Vite server remains running for review.
- Sandboxed test run failed loopback `EPERM` with **zero tests executed**; approved retry passed. Coverage used approved outside-sandbox execution.
- Sandboxed Playwright launch failed macOS Mach-port permission checks; approved script execution passed. No missing dependencies installed.
- Screenshot script initially used URL `.pathname` with encoded spaces, creating 13 screenshots in an unintended sibling directory. Corrected to `fileURLToPath`, regenerated inside this repo, and removed only those generated duplicates and empty directories with approved execution. Initial missing-file inspection failed because of that path error; corrected inspection succeeded. Product files were not affected.
- Image export duplication was caught through hashes and visual inspection; corrected before final verification. These are technical retries, not human creative correction rounds.

## Limits and next task

Safari, Firefox, screen readers, physical devices, production-server browser review and field performance are unverified. Automated axe checks do not establish complete accessibility conformance. No production asset approval or independent rights clearance is claimed for generated images. System fonts can vary by operating system. Existing Storybook build warnings remain.

Review all three directions at `/exploration.html` and supply a selection or requested refinements. Preserve this Stage 1 evidence. Do not proceed to production or commit until explicitly approved. Suggested future commit message, only after approval: `feat: add UNCOMMON FORM design exploration`.
