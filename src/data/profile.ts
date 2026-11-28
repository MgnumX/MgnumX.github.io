import type { Locale } from "./i18n";

export interface SkillGroup {
  id: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  items: string[];
  evidenceRepos: { name: string; slug?: string; url: string }[];
}

export const AUTHOR_PROFILE = {
  fullName: "Juan Emilio Morillo Sánchez",
  alias: "MgnumX",
  email: "juane.morillo@outlook.com",
  location: {
    en: "Quillabamba, Cusco, Peru",
    es: "Quillabamba, Cusco, Perú",
  },
  role: {
    en: "Independent Software Developer — Automation, Data & Applied AI",
    es: "Desarrollador de Software Independiente — Automatización, Datos e IA Aplicada",
  },
  valueProp: {
    en: "Building useful software from messy problems.",
    es: "Construyo software útil para resolver problemas reales.",
  },
  heroLead: {
    en: "Self-taught developer turning fragmented job feeds, offline store workflows, audio libraries, and local LLM endpoints into maintainable, tested tools.",
    es: "Desarrollador autodidacta que convierte datos dispersos, flujos sin conexión, colecciones de audio y modelos LLM locales en software fiable y probado.",
  },
  snapshotFocus: {
    en: "Python, Data Pipelines, Offline PWAs & QA",
    es: "Python, Pipelines de Datos, PWAs Offline y QA",
  },
  snapshotRepos: {
    en: "12 public GitHub repositories",
    es: "12 repositorios públicos en GitHub",
  },
  links: {
    github: "https://github.com/MgnumX",
    linkedin: "https://www.linkedin.com/in/juan-emilio-morillo-sanchez-358251274/",
    mailto: "mailto:juane.morillo@outlook.com",
  },
  story: {
    en: [
      "I am a self-taught software developer based in Quillabamba, Cusco, Peru. My public GitHub work started in 2025 with SQL and Business Intelligence dashboards and evolved into Python automation pipelines, resilient web scrapers, offline-first Progressive Web Apps, audio signal processing, and local LLM integrations.",
      "I favor software that solves concrete problems without unnecessary infrastructure: SQLite databases over complex clusters when local storage fits, standalone HTML reports when a user needs zero-setup inspection, and graceful degradation when external APIs or connectivity fail.",
      "Across my recent repositories, I pair working code with explicit architectural specifications, regression tests derived from real edge cases, and transparent documentation of what has been verified versus what remains untested.",
    ],
    es: [
      "Soy desarrollador de software autodidacta en Quillabamba, Cusco, Perú. Mi trabajo público en GitHub comenzó con análisis SQL y tableros de BI, y evolucionó hacia automatización en Python, scrapers tolerantes a fallos, aplicaciones web progresivas sin conexión, análisis de audio e integraciones con modelos LLM locales.",
      "Priorizo el software que resuelve problemas concretos sin infraestructura innecesaria: SQLite cuando basta almacenamiento local, reportes HTML autónomos cuando el usuario necesita abrir datos sin servidor, y degradación limpia cuando falta red o una API externa no responde.",
      "En mis repositorios más recientes acompaño el código con especificaciones explícitas, pruebas de regresión nacidas de fallos reales y documentación honesta sobre lo que está probado y lo que sigue pendiente.",
    ],
  },
  principles: {
    en: [
      {
        title: "Local-first & low-dependency",
        detail:
          "Prefer SQLite, standalone HTML, and native web APIs before introducing external servers or paid services.",
      },
      {
        title: "Degrade explicitly, never silently",
        detail:
          "Adapters without credentials declare why they are inert; LLM outages save the user's record and allow retry.",
      },
      {
        title: "Test the edge cases that actually broke",
        detail:
          "Write offline regression suites from real messy inputs—mixed salary formats, LATAM decimal commas, or stale audio caches.",
      },
      {
        title: "Separate verified facts from claims",
        detail:
          "Document clearly whether behavior was verified on synthetic data, offline fixtures, or live deployments.",
      },
    ],
    es: [
      {
        title: "Local-first y pocas dependencias",
        detail:
          "Priorizo SQLite, HTML autónomo y APIs web estándar antes de añadir servidores externos o servicios de pago.",
      },
      {
        title: "Degradación explícita, nunca silenciosa",
        detail:
          "Si faltan credenciales, un adaptador declara el motivo; si cae el LLM, el dato del usuario se guarda igual.",
      },
      {
        title: "Probar los fallos reales",
        detail:
          "Convierto errores reales de formato—salarios mezclados, decimales LATAM o cachés obsoletas—en tests deterministas sin red.",
      },
      {
        title: "Separar evidencia de supuestos",
        detail:
          "Documento con transparencia qué se probó con datos sintéticos, fixtures offline o despliegues reales.",
      },
    ],
  },
  skills: [
    {
      id: "python-automation",
      title: {
        en: "Python Automation & Scraping",
        es: "Automatización en Python y Scraping",
      },
      summary: {
        en: "Modular source adapters, HTTP rate-limiting, 24h disk caching, salary normalization guardrails, and CLI tooling.",
        es: "Adaptadores modulares, control de tasa HTTP, caché en disco de 24 h, normalización salarial y herramientas CLI.",
      },
      items: ["Python 3.10–3.12", "httpx", "SQLite", "Regex & HTML parsing", "uv / pytest"],
      evidenceRepos: [
        { name: "jobs-es", slug: "jobs-es", url: "https://github.com/MgnumX/jobs-es" },
        { name: "scraper-empleos", slug: "scraper-empleos", url: "https://github.com/MgnumX/scraper-empleos" },
      ],
    },
    {
      id: "backend-llm",
      title: {
        en: "APIs, Local Persistence & Applied AI",
        es: "APIs, Persistencia Local e IA Aplicada",
      },
      summary: {
        en: "FastAPI REST services, raw SQLite schemas, OpenAI-compatible/Ollama LLM endpoints with failure-safe persistence.",
        es: "Servicios REST con FastAPI, esquemas SQLite directos y clientes LLM compatibles con OpenAI/Ollama tolerantes a fallos.",
      },
      items: ["FastAPI", "Uvicorn", "SQLite", "OpenAI-compatible / Ollama", "JSON export"],
      evidenceRepos: [
        { name: "oniro", slug: "oniro", url: "https://github.com/MgnumX/oniro" },
      ],
    },
    {
      id: "offline-web",
      title: {
        en: "Offline-First Web & PWAs",
        es: "Web Offline-First y PWAs",
      },
      summary: {
        en: "Zero-framework JavaScript interfaces, Service Worker shell caching, custom command parsers, and mobile-first ergonomics.",
        es: "Interfaces en JavaScript sin framework, Service Workers con caché selectiva, parsers de comandos y diseño móvil.",
      },
      items: ["JavaScript (ES Modules)", "Service Workers", "Web Manifest / PWA", "Canvas & Web Audio API"],
      evidenceRepos: [
        { name: "libreta-barrio-fiado", slug: "libreta-barrio-fiado", url: "https://github.com/MgnumX/libreta-barrio-fiado" },
        { name: "oniro", slug: "oniro", url: "https://github.com/MgnumX/oniro" },
        { name: "detroit-japolice-chrono", url: "https://github.com/MgnumX/detroit-japolice-chrono" },
      ],
    },
    {
      id: "audio-data",
      title: {
        en: "Data Pipelines, SQL & Audio MIR",
        es: "Pipelines de Datos, SQL y Audio MIR",
      },
      summary: {
        en: "CTE & window-function SQL queries, Pandas ETL, Plotly dashboards, and local BPM/key audio analysis pipelines.",
        es: "Consultas SQL con CTEs y funciones de ventana, ETL con Pandas, Plotly y análisis local de BPM y tonalidad.",
      },
      items: ["SQL (CTEs, Window Functions)", "Pandas / NumPy / SciPy", "librosa", "Plotly", "Jupyter"],
      evidenceRepos: [
        { name: "dj-ai", slug: "dj-ai", url: "https://github.com/MgnumX/dj-ai" },
        { name: "portfolio_data_project", url: "https://github.com/MgnumX/portfolio_data_project" },
        { name: "gaming-bi-dashboard", url: "https://github.com/MgnumX/gaming-bi-dashboard" },
        { name: "retail-kpi-dashboard", url: "https://github.com/MgnumX/retail-kpi-dashboard" },
      ],
    },
    {
      id: "qa-ci",
      title: {
        en: "Testing & CI Automation",
        es: "Pruebas Automatizadas y CI",
      },
      summary: {
        en: "Deterministic offline unit/regression tests, Playwright E2E suites, and GitHub Actions validation workflows.",
        es: "Suites unitarias y de regresión sin red, pruebas E2E con Playwright y flujos de validación en GitHub Actions.",
      },
      items: ["pytest", "Playwright E2E", "node --test", "GitHub Actions CI/CD"],
      evidenceRepos: [
        { name: "jobs-es", slug: "jobs-es", url: "https://github.com/MgnumX/jobs-es" },
        { name: "qa-playwright-demo", url: "https://github.com/MgnumX/qa-playwright-demo" },
        { name: "oniro", slug: "oniro", url: "https://github.com/MgnumX/oniro" },
      ],
    },
  ] satisfies SkillGroup[],
};
