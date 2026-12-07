# Parallax refinement — round 2

**Preview: http://127.0.0.1:4174/**. Use a mouse/trackpad on a larger screen and scroll through the lookbook, construction studies and manifesto. Hero entrance, staggered typography and collection hover are human-approved and preserved. The human creative director has approved the final motion refinement, including enhanced parallax, and authorised the final local commit. Push and deployment remain unauthorised.

## Stronger photographic movement

| Photography | Full travel on larger screens | Translation | Relationship to scroll |
| --- | ---: | --- | --- |
| Construction studies |100px |−24 to+76px | Photograph lags behind the page; downward bias keeps the tab controls clear |
| Manifesto portrait |80px |−40 to+40px | Portrait and its supporting copy move together, preserving their45px gap; headline stays with the page |
| Lookbook main photograph, newly added |60px |−30 to+30px | Travels slightly faster than the page, contrasting with the other photographs |

These are **total travel ranges**, not 100px in each direction. The range is traversed over 70% of viewport height around each photograph's centre, giving a clear differential from page scrolling. At 1440px, measured travel across the three engines was 99.91–100px, 79.98–80px and 59.91–60px respectively. Smaller desktop viewports can reach less travel near the document end. Touch/mobile remains static; the existing fine-pointer/hover and 768px gate is unchanged.

The actual image centre now drives progress, rather than the larger surrounding section. Previous translation is removed from measured geometry to prevent feedback/jitter. The existing passive scroll listener, IntersectionObserver and coalesced rAF scheduling remain; no easing lag, continuous idle loop, scroll interception or dependency added.

Complete photographs move within the existing editorial whitespace. Image scale, fitted crop, frame dimensions and source assets are unchanged. Construction's extreme upper position retains 10px clearance below tabs; manifesto keeps its 45px image-to-copy gap; lookbook retains at least 5px to the filmstrip border, with its control padding beyond that. No new internal image edges, neighbouring-content overlaps or document-height changes were measured. The manifesto's noninteractive copy follows its photograph to preserve the composition; interactive controls remain stationary.

日本語: 写真ごとに全体で100・80・60px動くようにしたでね。写真の切り抜きと注釈の間隔は保っとるよ。

Simple English: Images now travel 100, 80 and 60px. Their crops and surrounding layout stay intact.

## Verification

- [Approved motion rules](approved-motion.json): hero/type/hover CSS rules and keyframes are preserved verbatim. [Hero comparison](visual-comparison.json): normal settled and reduced-motion 375/1440px Chromium screenshots match approved production byte-for-byte.
- [Final motion browser checks](motion-results.json):15 cases across Chromium 159.0.8154.6, Firefox 159.0 and WebKit 27.2 at 320/375/768/1024/1440px. Measured travel/bounds, differential scroll speed, image/frame coverage, unit scale, adjacent gaps, document height, new lookbook/tab image replacement, live reduced-motion/resize cleanup, touch suppression, hero access/stagger and approved hover all pass. 454 baseline files remain unchanged; The approved baseline `9ce3978` remains in Git history.
- [Final production regression](regression-results.json):15 cases in the same engines/widths, covering keyboard/focus, menu, lookbook, detail tabs, axe, responsive photographs, reduced motion, overflow, console and archive routes. Original 325 preservation hashes pass.
- Focused 7 V2 stories passed. Final `npm test`: 31 files/**87 tests passed**, 8.59s. Final coverage: 87 tests passed, 18.50s. ESLint before/after builds, standalone TypeScript, production and Storybook builds passed. Existing no-MDX/generated large-chunk warnings remain. No dependencies, shared APIs, assets or CI changes.
- One earlier full test run stopped during iframe initialisation after 60s (25 files/63 tests completed); it is recorded as failed, not passed. The independent rerun passed all 87 tests, without changing timeouts or assertions. The first spacing review found tight but nonoverlapping photo/copy gaps; adjusted construction clearance and made manifesto copy follow the photo, then reran the complete browser checks. This was one human parallax correction round plus local visual refinement.

| Instrumented scope | Statements | Branches | Functions | Lines |
| --- | ---: | ---: | ---: | ---: |
| Production + root/preview mounts |98.03% |92.45% |100% |97.46% |
| Including shared Button/Tabs |98.21% |92.30% |100% |97.72% |
| Repository including archives |85.57% |80% |82.56% |87.78% |

[Coverage details](coverage-summary.json): no exclusions added; unexecuted mounts and historical gaps remain. Automated accessibility/browser checks do not constitute complete certification. Physical devices, low-end GPU/battery, screen readers, full Safari application and field performance remain unverified. Original photo-resolution, construction consistency and missing dedicated product-image limitations remain as documented in the [production review](../../production-v2/REVIEW.md).

[Final cold-load sample](performance-results.json), motion enabled, Chromium DPR 1, 40ms latency/1.6Mbps download, cache disabled: 375px LCP1972ms/CLS0.00382;1440px LCP4368ms/CLS0.01213. No failed/external requests or measured lazy-image section displacement. Initial transfer is 274 bytes above the first motion sample, with no new image requests or dependencies. These are single local samples, not field or controlled benchmark results. Constrained-network desktop performance remains a limitation. Mobile keeps the existing short hero motion and does not install parallax observation/scroll work.

## Review frames

- Construction: [start](evidence/chromium-v2details-start.png) · [end](evidence/chromium-v2details-end.png)
- Manifesto: [start](evidence/chromium-v2manifesto-start.png) · [end](evidence/chromium-v2manifesto-end.png)
- Lookbook: [start](evidence/chromium-v2cinema-start.png) · [end](evidence/chromium-v2cinema-end.png)

The screenshots show different scroll positions; the measured travel and live preview demonstrate the scroll differential. Canonical Chromium frames are retained; other browser screenshots are outside the repository to avoid redundant binary evidence. All engines retain measured JSON results.

Changed only the local parallax hook, three page markers, the parallax CSS selector and a stronger interaction assertion in the existing motion story. Hero, typography, hover, global layout/colours, shared components and prior archives are preserved. New verification evidence is isolated here; earlier motion records remain historical. **Final human approval received. Local commit authorised; do not push or deploy.**

Final closeout: [approval and commit checks](COMMIT-REVIEW.md). Run this round's `verify.mjs` for the approved current motion; the first-round verifier is retained as a historical snapshot. The current guard verifies baseline ancestry so verification remains usable after the authorised commit.
