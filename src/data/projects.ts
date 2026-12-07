import type { Locale } from "./i18n";

export type ProjectCategory = "featured" | "analytics" | "lab";

export interface FeaturedProject {
  slug: string;
  order: string;
  category: "featured";
  diagramKey: "jobs-es" | "oniro" | "libreta" | "dj-ai" | "scraper-empleos";
  name: string;
  seoTitle: Record<Locale, string>;
  seoDescription: Record<Locale, string>;
  h1Subtitle: Record<Locale, string>;
  applicationCategory: string;
  repoUrl: string;
  demoUrl?: string;
  screenshot?: string;
  screenshotAlt?: Record<Locale, string>;
  status: Record<Locale, string>;
  statusTone: "ok" | "warn";
  stack: string[];
  tagline: Record<Locale, string>;
  headlineMetric: Record<Locale, string>;
  problem: Record<Locale, string>;
  context: Record<Locale, string>;
  solution: Record<Locale, string>;
  architectureSummary: Record<Locale, string>;
  decisions: Record<Locale, string[]>;
  implementation: Record<Locale, string[]>;
  results: Record<Locale, string[]>;
  limitations: Record<Locale, string[]>;
  nextSteps: Record<Locale, string[]>;
}

export interface CompactProject {
  slug: string;
  category: "analytics" | "lab";
  name: string;
  repoUrl: string;
  demoUrl?: string;
  screenshot?: string;
  screenshotWidth?: number;
  screenshotHeight?: number;
  screenshotAlt?: Record<Locale, string>;
  status: Record<Locale, string>;
  stack: string[];
  summary: Record<Locale, string>;
  evidence: Record<Locale, string>;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "jobs-es",
    order: "01",
    category: "featured",
    diagramKey: "jobs-es",
    name: "jobs-es",
    seoTitle: {
      en: "jobs-es: Python Spanish Job Scraper Case Study | MgnumX",
      es: "jobs-es: Scraper de Empleo España en Python | MgnumX",
    },
    seoDescription: {
      en: "Python multi-source scraper normalizing pay from 9 Spanish job portals into €/h with SQLite deduplication, offline HTML report, and 16 pytest guards.",
      es: "Scraper modular en Python que normaliza salarios de 9 portales de España a €/h en SQLite con reporte HTML offline y 16 tests pytest sin red.",
    },
    h1Subtitle: {
      en: "Python Multi-Source Spanish Job Scraper",
      es: "Scraper de Ofertas de Empleo en España con Python",
    },
    applicationCategory: "DeveloperApplication",
    repoUrl: "https://github.com/MgnumX/jobs-es",
    status: {
      en: "Verified · CI",
      es: "Verificado · CI",
    },
    statusTone: "ok",
    stack: ["Python 3.10+", "httpx", "SQLite", "HTML/JS offline", "pytest", "GitHub Actions"],
    tagline: {
      en: "Spanish job portals mix hourly pay, monthly gross, and one-off bonuses in one line. jobs-es normalizes compensation across 9 sources into SQLite and a standalone offline HTML report.",
      es: "Los portales en España mezclan €/hora, sueldo mensual y bonos en una misma frase. jobs-es normaliza ofertas de 9 fuentes en SQLite y genera un reporte HTML filtrable sin conexión.",
    },
    headlineMetric: {
      en: "16/16 offline pytest (0.46s) · 9 registered adapters",
      es: "16/16 pytest offline (0,46 s) · 9 fuentes registradas",
    },
    problem: {
      en: "Logistics and retail listings in Spain mix €/hour, monthly gross, annual SBA, and non-salary bonuses such as 'Plus 75 € por servicio'. Naive regex multipliers push bad matches to the top of hourly rankings.",
      es: "Las ofertas de logística y retail en España combinan €/hora, bruto mensual, SBA anual y pluses no salariales como 'Plus 75 € por servicio'. Un regex ingenuo dispara esos errores al primer lugar del ranking.",
    },
    context: {
      en: "I built jobs-es to gather real Spanish offers with visible pay from JSON APIs, SuccessFactors, Teamtailor, Avature, and SSR HTML without paying for residential proxies.",
      es: "Construí jobs-es para recopilar ofertas reales con salario visible desde APIs JSON, SuccessFactors, Teamtailor, Avature y HTML SSR sin depender de proxies pagos.",
    },
    solution: {
      en: "Nine source adapters sit behind one SOURCES[name] registry, pass text through explicit salary guardrails, upsert into SQLite using SHA-1 IDs, and output an offline filterable HTML file (jobs_es.html).",
      es: "Nueve adaptadores comparten el registro SOURCES[name], pasan por guardarraíles explícitos de salario, guardan en SQLite con IDs SHA-1 y compilan un archivo autónomo jobs_es.html.",
    },
    architectureSummary: {
      en: "CLI (--only, --pages, --budget) → 9 registered adapters → httpclient.py (0.45s pause) → normalize.py (parse_salary, CITY_RENT, exclusions) → db.py (SQLite upsert) → html.py (standalone offline report).",
      es: "CLI (--only, --pages, --budget) → 9 adaptadores registrados → httpclient.py (pausa 0,45 s) → normalize.py (parse_salary, CITY_RENT, filtros) → db.py (SQLite upsert) → html.py (reporte autónomo).",
    },
    decisions: {
      en: [
        "Rejected mobile-app reverse engineering for InfoJobs (2026-08-25): when INFOJOBS_CLIENT_ID/SECRET are missing, the official adapter reports its inactive reason instead of crashing or paying €30–50/month for proxies.",
        "Discarded JobToday (2026-08-26) after observing 403 app-gating on detail pages and inflated source hourly rates.",
        "Excluded 7 working hospitality adapters from the active registry after focusing the filter on logistics, retail, and generalist transparent-pay roles.",
        "Triggered scrape.yml manually via workflow_dispatch to keep git history clean while running tests.yml on every push.",
      ],
      es: [
        "Descarté el bypass de la app móvil de InfoJobs (2026-08-25): sin credenciales oficiales INFOJOBS_CLIENT_ID/SECRET, el adaptador se declara inerte con motivo explícito en lugar de fallar o usar proxies pagos.",
        "Excluí JobToday (2026-08-26) tras detectar bloqueos 403 en detalle y tarifas/hora infladas en origen.",
        "Mantuve 7 adaptadores hoteleros escritos fuera del registro activo tras acotar la búsqueda a logística, retail y generalistas.",
        "Configuré scrape.yml bajo ejecución manual workflow_dispatch para no ensuciar el historial, dejando tests.yml en cada push.",
      ],
    },
    implementation: {
      en: [
        "Deterministic IDs via sha1(source|url)[:16] and chunked known_ids queries skip detail pages already stored in SQLite.",
        "tests/test_salary_guards.py locks broken real-world strings: '12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)' returns 12.9; 'Plus: 75 € por servicio' returns None.",
        "Ships with one runtime dependency (httpx>=0.27); SQLite storage and HTML escaping rely on Python stdlib.",
      ],
      es: [
        "IDs deterministas con sha1(source|url)[:16] y consultas known_ids por lotes evitan re-descargar detalles ya guardados.",
        "tests/test_salary_guards.py fija cadenas reales que antes fallaban: '12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)' devuelve 12,9; 'Plus: 75 € por servicio' devuelve None.",
        "Usa una sola dependencia de ejecución (httpx>=0.27); SQLite y el generador HTML corren sobre la librería estándar.",
      ],
    },
    results: {
      en: [
        "Verified by execution (commit ef8d11c, 2026-11-28): uv sync --locked && uv run pytest -v ran 16 tests with 16 passed, 0 failed, 0 skipped in 0.46s.",
        "Documented in repo: 9 registered sources, 7 additional hospitality adapters, 1 preserved disabled module (_adecco_disabled.py), and 1,133 stored rows in data/jobs.db (ARCHITECTURE_FOR_REVIEW.md).",
      ],
      es: [
        "Verificado por ejecución (commit ef8d11c, 2026-11-28): uv sync --locked && uv run pytest -v ejecutó 16 pruebas con 16 aprobadas, 0 fallidas y 0 omitidas en 0,46 s.",
        "Documentado en el repo: 9 fuentes activas, 7 adaptadores hoteleros adicionales, 1 módulo desactivado (_adecco_disabled.py) y 1.133 filas en data/jobs.db.",
      ],
    },
    limitations: {
      en: [
        "Fixture unit tests cover salary guardrails, turijobs, and melia; live portal scraping was not re-run in this audit.",
        "iman hangs past 60s per request; adecco remains disabled after a portal redesign.",
      ],
      es: [
        "Los tests con fixture cubren guardarraíles salariales, turijobs y melia; el scraping en vivo no se ejecutó en esta auditoría.",
        "El adaptador iman supera 60 s por petición y adecco sigue desactivado tras un cambio en su sitio.",
      ],
    },
    nextSteps: {
      en: [
        "Remove unused selectolax from pyproject.toml or replace regex HTML stripping with it.",
        "Add per-request timeout recovery for iman and capture the updated Adecco endpoint.",
      ],
      es: [
        "Retirar selectolax sin uso de pyproject.toml o migrar la extracción HTML hacia esa librería.",
        "Agregar manejo de timeout en iman y actualizar el endpoint de Adecco.",
      ],
    },
  },
  {
    slug: "libreta-barrio-fiado",
    order: "02",
    category: "featured",
    diagramKey: "libreta",
    name: "Libreta (Barrio Fiado)",
    seoTitle: {
      en: "Libreta: Offline-First Store Credit PWA | MgnumX",
      es: "Libreta: Cuaderno de Fiado Digital Offline PWA | MgnumX",
    },
    seoDescription: {
      en: "Zero-backend offline PWA replacing paper credit notebooks for local shops. Fast command parser, LATAM decimals, WhatsApp receipts, and 21 JS tests.",
      es: "PWA sin servidor para bodegas en Perú: registra fiados y abonos con comandos rápidos, decimales LATAM, recibos WhatsApp y 21 tests sin conexión.",
    },
    h1Subtitle: {
      en: "Offline-First Neighborhood Store Credit PWA",
      es: "Cuaderno de Fiado Digital Offline (PWA)",
    },
    applicationCategory: "BusinessApplication",
    repoUrl: "https://github.com/MgnumX/libreta-barrio-fiado",
    demoUrl: "https://mgnumx.github.io/libreta-barrio-fiado/",
    screenshot: "/images/projects/libreta-barrio-fiado.webp",
    screenshotAlt: {
      en: "Live screenshot of Libreta digital credit notebook showing Quillabamba Beta badge, S/ 0.00 balance, and quick command bar",
      es: "Captura real de Libreta mostrando insignia Beta Quillabamba, saldo S/ 0.00 y barra de comandos rápidos",
    },
    status: {
      en: "Live PWA · HTTP 200",
      es: "PWA en vivo · HTTP 200",
    },
    statusTone: "ok",
    stack: ["Vanilla JavaScript", "HTML5 / CSS3", "PWA / Service Worker", "Client-side Storage", "Node test runner"],
    tagline: {
      en: "Neighborhood shops track customer credit in paper notebooks because cloud POS tools break offline. Libreta replaces that notebook with a fast command bar and local device storage.",
      es: "Las bodegas anotan el fiado en cuadernos de papel porque los sistemas en la nube fallan sin internet. Libreta los reemplaza con comandos rápidos y datos locales en el celular.",
    },
    headlineMetric: {
      en: "21/21 parser & fuzzy-match JS tests · zero backend",
      es: "21/21 tests JS de parser y búsqueda · sin servidor",
    },
    problem: {
      en: "Small grocery stores ('bodegas') in Quillabamba track customer credit ('fiado') on paper that tears or slows down checkout. Cloud POS apps fail when mobile signal drops and bury quick entries behind multiple screens.",
      es: "Las bodegas de barrio en Quillabamba llevan el fiado en cuadernos físicos difíciles de cuadrar. Las apps en la nube fallan cuando cae la señal y obligan a navegar demasiadas pantallas para anotar una venta.",
    },
    context: {
      en: "Built for mobile home-screen installation (BETA QUILLABAMBA in live UI) with Peruvian Soles (S/) formatting and zero server requirements.",
      es: "Pensada para instalarse en el teléfono desde el navegador (BETA QUILLABAMBA en la interfaz real), con formato en Soles (S/) y sin servidor externo.",
    },
    solution: {
      en: "A single input bar parses customer creation (+Carlos Gómez), debts (Carlos +15.50 arroz), and payments (Carlos -10) in one line, pairing diacritic-insensitive matching with WhatsApp collection receipts.",
      es: "Una sola barra interpreta creación de clientes (+Carlos Gómez), cargos (Carlos +15.50 arroz) y abonos (Carlos -10) en una línea, con búsqueda sin tildes y recibos para WhatsApp.",
    },
    architectureSummary: {
      en: "Mobile UI (index.html, ui.js) → Command Tokenizer (parser.js) → Local Storage (db.js) + Offline Service Worker (sw.js) + WhatsApp receipt formatter.",
      es: "Interfaz móvil (index.html, ui.js) → Tokenizador (parser.js) → Datos locales (db.js) + Service Worker offline (sw.js) + Recibos WhatsApp.",
    },
    decisions: {
      en: [
        "Wrote parseAmount() in parser.js to disambiguate mixed Peruvian/LATAM number formats (1,500.50 vs 1.500,50 vs 1500,50) before storing balances.",
        "Normalized Unicode NFD diacritics in findMatchingClients() so typing 'jose' matches 'José' immediately at the counter.",
        "Shipped zero external frameworks so the full app loads fast and stays functional without connectivity.",
      ],
      es: [
        "Escribí parseAmount() en parser.js para distinguir formatos numéricos mixtos de Perú y LATAM (1,500.50, 1.500,50 y 1500,50) sin corromper saldos.",
        "Normalicé tildes vía Unicode NFD en findMatchingClients() para encontrar a 'José' escribiendo 'jose' rápido en mostrador.",
        "Evité frameworks externos para que la aplicación abra al instante y opere sin conexión.",
      ],
    },
    implementation: {
      en: [
        "Separated ES modules: app.js, db.js, parser.js, patch.js, ui.js, sw.js, plus manifest.json and 192px/512px icons.",
        "Unit test suite in test/run_tests.mjs and browser runner test/test_runner.html validate amounts, commands, and similarity scoring.",
        "Verified live on GitHub Pages (HTTP 200) during this audit.",
      ],
      es: [
        "Módulos ES separados: app.js, db.js, parser.js, patch.js, ui.js, sw.js, además de manifest.json e íconos 192/512 px.",
        "Suite en test/run_tests.mjs y corredor visual test/test_runner.html para montos, comandos y puntaje de coincidencia.",
        "Despliegue vivo verificado en GitHub Pages (HTTP 200) durante esta auditoría.",
      ],
    },
    results: {
      en: [
        "Verified by execution (commit fe41d14, 2026-11-28): node test/run_tests.mjs passed 21 of 21 assertions with 0 failures.",
        "Live URL verified: https://mgnumx.github.io/libreta-barrio-fiado/ returns HTTP 200.",
      ],
      es: [
        "Verificado por ejecución (commit fe41d14, 2026-11-28): node test/run_tests.mjs aprobó 21 de 21 aserciones con 0 fallos.",
        "URL en vivo verificada: https://mgnumx.github.io/libreta-barrio-fiado/ responde HTTP 200.",
      ],
    },
    limitations: {
      en: [
        "Local-only storage means clearing browser data without exporting loses records; multi-device sync is not built.",
        "Repository does not yet run test/run_tests.mjs automatically in GitHub Actions.",
      ],
      es: [
        "El almacenamiento vive en un solo navegador y dispositivo; aún no hay sincronización entre teléfonos.",
        "El repositorio no ejecuta test/run_tests.mjs en GitHub Actions de forma automática.",
      ],
    },
    nextSteps: {
      en: [
        "Add one-tap JSON backup/restore and wire node test/run_tests.mjs into GitHub Actions CI.",
      ],
      es: [
        "Añadir respaldo/restauración en JSON en un toque e integrar node test/run_tests.mjs en GitHub Actions.",
      ],
    },
  },
  {
    slug: "oniro",
    order: "03",
    category: "featured",
    diagramKey: "oniro",
    name: "oniro",
    seoTitle: {
      en: "oniro: FastAPI SQLite & Local LLM PWA Case Study | MgnumX",
      es: "oniro: Diario PWA con FastAPI, SQLite y LLM Local | MgnumX",
    },
    seoDescription: {
      en: "Local-first Spanish dream journal built with FastAPI, raw SQLite, and offline PWA shell using save-first Ollama/OpenAI fallback and 8 automated tests.",
      es: "App PWA local-first con FastAPI, SQLite y respaldo LLM compatible con Ollama/OpenAI: guarda antes de interpretar y cuenta con 8 pruebas automatizadas.",
    },
    h1Subtitle: {
      en: "FastAPI, SQLite & Local LLM Fallback PWA",
      es: "Diario PWA con FastAPI, SQLite y LLM Local",
    },
    applicationCategory: "LifestyleApplication",
    repoUrl: "https://github.com/MgnumX/oniro",
    status: {
      en: "Verified MVP",
      es: "MVP verificado",
    },
    statusTone: "ok",
    stack: ["Python 3.11+", "FastAPI", "SQLite", "Vanilla JS PWA", "OpenAI-compatible LLM", "pytest / node:test"],
    tagline: {
      en: "Cloud AI journals expose private notes and drop entries when a model times out. oniro saves dreams to local SQLite first and runs Spanish symbolic readings through any OpenAI-compatible or Ollama endpoint.",
      es: "Los diarios en la nube exponen notas personales y fallan si el modelo tarda. oniro guarda cada sueño primero en SQLite local e interpreta en español vía Ollama o cualquier API compatible con OpenAI.",
    },
    headlineMetric: {
      en: "5/5 FastAPI + 3/3 JS tests · save-first LLM fallback",
      es: "5/5 FastAPI + 3/3 tests JS · respaldo LLM local",
    },
    problem: {
      en: "Many AI wrappers require third-party accounts and fail to save input whenever an inference endpoint is unreachable or slow.",
      es: "Muchas herramientas con IA exigen cuentas externas y pierden la entrada del usuario cuando el servidor de inferencia está caído o lento.",
    },
    context: {
      en: "Developed from a written specification (specs/001-oniro-mvp/spec.md) as a single-origin FastAPI service and installable PWA targeting Ollama (llama3.2) or any OpenAI-compatible server.",
      es: "Construido desde una especificación previa (specs/001-oniro-mvp/spec.md) como servicio FastAPI de mismo origen y PWA instalable compatible con Ollama (llama3.2) o APIs OpenAI.",
    },
    solution: {
      en: "FastAPI serves both static PWA files (web/) and REST endpoints (/api/dreams), writes directly to one SQLite dreams table without an ORM, and treats LLM interpretation as a retryable step.",
      es: "FastAPI sirve la PWA (web/) y la API REST (/api/dreams), persiste directo en una tabla SQLite sin ORM y ejecuta la lectura LLM como un paso reintentable.",
    },
    architectureSummary: {
      en: "Installable PWA (web/app.js, sw.js caches shell only, never /api) → FastAPI (src/main.py) → SQLite (src/db.py) + Swappable LLM Client (src/llm.py via ONIRO_LLM_BASE).",
      es: "PWA instalable (web/app.js, sw.js cachea solo el shell, nunca /api) → FastAPI (src/main.py) → SQLite (src/db.py) + Cliente LLM intercambiable (src/llm.py vía ONIRO_LLM_BASE).",
    },
    decisions: {
      en: [
        "Save-first persistence: if the local LLM fails or exceeds 180s, POST /api/dreams still commits the dream with interpretation: null so users can retry later.",
        "Service Worker (web/sw.js) caches UI shell files for offline access while skipping /api routes to avoid serving stale dream history.",
        "Vendored web/vendor/motion.js inside the repo so animations never depend on external CDNs.",
      ],
      es: [
        "Persistencia primero: si el modelo local falla o agota 180 s, POST /api/dreams guarda el sueño con interpretation: null y permite reintentar.",
        "El Service Worker (web/sw.js) cachea la interfaz sin conexión pero excluye las rutas /api para no mostrar historiales desactualizados.",
        "Librería web/vendor/motion.js vendorizada localmente para no depender de CDNs externos.",
      ],
    },
    implementation: {
      en: [
        "REST endpoints cover POST /api/dreams, GET /api/dreams, GET /api/dreams/export (JSON download), GET /api/dreams/{id}, POST /api/dreams/{id}/interpret, and DELETE /api/dreams/{id}.",
        "Prompt template structures Spanish output into Símbolos, Emociones, Temas, and Mensaje with explicit non-diagnostic guardrails.",
        "Both backend API behavior and frontend gesture physics carry automated tests.",
      ],
      es: [
        "Endpoints REST: POST /api/dreams, GET /api/dreams, GET /api/dreams/export (descarga JSON), GET /api/dreams/{id}, POST /api/dreams/{id}/interpret y DELETE /api/dreams/{id}.",
        "Prompt estructurado en español (Símbolos, Emociones, Temas y Mensaje) con aclaración explícita de uso no diagnóstico.",
        "Pruebas automatizadas tanto para la API en Python como para la física de gestos en JavaScript.",
      ],
    },
    results: {
      en: [
        "Verified by execution (commit d78e3a6, 2026-11-28): uv run pytest -v passed 5 of 5 API tests (1.36s, mocked LLM) and node --test tests/web-physics.test.js passed 3 of 3 JS tests (117ms).",
      ],
      es: [
        "Verificado por ejecución (commit d78e3a6, 2026-11-28): uv run pytest -v aprobó 5 de 5 tests de API (1,36 s, LLM simulado) y node --test tests/web-physics.test.js aprobó 3 de 3 tests JS (117 ms).",
      ],
    },
    limitations: {
      en: [
        "Single-user local architecture without authentication or multi-tenant isolation.",
        "API tests mock llm.interpret via monkeypatch; real CPU inference latency (10–60s) depends on local hardware.",
      ],
      es: [
        "Arquitectura monousuario local sin autenticación ni cuentas.",
        "Los tests de API simulan llm.interpret con monkeypatch; la latencia real en CPU (10–60 s) depende del equipo.",
      ],
    },
    nextSteps: {
      en: [
        "Add Markdown export alongside JSON export and tag filtering across saved dreams.",
      ],
      es: [
        "Sumar exportación en Markdown junto al JSON y filtros por temas o etiquetas.",
      ],
    },
  },
  {
    slug: "dj-ai",
    order: "04",
    category: "featured",
    diagramKey: "dj-ai",
    name: "dj-ai",
    seoTitle: {
      en: "dj-ai: Python BPM & Camelot DJ Set Planner | MgnumX",
      es: "dj-ai: Análisis de Audio BPM y Sets en Python | MgnumX",
    },
    seoDescription: {
      en: "Local Python audio analyzer and 3-act DJ set planner using librosa, Camelot harmonic mapping, atomic JSON cache, and 8 pure-logic pytest tests.",
      es: "Herramienta CLI en Python con librosa que analiza BPM y tonalidad Camelot en local, arma sets en 3 actos con caché atómica y 8 tests pytest.",
    },
    h1Subtitle: {
      en: "Python BPM, Camelot Key & 3-Act DJ Set Planner",
      es: "Analizador de Audio BPM, Clave Camelot y Sets en Python",
    },
    applicationCategory: "MultimediaApplication",
    repoUrl: "https://github.com/MgnumX/dj-ai",
    status: {
      en: "Prototype",
      es: "Prototipo",
    },
    statusTone: "warn",
    stack: ["Python 3.12", "librosa", "NumPy", "SciPy", "ffmpeg (optional)", "pytest"],
    tagline: {
      en: "Sorting local audio folders into harmonic DJ sets manually takes hours of BPM and key tagging. dj-ai analyzes tracks locally, plans 3-act setlists, cuts segments, and renders mixes on disk.",
      es: "Armar sets armónicos desde carpetas locales requiere horas de etiquetado manual. dj-ai analiza BPM y tonalidad en tu equipo, planifica sets en tres actos, corta segmentos y genera la mezcla.",
    },
    headlineMetric: {
      en: "8/8 pure-logic pytest (3.90s) · atomic JSON cache",
      es: "8/8 pytest lógica pura (3,90 s) · caché JSON atómica",
    },
    problem: {
      en: "Turning an unorganized local audio directory into a BPM-compatible, energy-paced DJ mix manually requires repetitive tagging and brittle transition guesswork.",
      es: "Convertir una carpeta de pistas locales en un set coherente por BPM, tonalidad y energía exige etiquetado repetitivo y cálculo manual de transiciones.",
    },
    context: {
      en: "Built as a reproducible CLI (python main.py --songs ... --random-seed ...) where audio files, cached analysis, and WAV/FLAC mixes stay offline on the user's machine.",
      es: "Diseñado como herramienta CLI reproducible (python main.py --songs ... --random-seed ...) donde audios, caché y mezclas WAV/FLAC permanecen locales.",
    },
    solution: {
      en: "Four resumable stages (--skip-analyze, --skip-plan, --skip-cut, --skip-mix) compute BPM/key/energy, map Camelot keys, sequence a 3-act narrative, slice segments, and export the mix.",
      es: "Cuatro etapas reanudables (--skip-analyze, --skip-plan, --skip-cut, --skip-mix) detectan BPM y clave Camelot, ordenan un set narrativo, cortan segmentos y renderizan la mezcla.",
    },
    architectureSummary: {
      en: "Audio Folder → analyzer.py (BPM/Camelot + mtime/size cache) → set_planner.py (compatibility + 3-act curve) → segment_cutter.py → quick_mixer.py (WAV/FLAC + optional MP3 preview).",
      es: "Carpeta de audio → analyzer.py (BPM/Camelot + caché mtime/tamaño) → set_planner.py (compatibilidad + curva 3 actos) → segment_cutter.py → quick_mixer.py (WAV/FLAC + preview MP3).",
    },
    decisions: {
      en: [
        "Invalidates cache entries using file_size + file_mtime_ns (cache_vigente) and writes JSON atomically so interrupted runs never corrupt cache/analysis.json.",
        "Handles single-track sets cleanly without crashing on empty transition lists (resumen_transiciones).",
        "Documents clearly that end-to-end runs used synthetic WAV tracks rather than overclaiming real-world club mixing quality.",
      ],
      es: [
        "Valida caché por file_size y file_mtime_ns (cache_vigente) y escribe JSON de forma atómica para evitar archivos rotos ante cortes.",
        "Contempla sets de una sola pista sin fallar por lista de transiciones vacía (resumen_transiciones).",
        "Distingue de forma explícita las pruebas sobre WAV sintéticos de mezclas con música comercial real.",
      ],
    },
    implementation: {
      en: [
        "Modular Python scripts: analyzer.py, set_planner.py, segment_cutter.py, quick_mixer.py, grafico.py, main.py.",
        "Supports --narrative (3-act structure), --keylock (pitch alignment), --format flac, and --preview MP3 via ffmpeg.",
        "tests/test_pure_logic.py verifies Camelot key mapping (0, False -> 8B; 9, True -> 8A), harmonic rules, energy curve, single-track edge case, and cache validity.",
      ],
      es: [
        "Módulos separados: analyzer.py, set_planner.py, segment_cutter.py, quick_mixer.py, grafico.py y main.py.",
        "Soporta --narrative (tres actos), --keylock, exportación --format flac y --preview MP3 vía ffmpeg.",
        "tests/test_pure_logic.py valida el mapeo Camelot (0, False -> 8B; 9, True -> 8A), compatibilidad armónica, curva de energía y vigencia de caché.",
      ],
    },
    results: {
      en: [
        "Verified by execution (commit 351c60d, 2026-11-28): pytest -v with librosa/numpy/scipy installed passed 8 of 8 pure-logic tests in 3.90s.",
        "Documented in repo: end-to-end CLI pipeline verified by author on synthetic WAV tracks with deterministic --random-seed output.",
      ],
      es: [
        "Verificado por ejecución (commit 351c60d, 2026-11-28): pytest -v con librosa/numpy/scipy aprobó 8 de 8 tests de lógica pura en 3,90 s.",
        "Documentado en el repo: pipeline completo verificado por el autor sobre archivos WAV sintéticos con salida determinista vía --random-seed.",
      ],
    },
    limitations: {
      en: [
        "Mixing gain and transition curves have not been tuned or benchmarked on real commercial tracks.",
        "No export to Rekordbox or Serato libraries; no GitHub Actions CI configured.",
      ],
      es: [
        "Niveles de volumen y transiciones aún sin calibrar sobre canciones comerciales reales.",
        "No exporta librerías a Rekordbox ni Serato; aún sin CI en GitHub Actions.",
      ],
    },
    nextSteps: {
      en: [
        "Benchmark LUFS loudness matching on real audio files and add GitHub Actions CI for pytest.",
      ],
      es: [
        "Medir normalización LUFS con pistas reales y sumar flujo CI para pytest en GitHub Actions.",
      ],
    },
  },
  {
    slug: "scraper-empleos",
    order: "05",
    category: "featured",
    diagramKey: "scraper-empleos",
    name: "scraper-empleos",
    seoTitle: {
      en: "scraper-empleos: Cached Python ATS Job Scraper | MgnumX",
      es: "scraper-empleos: Scraper ATS Python con Caché | MgnumX",
    },
    seoDescription: {
      en: "Config-driven Python ATS job scraper separating cities and filters into JSON behind a 24h HTTP disk cache, host rate limits, and 12 pytest tests.",
      es: "Scraper ATS en Python configurable en JSON (ciudades y filtros) con caché HTTP de 24 horas, pausas por host y 12 tests unitarios deterministas.",
    },
    h1Subtitle: {
      en: "Config-Driven Python ATS Job Scraper",
      es: "Scraper ATS Configurable en JSON con Python",
    },
    applicationCategory: "DeveloperApplication",
    repoUrl: "https://github.com/MgnumX/scraper-empleos",
    status: {
      en: "Verified",
      es: "Verificado",
    },
    statusTone: "ok",
    stack: ["Python 3.12", "JSON config", "HTTP Cache (24h)", "Rate limiting", "pytest"],
    tagline: {
      en: "Ad-hoc scrapers hammer job boards during testing and hardcode search rules in Python. scraper-empleos moves cities and filters to JSON behind a 24h HTTP cache and per-host throttling.",
      es: "Los scrapers improvisados saturan portales al probar cambios y mezclan filtros en el código. scraper-empleos mueve ciudades y reglas a JSON con caché HTTP de 24 h y control de tasa por host.",
    },
    headlineMetric: {
      en: "12/12 offline pytest (0.36s) · 24h HTTP cache · JSON config",
      es: "12/12 pytest offline (0,36 s) · Caché 24 h · Config JSON",
    },
    problem: {
      en: "Repeatedly hitting ATS job portals while tuning scoring rules causes rate blocks, while Spanish gender-inflected titles ('Técnico/a') and messy salary strings break keyword matching.",
      es: "Consultar portales ATS repetidamente mientras ajustas filtros provoca bloqueos, y los títulos con flexión de género ('Técnico/a') o salarios sucios rompen el emparejamiento.",
    },
    context: {
      en: "Earlier ATS extraction system for InfoJobs, Trabajos.com, and international directories (adapters_es.py, adapters_intl.py), built to separate search parameters from Python code.",
      es: "Herramienta previa enfocada en InfoJobs, Trabajos.com y portales ATS internacionales (adapters_es.py, adapters_intl.py), separando parámetros de búsqueda del código Python.",
    },
    solution: {
      en: "Centralizes 24h HTTP caching, host throttling, backoff retries, and text/salary normalization in base.py while keeping target cities (ciudades.json) and filters (filtros.json) editable as plain JSON.",
      es: "Centraliza caché HTTP de 24 h, pausas por host, reintentos y limpieza de texto en base.py, manteniendo ciudades (ciudades.json) y filtros (filtros.json) en archivos JSON.",
    },
    architectureSummary: {
      en: "ciudades.json + filtros.json → scraper_empleos.py → adapters_es.py / adapters_intl.py → base.py (24h cache + rate limit + text/salary normalizer) → scoring.py → salidas.py (JSON / CSV / Markdown).",
      es: "ciudades.json + filtros.json → scraper_empleos.py → adapters_es.py / adapters_intl.py → base.py (caché 24 h + rate-limit + normalizador) → scoring.py → salidas.py (JSON / CSV / Markdown).",
    },
    decisions: {
      en: [
        "Moved cities and exclusion criteria into JSON files so search targets change without touching Python modules.",
        "Cached HTTP responses on disk for 24 hours so scoring and export iteration requires zero repeat requests.",
        "Isolated Spanish gender-slash cleanup and accent folding into pure unit-tested helpers.",
      ],
      es: [
        "Externalicé ciudades y criterios de descarte a JSON para cambiar búsquedas sin tocar código.",
        "Caché HTTP de 24 horas en disco para iterar en puntuación y salidas sin repetir descargas.",
        "Aislé la limpieza de sufijos de género (/a, H/M/D) y tildes en funciones puras probadas.",
      ],
    },
    implementation: {
      en: [
        "Clean split across base.py, adapters_es.py, adapters_intl.py, enriquecimiento.py, scoring.py, salidas.py, and scraper_empleos.py.",
        "Exports scored results to JSON, CSV, and Markdown (salidas.py).",
        "tests/test_base.py validates gender stripping, salary extraction (€ 24.000, 30k, empty cases), whitespace cleanup, and whole-word keyword matching.",
      ],
      es: [
        "Organización modular entre base.py, adapters_es.py, adapters_intl.py, enriquecimiento.py, scoring.py, salidas.py y scraper_empleos.py.",
        "Exportación estructurada a JSON, CSV y Markdown (salidas.py).",
        "tests/test_base.py valida normalización de género, extracción salarial (€ 24.000, 30k, vacíos), limpieza de espacios y palabras clave.",
      ],
    },
    results: {
      en: [
        "Verified by execution (commit 4dd7387, 2026-11-28): pytest -v passed 12 of 12 offline tests in 0.36s.",
      ],
      es: [
        "Verificado por ejecución (commit 4dd7387, 2026-11-28): pytest -v aprobó 12 de 12 tests deterministas sin red en 0,36 s.",
      ],
    },
    limitations: {
      en: [
        "Tests cover text and salary logic only; live ATS HTML changes still require adapter updates.",
        "Largely superseded by jobs-es, which added SQLite persistence and stricter salary regression tests.",
      ],
      es: [
        "Los tests validan la lógica de texto y salario, no el scraping en vivo; cambios en el HTML externo exigen ajustar adaptadores.",
        "Superado en madurez por jobs-es, que incorporó SQLite y guardarraíles salariales más estrictos.",
      ],
    },
    nextSteps: {
      en: [
        "Archive overlapping adapters into jobs-es or add GitHub Actions CI for tests/test_base.py.",
      ],
      es: [
        "Consolidar adaptadores vigentes dentro de jobs-es o sumar CI en GitHub Actions para tests/test_base.py.",
      ],
    },
  },
];

