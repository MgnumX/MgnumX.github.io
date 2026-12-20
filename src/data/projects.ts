import type { Locale } from "./i18n";

export type ProjectCategory = "featured" | "analytics" | "lab";

export type CaseSlug = (typeof CASE_STUDY_SLUGS)[number];

export interface FeaturedProject {
  slug: CaseSlug;
  order: string;
  category: "featured";
  diagramKey: "jobs-es" | "oniro" | "libreta" | "dj-ai" | "scraper-empleos" | "webfactory" | "lead-engine" | "retail" | "ecolodge" | "optimus";
  name: string;
  seoTitle: Record<Locale, string>;
  seoDescription: Record<Locale, string>;
  h1Subtitle: Record<Locale, string>;
  applicationCategory: string;
  publishedAt: string;
  repoUrl?: string;
  demoUrl?: string;
  screenshot?: string;
  screenshotWidth?: number;
  screenshotHeight?: number;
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
  repoUrl?: string;
  demoUrl?: string;
  caseHref?: string;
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
    slug: "ecolodge-don-felix",
    publishedAt: "2026-12-17",
    order: "08",
    category: "featured",
    diagramKey: "ecolodge",
    name: "Ecolodge Don Félix",
    seoTitle: {
      en: "Ecolodge Don Félix: Family Eco-Lodge Case Study | MgnumX",
      es: "Ecolodge Don Félix: Caso de Ecoturismo Familiar | MgnumX",
    },
    seoDescription: {
      en: "Static preview landing for a family eco-lodge in Quillabamba with a DESCUBRIR-to-RESERVAR funnel, enquiry composer and provisional photography.",
      es: "Vista previa estática para un ecolodge familiar en Quillabamba con recorrido DESCUBRIR a RESERVAR, compositor de consulta y fotos provisionales.",
    },
    h1Subtitle: {
      en: "Family eco-lodge site with an honest enquiry funnel",
      es: "Sitio de ecoturismo familiar con un funnel de consulta honesto",
    },
    applicationCategory: "Hospitality · editorial landing",
    screenshot: "/images/projects/ecolodge-don-felix.webp",
    screenshotWidth: 960,
    screenshotHeight: 600,
    screenshotAlt: {
      en: "Editorial hero of Ecolodge Don Félix: pool, gardens and wooden cabins with tropical vegetation",
      es: "Hero editorial de Ecolodge Don Félix: piscina, jardines y cabañas de madera con vegetación tropical",
    },
    status: {
      en: "Family project · preview, pending family approval",
      es: "Proyecto de familiar · preview, pendiente aprobación de la familia",
    },
    statusTone: "warn",
    stack: ["Astro 7", "TypeScript", "Cormorant Garamond + DM Sans (@fontsource)"],
    tagline: {
      en: "Editorial landing for a family eco-lodge in Quillabamba with a DESCUBRIR-to-RESERVAR journey and an availability enquiry composer.",
      es: "Landing editorial para un ecoturismo familiar en Quillabamba con recorrido DESCUBRIR a RESERVAR y compositor de consulta de disponibilidad.",
    },
    headlineMetric: {
      en: "Static preview · 1440 px browser check · enquiry composer",
      es: "Vista previa estática · revisión a 1440 px · compositor de consulta",
    },
    problem: {
      en: "The brief called for one place to explain the stay and prepare availability enquiries.",
      es: "El encargo pedía un solo lugar para explicar la estadía y preparar consultas de disponibilidad."
    },
    context: {
      en: "Family-run eco-lodge on the Macamango route, Quillabamba (La Convención). New local administration; editorial photography provisional and labelled as such.",
      es: "Ecoturismo familiar en la ruta Macamango, Quillabamba (La Convención). Nueva administración local; fotografía editorial provisional y rotulada como tal.",
    },
    solution: {
      en: "A static one-page funnel (editorial hero, lodge, rooms, guide, FAQ, enquiry composer) with a canonical design system (Nature Distilled + Editorial Grid) and terracotta CTAs.",
      es: "Un funnel estático de una página (hero editorial, lodge, habitaciones, guía, FAQ, compositor de consulta) con sistema de diseño canónico (Nature Distilled + Editorial Grid) y CTAs en terracota.",
    },
    architectureSummary: {
      en: "Astro 7 static output, self-hosted fonts via @fontsource, no backend: the composer assembles an enquiry message the family answers by hand.",
      es: "Salida estática Astro 7, fuentes autoalojadas vía @fontsource, sin backend: el compositor arma un mensaje de consulta que la familia responde a mano.",
    },
    decisions: {
      en: [
        "No real-time booking engine: honesty over features until the official number is confirmed.",
        "Provisional photos labelled instead of inherited reviews presented as current.",
        "Zero purple palette, readable contrast targets and ≥ 44×44 px touch targets.",
        "prefers-reduced-motion respected from day one.",
      ],
      es: [
        "Sin motor de reservas en tiempo real: honestidad antes que features hasta confirmar el número oficial.",
        "Fotos provisionales rotuladas en vez de reseñas heredadas presentadas como actuales.",
        "Paleta sin morados, contraste legible y objetivos táctiles ≥ 44×44 px.",
        "prefers-reduced-motion respetado desde el día uno.",
      ],
    },
    implementation: {
      en: [
        "Canonical DESIGN.md synthesizing UI/UX Pro Max, Taste and Impeccable rules.",
        "Enquiry composer with arrival and departure dates plus adults and children.",
        "Transparent location block and FAQ to build trust before the CTA.",
      ],
      es: [
        "DESIGN.md canónico que sintetiza UI/UX Pro Max, Taste e Impeccable.",
        "Compositor de consulta con fechas de llegada y salida más adultos y niños.",
        "Bloque de ubicación transparente y FAQ para construir confianza antes del CTA.",
      ],
    },
    results: {
      en: [
        "Static dist verified in browser at 1440 px with the design system applied.",
        "Documented design system reusable for future family sites.",
        "Honest funnel that never invents rates, reviews or availability.",
      ],
      es: [
        "Dist estático verificado en navegador a 1440 px con el sistema de diseño aplicado.",
        "Sistema de diseño documentado y reutilizable para futuros sitios familiares.",
        "Funnel honesto que no inventa tarifas, reseñas ni disponibilidad.",
      ],
    },
    limitations: {
      en: [
        "No real-time availability or payment engine.",
        "Editorial photos are provisional placeholders.",
        "WhatsApp booking link pending the official number.",
      ],
      es: [
        "Sin disponibilidad en tiempo real ni motor de pagos.",
        "Las fotos editoriales son provisionales.",
        "El enlace de reserva por WhatsApp espera el número oficial.",
      ],
    },
    nextSteps: {
      en: [
        "Confirm the official WhatsApp number and swap provisional photos.",
        "Publish only with family approval.",
        "Revisit a real-time engine only if enquiry volume demands it.",
      ],
      es: [
        "Confirmar el número oficial de WhatsApp y cambiar las fotos provisionales.",
        "Publicar solo con aprobación de la familia.",
        "Revisar el motor en tiempo real solo si el volumen de consultas lo exige.",
      ],
    },
  },
  {
    slug: "optimus-fitness-center",
    publishedAt: "2026-12-17",
    order: "09",
    category: "featured",
    diagramKey: "optimus",
    name: "Optimus Fitness Center",
    seoTitle: {
      en: "Optimus Fitness Center: Gym Landing Case Study | MgnumX",
      es: "Optimus Fitness Center: Caso Landing Gimnasio | MgnumX",
    },
    seoDescription: {
      en: "Static noindex preview for a Larapa gym with intent-based WhatsApp CTAs, ExerciseGym JSON-LD and a commercial package of audit, proposal and deck.",
      es: "Vista previa estática noindex para un gimnasio en Larapa con CTA a WhatsApp, JSON-LD ExerciseGym y paquete comercial de auditoría, propuesta y deck.",
    },
    h1Subtitle: {
      en: "Gym landing plus its audit, proposal and pitch deck",
      es: "Landing de gimnasio más su auditoría, propuesta y deck",
    },
    applicationCategory: "Fitness · conversion landing + pitch package",
    screenshot: "/images/projects/optimus-fitness.webp",
    screenshotWidth: 1600,
    screenshotHeight: 2250,
    screenshotAlt: {
      en: "Optimus website preview: homepage hero, membership options and a gym facilities gallery",
      es: "Vista previa de la web de Optimus: portada, opciones de membresía y galería de instalaciones",
    },
    status: {
      en: "Family project · preview noindex, data pending owner validation",
      es: "Proyecto de familiar · preview noindex, datos pendientes de validación con la dueña",
    },
    statusTone: "warn",
    stack: ["Astro 7", "Tailwind CSS v4", "TypeScript", "JSON-LD ExerciseGym + FAQPage"],
    tagline: {
      en: "One-page conversion landing for a Larapa gym with intent-based WhatsApp CTAs and a pitch package (audit, proposal, deck).",
      es: "Landing one-page de conversión para un gimnasio de Larapa con CTA a WhatsApp por intención y paquete comercial (auditoría, propuesta, deck).",
    },
    headlineMetric: {
      en: "Static preview · noindex active · owner validation checklist",
      es: "Vista previa estática · noindex activo · checklist de validación",
    },
    problem: {
      en: "The brief called for a single page to organise the offer and a contact path to validate with the owner.",
      es: "El encargo pedía una sola página para ordenar la oferta y un canal de contacto por validar con la dueña.",
    },
    context: {
      en: "Neighbourhood gym project in Larapa, Cusco. Operating details are pending confirmation.",
      es: "Proyecto para un gimnasio de barrio en Larapa, Cusco. Los datos de operación están por confirmar.",
    },
    solution: {
      en: "Static one-page landing (hero, classes, hours, plans, community, location, FAQ) with intent-based WhatsApp CTAs and a commercial package generated from the same sources: audit, proposal and deck PDFs.",
      es: "Landing estática one-page (hero, clases, horarios, planes, comunidad, ubicación, FAQ) con CTA a WhatsApp por intención y un paquete comercial generado desde las mismas fuentes: PDFs de auditoría, propuesta y deck.",
    },
    architectureSummary: {
      en: "Astro 7 + Tailwind 4 static output, no third-party scripts; PDFs rendered from HTML sources with headless Chrome; every fact traced to research/evidence-log.md.",
      es: "Salida estática Astro 7 + Tailwind 4, sin scripts de terceros; PDFs renderizados desde fuentes HTML con Chrome headless; cada hecho trazado a research/evidence-log.md.",
    },
    decisions: {
      en: [
        "noindex, nofollow until the owner validates address, hours, prices and WhatsApp.",
        "No invented reviews or figures: only facts with confidence labels.",
        "Intent-based WhatsApp CTAs instead of a generic contact form.",
        "Commercial pricing documented in the private proposal, not guessed on the preview demo.",
      ],
      es: [
        "noindex, nofollow hasta que la dueña valide dirección, horarios, precios y WhatsApp.",
        "Sin reseñas ni cifras inventadas: solo hechos con etiquetas de confianza.",
        "CTA a WhatsApp por intención en vez de un formulario genérico.",
        "Precios comerciales documentados en la propuesta privada, no adivinados en la demo.",
      ],
    },
    implementation: {
      en: [
        "One-page landing with accessible mobile menu and JSON-LD ExerciseGym + FAQPage.",
        "Six-page audit, five-page proposal and eight-slide deck as PDFs plus a 12-minute spoken script.",
        "Pre-public checklist with the owner before demo: true flips to false.",
      ],
      es: [
        "Landing one-page con menú móvil accesible y JSON-LD ExerciseGym + FAQPage.",
        "Auditoría de 6 páginas, propuesta de 5 y deck de 8 diapositivas en PDF más guion hablado de 12 minutos.",
        "Checklist pre-publicación con la dueña antes de cambiar demo: true a false.",
      ],
    },
    results: {
      en: [
        "Static preview verified locally with noindex active until owner sign-off.",
        "Audit, proposal and presentation prepared as separate deliverables.",
        "The original preview declares noindex while operating details are being validated.",
      ],
      es: [
        "Vista previa estática verificada en local con noindex activo hasta aprobación.",
        "Auditoría, propuesta y presentación preparadas como entregables separados.",
        "La vista previa original declara noindex mientras se validan los datos de operación.",
      ],
    },
    limitations: {
      en: [
        "Address, hours, prices, WhatsApp and logo/photos pending owner validation.",
        "Search indexing disabled (noindex) while business data awaits owner validation.",
        "Production domain not confirmed yet.",
      ],
      es: [
        "Dirección, horarios, precios, WhatsApp y logo/fotos pendientes de validación con la dueña.",
        "Indexación desactivada (noindex) mientras los datos esperan validación.",
        "El dominio de producción aún no se confirma.",
      ],
    },
    nextSteps: {
      en: [
        "Run the owner validation checklist, then flip demo: false and unblock robots.txt.",
        "Confirm domain and Google Business Profile access.",
        "Publish only after the owner signs off on the final JSON-LD.",
      ],
      es: [
        "Ejecutar el checklist de validación con la dueña, luego cambiar demo: false y desbloquear robots.txt.",
        "Confirmar dominio y acceso a Google Business Profile.",
        "Publicar solo tras la aprobación de la dueña sobre el JSON-LD final.",
      ],
    },
  },
  {
    slug: "jobs-es",
    publishedAt: "2026-11-28",
    order: "06",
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
    publishedAt: "2026-11-28",
    order: "01",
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
    slug: "webfactory",
    order: "02",
    category: "featured",
    diagramKey: "webfactory",
    name: "WebFactory",
    seoTitle: {
      en: "WebFactory: Evidence-Led Business Website Workflow | MgnumX",
      es: "WebFactory: Flujo de Webs de Negocio con Evidencia | MgnumX",
    },
    seoDescription: {
      en: "Reusable agent workflow for business websites: brief, evidence-based research, original design, independent QA and handoff. A process, not a template.",
      es: "Flujo reutilizable para webs de negocio: brief, investigación con fuentes, diseño propio, QA independiente y entrega. Un proceso, no una plantilla.",
    },
    h1Subtitle: {
      en: "Evidence-Led Business Website Workflow",
      es: "Flujo de Webs de Negocio con Evidencia",
    },
    applicationCategory: "DeveloperApplication",
    publishedAt: "2026-12-11",
    repoUrl: "https://github.com/MgnumX/webfactory",
    status: {
      en: "Open-source workflow · v1.1.0",
      es: "Flujo open-source · v1.1.0",
    },
    statusTone: "ok",
    stack: ["Python", "Agent skills", "Markdown", "CI quality gates"],
    tagline: {
      en: "A repeatable process for business websites: record sources and assumptions, separate design from implementation, and require independent QA before handoff.",
      es: "Un proceso repetible para webs de negocio: registrar fuentes y supuestos, separar diseño de implementación y exigir QA independiente antes de entregar.",
    },
    headlineMetric: {
      en: "v1.1.0 · CI green · comparative benchmark 0/9 pending",
      es: "v1.1.0 · CI en verde · benchmark comparativo 0/9 pendiente",
    },
    problem: {
      en: "Business websites are often built from prompts and taste alone: no source record, no independent QA, and no separation between design decisions and implementation.",
      es: "Las webs de negocio suelen construirse solo con prompts y gusto: sin registro de fuentes, sin QA independiente y sin separar decisiones de diseño de la implementación.",
    },
    context: {
      en: "Built as a reusable skill for agent-driven website work, with optional third-party tools documented but not bundled. It is a workflow, not a website framework or autonomous deployment service.",
      es: "Construido como skill reutilizable para sitios guiados por agentes, con herramientas opcionales documentadas pero no incluidas. Es un flujo, no un framework de webs ni un servicio de despliegue autónomo.",
    },
    solution: {
      en: "The workflow runs brief, evidence-based research, original design, implementation, independent QA and handoff as separate phases, with a state file and evidence gates before production approval.",
      es: "El flujo ejecuta brief, investigación con fuentes, diseño propio, implementación, QA independiente y entrega como fases separadas, con un archivo de estado y puertas de evidencia antes de aprobar producción.",
    },
    architectureSummary: {
      en: "Brief → Sources & evidence → Design system → Implementation → Independent QA → Handoff (production approval is separate).",
      es: "Brief → Fuentes y evidencia → Sistema de diseño → Implementación → QA independiente → Entrega (la aprobación de producción es aparte).",
    },
    decisions: {
      en: [
        "Kept production publishing behind a separate, explicit approval instead of letting the agent deploy on its own.",
        "Recorded sources and assumptions instead of presenting taste as fact.",
        "Documented the pending 0/9 paired-site benchmark instead of claiming comparative superiority.",
      ],
      es: [
        "La publicación en producción queda detrás de una aprobación explícita, en lugar de que el agente despliegue solo.",
        "Registra fuentes y supuestos en lugar de presentar el gusto como hecho.",
        "Documenta el benchmark de sitios pendiente 0/9 en lugar de afirmar superioridad comparativa.",
      ],
    },
    implementation: {
      en: [
        "Python scripts initialize the project state, run quality gates, and validate evaluation fixtures with the standard library.",
        "GitHub Actions runs unit tests and the evaluation contract on every push and pull request.",
        "SKILL.md and references/ define the phase evidence, QA report and handoff contract.",
      ],
      es: [
        "Scripts en Python inicializan el estado del proyecto, ejecutan puertas de calidad y validan fixtures de evaluación con la librería estándar.",
        "GitHub Actions ejecuta tests unitarios y el contrato de evaluación en cada push y pull request.",
        "SKILL.md y references/ definen la evidencia por fase, el informe de QA y el contrato de entrega.",
      ],
    },
    results: {
      en: [
        "CI run #6 on main (commit b6718f7, 2026-12-01) completed successfully.",
        "v1.1.0 hardens evidence-backed QA and evaluation gates; the paired site benchmark remains 0/9.",
      ],
      es: [
        "La corrida CI #6 en main (commit b6718f7, 2026-12-01) terminó en verde.",
        "v1.1.0 endurece las puertas de QA y evaluación con evidencia; el benchmark de sitios sigue en 0/9.",
      ],
    },
    limitations: {
      en: [
        "No production client site has been delivered and documented yet.",
        "Comparative benchmark pending: no superiority over other workflows is claimed.",
        "Optional third-party tools are not bundled or installed by the workflow.",
      ],
      es: [
        "Aún no se ha entregado y documentado un sitio de cliente en producción.",
        "Benchmark comparativo pendiente: no se afirma superioridad sobre otros flujos.",
        "Las herramientas opcionales no vienen incluidas ni se instalan automáticamente.",
      ],
    },
    nextSteps: {
      en: ["Complete the 9 paired site evaluations and publish the benchmark deltas."],
      es: ["Completar los 9 pares de sitios y publicar los deltas del benchmark."],
    },
  },
  {
    slug: "international-lead-engine",
    order: "03",
    category: "featured",
    diagramKey: "lead-engine",
    name: "International Lead Engine",
    seoTitle: {
      en: "International Lead Engine: Verified Lead Pipeline | MgnumX",
      es: "International Lead Engine: Pipeline de Prospección | MgnumX",
    },
    seoDescription: {
      en: "Internal Python pipeline that discovers, verifies and ranks white-label web opportunities: 48 tests, 87 postings re-checked, no sales claimed.",
      es: "Pipeline interno en Python que descubre, verifica y clasifica oportunidades white-label: 48 tests, 87 publicaciones re-verificadas, sin ventas atribuidas.",
    },
    h1Subtitle: {
      en: "Internal Lead Discovery & Verification Pipeline",
      es: "Pipeline Interno de Descubrimiento y Verificación",
    },
    applicationCategory: "BusinessApplication",
    publishedAt: "2026-12-11",
    status: {
      en: "Internal MVP · 48 offline tests",
      es: "MVP interno · 48 tests offline",
    },
    statusTone: "ok",
    stack: ["Python 3.11", "httpx", "BeautifulSoup", "pydantic", "SQLite", "pytest"],
    tagline: {
      en: "Finding real buyers of web development and automation means opening hundreds of postings without knowing whether the buyer still exists. This pipeline re-checks every evidence URL and scores deterministically.",
      es: "Encontrar compradores reales de desarrollo web y automatización exige abrir cientos de publicaciones sin saber si el comprador sigue activo. Este pipeline reabre cada URL de evidencia y puntúa de forma determinista.",
    },
    headlineMetric: {
      en: "48/48 tests · 87 postings verified · 14 A/S prospects · 0 sales claimed",
      es: "48/48 tests · 87 publicaciones verificadas · 14 prospectos A/S · 0 ventas atribuidas",
    },
    problem: {
      en: "Public marketplaces mix real buyer requests with staffing ads, seller offers and old posts. Manual review is slow, and an LLM making the decision would be hard to audit.",
      es: "Los marketplaces públicos mezclan pedidos reales con anuncios de staffing, ofertas de vendedores y publicaciones viejas. La revisión manual es lenta, y un LLM tomando la decisión sería difícil de auditar.",
    },
    context: {
      en: "Built as an internal operations tool for MgnumX, not as a customer product. It reads public pages only, respects robots.txt and never sends outreach automatically.",
      es: "Construido como herramienta interna de operaciones para MgnumX, no como producto para clientes. Solo lee páginas públicas, respeta robots.txt y nunca envía mensajes automáticamente.",
    },
    solution: {
      en: "A reproducible DISCOVER → FETCH → EXTRACT → VERIFY → SCORE → EXPORT pipeline: deterministic 100-point scoring, SQLite persistence, and a standalone HTML dashboard with CSV/JSON export.",
      es: "Un pipeline reproducible DISCOVER → FETCH → EXTRACT → VERIFY → SCORE → EXPORT: puntuación determinista sobre 100, persistencia SQLite y dashboard HTML autónomo con exportación CSV/JSON.",
    },
    architectureSummary: {
      en: "Public sources → per-host rate limit + TTL cache → signal/classifier rules → evidence re-fetch → deterministic score → SQLite → CSV/JSON/dashboard.",
      es: "Fuentes públicas → rate limit por host + caché TTL → reglas de señal/clasificación → re-verificación de evidencia → score determinista → SQLite → CSV/JSON/dashboard.",
    },
    decisions: {
      en: [
        "Kept the deterministic scorer in charge: the experimental model probe never feeds score.",
        "Refused to scrape blocked directories (Clutch, DesignRush, Sortlist) instead of adding proxies.",
        "Separated facts, inferences and unknowns in every row so the operator does not mistake a score for sales intent.",
      ],
      es: [
        "El scorer determinista sigue al mando: el probe experimental de modelos nunca alimenta el score.",
        "Se rechazó raspar directorios bloqueados (Clutch, DesignRush, Sortlist) en lugar de agregar proxies.",
        "Cada fila separa hechos, inferencias e incógnitas para que el operador no confunda un score con intención de compra.",
      ],
    },
    implementation: {
      en: [
        "Five public sources registered with observed yield; two produced all rows in the documented run.",
        "Every candidate is upserted to SQLite immediately, so an interrupted run keeps what it already fetched.",
        "48 offline tests cover scoring, extraction, verification and export without network calls.",
      ],
      es: [
        "Cinco fuentes públicas registradas con rendimiento observado; dos produjeron todas las filas de la corrida documentada.",
        "Cada candidato se guarda en SQLite de inmediato, así una corrida interrumpida conserva lo ya obtenido.",
        "48 tests offline cubren scoring, extracción, verificación y exportación sin llamadas de red.",
      ],
    },
    results: {
      en: [
        "48/48 tests passed (commit e1c3461, 2026-12-11, 0.59s).",
        "Documented run on 2026-12-08: 87 public postings re-checked and 14 A/S prospects (2 S + 12 A); 10 proposals drafted without invented facts.",
        "Verification means the quoted snippet was re-found on the evidence page. It is not proof of purchase intent or current availability.",
      ],
      es: [
        "48/48 tests aprobados (commit e1c3461, 2026-12-11, 0,59 s).",
        "Corrida documentada del 2026-12-08: 87 publicaciones públicas re-verificadas y 14 prospectos A/S (2 S + 12 A); 10 propuestas redactadas sin inventar datos.",
        "Verificar significa que la cita se reencontró en la página de evidencia. No prueba intención de compra ni disponibilidad actual.",
      ],
    },
    limitations: {
      en: [
        "Verification is not corroboration and does not prove the buyer is still hiring.",
        "Blocked directories are not scraped; agency-directory prospects are a known gap.",
        "No sales or revenue can be attributed to this tool yet.",
        "Source is private; only aggregate, non-identifying results are published.",
      ],
      es: [
        "Verificar no es corroborar y no prueba que el comprador siga contratando.",
        "Los directorios bloqueados no se raspan; los prospectos de directorios de agencias son una brecha conocida.",
        "Aún no se pueden atribuir ventas ni ingresos a esta herramienta.",
        "La fuente es privada; solo se publican resultados agregados no identificatorios.",
      ],
    },
    nextSteps: {
      en: ["Run a 150-post US/Freelancer batch, then measure replies and scoped conversations."],
      es: ["Ejecutar un lote de 150 publicaciones en US/Freelancer y medir respuestas y conversaciones con alcance."],
    },
  },
  {
    slug: "oniro",
    publishedAt: "2026-11-28",
    order: "04",
    category: "featured",
    diagramKey: "oniro",
    name: "Oniro",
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
    slug: "retail-kpi-dashboard",
    order: "05",
    category: "featured",
    diagramKey: "retail",
    name: "Retail KPI Dashboard",
    seoTitle: {
      en: "Retail KPI Dashboard: Zero-Server BI Demo | MgnumX",
      es: "Retail KPI Dashboard: Demo BI sin Servidor | MgnumX",
    },
    seoDescription: {
      en: "Python pipeline generating 5,000 synthetic retail orders and compiling an interactive Plotly dashboard with no server. Synthetic data, not client results.",
      es: "Pipeline en Python con 5.000 órdenes sintéticas que compila un dashboard Plotly interactivo sin servidor. Datos sintéticos, no resultados de clientes.",
    },
    h1Subtitle: {
      en: "Zero-Server Retail KPI Dashboard",
      es: "Dashboard de KPI Retail sin Servidor",
    },
    applicationCategory: "BusinessApplication",
    publishedAt: "2026-12-11",
    repoUrl: "https://github.com/MgnumX/retail-kpi-dashboard",
    demoUrl: "https://mgnumx.github.io/retail-kpi-dashboard/",
    screenshot: "/images/projects/retail-kpi-dashboard.webp",
    screenshotAlt: {
      en: "Retail KPI Dashboard interactive Plotly view showing synthetic sales KPIs and monthly trend charts",
      es: "Vista del dashboard interactivo Retail KPI con métricas sintéticas y gráficos Plotly",
    },
    status: {
      en: "Live demo · synthetic data",
      es: "Demo en vivo · datos sintéticos",
    },
    statusTone: "ok",
    stack: ["Python", "Pandas", "Plotly", "Static HTML", "GitHub Actions"],
    tagline: {
      en: "Raw CSVs and manual checks hide regressions until a report breaks in front of stakeholders. This pipeline generates synthetic retail orders and compiles a filterable, serverless dashboard.",
      es: "Los CSV sin validar y las revisiones manuales ocultan regresiones hasta que un informe falla ante los responsables. Este pipeline genera órdenes sintéticas y compila un dashboard filtrable sin servidor.",
    },
    headlineMetric: {
      en: "5,000 synthetic orders · zero-server Plotly HTML · CI deploy",
      es: "5.000 órdenes sintéticas · Plotly sin servidor · deploy CI",
    },
    problem: {
      en: "Small teams still review sales data in spreadsheets, so a broken formula or stale CSV surfaces only when someone presents the numbers.",
      es: "Los equipos pequeños aún revisan ventas en hojas de cálculo, así que una fórmula rota o un CSV viejo aparece recién cuando alguien presenta los números.",
    },
    context: {
      en: "Built as a public demo on synthetic data to show the pipeline shape without exposing client information. It is not a claim of savings or results for a real retailer.",
      es: "Construido como demo pública sobre datos sintéticos para mostrar la forma del pipeline sin exponer información de clientes. No es una afirmación de ahorros ni resultados para un comercio real.",
    },
    solution: {
      en: "A Python generator creates 5,000 synthetic orders, Pandas computes KPIs and monthly trends, and Plotly compiles a standalone HTML dashboard deployed on GitHub Pages.",
      es: "Un generador en Python crea 5.000 órdenes sintéticas, Pandas calcula KPIs y tendencias mensuales, y Plotly compila un dashboard HTML autónomo desplegado en GitHub Pages.",
    },
    architectureSummary: {
      en: "Synthetic order generator → Pandas ETL → KPI aggregation → Plotly figures → standalone HTML → GitHub Pages.",
      es: "Generador de órdenes sintéticas → ETL en Pandas → agregación de KPI → figuras Plotly → HTML autónomo → GitHub Pages.",
    },
    decisions: {
      en: [
        "Used synthetic data so the demo can be public without exposing any real customer or retailer.",
        "Compiled a static HTML file instead of running a server, so the dashboard opens without infrastructure.",
        "Kept the deploy in GitHub Actions so a broken build is visible before publication.",
      ],
      es: [
        "Se usaron datos sintéticos para que la demo sea pública sin exponer clientes ni comercios reales.",
        "Se compiló un HTML estático en lugar de levantar un servidor, así el dashboard abre sin infraestructura.",
        "El deploy corre en GitHub Actions para que un build roto se vea antes de publicar.",
      ],
    },
    implementation: {
      en: [
        "Python script generates orders with explicit fields and reproducible output.",
        "Pandas computes totals, monthly revenue and category breakdowns.",
        "Plotly builds the interactive charts embedded in one HTML file.",
      ],
      es: [
        "El script en Python genera órdenes con campos explícitos y salida reproducible.",
        "Pandas calcula totales, ingresos mensuales y desglose por categoría.",
        "Plotly construye los gráficos interactivos embebidos en un solo archivo HTML.",
      ],
    },
    results: {
      en: [
        "Live demo verified: https://mgnumx.github.io/retail-kpi-dashboard/ returns HTTP 200.",
        "Build and deployment run through GitHub Actions (deploy.yml).",
        "All published numbers are synthetic and labeled as such.",
      ],
      es: [
        "Demo en vivo verificada: https://mgnumx.github.io/retail-kpi-dashboard/ responde HTTP 200.",
        "El build y el despliegue corren en GitHub Actions (deploy.yml).",
        "Todas las cifras publicadas son sintéticas y están etiquetadas como tales.",
      ],
    },
    limitations: {
      en: [
        "Synthetic dataset: it does not represent a real retailer's sales or savings.",
        "No authentication or multi-user persistence; it is a read-only demo.",
      ],
      es: [
        "Dataset sintético: no representa ventas ni ahorros de un comercio real.",
        "Sin autenticación ni persistencia multiusuario; es una demo de solo lectura.",
      ],
    },
    nextSteps: {
      en: ["Add a documented walkthrough from raw CSV to KPI and a second dataset."],
      es: ["Sumar un recorrido documentado de CSV crudo a KPI y un segundo dataset."],
    },
  },
  {
    slug: "dj-ai",
    publishedAt: "2026-11-28",
    order: "LAB",
    category: "featured",
    diagramKey: "dj-ai",
    name: "DJ-AI",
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
    publishedAt: "2026-11-28",
    order: "07",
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
    slug: "atlas-memory-gateway",
    category: "analytics",
    name: "Atlas 3.0 — MCP Memory Gateway",
    caseHref: "/work/atlas-memory-gateway/",
    status: {
      en: "Local-first · Architecture case study",
      es: "Local-first · Caso de arquitectura",
    },
    stack: ["Python stdlib", "SQLite WAL + FTS5", "MCP (stdio)", "systemd"],
    summary: {
      en: "Single-tool stdio MCP memory gateway (157-token schema) shared across OpenCode, Hermes Agent and Antigravity IDE, with deterministic local recall and on-demand code lookup.",
      es: "Gateway de memoria MCP de una sola herramienta (esquema de 157 tokens) compartido por OpenCode, Hermes Agent y Antigravity IDE, con recuperación local determinista.",
    },
    evidence: {
      en: "Specific benchmarks: 5.8 ms p50 local recall; 63.0% fewer API tokens on code-reuse query and 7.3% on short-lookup query (private vault excluded).",
      es: "Benchmarks específicos: 5,8 ms p50 en recall local; −63,0% tokens API en reutilización de código y −7,3% en búsqueda corta (vault privado excluido).",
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
  {
    slug: "dj-ai",
    category: "lab",
    name: "DJ-AI",
    repoUrl: "https://github.com/MgnumX/dj-ai",
    caseHref: "/work/dj-ai/",
    status: {
      en: "Experiment · synthetic audio",
      es: "Experimento · audio sintético",
    },
    stack: ["Python", "librosa", "NumPy", "SciPy", "pytest"],
    summary: {
      en: "Local audio analysis and three-act DJ set planner. A lab prototype, not a commercial case study.",
      es: "Análisis local de audio y planificador de sets DJ en tres actos. Prototipo de laboratorio, no un caso comercial.",
    },
    evidence: {
      en: "8/8 pure-logic tests; synthetic WAVs only, with real-audio tuning still pending.",
      es: "8/8 tests de lógica pura; solo WAV sintéticos, con calibración de audio real pendiente.",
    },
  },
  {
    slug: "marihuaneros",
    category: "lab",
    name: "marihuaneros",
    demoUrl: "https://marihuaneros.com",
    status: {
      en: "Owned editorial product · Live",
      es: "Proyecto editorial propio · En vivo",
    },
    stack: ["Astro", "Cloudflare Pages", "Markdown", "Editorial SEO"],
    summary: {
      en: "Independent Spanish-language magazine about cannabis culture, legislation and responsible use, with source-checked country guides.",
      es: "Revista independiente en español sobre cultura, legislación y uso responsable del cannabis, con guías de país basadas en fuentes.",
    },
    evidence: {
      en: "Live public editorial site; owned project, not a client engagement.",
      es: "Sitio editorial público en vivo; proyecto propio, no un encargo de cliente.",
    },
  },
];

export const HOME_FEATURED_SLUGS = [
  "libreta-barrio-fiado",
  "webfactory",
  "international-lead-engine",
  "oniro",
  "retail-kpi-dashboard",
] as const;

export const TECHNICAL_EVIDENCE_SLUGS = ["jobs-es", "scraper-empleos"] as const;

export const WORK_CASE_STUDY_SLUGS = [
  ...HOME_FEATURED_SLUGS,
  ...TECHNICAL_EVIDENCE_SLUGS,
  "ecolodge-don-felix",
  "optimus-fitness-center",
] as const;

export const CASE_STUDY_SLUGS = [...WORK_CASE_STUDY_SLUGS, "dj-ai"] as const;

export function getFeaturedBySlug(slug: string): FeaturedProject | undefined {
  return FEATURED_PROJECTS.find((p) => p.slug === slug);
}

export function getProjectBySlug(slug: string): FeaturedProject {
  const project = getFeaturedBySlug(slug);
  if (!project) throw new Error(`Unknown project slug: ${slug}`);
  return project;
}

export function getCaseStudyProjects(): FeaturedProject[] {
  return CASE_STUDY_SLUGS.map(getProjectBySlug);
}
