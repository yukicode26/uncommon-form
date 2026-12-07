# UNCOMMON FORM — motion review

Historical first motion round; its timings and pending-review statements describe that earlier stage. All final motion, including the revised parallax in [round 2](parallax-v2/REVIEW.md), has now received human approval. The round-2 verifier is the current verification entry point.

Local preview: **http://127.0.0.1:4174/**. Refresh from the top to see the entrance, hover a collection image with a mouse, then scroll through construction studies and the manifesto. `npm run dev` also previews `/` using Vite's printed address. The retained `/raw-form-v2.html` exploration stays static.

The approved baseline is **9ce39786d2e3e2fed099db7adc700358d577a972**. HEAD is unchanged. Its GitHub push is user-reported; no fetch, push or deployment was performed. These motion changes are uncommitted and await human review. [Baseline hashes](baseline.json) verify 454 existing files outside the explicitly changed page/test/progress files, including all photography, fonts, shared components, configurations and prior explorations/evidence.

## Motion direction

| Effect | Treatment |
| --- | --- |
| Hero image |900ms entrance,1.8% initial scale,2% lower-edge reveal and a restrained opacity change from0.88 to1 |
| Hero typography | Two existing lines move10px into place;760ms duration with80/180ms starts; opacity always at least0.85 |
| Editorial parallax | Construction and manifesto photographs drift vertically by at most12px, directly with native scroll; photographs move intact without changing their crops |
| Collection hover |1.6s reversible zoom to1.025 scale, clipped inside the existing image frame; labels and focus rings remain stationary |

The entire entrance finishes within 940ms. No content-loading gate, delayed navigation, pointer lock, looping effect, overshoot or scroll interception. Layout, photo files, colours, type sizes, spacing and component APIs are retained. The two title spans only provide separate animation targets.

Hero and hover use scoped CSS. Parallax uses a local React effect with IntersectionObserver, a passive scroll listener and one coalesced requestAnimationFrame per scroll/resize update. Geometry reads are batched before writes; only visible sections are updated. There is no idle animation loop, persistent will-change or animation dependency.

Parallax is enabled only for fine-pointer/hover devices at 768px or wider. Touch/mobile omits parallax and hover zoom; it retains the short hero entrance. `prefers-reduced-motion: reduce` disables all effects, including existing frame fades. A live preference change cancels pending work, disconnects observation, removes listeners and clears offsets; resizing to mobile also cleans up. Unsupported IntersectionObserver leaves the page usable without parallax. New production motion is opt-in through the page's local `motion` prop, so archived entries do not acquire it.

日本語: 元の見た目はそのままに、短い入り方と小さな写真の動きだけ足したでね。動きを減らす設定では止まるよ。

Simple English: The approved design stays the same. Motion is short and restrained. Reduced motion turns it off.

## Verification

- ESLint before/after builds, standalone TypeScript, production build and Storybook build passed. Existing Storybook no-MDX/generated large-chunk warnings remain.
- Focused V2 tests: 7 passed. Full suite: 31 files/**87 tests**, 19.94s. Coverage run: 87 tests, 25.63s. The previous 85 tests are retained; two new stories cover desktop parallax/keyboard selection and mobile cleanup/navigation.
- [Existing production regression](regression-results.json):15 cases, Chromium/Firefox/WebKit at 320/375/768/1024/1440px. Navigation, focus, selection, six-frame lookbook, tabs, axe, reduced motion, images, overflow, console and archive routes pass. Original 325 preservation hashes also pass.
- [Motion-specific verification](motion-results.json):15 cases across the same engines/widths. Real CSS animations sampled with the native animation API; controls remain usable during the entrance; stagger/opacity/timing, bounded parallax, unmodified scrolling, detail-tab image replacement, hover reversal, touch suppression, live reduced-motion/resize cleanup, static exploration and overflow pass. Default engine settings; Firefox retains the scoped semantic query established in production QA.
- [Pixel comparison](visual-comparison.json):375px and1440px Chromium hero screenshots match the approved production **byte-for-byte**, both after normal motion settles and with reduced motion enabled. Entrance and settled desktop/mobile frames were visually inspected. All 454 additional baseline files match. No assets or shared APIs changed.
- Actual CI workflow inspected unchanged; no remote CI run claimed. `git diff --check` passed. No commit, push or deployment.

| Instrumented scope | Statements | Branches | Functions | Lines |
| --- | ---: | ---: | ---: | ---: |
| Production feature + root/preview mounts |97.93% |91.83% |100% |97.29% |
| Including shared Button/Tabs |98.13% |91.80% |100% |97.59% |
| Whole repository including archives |85.45% |79.72% |82.56% |87.65% |

[Coverage details](coverage-summary.json). Same all-project scope, no exclusions added; unexecuted mounts and historical gaps remain included. Browser checks do not inflate instrumented coverage.

[Cold-load lab sample](performance-results.json), motion enabled, Chromium DPR1,40ms latency/1.6Mbps download, cold cache, no CPU throttle:375px LCP1944ms/CLS0.00382;1440px LCP4364ms/CLS0.01213. No failed/external requests or measured lazy-image section displacement. Initial resource transfer increased by 840 bytes versus the earlier production sample; no extra photographs or dependencies. These are individual local samples with other checks running, not a controlled performance comparison, device profiling or field Core Web Vitals. Desktop performance on constrained connections remains a limitation.

## Review images

- [Desktop entrance sample](evidence/chromium-1440-entrance.png) · [Settled desktop](evidence/chromium-1440-settled.png)
- [Mobile entrance sample](evidence/chromium-375-entrance.png) · [Settled mobile](evidence/chromium-375-settled.png)

Screenshots are sampled frames; the live preview is the motion review surface. Initial screenshot output used a URL-encoded filesystem path; corrected with fileURLToPath, moved only the generated files into the project, and reran the complete motion verification. A neutral pointer was used for final pixel comparison to exclude a navigation hover underline. These were verification fixes, not visual redesign rounds.

## Changes and remaining limits

Changed `src/main.tsx`, `RawFormV2.tsx`, its scoped CSS and colocated stories; added local `useEditorialMotion.ts`. Added only motion review/verification/coverage/performance evidence under `docs/motion/` and updated active roadmap/progress. All approved archives and photography remain intact.

The original photography limits remain: 1024px-wide campaign sources, 417–625px detail crops, generated construction variations, unspecified fibres and missing dedicated Wide Trouser/Shifted Layer images. Physical devices, low-end GPU/battery profiling, screen readers, full Safari application and field performance are unverified. Automated axe checks are not complete accessibility certification. Human acceptance of motion timing and intensity is pending. Stop here; do not commit, push or deploy without explicit approval.
