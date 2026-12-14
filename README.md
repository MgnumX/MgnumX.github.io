# MgnumX — Business Automation & Applied AI

Bilingual (EN / ES) static site for **Juan Emilio Morillo Sánchez (`MgnumX`)**, built with **Astro 7**, **Tailwind CSS v4**, and self-hosted variable fonts.

The site leads with the business problem and the service, then shows technical evidence. Each featured project identifies the origin of its evidence, observed output and limits. DJ-AI remains a lab experiment.

## Quick Start

Use Node 24 and Python 3.12 to match CI. The locked Astro release requires Node 22.23.4 or later.

```bash
npm ci
npm run dev      # http://localhost:4321
```

## Build & Verify

```bash
npm run build    # astro check + margin, inventory and SVG tests + astro build -> dist/
python3 -m pip install playwright==1.62.0 PyYAML==6.0.3
python3 -m playwright install chromium
python3 -m unittest discover -s scripts
python3 scripts/ci_verify.py
npm audit --json
```

`ci_verify.py` starts its own Astro preview server on port 4321. It checks 44 routes, SEO, JSON-LD, fragment targets, email templates, keyboard paths, gallery controls, portfolio filters, no-JS downloads, mobile text bounds, storage and axe. It never sends email. See `.astro/axe-results.json` for incomplete rules requiring review. To run axe separately against a running local preview, use `python3 scripts/axe_audit.py http://127.0.0.1:4321`.

See [search and discovery](docs/search.md), [the visual design guide](docs/visual-design.md), [the offer review](docs/phase-1.md) and [the evidence and discovery review](docs/phase-2.md) for dependency findings, browser coverage and release conditions. CI runs the full dependency audit with a failure threshold of high. Recheck the scoped SVGO override at the next dependency update.

## Content Structure

- `src/data/profile.ts` — identity, hero positioning, principles and skills.
- `src/data/offers.ts` — ID, rate, scope shared across offers, template routing and structured prices.
- `src/data/services.ts` — three services with localized copy and proof links.
- `src/data/projects.ts` — personal projects, technical evidence and lab projects. `HOME_FEATURED_SLUGS` is the explicit home selection.
- `src/data/evidence.ts` — dated snapshots, pinned source links, limits and service destinations. Use public aggregates only for private work.
- `src/data/guides.ts` — practical articles and versioned sources. The inventory examples use the same deterministic data as the home page.
- `src/pages/llms.txt.ts` — public bilingual reading list derived from offers, evidence and the content catalogue.
- `src/data/rss.ts` — shared bilingual feed builder. Keep publication dates separate from test dates and preserve existing GUIDs.
- `src/data/partners.ts` — five white-label offers with stable IDs consumed by the JSON-LD.
- `src/data/contact.ts` — short brief questions and the pre-filled email helper.
- `src/data/i18n.ts` — EN/ES UI dictionary and route-pair switcher.
- `src/scripts/margin.ts` — agency contribution, margin, markup and target price using integer cents. The [calculator](https://mgnumx.github.io/tools/agency-margin/) reads public prices by offer ID. Calculations run in the current tab and downloads use a local text file. The prebuilt briefs contain only the selected service and its questions.
- `src/scripts/inventory.mjs` — deterministic synthetic inventory logic used by the home demo and its tests.

## Offline enquiry review

Keep any real CSV outside the project and web root. Use `python3 scripts/funnel.py < /path/to/weekly.private.csv` locally. The script reads a CSV with this header and prints aggregates to standard output.

```csv
key,channel,offer,locale,proof,received,qualified,proposed,reserved,closed,discarded,reason,cancelled,paid_usd,refund_usd,cost_usd,hours
```

Use one opaque key per project, coded categories and ISO dates. Leave unknown fields blank. A later row replaces the complete snapshot for a key. Record only an actual incoming message. Qualify when scope, budget, approver and timing fit. Record proposals when sent, reservations on funded milestones or deposits, and close after acceptance and payment. Use cumulative amounts and total hours including lost work. Use the same currency for a cohort. Separate refunds and cancellations. Never record message bodies, email addresses or client names. Review discarded records monthly and remove expired entries after 90 days. The script reports counts and does not delete files.

## Deploying to GitHub Pages

The workflow at `.github/workflows/deploy.yml` builds, runs `scripts/ci_verify.py`, and reserves Pages upload and deployment for pushes or explicit manual runs on `main`. Pull requests only validate.

Repository **Settings → Pages** must use **Source: GitHub Actions**.
