# Offer and brief review

**14 December 2026 · Release review.** Compare baseline [b491d15](https://github.com/MgnumX/MgnumX.github.io/commit/b491d1514d334c7d9144424d424439ea205819d3) with [9e1ae35](https://github.com/MgnumX/MgnumX.github.io/commit/9e1ae355261987024a0dd451a459f373d28c0d7a). Run the commands in [README](../README.md) in a clean checkout.

## What changed

| Acceptance | Evidence from the local static build |
| --- | --- |
| RF01, RF02, RN06 | VERIFIED. Landing is a fixed US$250. Website is a minimum of US$450 and the automation pilot a minimum of US$500. Quote-only offers omit numeric prices. Structured data uses the canonical page plus the offer ID. Fixture tests reject a fixed website price, a wrong currency, stale brief values and a wrong URL. |
| RF03, RF04, RN02 | VERIFIED. At 320 px with a reserved scrollbar the previous Spanish agency heading extended to x=318.8 with 305 usable pixels. It now ends at x=289. Hero actions and prices are visible at 390×844 and 1440×900. Tests exercise five widths from 320 to 1440, light and dark themes, and the 320×240 layout equivalent of a 1280×960 display at 400%. |
| RF05, RF06, RN07 | VERIFIED. Previously the five agency mail links had no body. Now 16 localized service and package links plus contact and inventory drafts carry five questions. Tests decode links without sending, exercise copy success and denial with a mock, deny storage, use the keyboard and download both briefs without JavaScript. No cookies, unexpected storage keys or external HTTP resources were observed in the tested journeys. |
| RF09 | VERIFIED. All three missing service targets now resolve. Local relative and absolute fragments are checked against built HTML. Missing and duplicate targets fail fixtures. Both builds contain the same 38 public pages and 404. |
| RF11 | VERIFIED with synthetic data. Three rows with one repeated opportunity produce two incoming enquiries, one qualified, zero reservations and 50% qualification. A click without receipt has no effect. Real conversion rates and inbox delivery are NOT RUN. |
| RN04 | VERIFIED by policy fixture. Pull requests use read access. Only the guarded deployment job has Pages and OIDC write permissions. Two PRs and a main push have different concurrency groups. The deployment environment stays `github-pages`. A live deployment test is NOT RUN. |

**Interpretation for review.** The conditional 48 consecutive hours end at the first reviewable landing preview. Final handoff follows consolidated feedback, approval and settlement. Extra integrations remain separate. No checkout, account system, analytics SDK or server adapter was added.

## Dependency decision (RN01)

**VERIFIED** with Node 24.24.0, npm 11.21.3, Python 3.12.16, Playwright 1.62.0 and Chromium 158.0.8127.0 on Linux. Full `npm audit --json` included development dependencies. The initial candidate lockfile SHA-256 at `9e1ae35` was `f2895050e5cb44caf466f4f450058aff271251f6a334f3c3c6447174357aed3a`.

| Dependency at baseline | Use and action | Initial candidate audit |
| --- | --- | --- |
| Astro 5.18.2 · critical | Static build. No server adapter or request-time image service. Upgraded separately to 7.5.1. | Moderate via SVGO only |
| sharp 0.34.5 · high | Astro image tooling. Updated to 0.35.6 through Astro. | Clear |
| zod 3.25.76 · high | Build-time schema validation. The old nested dependency left the tree. | Clear |
| zod-to-ts 1.2.0 · high | Build-time type conversion. The old dependency left the tree. | Clear |
| esbuild 0.27.7 · low | Development tooling. The reported Windows dev server issue is absent from the new audit. | Clear |
| svgo 4.1.0 · moderate | Build-time SVG processing via Astro. | Moderate via selector parser |
| css-select 6.0.0 · moderate | SVGO selector processing. | Moderate via css-what |
| css-what 7.0.0 · moderate | Transitive CSS selector parser. No untrusted SVG or selector input is accepted by the deployed static site. | Moderate |

The 5.18.2 clean build produced eight entries. A separate 6.4.8 trial retained critical and high alerts and failed on the Tailwind/Vite resolver's `tsconfigPaths` field. The isolated 7.5.1 trial passed the original 38-route suite before the commercial changes. See the [Astro 6](https://docs.astro.build/en/guides/upgrade-to/v6/) and [Astro 7](https://docs.astro.build/en/guides/upgrade-to/v7/) migration notes. To review or revert that upgrade separately, inspect [5a1e18b](https://github.com/MgnumX/MgnumX.github.io/commit/5a1e18b4012effaff22532bc1e82cdd0ed80996e). Do not deploy the old lock as a rollback without a fresh review.

### Follow-up dependency review

**VERIFIED** · The first candidate retained four moderate entries from the same build dependency. The patched [css-what release](https://github.com/advisories/GHSA-4x64-245j-54h4) sits outside the selector range declared by SVGO 4.1.0. A temporary npm override restricted to that version selects css-what 8.1.0 for both paths through SVGO. Only the css-what entry changed in the lockfile. No forced downgrade was applied.

The resulting lockfile SHA-256 is `7e07dbdbb0410bb2b052344930b2add7eba09cb2fa0bec0443f1a2dae3731878`. The clean trial ran the full audit, including development tools, with zero findings. Before the other review edits, the original and patched clean builds produced 72 byte-identical files. A regression fixture checks CSS selector matching in the actual SVG optimizer. CI also blocks high and critical audit findings.

The override is a compatibility decision for the build toolchain. The maintainer should review it by **13 January 2027** or when SVGO changes, whichever comes first. Remove it when the native resolution supplies a patched parser, then rerun the SVG test, site build, browser suite and full audit.

## Lab comparison

**VERIFIED** for the initial candidate `9e1ae35` on a local static server with Lighthouse 13.8.0. Each side had 22 runs. The four decision pages had three mobile runs and one desktop run each. The other three pages had one per device. Results are rounded, synthetic and independent of public hosting.

| Page | Gzip HTML bytes before → after | Mobile LCP in ms before → after, median for repeated runs |
| --- | ---: | ---: |
| `/` | 13,246 → 13,891 | 1,203 → 1,205 |
| `/es/` | 13,532 → 14,163 | 1,203 → 1,203 |
| `/partners/` | 12,137 → 12,461 | 1,355 → 1,358 |
| `/es/partners/` | 12,395 → 12,760 | 1,353 → 1,353 |
| `/services/` | 6,635 → 7,186 | 1,053 → 1,053 |
| `/es/contact/` | 5,931 → 6,054 | 1,061 → 1,053 |
| `/work/webfactory/` | 7,364 → 7,366 | 1,053 → 1,056 |

Performance scores ranged from 99 to 100 after the change. SEO and accessibility scored 100 in these samples. The eight localized commercial pages use 5,224 bytes of executable JS each before compression, counting inline scripts and referenced JS, excluding JSON-LD. Axe 4.14.1 reported zero violations in 20 desktop checks. Contrast had incomplete checks. A separate review of text and computed foreground and background colors on the core pages found no obvious issue. Full WCAG certification, physical devices, native browser zoom and field performance remain NOT RUN.

### Contrast follow-up

**VERIFIED** · Reviewed the color-contrast cases marked incomplete in Chromium on five templates in both locales and both themes at 1440 and 390 px. The 332 desktop and 134 mobile node observations covered SVG labels on colored rectangles, decorative arrows and text in the fictional agency illustration. Computed text and background colors gave a minimum ratio of 5.09 to 1. The SVG labels were also checked against their containing rectangle. These are checks of the observed states, not certification.

## Hosting decision (RN03)

**VERIFIED** · The build is a static personal portfolio with 38 public URLs. Of those, 18 are under Work and 8 under Writing. Pricing and scope are informational. The site links out to the visitor’s email application and includes no order submission, account, checkout, payment or visitor data service. The offline CSV report is outside the published directory.

**INFERRED** · Retain GitHub Pages for this portfolio and its open-source examples. This assessment applies to the current scope and is not an individual approval from GitHub. Review the [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) before changing the primary purpose, adding online transactions or hosting commercial software. Keep contracting, payment and confidential materials off the site.