export const ANALYTICS_PROJECTS: CompactProject[] = [
  {
    slug: "retail-kpi-dashboard",
    category: "analytics",
    name: "Retail KPI Dashboard",
    repoUrl: "https://github.com/MgnumX/retail-kpi-dashboard",
    demoUrl: "https://mgnumx.github.io/retail-kpi-dashboard/",
    screenshot: "/images/projects/retail-kpi-dashboard.webp",
    screenshotWidth: 960,
    screenshotHeight: 600,
    screenshotAlt: {
      en: "Retail KPI Dashboard interactive Plotly view showing synthetic sales KPIs and monthly trend charts",
      es: "Vista del dashboard interactivo Retail KPI con métricas sintéticas y gráficos Plotly",
    },
    status: {
      en: "Live Demo · Synthetic data",
      es: "Demo en vivo · Datos sintéticos",
    },
    stack: ["Python", "Pandas", "Plotly", "Static HTML", "GitHub Actions"],
    summary: {
      en: "Generates 5,000 synthetic retail orders in Python and compiles a zero-server interactive Plotly dashboard deployed on GitHub Pages.",
      es: "Genera 5.000 órdenes sintéticas en Python y compila un tablero Plotly HTML sin servidor publicado en GitHub Pages.",
    },
    evidence: {
      en: "Live HTTP 200 verified via deploy.yml.",
      es: "Demo HTTP 200 verificada vía deploy.yml.",
    },
  },
  {
    slug: "gaming-bi-dashboard",
    category: "analytics",
    name: "Gaming BI Dashboard",
    repoUrl: "https://github.com/MgnumX/gaming-bi-dashboard",
    screenshot: "/images/projects/gaming-bi-dashboard.webp",
    screenshotWidth: 960,
    screenshotHeight: 960,
    screenshotAlt: {
      en: "Gaming BI Dashboard overview chart showing publisher and platform sales breakdowns",
      es: "Vista general del pipeline Gaming BI Dashboard con ventas por plataforma y publisher",
    },
    status: {
      en: "CI Defined · 8,500+ synthetic rows",
      es: "CI Definido · +8.500 filas sintéticas",
    },
    stack: ["Python 3.11", "Pandas", "NumPy", "ETL", "GitHub Actions CI"],
    summary: {
      en: "Python ETL and feature-engineering pipeline cleaning 8,500+ synthetic video game sales records (datos_limpios.csv) for BI tools.",
      es: "Pipeline ETL en Python con ingeniería de atributos sobre más de 8.500 registros sintéticos de ventas (datos_limpios.csv) para BI.",
    },
    evidence: {
      en: "ci.yml validates datos_limpios.csv generation.",
      es: "ci.yml valida la salida datos_limpios.csv.",
    },
  },
  {
    slug: "portfolio_data_project",
    category: "analytics",
    name: "E-Commerce Analytics",
    repoUrl: "https://github.com/MgnumX/portfolio_data_project",
    screenshot: "/images/projects/ecommerce-analytics.webp",
    screenshotWidth: 960,
    screenshotHeight: 480,
    screenshotAlt: {
      en: "Monthly revenue trend chart generated by portfolio_data_project Python pipeline",
      es: "Gráfico de tendencia mensual de ingresos generado por portfolio_data_project",
    },
    status: {
      en: "CI Defined · SQLite + EDA",
      es: "CI Definido · SQLite + EDA",
    },
    stack: ["SQLite", "SQL (CTEs, Window Functions)", "Python", "Pandas", "Jupyter"],
    summary: {
      en: "SQLite database builder (100 customers, 50 products, 500 synthetic orders), 5 analytical SQL queries (CTEs, MoM growth, churn), and Jupyter EDA plots.",
      es: "Base SQLite reproducible (100 clientes, 50 productos, 500 órdenes sintéticas), 5 consultas SQL (CTEs, crecimiento MoM, churn) y gráficos EDA.",
    },
    evidence: {
      en: "ci.yml executes setup_db.py and generate_visuals.py.",
      es: "ci.yml ejecuta setup_db.py y generate_visuals.py.",
    },
  },
];

