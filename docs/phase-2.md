# Phase 2 · Evidence and discovery

**14 December 2026.** Compare the [phase 1 release](https://github.com/MgnumX/MgnumX.github.io/commit/646e88c99fafdf98b9816fda27f4f5d3a169359b) with this branch. Run the [repository checks](../README.md) before publication. No dependency, price, deployment workflow or hosting change.

## What a visitor can verify

| Requirement | Observed behavior | Repeatable check |
| --- | --- | --- |
| RF07 | Seven projects in two languages have dated input, output, limitations, a pinned source and a relevant action. DJ-AI stays reachable through Lab and its note. | Inspect [evidence.ts](../src/data/evidence.ts). [The browser checks](../scripts/evidence_checks.py) test 16 case pages, the seven-project sequence, all six localized notes and their destinations. |
| RF08 | The landing offer and WebFactory link to the same local sample. Service links lead to the inventory demonstration and five relevant cases. | Open [the handoff component](../src/components/HandoffExample.astro) or follow `#landing → #handoff` in either locale. Check the source, regression script and QA report at the pinned phase 1 commit. |
| RF10 | All 38 indexable HTML pages match the catalogue and sitemap. EN and ES map to each other and x-default resolves to EN. Missing editorial modification dates are omitted. | CI compares exact link values and counts. It checks one self link, 11 distinct historical URLs, stable GUIDs and publication dates per feed. The 404 is noindex with home links to both languages. |
| RF12 | Both language controls point to the same page in the other locale. With JS, an active offer or section is retained. Spanish uses tú in the agency FAQ and closing invitation. | Follow the header and footer controls on a case page and at `/es/services/#applied-ai`. Confirm the names in the brief and visible rates against the service card. |
| RN05 | Keyboard access, visible focus, skip link, menu state, Escape, fragment offsets and static illustration after 10 seconds are exercised in both languages and themes. | Run `python scripts/ci_verify.py`. With scripting disabled the mobile links remain available and inert controls are hidden. |
| RN08 | Enforced on home and agency pages in both languages. | Gzip HTML ≤ 16 KiB and uncompressed executable JS ≤ 10 KiB. The byte check includes inline scripts and each referenced script file once, excluding JSON-LD. |

**VERIFIED** · Source review covers the public test files and project reports linked in each case. A date alongside an input and output describes that historical snapshot. The feed date describes the publication of the case. WebFactory’s fixture validation establishes that the examples could be parsed. A paired comparison of finished sites is still pending. International Lead Engine exposes only previously published aggregates. Its private source, contact details and ranking records stay outside this repository. No sales or time-saving outcomes were measured.

**NOT RUN** · Re-execution of other projects’ historical suites, independent bilingual copy review, real-device testing, assistive technology testing with a screen reader, search indexing and customer conversion measurement. No buyer contact or access to private customer data was required.

## Browser review

**VERIFIED** · Chromium 158.0.8127.0 on Linux, Playwright 1.62.0. Two languages, light and dark modes, plus the no-JS fallback. Reflow checks include widths of 320, 360, 390, 768 and 1440 CSS pixels and a 320 × 240 CSS viewport at device scale factor 4. The latter approximates the layout at 400% zoom. In the separate narrow viewport check a reserved scrollbar leaves 305 px. The Spanish agency heading ends at x=289 px. The previous layout reached x=318.8 px. The repository link also clipped on Spanish Work and Lab before the card footer was allowed to wrap.

The 32 axe-core 4.14.1 runs cover eight templates in each language and theme. No violations were reported. Reviewed incomplete color contrast separately at widths of 390 and 1440 px. The 610 node observations include SVG text over colored rectangles, decorative arrows and text in the fictional illustration. The minimum computed contrast was 5.09 to 1, rounded down. The checks use the underlying fill for SVG labels and verify their bounds. They sample specific states and do not establish accessibility certification.

The browser previously used a system monospace face in the language selector despite preloading JetBrains Mono. The Tailwind font token now uses the same family as the project diagrams. Chromium’s rendered glyph data confirmed Bricolage Grotesque for headings, Public Sans for body copy and JetBrains Mono for the language switch across all 20 home and agency viewport samples. The three Latin WOFF2 files total 108,580 bytes. All three are served locally.

## Laboratory comparison

**VERIFIED** · Lighthouse 13.8.0 on a local static HTTP server, same Chromium, presets and routes on both releases. There are 22 runs per release. Home and agency pages each have three mobile runs, summarized by the median, plus one desktop run. The remaining sample pages have one run per device. A few milliseconds of variation are consistent with run-to-run noise. Local results cannot predict field performance.

| Route | HTML gzip bytes, previous → current | JS bytes, previous → current | Mobile LCP ms, previous → current | Current CLS | Current TBT ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 13881 → 14072 | 5224 → 5267 | 1203 → 1203 | 0 | 0.0 |
| `/es/` | 14155 → 14363 | 5224 → 5267 | 1203 → 1204 | 0 | 0.0 |
| `/partners/` | 12460 → 13241 | 5224 → 5267 | 1355 → 1357 | 0 | 0.0 |
| `/es/partners/` | 12760 → 13621 | 5224 → 5267 | 1352 → 1353 | 0 | 0.0 |
| `/services/` | 7186 → 7436 | 5224 → 5267 | 1060 → 1053 | 0 | 0.0 |
| `/es/contact/` | 6053 → 6131 | 5224 → 5267 | 1061 → 1054 | 0 | 0.0 |
| `/work/webfactory/` | 7366 → 7949 | 4736 → 4779 | 1053 → 1054 | 0 | 0.0 |

The four repeated mobile samples meet the budgets of 2,500 ms LCP, 0.1 CLS and 200 ms TBT. Use `python -m http.server 4318 --bind 127.0.0.1 -d dist` and run Lighthouse with `--only-categories=performance,accessibility,seo` on each route. Add `--preset=desktop` for desktop.

## Hosting and rollback · RN09

| Surface | Decision | Condition for reconsideration |
| --- | --- | --- |
| Portfolio, 19 EN/ES pairs and 404 | Retain Astro static output and GitHub Pages. Preserve existing paths, canonicals, alternate pairs, feeds, sitemap and brief downloads. | Before the primary purpose changes or online transactions are introduced, revisit [the hosting assessment](phase-1.md). |
| [Libreta](https://mgnumx.github.io/libreta-barrio-fiado/) | Keep the independent project deployment. HTTP 200 and expected title on 14 December. | Verify the project path and PWA scope on a staging origin before a domain change. |
| [Retail](https://mgnumx.github.io/retail-kpi-dashboard/) | Keep the independent project deployment. HTTP 200 and expected title on 14 December. | Check dashboard assets, links and synthetic data labels before changing the origin. |
| Email brief, downloads and inventory demo | Keep browser-local actions. No new service, recurring fee, telemetry or backend. | Reassess after two independent qualified buyers report a blocked request despite the manual fallback. |

**INFERRED** · Keep the present origin. Review on 13 January 2027 or when a hosting constraint changes. Before any migration, require a separately approved staging check, a URL-by-URL redirect map and a tested rollback for both project sites. **NOT RUN** · Migration rehearsal because there is no change of origin.

If a release breaks a route, offer, language switch or contact action, revert its merge through a new PR, run the same checks and compare the resulting Pages files with the known-good release. Do not rewrite main. Hold any calculator or CSV analyser until buyer questions justify the next experiment.
