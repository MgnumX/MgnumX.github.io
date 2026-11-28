# MgnumX — Personal Engineering Portfolio (V2)

Live at [https://mgnumx.github.io/](https://mgnumx.github.io/) (English & Spanish).

Built with **Astro 5**, **Tailwind CSS v4**, and self-hosted variable fonts (`@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/public-sans`, `@fontsource-variable/jetbrains-mono`).

## Local Development & Verification

```bash
npm install
npm run dev              # http://localhost:4321
npm run build            # astro check && astro build -> dist/
python scripts/ci_verify.py
```

## Structure

- `src/data/profile.ts` — Verified identity, recruiter/client paths, demonstrated vs. explored skills
- `src/data/projects.ts` — 5 featured case studies (`65/65` automated tests verified), 3 Data & BI pipelines, 2 Lab/QA projects
- `src/data/writing.ts` — Technical engineering notes (pending final author review)
- `src/data/i18n.ts` — EN/ES dictionary and route switcher (`/` ↔ `/es/`)
- `scripts/ci_verify.py` — Automated Playwright CI quality gate (HTTP 200/404, links, console errors, a11y, responsive overflow)
- `.github/workflows/deploy.yml` — Automated quality-gated GitHub Pages deployment on `main`