export const LAB_PROJECTS: CompactProject[] = [
  {
    slug: "qa-playwright-demo",
    category: "lab",
    name: "QA Playwright Demo",
    repoUrl: "https://github.com/MgnumX/qa-playwright-demo",
    screenshot: "/images/projects/qa-playwright-demo.webp",
    screenshotWidth: 960,
    screenshotHeight: 560,
    screenshotAlt: {
      en: "Playwright test run output screenshot showing 4 passing E2E tests",
      es: "Captura de ejecución de Playwright mostrando 4 pruebas E2E en verde",
    },
    status: {
      en: "QA Sandbox · 4 E2E specs",
      es: "Sandbox QA · 4 specs E2E",
    },
    stack: ["Playwright", "JavaScript", "Node.js 18+"],
    summary: {
      en: "Four deterministic E2E browser tests (tests/e2e.spec.js) verifying login, invalid-credential error states, and native select controls on SauceDemo and The Internet.",
      es: "Cuatro pruebas E2E deterministas (tests/e2e.spec.js) sobre SauceDemo y The Internet validando login, errores y selectores nativos.",
    },
    evidence: {
      en: "Documented 4/4 passing tests + tests-verdes.png.",
      es: "4/4 pruebas documentadas + captura tests-verdes.png.",
    },
  },
  {
    slug: "detroit-japolice-chrono",
    category: "lab",
    name: "Detroit Japolice Chrono",
    repoUrl: "https://github.com/MgnumX/detroit-japolice-chrono",
    status: {
      en: "Creative Frontend Experiment",
      es: "Experimento Creativo Frontend",
    },
    stack: ["Vanilla JS", "HTML5 Canvas", "Web Audio API", "CSS3"],
    summary: {
      en: "Zero-dependency stopwatch and countdown timer synthesizing dual-oscillator loops with Web Audio API and drawing a live AnalyserNode Canvas oscilloscope.",
      es: "Cronómetro y temporizador sin dependencias que sintetiza audio en vivo con Web Audio API y dibuja un osciloscopio Canvas vía AnalyserNode.",
    },
    evidence: {
      en: "Pure HTML/CSS/JS experiment (requestAnimationFrame + Web Audio); no automated tests.",
      es: "Experimento HTML/CSS/JS (requestAnimationFrame + Web Audio); sin tests automatizados.",
    },
  },
];

export function getFeaturedBySlug(slug: string): FeaturedProject | undefined {
  return FEATURED_PROJECTS.find((p) => p.slug === slug);
}
