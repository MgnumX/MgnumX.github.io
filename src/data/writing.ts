import { GUIDES } from "./guides";
import type { CaseSlug } from "./projects";
import type { Locale } from "./i18n";

export interface EngineeringNote {
  slug: string;
  date: string;
  dateModified: string;
  source?: string;
  readingTime: Record<Locale, string>;
  relatedRepo: { name: string; slug: CaseSlug; url: string };
  title: Record<Locale, string>;
  seoTitle: Record<Locale, string>;
  summary: Record<Locale, string>;
  seoDescription: Record<Locale, string>;
  tags: string[];
  sections: Record<
    Locale,
    {
      heading: string;
      paragraphs: string[];
      code?: string;
    }[]
  >;
}

export const ENGINEERING_NOTES: EngineeringNote[] = [
  ...GUIDES,
  {
    slug: "salary-guardrails-in-spanish-job-scrapers",
    date: "2026-10-16",
    dateModified: "2026-12-07",
    readingTime: { en: "3 min read", es: "3 min de lectura" },
    relatedRepo: {
      name: "jobs-es",
      slug: "jobs-es",
      url: "https://github.com/MgnumX/jobs-es",
    },
    title: {
      en: "Why Salary Parsing Needs Regression Guardrails, Not Just Regex",
      es: "Por qué normalizar salarios en scrapers exige guardarraíles de regresión",
    },
    seoTitle: {
      en: "Salary Parsing Guardrails in Python Scrapers | MgnumX",
      es: "Guardarraíles de Salarios en Scrapers Python | MgnumX",
    },
    summary: {
      en: "Spanish job listings pack hourly, monthly, annual, and bonus figures into one string. Here is how jobs-es locks broken cases into 16 offline pytest assertions.",
      es: "Las ofertas reales mezclan €/hora, bruto mensual, anual y bonos en una misma línea. Así los fija jobs-es en 16 pruebas sin red.",
    },
    seoDescription: {
      en: "How jobs-es normalizes mixed hourly, monthly, and bonus strings across 9 Spanish job boards using MAX_HOURLY bounds and 16 offline pytest guards.",
      es: "Cómo jobs-es normaliza sueldos €/h, mensuales y bonos en 9 portales de España con límites MAX_HOURLY y 16 pruebas pytest sin conexión.",
    },
    tags: ["Python", "Scraping", "pytest", "Data Quality"],
    sections: {
      en: [
        {
          heading: "How real HTML listings break naive regex",
          paragraphs: [
            "Normalizing pay across nine Spanish job boards breaks fast when one paragraph holds three currencies and periods. In logistics and retail listings scraped by jobs-es, a string like '12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)' carries hourly, annual, and monthly figures side by side; naive multipliers pushed bad matches up to 70.8 €/h.",
            "Shift schedules cause a second failure mode. Lines like 'Horario: 1ª servicio media jornada 6:00 a 18:00 h. Plus: 75 € por servicio' place the token 'h.' next to a one-off bonus, tricking unit-window patterns into counting a bonus as an hourly wage.",
          ],
        },
        {
          heading: "Pipeline structure, deduplication, and SQLite storage",
          paragraphs: [
            "In jobs-es, nine source adapters sit behind one SOURCES[name] registry covering JSON APIs, SuccessFactors, Teamtailor, Avature, and SSR HTML, while keeping seven hospitality adapters outside the active generalist registry. Requests flow through httpclient.py with a 0.45-second pause using a single runtime dependency (httpx>=0.27).",
            "Each item passes normalize.py (parse_salary, CITY_RENT, and exclusions) before db.py stores deterministic sha1(source|url)[:16] IDs in SQLite and skips detail pages already found via chunked known_ids queries. The pipeline compiles an offline filterable jobs_es.html report backed by 1,133 stored rows in data/jobs.db.",
          ],
        },
        {
          heading: "Locking broken strings into offline pytest",
          paragraphs: [
            "Every broken string observed in real postings is locked inside tests/test_salary_guards.py alongside enforced MAX_HOURLY bounds so inflated commission claims ('6.000€ brutos/mes más comisiones') return None instead of distorting hourly rankings.",
            "Running uv sync --locked && uv run pytest -v executes 16 offline unit tests across salary guardrails, turijobs, and melia in 0.46 seconds with zero failed or skipped cases, and tests.yml runs on every push.",
          ],
          code: `("Salario inicial: 12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)", 12.9)
("Horario: ... 6:00 a 18:00 h. Plus: 75 € por servicio", None)
("6.000€ brutos/mes más comisiones", None)`,
        },
        {
          heading: "Explicit degradation over fragile workarounds",
          paragraphs: [
            "The same rule governs source adapters. When INFOJOBS_CLIENT_ID and INFOJOBS_CLIENT_SECRET are missing, infojobs.py declares itself inactive with an explicit reason instead of failing the batch, reverse engineering mobile apps, or depending on €30–50/month residential proxies. JobToday was similarly excluded after 403 app-gating on detail pages and inflated hourly figures, while _adecco_disabled.py remains preserved but disabled until its redesigned endpoint is updated.",
          ],
        },
      ],
      es: [
        {
          heading: "Cómo fallan las ofertas reales en HTML",
          paragraphs: [
            "Normalizar sueldos a €/hora entre nueve portales falla rápido cuando una sola línea mezcla tres periodos. En ofertas españolas de logística y retail procesadas por jobs-es, un texto como '12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)' junta tarifa horaria, anual y mensual; multiplicadores simples disparaban el cálculo hasta 70,8 €/h.",
            "Los avisos de horario generan otro error común. Frases como 'Horario: 1ª servicio media jornada 6:00 a 18:00 h. Plus: 75 € por servicio' juntan 'h.' con un bono fijo y confunden al detector de unidades.",
          ],
        },
        {
          heading: "Flujo del scraper, deduplicación y salida offline",
          paragraphs: [
            "En jobs-es, nueve adaptadores comparten el registro SOURCES[name] sobre APIs JSON, SuccessFactors, Teamtailor, Avature y HTML SSR, manteniendo siete adaptadores hoteleros fuera del registro activo generalista. httpclient.py aplica una pausa de 0,45 s entre peticiones usando únicamente httpx>=0.27 como dependencia de ejecución.",
            "Cada oferta pasa por normalize.py (parse_salary, CITY_RENT y exclusiones) antes de guardarse en SQLite mediante db.py con IDs sha1(source|url)[:16] y consultas known_ids por lotes para no re-descargar detalles ya almacenados en data/jobs.db (1.133 filas documentadas) antes de generar jobs_es.html.",
          ],
        },
        {
          heading: "Convertir cada fallo en un test sin red",
          paragraphs: [
            "Guardé cada cadena real que rompió el ranking dentro de tests/test_salary_guards.py y fijé el límite MAX_HOURLY para que comisiones infladas ('6.000€ brutos/mes más comisiones') devuelvan None en lugar de contaminar el listado.",
            "El comando uv sync --locked && uv run pytest -v ejecuta 16 pruebas sin red sobre guardarraíles, turijobs y melia en 0,46 s con 0 fallos ni omisiones, y tests.yml corre en cada push.",
          ],
          code: `("Salario inicial: 12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)", 12.9)
("Horario: ... 6:00 a 18:00 h. Plus: 75 € por servicio", None)
("6.000€ brutos/mes más comisiones", None)`,
        },
        {
          heading: "Degradar con motivo declarado",
          paragraphs: [
            "El mismo criterio rige las fuentes: si faltan INFOJOBS_CLIENT_ID y INFOJOBS_CLIENT_SECRET, infojobs.py declara el motivo y queda inerte sin tumbar el lote, sin evadir controles móviles ni pagar proxies de 30–50 €/mes. También se excluyó JobToday tras bloqueos 403 en detalle y tarifas infladas, y _adecco_disabled.py permanece preservado fuera del flujo activo.",
          ],
        },
      ],
    },
  },
  {
    slug: "local-first-pwa-and-resilient-llm-fallback-in-oniro",
    date: "2026-11-15",
    dateModified: "2026-12-07",
    readingTime: { en: "3 min read", es: "3 min de lectura" },
    relatedRepo: {
      name: "Oniro",
      slug: "oniro",
      url: "https://github.com/MgnumX/oniro",
    },
    title: {
      en: "Save First, Interpret Second: Resilient Local LLMs in Oniro",
      es: "Guardar primero, interpretar después: resiliencia con LLM local en Oniro",
    },
    seoTitle: {
      en: "Resilient Local LLM Fallback with FastAPI & PWA | MgnumX",
      es: "Resiliencia LLM Local con FastAPI, SQLite y PWA | MgnumX",
    },
    summary: {
      en: "How oniro pairs FastAPI, SQLite, and a PWA shell so Ollama outages never lose entries and the Service Worker never caches /api.",
      es: "Cómo oniro combina FastAPI, SQLite y una PWA para no perder entradas si cae Ollama y evitar que sw.js cachee /api.",
    },
    seoDescription: {
      en: "How oniro persists entries to SQLite before calling Ollama/OpenAI and prevents Service Worker /api caching so local LLM outages never lose data.",
      es: "Cómo oniro guarda en SQLite antes de invocar Ollama/OpenAI y excluye /api del Service Worker para nunca perder datos si el modelo local falla.",
    },
    tags: ["FastAPI", "SQLite", "PWA", "LLM"],
    sections: {
      en: [
        {
          heading: "Treating LLM inference as a retryable step",
          paragraphs: [
            "Local OpenAI-compatible servers such as Ollama running llama3.2 on CPU can take 10 to 60 seconds or be offline when someone logs a dream. Tying database writes to model availability would discard user notes whenever inference stalls or external credentials are unavailable.",
            "In oniro (built from specs/001-oniro-mvp/spec.md), POST /api/dreams inserts the row directly into SQLite (src/db.py) without an ORM first. If the LLM client (src/llm.py via ONIRO_LLM_BASE) raises an error or hits the 180-second timeout, the record stays safely persisted with interpretation: null and can be retried later via POST /api/dreams/{id}/interpret.",
          ],
        },
        {
          heading: "Single-origin FastAPI endpoints and Spanish prompt guardrails",
          paragraphs: [
            "One FastAPI process (src/main.py) serves both the static PWA frontend under web/ and the REST API: POST /api/dreams, GET /api/dreams, GET /api/dreams/export for JSON backup download, GET /api/dreams/{id}, POST /api/dreams/{id}/interpret, and DELETE /api/dreams/{id}.",
            "When an OpenAI-compatible or local Ollama endpoint responds, the prompt template formats readings into four predictable Spanish sections — Símbolos, Emociones, Temas, and Mensaje — paired with an explicit non-diagnostic boundary notice.",
          ],
        },
        {
          heading: "Strict Service Worker cache boundaries and vendored assets",
          paragraphs: [
            "An offline-capable PWA shell needs web/index.html, styles.css, web/app.js, and vendored web/vendor/motion.js cached locally so UI animations and offline screens never rely on external CDNs. Caching /api/dreams responses would serve stale histories after edits or deletions, so web/sw.js explicitly skips /api routes from cache storage.",
            "Verification covers both stacks cleanly: uv run pytest -v passed 5 of 5 API tests in 1.36s with mocked llm.interpret via monkeypatch, and node --test tests/web-physics.test.js passed 3 of 3 frontend gesture-physics tests in 117ms, while keeping single-user local scope and CPU latency boundaries documented.",
          ],
        },
      ],
      es: [
        {
          heading: "La inferencia LLM como paso reintentable",
          paragraphs: [
            "Un servidor local compatible con OpenAI, como Ollama con llama3.2 en CPU, tarda entre 10 y 60 segundos o puede estar apagado cuando alguien anota un sueño. Acoplar la escritura en base de datos a la respuesta del modelo haría perder entradas reales.",
            "En oniro (especificado en specs/001-oniro-mvp/spec.md), POST /api/dreams escribe primero directo en SQLite (src/db.py) sin capa ORM. Si src/llm.py (configurado vía ONIRO_LLM_BASE) falla o agota los 180 s, la fila permanece guardada con interpretation: null para reintentar luego en POST /api/dreams/{id}/interpret.",
          ],
        },
        {
          heading: "FastAPI de mismo origen y prompt estructurado",
          paragraphs: [
            "El mismo servicio FastAPI (src/main.py) sirve la interfaz estática en web/ y todos los endpoints REST: POST /api/dreams, GET /api/dreams, GET /api/dreams/export para exportar en JSON, GET /api/dreams/{id}, POST /api/dreams/{id}/interpret y DELETE /api/dreams/{id}.",
            "Cuando el modelo Ollama o compatible con OpenAI responde, la plantilla estructura la salida en español en cuatro bloques — Símbolos, Emociones, Temas y Mensaje — con aclaración explícita de uso no diagnóstico.",
          ],
        },
        {
          heading: "Fronteras del Service Worker y verificación",
          paragraphs: [
            "La PWA cachea la interfaz (index.html, styles.css, app.js y web/vendor/motion.js vendorizada sin depender de CDNs externos) para abrir sin conexión, mientras web/sw.js excluye todas las rutas /api para evitar historiales desactualizados tras editar o eliminar.",
            "En pruebas automatizadas, uv run pytest -v aprobó 5 de 5 tests de API en 1,36 s (con llm.interpret simulado vía monkeypatch) y node --test tests/web-physics.test.js aprobó 3 de 3 tests de física en JavaScript en 117 ms, dejando documentado que es monousuario local y sujeto al hardware CPU.",
          ],
        },
      ],
    },
  },
  {
    slug: "atomic-cache-invalidation-and-synthetic-testing-in-dj-ai",
    date: "2026-11-14",
    dateModified: "2026-12-07",
    readingTime: { en: "3 min read", es: "3 min de lectura" },
    relatedRepo: {
      name: "DJ-AI",
      slug: "dj-ai",
      url: "https://github.com/MgnumX/dj-ai",
    },
    title: {
      en: "Atomic JSON Caches & Honest Verification Boundaries in dj-ai",
      es: "Caché atómica y límites honestos de verificación en dj-ai",
    },
    seoTitle: {
      en: "Atomic JSON Caching & Synthetic Tests in Python | MgnumX",
      es: "Caché JSON Atómica y Tests Sintéticos en Python | MgnumX",
    },
    summary: {
      en: "How dj-ai detects stale audio features by file size and nanosecond mtime, avoids corrupted JSON, and separates synthetic WAV verification from real-audio tuning.",
      es: "Cómo dj-ai invalida caché por tamaño y mtime_ns, evita JSON corruptos y distingue pruebas con WAV sintéticos de audio real.",
    },
    seoDescription: {
      en: "How dj-ai validates audio feature caches by file size and mtime_ns, writes cache/analysis.json atomically, and marks synthetic WAV test boundaries.",
      es: "Cómo dj-ai invalida caché de audio por tamaño y mtime_ns, escribe JSON atómico sin corrupciones y delimita pruebas con WAV sintéticos.",
    },
    tags: ["Python", "Audio MIR", "pytest", "CLI"],
    sections: {
      en: [
        {
          heading: "Resumable CLI stages and deterministic cache validation",
          paragraphs: [
            "Computing BPM, key, and energy with librosa, NumPy, and SciPy across dozens of local audio files is slow to repeat on every run. dj-ai splits the CLI (python main.py --songs ... --random-seed ...) into four resumable stages: --skip-analyze, --skip-plan, --skip-cut, and --skip-mix, across analyzer.py, set_planner.py, segment_cutter.py, quick_mixer.py, and grafico.py.",
            "In analyzer.py, cache_vigente checks cached track metadata against both file_size and file_mtime_ns before trusting saved BPM and key values. When updating cache/analysis.json, it replaces the file atomically so interrupted runs never leave truncated JSON on disk.",
          ],
        },
        {
          heading: "Harmonic Camelot planning and single-track edge cases",
          paragraphs: [
            "Once audio features are cached, set_planner.py translates pitch and mode into Camelot wheel notation — mapping (0, False) to 8B and (9, True) to 8A — scores harmonic compatibility, and sequences a 3-act narrative curve (--narrative) with optional --keylock, FLAC export (--format flac), and MP3 previews via ffmpeg.",
            "Edge-case handling ensures resumen_transiciones processes single-track sets cleanly without crashing on empty transition lists.",
          ],
        },
        {
          heading: "Drawing clear lines around synthetic tests",
          paragraphs: [
            "Running pytest -v executes 8 of 8 pure-logic tests in tests/test_pure_logic.py (3.90s with librosa, NumPy, and SciPy installed), verifying Camelot key mapping, harmonic compatibility rules, energy curves, single-track safety, and cache expiration offline. The full CLI pipeline was also exercised end-to-end on synthetic WAV files.",
            "At the same time, transition gain curves and loudness matching on real commercial recordings remain unbenchmarked, and there is no Rekordbox/Serato export or GitHub Actions CI yet. Stating those boundaries directly keeps project claims verifiable.",
          ],
        },
      ],
      es: [
        {
          heading: "Etapas reanudables y validación atómica de caché",
          paragraphs: [
            "Calcular BPM, tonalidad y energía con librosa, NumPy y SciPy en carpetas locales resulta lento si se repite en cada corrida. dj-ai divide su CLI (python main.py --songs ... --random-seed ...) en cuatro etapas reanudables (--skip-analyze, --skip-plan, --skip-cut y --skip-mix) entre analyzer.py, set_planner.py, segment_cutter.py, quick_mixer.py y grafico.py.",
            "En analyzer.py, cache_vigente compara file_size y file_mtime_ns contra cada entrada guardada y reemplaza cache/analysis.json mediante escritura atómica para no dejar archivos truncados tras un corte.",
          ],
        },
        {
          heading: "Planificación Camelot y sets de una sola pista",
          paragraphs: [
            "Con los metadatos listos, set_planner.py convierte tonalidad y modo a rueda Camelot — mapeando (0, False) en 8B y (9, True) en 8A —, puntúa la compatibilidad armónica y ordena un arco de tres actos (--narrative) compatible con --keylock, salida --format flac y vista previa MP3 vía ffmpeg.",
            "Además, resumen_transiciones contempla sets de una sola pista para no fallar por listas de transición vacías.",
          ],
        },
        {
          heading: "Separar pruebas sintéticas de audio real",
          paragraphs: [
            "El comando pytest -v ejecuta 8 de 8 pruebas de lógica pura en tests/test_pure_logic.py (3,90 s con librosa, NumPy y SciPy instalados) validando el mapeo Camelot, compatibilidad armónica, curva de energía, caso de pista única y vigencia de caché, mientras el flujo completo se probó con WAV sintéticos.",
            "En contraste, la calibración LUFS de ganancia y transiciones sobre música comercial real aún no se ha medido y falta exportación a Rekordbox/Serato y CI en GitHub Actions; declararlo con claridad evita prometer resultados no probados.",
          ],
        },
      ],
    },
  },
];

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return ENGINEERING_NOTES.find((n) => n.slug === slug);
}
