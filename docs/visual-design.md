# MgnumX · Andean field guide

The visual identity grows from Juan Emilio’s home in Quillabamba. A two-line promise opens the page. The copy names concrete tasks and gives visitors a price before asking them to write. The route for agencies stays next to the main call to action. The numbered index leads to services, projects, a stock replenishment demo and technical notes. Every featured project links to a case, with evidence and limits alongside the description. The agency example uses an explicitly fictional brand.

## Maintaining the system

- [Global tokens](../src/styles/global.css) set the paper, ink, vermilion, contrast, type families and gutters. [Journal styles](../src/styles/journal.css) define the page layouts, reading measure, responsive breakpoints, ink treatment and dark theme. Prices and the scope of each service still come from [offer data](../src/data/offers.ts).
- [FieldGuide](../src/components/FieldGuide.astro) shows a responsive condor by default. The visitor controls the other six illustrations. A live caption names each plate. The controls stay hidden until their listeners are present. The gallery has no timer or separate tracking state.
- The condor and the illustrated atlas were generated for this site with AI. The illustrations are decorative. The first row of the three-column atlas holds the hummingbird, Andes and puma. The second row holds the butterfly, coffee and spectacled bear. [Plate](../src/components/Plate.astro) takes a zero-based atlas index. Keep the bilingual labels in gallery order when replacing illustrations. The agency page uses an individual 432 px crop of the puma so the browser can prioritize the image without fetching the entire atlas. The 1200 × 630 social image combines the same mark, fonts and condor.
- Newsreader Latin 500 italic comes from `@fontsource/newsreader` 5.3.1 under the [SIL Open Font License](../public/fonts/OFL-newsreader.txt). All fonts and images are served locally. The only persistent browser preference is the existing theme selection.

## Release checks

Run the [build and verification commands](../README.md#build--verify). The [design tests](../scripts/design_checks.py) exercise both locales, the gallery in each direction, keyboard focus, atlas decoding and all work filters. With scripting off, the condor, menu links and three project groups remain available. Existing checks cover pricing, links, SEO, fragments, email drafts, download paths and the responsive layout. Retain the 16 KiB compressed HTML and 10 KiB executable JavaScript limits on the home and agency pages.

For visual review, inspect the home page, work, a technical note, a case, services, the agency brief and contact in both themes. Check the compact navigation at 320 px and the wide header at 1024 px, including a language switch with a fragment. Confirm that reduced motion removes transitions and the seven plates are visually distinct. Verify the published artifact separately after deployment.

Browser checks cannot measure whether visitors will send a qualified brief. Keep the existing private enquiry review. No new account, tracking script, backend, hosting migration or paid service is needed.
