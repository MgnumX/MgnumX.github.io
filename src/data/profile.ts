import type { Locale } from "./i18n";

export interface SkillGroup {
  id: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  items: string[];
  evidenceRepos: { name: string; slug?: string; url: string }[];
}

export interface ServiceOffering {
  id: string;
  title: Record<Locale, string>;
  problem: Record<Locale, string>;
  outcome: Record<Locale, string>;
  proof: { label: string; slug?: string; url: string }[];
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
    en: "Independent Software Developer · Python Automation, Data & Applied AI",
    es: "Desarrollador de Software Independiente · Automatización en Python, Datos e IA Aplicada",
  },
  valueProp: {
    en: "Practical software for messy data and offline constraints.",
    es: "Software práctico para datos desordenados y entornos sin conexión.",
  },
  heroLead: {
    en: "I am a self-taught developer in Quillabamba, Peru. I build resilient job-market scrapers, offline-first web tools, FastAPI backends with local LLM fallback, and reproducible data pipelines backed by 65 passing automated tests.",
    es: "Soy desarrollador autodidacta en Quillabamba, Perú. Construyo scrapers tolerantes a fallos, aplicaciones web que funcionan sin internet, servicios FastAPI con respaldo LLM local y pipelines de datos validados con 65 pruebas automatizadas.",
  },
  snapshotFocus: {
    en: "Python, SQLite, FastAPI, Offline PWAs",
    es: "Python, SQLite, FastAPI, PWAs Offline",
  },
  snapshotTests: {
    en: "65/65 tests passed across 5 repos",
    es: "65/65 tests aprobados en 5 repos",
  },
  links: {
    github: "https://github.com/MgnumX",
    linkedin: "https://www.linkedin.com/in/juan-emilio-morillo-sanchez-358251274/",
    mailto: "mailto:juane.morillo@outlook.com",
  },
  audiencePaths: {
    en: [
      {
        tag: "FOR TECHNICAL RECRUITERS",
        title: "Evaluate code quality, tests & architecture",
        body: "Review five documented case studies with real test counts, explicit technical trade-offs, and GitHub CI workflows.",
        cta: "Inspect Case Studies & Skills",
        href: "/about/",
      },
      {
        tag: "FOR CLIENTS & COLLABORATORS",
        title: "Automate data workflows or ship lean web tools",
        body: "Need a reliable Python scraper, SQL/BI cleanup, or an offline-friendly tool? See what I have built and write directly.",
        cta: "See Problems I Solve",
        href: "#problems-solved",
      },
    ],
    es: [
      {
        tag: "PARA RECLUTADORES TÉCNICOS",
        title: "Evalúa arquitectura, pruebas y criterio técnico",
        body: "Revisa cinco casos de estudio con resultados reales de tests ejecutados, decisiones documentadas y flujos CI en GitHub.",
        cta: "Ver Capacidades y Evidencia",
        href: "/es/about/",
      },
      {
        tag: "PARA CLIENTES Y PROYECTOS",
        title: "Automatiza datos o construye herramientas web ligeras",
        body: "Si necesitas scrapers confiables en Python, limpieza de datos SQL/BI o una app móvil ligera sin servidor, revisa mi trabajo.",
        cta: "Ver Problemas que Resuelvo",
        href: "#problems-solved",
      },
    ],
  },
  problemsSolved: [
    {
      id: "scraping",
      title: {
        en: "Messy Multi-Source Data Extraction",
        es: "Extracción y limpieza desde fuentes dispersas",
      },
      problem: {
        en: "Portals mix formats, change HTML, or publish inconsistent pay numbers that break naive scripts.",
        es: "Los portales mezclan formatos, cambian su HTML o publican cifras inconsistentes que rompen scripts simples.",
      },
      outcome: {
        en: "Modular adapters behind one interface, rate limits, 24h caching, SQLite deduplication, and offline regression tests.",
        es: "Adaptadores modulares bajo una misma interfaz, control de peticiones, caché en disco, SQLite y pruebas de regresión.",
      },
      proof: [
        { label: "jobs-es (16 tests)", slug: "jobs-es", url: "https://github.com/MgnumX/jobs-es" },
        { label: "scraper-empleos (12 tests)", slug: "scraper-empleos", url: "https://github.com/MgnumX/scraper-empleos" },
      ],
    },
    {
      id: "offline-tools",
      title: {
        en: "Offline-First Web Apps & PWAs",
        es: "Aplicaciones web y PWAs sin conexión",
      },
      problem: {
        en: "Small shops and mobile users lose work when connectivity drops or multi-screen forms slow down daily tasks.",
        es: "Comercios pequeños y usuarios en campo pierden datos cuando falla internet o los formularios largos frenan su trabajo.",
      },
      outcome: {
        en: "Installable zero-backend PWAs with Service Worker caching, fast command parsers, and local storage.",
        es: "PWAs instalables sin servidor con caché offline en Service Worker, parsers rápidos y almacenamiento local.",
      },
      proof: [
        { label: "Libreta (Live + 21 tests)", slug: "libreta-barrio-fiado", url: "https://mgnumx.github.io/libreta-barrio-fiado/" },
        { label: "oniro (PWA + FastAPI)", slug: "oniro", url: "https://github.com/MgnumX/oniro" },
      ],
    },
    {
      id: "applied-ai",
      title: {
        en: "Local & Failure-Safe LLM Workflows",
        es: "Flujos con LLM locales tolerantes a fallos",
      },
      problem: {
        en: "Sending private notes to third-party APIs creates lock-in, and brittle AI calls drop user input when models time out.",
        es: "Enviar notas privadas a APIs externas genera dependencia, y muchos wrappers pierden los datos si el modelo falla o tarda.",
      },
      outcome: {
        en: "FastAPI + SQLite services targeting swappable OpenAI/Ollama endpoints that save entries first and retry enrichment safely.",
        es: "Servicios FastAPI + SQLite compatibles con OpenAI/Ollama que guardan primero en local y reintentan la inferencia después.",
      },
      proof: [
        { label: "oniro (5 API tests)", slug: "oniro", url: "https://github.com/MgnumX/oniro" },
      ],
    },
    {
      id: "data-qa",
      title: {
        en: "SQL/Python Analytics & E2E Quality Checks",
        es: "Analítica SQL/Python y pruebas E2E",
      },
      problem: {
        en: "Raw CSVs and manual UI checks hide regressions until reports break in front of stakeholders.",
        es: "Los CSV sin validar y las pruebas manuales dejan pasar regresiones hasta que fallan en producción.",
      },
      outcome: {
        en: "Reproducible Pandas/SQLite pipelines, interactive static HTML dashboards, and deterministic Playwright suites.",
        es: "Pipelines reproducibles en Pandas/SQLite, dashboards HTML autónomos y suites E2E deterministas en Playwright.",
      },
      proof: [
        { label: "Retail KPI Demo", url: "https://mgnumx.github.io/retail-kpi-dashboard/" },
        { label: "Playwright QA", url: "https://github.com/MgnumX/qa-playwright-demo" },
      ],
    },
  ] as ServiceOffering[],
  story: {
    en: [
      "I taught myself software development in Quillabamba, Cusco, Peru. My public repositories started in 2025 with SQL and Business Intelligence dashboards, then moved into Python automation scrapers, offline-capable Progressive Web Apps, FastAPI services, and audio signal processing.",
      "I favor simple, inspectable systems over heavy infrastructure. When local SQLite solves the problem, I skip external databases. When a static HTML report lets someone filter data without running a server, I ship that file.",
      "Across my projects, I pair working code with written specifications, offline regression tests built from real edge cases, and explicit notes about what is verified versus what remains unbuilt.",
    ],
    es: [
      "Aprendí desarrollo de software de forma autodidacta en Quillabamba, Cusco, Perú. Mis primeros repositorios públicos en 2025 nacieron en SQL y tableros de BI, y luego avanzaron hacia automatización en Python, aplicaciones web progresivas sin conexión, servicios con FastAPI y procesamiento de audio.",
      "Prefiero sistemas simples y fáciles de auditar antes que infraestructura pesada. Si SQLite local resuelve el problema, evito servidores innecesarios. Si un HTML autónomo permite filtrar datos sin instalar nada, entrego ese archivo.",
      "En mis proyectos recientes acompaño el código con especificaciones escritas, tests deterministas creados a partir de errores reales y notas claras sobre qué está probado y qué falta validar.",
    ],
  },
  principles: {
    en: [
      {
        title: "Local-first and low dependency",
        detail: "Choose SQLite, standalone HTML, and native web APIs before adding paid servers or complex runtimes.",
      },
      {
        title: "Fail explicitly, preserve user data",
        detail: "Missing API credentials report a clear reason; LLM outages save the user's entry first and allow retry.",
      },
      {
        title: "Turn real bugs into offline tests",
        detail: "Lock mixed salary strings, LATAM decimal commas, and stale file caches into deterministic unit tests.",
      },
      {
        title: "State verification boundaries honestly",
        detail: "Distinguish offline fixture tests and synthetic datasets from live production verification.",
      },
    ],
    es: [
      {
        title: "Local-first y pocas dependencias",
        detail: "Elijo SQLite, HTML autónomo y APIs web estándar antes de sumar servidores pagos o frameworks pesados.",
      },
      {
        title: "Fallos explícitos, datos intactos",
        detail: "Si falta una credencial, el adaptador declara el motivo; si el LLM no responde, el registro se guarda igual.",
      },
      {
        title: "Cada fallo real pasa a test",
        detail: "Convierto cadenas reales de salarios, decimales LATAM y cachés vencidas en pruebas unitarias sin red.",
      },
      {
        title: "Límites claros de verificación",
        detail: "Distingo con transparencia entre pruebas sobre datos sintéticos o fixtures y pruebas en entornos reales.",
      },
    ],
  },
  skills: [
    {
      id: "python-automation",
      title: {
        en: "Python Automation & Web Scraping",
        es: "Automatización en Python y Web Scraping",
      },
      summary: {
        en: "Modular source adapters, host rate limiting, 24h HTTP disk cache, salary normalization guardrails, and CLI pipelines.",
        es: "Adaptadores modulares, control de tasa por host, caché HTTP de 24 horas, guardarraíles salariales y herramientas CLI.",
      },
      items: ["Python 3.10–3.12", "httpx / requests", "SQLite", "Regex & HTML parsing", "pytest"],
      evidenceRepos: [
        { name: "jobs-es (16 tests)", slug: "jobs-es", url: "https://github.com/MgnumX/jobs-es" },
        { name: "scraper-empleos (12 tests)", slug: "scraper-empleos", url: "https://github.com/MgnumX/scraper-empleos" },
      ],
    },
    {
      id: "backend-llm",
      title: {
        en: "FastAPI Services & Applied AI",
        es: "Servicios FastAPI e IA Aplicada",
      },
      summary: {
        en: "REST endpoints, raw SQLite persistence without ORM overhead, JSON export, and OpenAI/Ollama LLM integration with offline fallback.",
        es: "Endpoints REST, persistencia SQLite directa sin ORM, exportación JSON e integración con Ollama/OpenAI tolerante a fallos.",
      },
      items: ["FastAPI", "Uvicorn", "SQLite", "OpenAI-compatible / Ollama"],
      evidenceRepos: [
        { name: "oniro (5 API tests)", slug: "oniro", url: "https://github.com/MgnumX/oniro" },
      ],
    },
    {
      id: "offline-web",
      title: {
        en: "Offline-First JavaScript & PWAs",
        es: "JavaScript Offline-First y PWAs",
      },
      summary: {
        en: "Vanilla ES modules, Service Worker shell caching, LATAM decimal/command parsers, and mobile-installable interfaces.",
        es: "Módulos ES sin framework, caché selectiva en Service Worker, parsers de comandos/decimales e interfaces móviles.",
      },
      items: ["JavaScript (ES Modules)", "Service Workers", "Web Manifest", "Node test runner"],
      evidenceRepos: [
        { name: "libreta-barrio-fiado (21 tests)", slug: "libreta-barrio-fiado", url: "https://github.com/MgnumX/libreta-barrio-fiado" },
        { name: "oniro (3 JS tests)", slug: "oniro", url: "https://github.com/MgnumX/oniro" },
      ],
    },
    {
      id: "data-pipelines",
      title: {
        en: "SQL Analytics, ETL & BI",
        es: "Analítica SQL, ETL y BI",
      },
      summary: {
        en: "CTEs and window functions in SQLite, Pandas cleaning/feature engineering, and static Plotly/Jupyter visualizations.",
        es: "CTEs y funciones de ventana en SQLite, limpieza ETL en Pandas y tableros interactivos con Plotly y Jupyter.",
      },
      items: ["SQL (CTEs, Window Functions)", "Pandas / NumPy", "Plotly", "GitHub Actions CI"],
      evidenceRepos: [
        { name: "portfolio_data_project", url: "https://github.com/MgnumX/portfolio_data_project" },
        { name: "gaming-bi-dashboard", url: "https://github.com/MgnumX/gaming-bi-dashboard" },
        { name: "retail-kpi-dashboard", url: "https://github.com/MgnumX/retail-kpi-dashboard" },
      ],
    },
  ] as SkillGroup[],
  exploredTechnologies: {
    en: [
      { name: "Audio MIR (librosa, SciPy, ffmpeg)", note: "Built dj-ai prototype (8 pure-logic tests passed; real-audio tuning pending)." },
      { name: "Playwright E2E Testing", note: "4 deterministic specs against SauceDemo and The Internet in qa-playwright-demo." },
      { name: "Web Audio API & HTML5 Canvas", note: "Real-time oscillator synth and oscilloscope in detroit-japolice-chrono." },
      { name: "Astro 5 & Tailwind CSS v4", note: "Static bilingual architecture powering this portfolio." },
    ],
    es: [
      { name: "Audio MIR (librosa, SciPy, ffmpeg)", note: "Prototipo dj-ai (8 tests de lógica aprobados; falta ajuste con audio real)." },
      { name: "Playwright E2E", note: "4 pruebas deterministas sobre SauceDemo y The Internet en qa-playwright-demo." },
      { name: "Web Audio API y HTML5 Canvas", note: "Sintetizador de osciladores y osciloscopio en vivo en detroit-japolice-chrono." },
      { name: "Astro 5 y Tailwind CSS v4", note: "Arquitectura estática bilingüe que impulsa este portafolio." },
    ],
  },
};
