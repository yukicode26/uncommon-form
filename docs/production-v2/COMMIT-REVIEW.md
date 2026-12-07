# Project 08 — final commit review

The human creative director approved the final production design and functionality and authorised the final local commit. The approved presentation is frozen. Push and deployment are not authorised.

## Included work

- Colour RAW FORM production at `/`, with the approved photography, typography and interactions.
- Previous monochrome production at `/monochrome.html`, retained V2 preview and all nine earlier explorations.
- Source photographs, responsive WebPs, local font licenses, asset inventories, stories/tests and review evidence.
- Updated README, roadmap and progress log recording final approval and remaining limitations.

## Pre-commit checks — 8 December 2026 Melbourne

- Fresh ESLint before/after builds, standalone TypeScript, production build and Storybook build passed.
- `npm test`:31 files /85 tests passed, 16.18s. Coverage run:85 tests passed, 12.86s. [Current coverage scopes](coverage-summary.json) retain untested mounts and historical code; no new exclusions.
- [Fresh built-browser check](commit-evidence/browser-results.json): Chromium, Firefox and WebKit at 320/375/768/1024/1440px,15 cases passed; 325 preservation hashes plus original/derivative asset checks passed. Existing approved screenshots remain in `built-evidence/`; redundant new screenshots were moved outside the repository rather than adding another binary copy.
- Reviewed all Git candidates for temporary files, credential filenames, private-key blocks, common cloud/API tokens and embedded URL credentials. No matches found. Password fields in inherited form examples are code, not stored credentials. This is a targeted local review, not a guarantee against every possible secret format.
- `dist/`, `coverage/`, `storybook-static/`, `node_modules/`, logs, environment files and editor caches are ignored and excluded. No active Git hooks or custom hooks path were found. Package dependencies, lockfile and CI remain unchanged. No remote CI run claimed.
- Staged-content scan: 383 changed files, 112 text files, 178,354,450 bytes before this final metadata adjustment; no credential or artifact findings. Initial staged whitespace check found trailing spaces in the two upstream OFL license notices and Git would normalise Anton's CRLF bytes. A narrowly scoped `.gitattributes` rule preserves both license originals and exempts only their original trailing spaces from whitespace checks; no application checks are suppressed. A direct check of all 325 preservation hashes against the index then passed with zero mismatches; both license originals match byte-for-byte. Staged whitespace check passed.
- Final diff review caught replacement of the inherited `* text=auto` rule while adding the license exceptions. Restored the inherited rule and retained only the two scoped exceptions in the final local commit. No runtime source change or additional test run was needed for this metadata correction.
- The retained repository content is mostly photographic originals and historical screenshot evidence (about 179MB before Git compression). Each file is below 5MB. These archives are intentional; build output is not included. Git can deduplicate identical blobs.

## Remaining limitations

Source campaign photographs are 1024px wide; detail crops are 417–625px wide. Generated collar/button/panel shapes vary, fibre content is unspecified, and dedicated Wide Trouser/Shifted Layer photographs are missing. No unrelated product assignment or artificial image upscaling. Generation model/prompts/native render resolution and additional rights documentation were not supplied.

Cold constrained-network desktop LCP was 4352ms in a single local sample; this is not field performance. Production branch coverage is 87.87%, repository line coverage 86.57%; gaps remain visible in the coverage report. Physical devices, screen readers and the full Safari app remain unverified. The Firefox automation-query trigger was avoided with a scoped semantic query and verified with default settings; no upstream Gecko patch is claimed. Storybook retains existing no-MDX and large generated-chunk warnings.

[Full implementation review, assets and screenshots](REVIEW.md). Local commit only; no push or deployment.
