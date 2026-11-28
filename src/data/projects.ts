import type { Locale } from "./i18n";

export type ProjectCategory = "featured" | "analytics" | "lab";

export interface FeaturedProject {
  slug: string;
  order: string;
  category: "featured";
  diagramKey: "jobs-es" | "oniro" | "libreta" | "dj-ai" | "scraper-empleos";
  name: string;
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
    repoUrl: "https://github.com/MgnumX/jobs-es",
    status: {
      en: "Functional · 16 offline tests + CI",
      es: "Funcional · 16 tests sin red + CI",
    },
    statusTone: "ok",
    stack: ["Python 3.10+", "httpx", "SQLite", "HTML/JS offline", "pytest", "GitHub Actions"],
    tagline: {
      en: "Nine-source Spanish job-market scraper with salary regression guardrails, SQLite deduplication, and an offline filterable HTML report.",
      es: "Scraper del mercado laboral español con 9 fuentes registradas, guardarraíles salariales, SQLite y reporte HTML filtrable sin conexión.",
    },
    headlineMetric: {
      en: "9 registered adapters · 16 documented offline tests · 0 skipped",
      es: "9 fuentes registradas · 16 tests documentados sin red · 0 saltados",
    },
    problem: {
      en: "Job listings across Spanish logistics and retail portals publish pay in incompatible formats (€/hour, gross/month, annual SBA, or misleading non-salary bonuses like 'Plus 75 € per service') while inflating hourly rankings when parsed naively.",
      es: "Las ofertas de logística y retail en España mezclan formatos incompatibles (€/hora, bruto/mes, SBA anual o pluses no salariales como 'Plus 75 € por servicio') que distorsionan cualquier ranking horario con un parser ingenuo.",
    },
    context: {
      en: "Built to extract real Spanish job offers with visible compensation across heterogeneous ATS endpoints (JSON APIs, Workday, SuccessFactors, Teamtailor, Avature, and SSR HTML) without relying on paid proxy infrastructure.",
      es: "Diseñado para recopilar ofertas reales en España con salario visible desde portales heterogéneos (APIs JSON, SuccessFactors, Teamtailor, Avature y HTML SSR) sin depender de proxies de pago.",
    },
    solution: {
      en: "A pluggable adapter registry (SOURCES[name]) feeds a unified Job model, normalizes hourly pay through explicit unit/range guardrails, upserts into SQLite by deterministic SHA-1 IDs, and compiles a self-contained jobs_es.html report.",
      es: "Un registro modular de adaptadores (SOURCES[name]) alimenta un modelo Job único, normaliza €/hora mediante guardarraíles explícitos, persiste en SQLite con IDs SHA-1 deterministas y genera un reporte autónomo jobs_es.html.",
    },
    architectureSummary: {
      en: "CLI (--only, --pages, --budget) → 9 registered adapters → httpclient.py (0.45 s pause) → normalize.py (parse_salary, CITY_RENT, exclusions) → db.py (SQLite upsert) → html.py (standalone filterable report).",
      es: "CLI (--only, --pages, --budget) → 9 adaptadores registrados → httpclient.py (pausa 0.45 s) → normalize.py (parse_salary, CITY_RENT, filtros) → db.py (SQLite upsert) → html.py (reporte HTML autónomo).",
    },
    decisions: {
      en: [
        "Rejected mobile-app reverse engineering for InfoJobs (2026-08-25): official API degrades explicitly with declared reason when INFOJOBS_CLIENT_ID/SECRET are absent instead of failing or spending €30–50/month on residential proxies.",
        "Discarded JobToday (2026-08-26) due to 403 app-gating on offer detail pages and inflated source hourly rates.",
        "Kept 7 functional hospitality adapters out of the active registry after narrowing scope to logistics/retail/generalist pay transparency.",
        "Used manual workflow_dispatch in scrape.yml rather than noisy cron commits while running tests.yml on every push and PR.",
      ],
      es: [
        "Rechazo documentado del bypass de la app móvil de InfoJobs (2026-08-25): sin credenciales INFOJOBS_CLIENT_ID/SECRET, el adaptador oficial se declara inerte con motivo explícito en lugar de fallar o depender de proxies residenciales.",
        "Descarte documentado de JobToday (2026-08-26) por bloqueo 403 en detalle y tarifas/hora infladas en origen.",
        "Siete adaptadores hoteleros escritos se mantienen fuera del registro activo tras acotar el proyecto a logística, retail y generalistas.",
        "Automatización de scraping por workflow_dispatch manual para mantener limpio el historial, y CI de tests en cada push/PR.",
      ],
    },
    implementation: {
      en: [
        "Deterministic IDs via sha1(source|url)[:16] and known_ids chunked queries avoid refetching already-seen job detail pages.",
        "Regression tests in tests/test_salary_guards.py lock real failure strings (e.g. '12,90€/h (SBA: 22.700€ / 2.070€ brutos/mes)' → 12.9, 'Plus: 75 € por servicio' → None).",
        "Single runtime dependency (httpx>=0.27); storage, HTML escaping, and statistics use Python stdlib.",
      ],
      es: [
        "IDs deterministas con sha1(source|url)[:16] y consultas known_ids por lotes para evitar re-descargar detalles ya vistos.",
        "Tests de regresión en tests/test_salary_guards.py con casos reales ('12,90€/h (SBA: 22.700€ / 2.070€ brutos/mes)' → 12.9, 'Plus: 75 € por servicio' → None).",
        "Única dependencia de ejecución (httpx>=0.27); persistencia SQLite y generación HTML con librería estándar.",
      ],
    },
    results: {
      en: [
        "Documented in repository: 9 registered sources, 7 additional written hospitality adapters, 1 preserved disabled module (_adecco_disabled.py).",
        "Documented test suite: 16 offline tests passing with 0 skipped (uv run pytest -v) covering salary guardrails and HTML parser fixtures (melia, turijobs).",
        "Repository artifacts verified: ARCHITECTURE_FOR_REVIEW.md notes 1,133 stored rows in data/jobs.db and a 575 KB standalone jobs_es.html.",
      ],
      es: [
        "Documentado en el repositorio: 9 fuentes registradas, 7 adaptadores hoteleros escritos y 1 módulo desactivado conservado (_adecco_disabled.py).",
        "Suite documentada: 16 tests offline en verde y 0 saltados (uv run pytest -v) sobre guardarraíles salariales y fixtures HTML (melia, turijobs).",
        "Verificado en artefactos del repo: ARCHITECTURE_FOR_REVIEW.md reporta 1.133 filas en data/jobs.db y un reporte jobs_es.html autónomo de 575 KB.",
      ],
    },
    limitations: {
      en: [
        "Only turijobs, melia, and salary guardrails have fixture unit tests; remaining adapters are verified by live execution.",
        "iman adapter hangs >60s per request and awaits retry/timeout tuning; adecco endpoint is dead after site redesign.",
      ],
      es: [
        "Solo turijobs, melia y los guardarraíles salariales tienen tests unitarios con fixture; el resto de adaptadores se valida por ejecución.",
        "El adaptador iman supera 60 s por petición y adecco permanece desactivado tras un rediseño del portal.",
      ],
    },
    nextSteps: {
      en: [
        "Remove unused selectolax declaration from pyproject.toml or migrate regex HTML stripping to it.",
        "Add timeout/retry wrapper for iman and capture the new Adecco endpoint.",
      ],
      es: [
        "Limpiar la dependencia no usada selectolax en pyproject.toml o migrar el parseo HTML hacia ella.",
        "Añadir timeout/reintento dedicado para iman y capturar el nuevo endpoint de Adecco.",
      ],
    },
  },
  {
    slug: "oniro",
    order: "02",
    category: "featured",
    diagramKey: "oniro",
    name: "oniro",
    repoUrl: "https://github.com/MgnumX/oniro",
    status: {
      en: "Functional MVP · API + JS tests",
      es: "MVP Funcional · Tests API + JS",
    },
    statusTone: "ok",
    stack: ["Python 3.11+", "FastAPI", "SQLite", "Vanilla JS PWA", "OpenAI-compatible LLM", "pytest / node:test"],
    tagline: {
      en: "Spanish-first dream journal storing entries in local SQLite with an installable PWA shell and optional OpenAI-compatible LLM interpretation.",
      es: "Diario de sueños en español con FastAPI, SQLite local, PWA instalable e interpretación opcional vía LLM compatible con OpenAI.",
    },
    headlineMetric: {
      en: "Spec-driven MVP · Local-first SQLite · Failure-safe LLM fallback",
      es: "MVP guiado por spec · SQLite local · Tolerante a caídas del LLM",
    },
    problem: {
      en: "Cloud dream-journal apps force accounts and send personal notes to third-party servers, while brittle AI wrappers fail to save user input whenever an inference server is offline or slow.",
      es: "Las apps en la nube exigen cuentas y envían notas personales a servidores externos, mientras muchos wrappers de IA pierden la entrada del usuario si el modelo está caído o lento.",
    },
    context: {
      en: "Designed from a written product specification (specs/001-oniro-mvp/spec.md) as a single-origin local web service and installable mobile PWA running against Ollama (llama3.2) or any OpenAI-compatible API.",
      es: "Construido a partir de una especificación formal (specs/001-oniro-mvp/spec.md) como servicio local de mismo origen y PWA móvil instalable compatible con Ollama (llama3.2) o cualquier endpoint OpenAI.",
    },
    solution: {
      en: "FastAPI serves both the static PWA (web/) and REST endpoints (/api/dreams), persists dreams directly in a single SQLite dreams table without ORM overhead, and treats LLM interpretation as a retryable enrichment step.",
      es: "FastAPI sirve la PWA estática (web/) y los endpoints REST (/api/dreams), guarda cada sueño en una única tabla SQLite dreams sin ORM y trata la interpretación LLM como un enriquecimiento reintentable.",
    },
    architectureSummary: {
      en: "Installable PWA (web/app.js, sw.js caches shell only, never /api) → FastAPI (src/main.py) → SQLite (src/db.py) + Swappable LLM Client (src/llm.py via ONIRO_LLM_BASE).",
      es: "PWA instalable (web/app.js, sw.js cachea solo el shell, nunca /api) → FastAPI (src/main.py) → SQLite (src/db.py) + Cliente LLM intercambiable (src/llm.py vía ONIRO_LLM_BASE).",
    },
    decisions: {
      en: [
        "Save-first resilience: if the local Ollama/LLM endpoint is down or times out (180 s), the dream still persists with interpretation: null and explicit retry.",
        "Service Worker (web/sw.js) caches UI shell assets for offline loading while explicitly bypassing /api so users never see stale dream records.",
        "Vendored web/vendor/motion.js locally so animations do not depend on an external CDN.",
      ],
      es: [
        "Resiliencia de guardado primero: si Ollama/LLM cae o agota los 180 s, el sueño se almacena con interpretation: null para reintentar después.",
        "Service Worker (web/sw.js) cachea el shell visual sin conexión, pero excluye explícitamente /api para no servir datos obsoletos.",
        "Librería web/vendor/motion.js vendorizada localmente para evitar dependencias de CDNs externos.",
      ],
    },
    implementation: {
      en: [
        "REST endpoints: POST /api/dreams, GET /api/dreams, GET /api/dreams/export (full JSON export), GET /api/dreams/{id}, POST /api/dreams/{id}/interpret, DELETE /api/dreams/{id}.",
        "Guardrail in Spanish interpretation prompt enforces symbolic reading (Símbolos, Emociones, Temas, Mensaje) with explicit non-diagnostic framing.",
        "Accessibility and gesture polish verified in recent commits (a11y: announce results once and respect horizontal safe areas).",
      ],
      es: [
        "Endpoints REST: POST /api/dreams, GET /api/dreams, GET /api/dreams/export (exportación JSON), GET /api/dreams/{id}, POST /api/dreams/{id}/interpret, DELETE /api/dreams/{id}.",
        "Guardrail en el prompt en español que estructura Símbolos, Emociones, Temas y Mensaje aclarando carácter no diagnóstico.",
        "Mejoras de accesibilidad y gestos verificables en tests JS (tests/web-physics.test.js) y commits recientes.",
      ],
    },
    results: {
      en: [
        "Documented pytest suite (tests/test_api.py) verifies full CRUD lifecycle, empty-input 400 rejection, 404 handling, and mocked LLM interpretation.",
        "Documented Node test suite (tests/web-physics.test.js) verifies gesture momentum, rubberband resistance, and commit thresholds.",
      ],
      es: [
        "Suite pytest documentada (tests/test_api.py) cubre ciclo CRUD completo, rechazo 400 en texto vacío, 404 e interpretación LLM simulada.",
        "Suite Node (tests/web-physics.test.js) verifica proyección de inercia, resistencia elástica y umbrales de gesto.",
      ],
    },
    limitations: {
      en: [
        "Single-user local design without authentication or multi-tenant isolation.",
        "CPU-bound local LLMs can take 10–60 s per interpretation depending on user hardware.",
      ],
      es: [
        "Diseñado para uso local monousuario; sin autenticación ni soporte multiusuario.",
        "La latencia de interpretación con LLM local en CPU depende del hardware (10–60 s).",
      ],
    },
    nextSteps: {
      en: [
        "Add optional Markdown export alongside JSON export and tag/theme filtering across saved entries.",
      ],
      es: [
        "Añadir exportación en Markdown junto a JSON y filtrado por etiquetas o temas recurrentes.",
      ],
    },
  },
  {
    slug: "libreta-barrio-fiado",
    order: "03",
    category: "featured",
    diagramKey: "libreta",
    name: "Libreta (Barrio Fiado)",
    repoUrl: "https://github.com/MgnumX/libreta-barrio-fiado",
    demoUrl: "https://mgnumx.github.io/libreta-barrio-fiado/",
    screenshot: "/images/projects/libreta-barrio-fiado.webp",
    screenshotAlt: {
      en: "Live screenshot of Libreta digital credit notebook showing Quillabamba Beta badge, S/ 0.00 balance, and quick command bar",
      es: "Captura real de Libreta mostrando insignia Beta Quillabamba, saldo S/ 0.00 y barra de comandos rápidos",
    },
    status: {
      en: "Functional Beta · Live on GitHub Pages",
      es: "Beta Funcional · Desplegada en GitHub Pages",
    },
    statusTone: "ok",
    stack: ["Vanilla JavaScript", "HTML5 / CSS3", "PWA / Service Worker", "Client-side Storage", "Node test runner"],
    tagline: {
      en: "Zero-backend, offline-first digital credit notebook ('cuaderno de fiado') built for neighborhood shops in Quillabamba.",
      es: "Cuaderno digital de fiado 100% offline y móvil para bodegas de barrio en Quillabamba, sin servidor ni cuentas.",
    },
    headlineMetric: {
      en: "Live HTTP 200 PWA · Natural command parser · LATAM currency rules",
      es: "PWA viva (HTTP 200) · Parser de comandos rápidos · Decimales LATAM",
    },
    problem: {
      en: "Neighborhood grocery shops ('bodegas') track customer credit ('fiado') in paper notebooks that get damaged or slow down checkout, while cloud POS apps fail during unstable mobile connectivity and add multi-screen friction.",
      es: "Las bodegas de barrio anotan el fiado en cuadernos de papel difíciles de cuadrar, mientras las apps comerciales en la nube fallan sin internet estable y añaden demasiados pasos al cobrar.",
    },
    context: {
      en: "Built for mobile browser installation ('Add to Home Screen') in Quillabamba, Peru (BETA QUILLABAMBA in live UI), storing all balances directly on the shopkeeper's device in Peruvian Soles (S/).",
      es: "Pensada para instalarse desde el navegador móvil en bodegas de Quillabamba, Perú (BETA QUILLABAMBA en interfaz real), guardando los saldos en el propio teléfono en Soles (S/).",
    },
    solution: {
      en: "A single-bar command workflow lets shopkeepers create customers (+Carlos Gómez), record debts (Carlos +15.50 arroz), or log payments (Carlos -10) in one line, backed by diacritic-insensitive fuzzy matching and WhatsApp collection receipts.",
      es: "Una barra de comandos única permite crear clientes (+Carlos Gómez), anotar deudas (Carlos +15.50 arroz) o abonos (Carlos -10) en una línea, con búsqueda tolerante a tildes y recibos para WhatsApp.",
    },
    architectureSummary: {
      en: "Mobile UI (index.html, ui.js) → Command Tokenizer (parser.js) → Local DB (db.js) + Offline Service Worker (sw.js) + WhatsApp receipt formatter.",
      es: "Interfaz móvil (index.html, ui.js) → Tokenizador de comandos (parser.js) → Almacenamiento local (db.js) + Service Worker (sw.js) + Recibos WhatsApp.",
    },
    decisions: {
      en: [
        "Built parseAmount() in parser.js specifically for mixed Peruvian/LATAM formats (1,500.50 vs 1.500,50 vs 1500,50) so decimal mistakes do not corrupt balances.",
        "Normalized Unicode NFD diacritics in findMatchingClients() so typing jose matches José cleanly during fast counter service.",
        "Zero external runtime frameworks or backend dependencies, keeping page weight minimal and 100% offline capable.",
      ],
      es: [
        "Implementación de parseAmount() en parser.js adaptada a formatos mixtos LATAM/Perú (1,500.50, 1.500,50, 1500,50) para evitar errores de céntimos.",
        "Normalización Unicode NFD en findMatchingClients() para encontrar José escribiendo jose sin fricción en mostrador.",
        "Cero frameworks ni servidor: carga inmediata y funcionamiento íntegro sin conexión.",
      ],
    },
    implementation: {
      en: [
        "Modular ES modules: app.js, db.js, parser.js, patch.js, ui.js, sw.js, and manifest.json with 192px/512px icons.",
        "Unit test suite in test/run_tests.mjs plus browser runner test/test_runner.html validating parser edge cases and client scoring.",
        "Verified live during this audit at https://mgnumx.github.io/libreta-barrio-fiado/ (HTTP 200).",
      ],
      es: [
        "Módulos ES separados: app.js, db.js, parser.js, patch.js, ui.js, sw.js y manifest.json con iconos 192/512 px.",
        "Suite de tests unitarios en test/run_tests.mjs y test/test_runner.html para validar montos, comandos y coincidencia difusa.",
        "Demo verificada en línea durante esta auditoría en https://mgnumx.github.io/libreta-barrio-fiado/ (HTTP 200).",
      ],
    },
    results: {
      en: [
        "Verified live deployment on GitHub Pages returning HTTP 200 with intact Spanish UI and mobile layout.",
        "Unit tests in test/run_tests.mjs cover amount parsing, +client creation, transaction tokenization, and fuzzy name matching.",
      ],
      es: [
        "Despliegue en GitHub Pages verificado con respuesta HTTP 200 e interfaz funcional lista para instalar.",
        "Tests en test/run_tests.mjs cubren normalización de montos, creación de clientes, transacciones y búsqueda difusa.",
      ],
    },
    limitations: {
      en: [
        "No cloud sync or multi-device backup; data lives in the browser on a single device unless exported.",
        "No GitHub Actions CI workflow currently runs test/run_tests.mjs automatically on push.",
      ],
      es: [
        "Sin sincronización en la nube entre dispositivos; los datos residen en el navegador local.",
        "El repositorio aún no ejecuta test/run_tests.mjs mediante GitHub Actions en cada push.",
      ],
    },
    nextSteps: {
      en: [
        "Add one-tap JSON backup/restore export and wire node test/run_tests.mjs into GitHub Actions.",
      ],
      es: [
        "Añadir respaldo/restauración en JSON en un toque e integrar node test/run_tests.mjs en GitHub Actions.",
      ],
    },
  },
  {
    slug: "dj-ai",
    order: "04",
    category: "featured",
    diagramKey: "dj-ai",
    name: "dj-ai",
    repoUrl: "https://github.com/MgnumX/dj-ai",
    status: {
      en: "Prototype · Verified on synthetic WAVs",
      es: "Prototipo · Probado con WAV sintéticos",
    },
    statusTone: "warn",
    stack: ["Python 3.12", "librosa", "NumPy", "SciPy", "ffmpeg (optional)", "pytest"],
    tagline: {
      en: "Local CLI pipeline that analyzes BPM, Camelot key, and energy to plan, cut, and render DJ mixes without cloud uploads.",
      es: "Pipeline CLI local para analizar BPM, tonalidad Camelot y energía, planificar sets en tres actos, cortar segmentos y mezclar audio.",
    },
    headlineMetric: {
      en: "End-to-end synthetic WAV pipeline · Atomic JSON cache · Offline tests",
      es: "Pipeline completo en WAV sintéticos · Caché atómica · Tests offline",
    },
    problem: {
      en: "Organizing an audio folder into a harmonic, energy-paced DJ mix manually requires repetitive BPM/key tagging and careful transition planning across tracks.",
      es: "Ordenar una carpeta de pistas en un set armónico con progresión de energía exige etiquetar BPM y tonalidad manualmente y planificar cada transición.",
    },
    context: {
      en: "Built as a reproducible local-first CLI (python main.py --songs ... --random-seed ...) where audio files, cached features, and final WAV/FLAC outputs never leave the user's machine.",
      es: "Diseñado como herramienta CLI local y reproducible (python main.py --songs ... --random-seed ...) donde los audios, la caché y el resultado WAV/FLAC nunca salen del equipo.",
    },
    solution: {
      en: "Four resumable stages (--skip-analyze, --skip-plan, --skip-cut, --skip-mix) compute BPM/key/energy, map keys to Camelot notation, order a 3-act narrative setlist, slice segments, and write the mix.",
      es: "Cuatro etapas reanudables (--skip-analyze, --skip-plan, --skip-cut, --skip-mix) extraen BPM/tonalidad/energía, convierten a notación Camelot, ordenan un set narrativo, cortan segmentos y renderizan la mezcla.",
    },
    architectureSummary: {
      en: "Audio Folder → analyzer.py (BPM/Camelot + mtime/size cache) → set_planner.py (compatibility + 3-act curve) → segment_cutter.py → quick_mixer.py (WAV/FLAC + optional MP3 preview).",
      es: "Carpeta de audio → analyzer.py (BPM/Camelot + caché por mtime/tamaño) → set_planner.py (compatibilidad + narrativa) → segment_cutter.py → quick_mixer.py (WAV/FLAC + preview MP3).",
    },
    decisions: {
      en: [
        "Invalidates analysis cache using file_size + file_mtime_ns and writes JSON atomically so interrupted runs do not corrupt cache/analysis.json.",
        "Explicitly handles single-track sets without crashing on zero transitions (resumen_transiciones).",
        "Documents clearly in README that verification used synthetic WAVs and offline pure-logic tests, avoiding overstated claims about real-world club audio.",
      ],
      es: [
        "Invalidación de caché por file_size + file_mtime_ns y escritura atómica de JSON para evitar archivos corruptos si el proceso se interrumpe.",
        "Manejo explícito de sets de una sola pista sin transiciones (resumen_transiciones).",
        "Documentación transparente distinguiendo pruebas con WAV sintéticos de mezclas con audio real.",
      ],
    },
    implementation: {
      en: [
        "Modules: analyzer.py, set_planner.py, segment_cutter.py, quick_mixer.py, grafico.py, main.py.",
        "Supports --narrative (3-act set pacing), --keylock (pitch shift toward compatible Camelot key), --format flac, and --preview (MP3 via ffmpeg).",
        "Pure-logic tests in tests/test_pure_logic.py cover Camelot mapping (0, False → 8B, 9, True → 8A), harmonic compatibility, energy curve, single-track edge case, and cache invalidation.",
      ],
      es: [
        "Módulos desacoplados: analyzer.py, set_planner.py, segment_cutter.py, quick_mixer.py, grafico.py, main.py.",
        "Soporta --narrative (estructura en tres actos), --keylock, salida --format flac y --preview MP3 mediante ffmpeg.",
        "Tests unitarios en tests/test_pure_logic.py verifican mapeo Camelot, compatibilidad armónica, curva de energía y vigencia de caché.",
      ],
    },
    results: {
      en: [
        "End-to-end execution verified by author with synthetic WAV tracks and offline pytest suite (tests/test_pure_logic.py).",
        "Deterministic set ordering reproducible via --random-seed.",
      ],
      es: [
        "Ejecución completa verificada por el autor con archivos WAV sintéticos y tests offline (tests/test_pure_logic.py).",
        "Ordenación de set determinista y reproducible mediante --random-seed.",
      ],
    },
    limitations: {
      en: [
        "Not yet benchmarked or gain-tuned on real commercial music tracks; transition levels may need adjustment on real audio.",
        "Does not export library metadata to Rekordbox or Serato.",
      ],
      es: [
        "Aún no se ha probado ni calibrado con pistas musicales reales; los niveles de transición pueden requerir ajuste.",
        "No exporta cue points ni librerías a Rekordbox o Serato.",
      ],
    },
    nextSteps: {
      en: [
        "Run loudness/LUFS normalization benchmarks on real audio stems and add GitHub Actions pytest CI.",
      ],
      es: [
        "Evaluar normalización LUFS sobre pistas reales y añadir flujo CI con pytest en GitHub Actions.",
      ],
    },
  },
  {
    slug: "scraper-empleos",
    order: "05",
    category: "featured",
    diagramKey: "scraper-empleos",
    name: "scraper-empleos",
    repoUrl: "https://github.com/MgnumX/scraper-empleos",
    status: {
      en: "Functional · 12 offline tests",
      es: "Funcional · 12 tests sin red",
    },
    statusTone: "ok",
    stack: ["Python 3.12", "JSON config", "HTTP Cache (24h)", "Rate limiting", "pytest"],
    tagline: {
      en: "Config-driven ATS job scraper featuring per-host rate limiting, 24-hour disk HTTP caching, backoff retries, and multi-format export.",
      es: "Scraper de portales ATS configurable por JSON con rate-limit por host, caché HTTP de 24 horas, reintentos con backoff y salida múltiple.",
    },
    headlineMetric: {
      en: "24h disk cache · Per-host rate limit · 12 deterministic tests",
      es: "Caché HTTP 24 h · Rate-limit por host · 12 tests deterministas",
    },
    problem: {
      en: "Ad-hoc job scraping scripts hammer ATS servers repeatedly during development, hardcode search cities inside Python files, and break on gendered Spanish job titles or messy salary strings.",
      es: "Los scripts improvisados de scraping saturan servidores durante pruebas, mezclan ciudades y filtros en el código y fallan ante títulos con flexión de género o salarios sucios.",
    },
    context: {
      en: "Predecessor tooling built for InfoJobs, Trabajos.com, and international ATS directories (adapters_es.py, adapters_intl.py, descubrir_ats.py), separating operational settings into editable JSON files.",
      es: "Herramienta orientada a InfoJobs, Trabajos.com y portales ATS internacionales (adapters_es.py, adapters_intl.py, descubrir_ats.py), separando ciudades y criterios en archivos JSON editables.",
    },
    solution: {
      en: "Centralizes HTTP transport, 24h response caching, per-host throttling, backoff, and text/salary normalization in base.py, while externalizing cities (ciudades.json) and discard rules (filtros.json).",
      es: "Centraliza transporte HTTP, caché en disco de 24 h, limitación de tasa por host, reintentos y limpieza textual en base.py, externalizando ciudades (ciudades.json) y filtros (filtros.json) fuera del código.",
    },
    architectureSummary: {
      en: "ciudades.json + filtros.json → scraper_empleos.py → adapters_es.py / adapters_intl.py → base.py (24h cache + host rate limit + text/salary normalizer) → scoring.py → salidas.py (JSON / CSV / Markdown).",
      es: "ciudades.json + filtros.json → scraper_empleos.py → adapters_es.py / adapters_intl.py → base.py (caché 24 h + rate-limit + normalizador) → scoring.py → salidas.py (JSON / CSV / Markdown).",
    },
    decisions: {
      en: [
        "Moved target cities and filter criteria into JSON (ciudades.json, filtros.json) so searches change without editing Python modules.",
        "Added a 24h local HTTP cache to avoid redundant network hits while iterating on scoring and output formatting.",
        "Explicitly separated Spanish gender-notation normalization (Técnico/a, (H/M/D)) into pure unit-tested helpers.",
      ],
      es: [
        "Configuración desacoplada en ciudades.json y filtros.json para ajustar búsquedas sin tocar código Python.",
        "Caché HTTP de 24 horas en disco para iterar en scoring y exportación sin repetir peticiones a los portales.",
        "Normalización de flexión de género (Técnico/a, (H/M/D)) aislada en funciones puras con tests unitarios.",
      ],
    },
    implementation: {
      en: [
        "Clean split across base.py, adapters_es.py, adapters_intl.py, enriquecimiento.py, scoring.py, salidas.py, and scraper_empleos.py.",
        "Exports structured outputs to JSON, CSV, and Markdown (salidas.py).",
        "Test suite (tests/test_base.py) validates text normalization, gender-slash stripping, accent folding, and salary extraction (€ 24.000, 30k, empty cases).",
      ],
      es: [
        "Arquitectura modular en base.py, adapters_es.py, adapters_intl.py, enriquecimiento.py, scoring.py, salidas.py y scraper_empleos.py.",
        "Exportación a JSON, CSV y Markdown (salidas.py).",
        "Tests en tests/test_base.py validan normalización de tildes, sufijos /a, (H/M/D) y extracción salarial (€ 24.000, 30k, vacíos).",
      ],
    },
    results: {
      en: [
        "Documented in README: 12 offline tests passing (python -m pytest -v) covering core parsing and normalization helpers.",
      ],
      es: [
        "Documentado en el README: 12 tests deterministas sin red (python -m pytest -v) sobre las piezas de texto y salario.",
      ],
    },
    limitations: {
      en: [
        "Unit tests cover parsing/normalization logic, not live scraping; external HTML layout changes still require adapter updates.",
        "Superseded in active focus by jobs-es, which added SQLite persistence and stricter salary regression guardrails.",
      ],
      es: [
        "Los tests cubren la lógica pura, no el scraping en vivo; cambios en el HTML externo requieren ajustar adaptadores.",
        "Sucesor más maduro: jobs-es, que incorporó SQLite, HTML filtrable y guardarraíles salariales más estrictos.",
      ],
    },
    nextSteps: {
      en: [
        "Backport jobs-es salary regression tests or archive legacy adapters that overlap with jobs-es.",
      ],
      es: [
        "Unificar adaptadores vigentes bajo el esquema de jobs-es y añadir CI en GitHub Actions.",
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
      en: "Python pipeline generating 5,000 synthetic retail orders and compiling a zero-server interactive Plotly KPI dashboard deployed on GitHub Pages.",
      es: "Pipeline en Python que genera 5.000 órdenes sintéticas de retail y compila un dashboard Plotly HTML sin servidor publicado en GitHub Pages.",
    },
    evidence: {
      en: "Live deployment verified (HTTP 200) via deploy.yml.",
      es: "Despliegue verificado (HTTP 200) vía deploy.yml.",
    },
  },
  {
    slug: "gaming-bi-dashboard",
    category: "analytics",
    name: "Gaming BI Dashboard",
    repoUrl: "https://github.com/MgnumX/gaming-bi-dashboard",
    screenshot: "/images/projects/gaming-bi-dashboard.webp",
    screenshotAlt: {
      en: "Gaming BI Dashboard overview chart showing publisher and platform sales breakdowns",
      es: "Vista general del pipeline Gaming BI Dashboard con ventas por plataforma y publisher",
    },
    status: {
      en: "CI Verified · 8,500+ synthetic rows",
      es: "CI Verificado · +8.500 filas sintéticas",
    },
    stack: ["Python 3.11", "Pandas", "NumPy", "ETL", "GitHub Actions CI"],
    summary: {
      en: "ETL and feature-engineering pipeline generating, cleaning, and exporting 8,500+ synthetic global video game sales records (datos_limpios.csv) for BI tools.",
      es: "Pipeline ETL e ingeniería de características sobre más de 8.500 registros sintéticos de ventas de videojuegos (datos_limpios.csv) listo para herramientas BI.",
    },
    evidence: {
      en: "CI workflow (ci.yml) verifies datos_limpios.csv output on push.",
      es: "CI (ci.yml) valida la generación de datos_limpios.csv en cada push.",
    },
  },
  {
    slug: "portfolio_data_project",
    category: "analytics",
    name: "E-Commerce Analytics",
    repoUrl: "https://github.com/MgnumX/portfolio_data_project",
    screenshot: "/images/projects/ecommerce-analytics.webp",
    screenshotAlt: {
      en: "Monthly revenue trend chart generated by portfolio_data_project Python pipeline",
      es: "Gráfico de tendencia mensual de ingresos generado por portfolio_data_project",
    },
    status: {
      en: "CI Verified · SQLite + EDA",
      es: "CI Verificado · SQLite + EDA",
    },
    stack: ["SQLite", "SQL (CTEs, Window Functions)", "Python", "Pandas", "Jupyter"],
    summary: {
      en: "SQLite database builder (100 customers, 50 products, 500 synthetic orders), 5 analytical SQL queries (CTEs, MoM growth, churn), and Jupyter EDA visuals.",
      es: "Generador SQLite (100 clientes, 50 productos, 500 órdenes sintéticas), 5 consultas SQL avanzadas (CTEs, crecimiento MoM, churn) y EDA en Jupyter.",
    },
    evidence: {
      en: "CI workflow (ci.yml) runs setup_db.py and generate_visuals.py.",
      es: "CI (ci.yml) ejecuta setup_db.py y generate_visuals.py.",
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
    screenshotAlt: {
      en: "Playwright test run output screenshot showing 4 passing E2E tests",
      es: "Captura de ejecución de Playwright mostrando 4 pruebas E2E en verde",
    },
    status: {
      en: "QA Sandbox · 4 E2E tests",
      es: "Sandbox QA · 4 tests E2E",
    },
    stack: ["Playwright", "JavaScript", "Node.js 18+"],
    summary: {
      en: "Four deterministic E2E browser tests (tests/e2e.spec.js) validating login flows, invalid-credential error states, and native select controls against SauceDemo and The Internet.",
      es: "Cuatro pruebas E2E deterministas (tests/e2e.spec.js) sobre SauceDemo y The Internet validando login, errores de credenciales y selectores nativos.",
    },
    evidence: {
      en: "Includes Playwright config, specs, and tests-verdes.webp evidence.",
      es: "Incluye configuración Playwright, specs y captura tests-verdes.webp.",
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
      en: "Zero-dependency stopwatch and countdown timer synthesizing dual-oscillator loops in real time via Web Audio API and rendering a live AnalyserNode Canvas oscilloscope.",
      es: "Cronómetro y temporizador sin dependencias que sintetiza audio en tiempo real con Web Audio API y dibuja un osciloscopio Canvas conectado a AnalyserNode.",
    },
    evidence: {
      en: "Pure HTML/CSS/JS experiment (requestAnimationFrame + Web Audio); no automated tests.",
      es: "Experimento puro HTML/CSS/JS (requestAnimationFrame + Web Audio); sin tests automatizados.",
    },
  },
];

export function getFeaturedBySlug(slug: string): FeaturedProject | undefined {
  return FEATURED_PROJECTS.find((p) => p.slug === slug);
}
