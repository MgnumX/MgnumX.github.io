# MgnumX — Personal Engineering Portfolio

Live at [https://mgnumx.github.io/](https://mgnumx.github.io/) (English & Spanish).

Built with **Astro 5**, **Tailwind CSS v4**, and self-hosted variable fonts (`@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/public-sans`, `@fontsource-variable/jetbrains-mono`).

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check && astro build -> dist/
npm run preview
```

## Structure

- `src/data/profile.ts` — Verified author identity, engineering principles, and evidence-linked skills
- `src/data/projects.ts` — 5 featured case studies, 3 Data & BI pipelines, and 2 Lab/QA projects
- `src/data/writing.ts` — Technical engineering notes
- `src/data/i18n.ts` — EN/ES dictionary and route switcher (`/` ↔ `/es/`)
- `.github/workflows/deploy.yml` — Automated GitHub Pages build & deploy on push to `main`
