# MgnumX — Business Automation & Applied AI

Bilingual (EN / ES) static site for **Juan Emilio Morillo Sánchez (`MgnumX`)**, built with **Astro 5**, **Tailwind CSS v4**, and self-hosted variable fonts.

The site leads with the business problem and the service, then shows technical evidence. Commercial case studies, demos, technical evidence and lab experiments are labeled separately.

## Quick Start

```bash
npm ci
npm run dev      # http://localhost:4321
```

## Build & Verify

```bash
npm run build    # astro check && astro build -> dist/
python3 scripts/ci_verify.py   # 38 routes, SEO, JSON-LD, links, a11y, responsive, demo CSV
node --test scripts/inventory_demo.test.mjs
```

`ci_verify.py` starts its own Astro preview server on port 4321 and requires Python `playwright` plus `google-chrome-stable` or Playwright Chromium.

## Content Structure

- `src/data/profile.ts` — identity, hero positioning, principles and skills.
- `src/data/services.ts` — three commercial services with stable IDs and prices.
- `src/data/projects.ts` — commercial cases, technical evidence and lab projects. `HOME_FEATURED_SLUGS` is the explicit home selection.
- `src/data/partners.ts` — five white-label offers with stable IDs consumed by the JSON-LD.
- `src/data/contact.ts` — short brief questions and the pre-filled email helper.
- `src/data/i18n.ts` — EN/ES UI dictionary and route-pair switcher.
- `src/scripts/inventory.mjs` — deterministic synthetic inventory logic used by the home demo and its tests.

## Deploying to GitHub Pages

The workflow at `.github/workflows/deploy.yml` builds, runs `scripts/ci_verify.py`, and deploys `dist/` on pushes to `main`.

Repository **Settings → Pages** must use **Source: GitHub Actions**.
