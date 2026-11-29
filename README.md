# MgnumX Next — Personal Engineering Portfolio

Bilingual (EN / ES) static portfolio for **Juan Emilio Morillo Sánchez (`MgnumX`)**, built with **Astro 5**, **Tailwind CSS v4**, and self-hosted variable fonts. Designed to surface verifiable software engineering work—Python automation, scrapers with regression guardrails, offline-first PWAs, local LLM tooling, and audio pipelines—at **100/100/100/100** Lighthouse scores.

## Quick Start (Local Review)

```bash
cd mgnumx-portfolio-next
npm install
npm run dev      # http://localhost:4321
```

## Build & Verify

```bash
npm run build    # Runs astro check && astro build -> dist/
npm run preview  # Serves production static output on http://localhost:4321
```

### Automated Playwright QA

Requires Python `playwright` (`1.61.0` tested) and `google-chrome-stable`:

```bash
python3 scripts/qa_audit.py final
```

## Content Structure (Typed & Centralized)

All profile data, projects, engineering notes, and bilingual strings live in strictly typed TypeScript modules:

- `src/data/profile.ts` — Verified author identity, principles, and skills linked to public repos
- `src/data/projects.ts` — 5 Featured Case Studies, 3 Data & BI pipelines, 2 Lab/QA projects
- `src/data/writing.ts` — 3 repository-backed engineering notes (marked as technical drafts until author editorial sign-off)
- `src/data/i18n.ts` — EN/ES UI dictionary and route-pair switcher (`/` ↔ `/es/`)

## Deploying to GitHub Pages

A ready-to-use GitHub Actions workflow is included at `.github/workflows/deploy.yml`:

1. Copy or merge this directory into `MgnumX/MgnumX.github.io` on `main` (only when ready to replace the legacy portfolio).
2. In repository **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` (or trigger `workflow_dispatch`); the workflow builds `dist/` and deploys automatically to `https://mgnumx.github.io/`.

## Research & Engineering Deliverables

- [REVERSE_ENGINEERING_REPORT.md](./REVERSE_ENGINEERING_REPORT.md) — REA, Playwright & Lighthouse findings on `porfolio.dev`, `satnaing.dev`, and `mgnumx.github.io`
- [COMPETITIVE_MATRIX.md](./COMPETITIVE_MATRIX.md) — Adopt / Adapt / Discard / Surpass matrix & positioning
- [AUTHOR_PROFILE.md](./AUTHOR_PROFILE.md) — Verified facts + source-backed Evidence Ledger
- [PROJECT_INVENTORY.md](./PROJECT_INVENTORY.md) — Classification of all 12 public `MgnumX` repositories
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Editorial Swiss Engineering tokens, brand mark, AA contrast
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Astro 5 static architecture & SEO/i18n design
- [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) — File tree and acceptance gates
- [QA_REPORT.md](./QA_REPORT.md) — Playwright, Lighthouse, and 2-cycle visual refinement log
- [DECISIONS_AND_LIMITATIONS.md](./DECISIONS_AND_LIMITATIONS.md) — Architectural decisions and verified constraints
