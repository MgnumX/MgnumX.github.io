import type { Locale } from "./i18n";

export interface EngineeringNote {
  slug: string;
  date: string;
  readingTime: Record<Locale, string>;
  relatedRepo: { name: string; slug: string; url: string };
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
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
  {
    slug: "salary-guardrails-in-spanish-job-scrapers",
    date: "2026-10-16",
    readingTime: { en: "4 min read", es: "4 min de lectura" },
    relatedRepo: {
      name: "jobs-es",
      slug: "jobs-es",
      url: "https://github.com/MgnumX/jobs-es",
    },
    title: {
      en: "Why Salary Parsing Needs Regression Guardrails, Not Just Regex",
      es: "Por qué normalizar salarios en scrapers exige guardarraíles de regresión",
    },
    summary: {
      en: "Spanish job listings pack hourly, monthly, annual, and bonus figures into one string. Here is how jobs-es locks broken cases into 16 offline pytest assertions.",
      es: "Las ofertas reales mezclan €/hora, bruto mensual, anual y bonos en una misma línea. Así los fija jobs-es en 16 pruebas sin red.",
    },
    tags: ["Python", "Scraping", "pytest", "Data Quality"],
    sections: {
      en: [
        {
          heading: "How real HTML listings break naive regex",
          paragraphs: [
            "Normalizing pay across nine Spanish job boards breaks fast when one paragraph holds three currencies and periods. A string like '12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)' carries hourly, annual, and monthly figures side by side; naive multipliers pushed bad matches up to 70.8 €/h.",
            "Shift schedules cause a second failure mode. Lines like 'Horario: 1ª servicio media jornada 6:00 a 18:00 h. Plus: 75 € por servicio' place the token 'h.' next to a one-off bonus, tricking unit-window patterns into counting a bonus as an hourly wage.",
          ],
        },
        {
          heading: "Locking broken strings into pytest",
          paragraphs: [
            "In jobs-es, I captured every broken string directly inside tests/test_salary_guards.py and enforced MAX_HOURLY bounds so inflated commission claims ('6.000€ brutos/mes más comisiones') return None.",
          ],
          code: `("Salario inicial: 12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)", 12.9)
("Horario: ... 6:00 a 18:00 h. Plus: 75 € por servicio", None)
("6.000€ brutos/mes más comisiones", None)`,
        },
        {
          heading: "Explicit degradation over fragile workarounds",
          paragraphs: [
            "The same rule governs adapters. When InfoJobs API credentials are missing, infojobs.py declares itself inactive with an explicit reason instead of failing the batch or depending on €30–50/month residential proxies.",
          ],
        },
      ],
      es: [
        {
          heading: "Cómo fallan las ofertas reales en HTML",
          paragraphs: [
            "Normalizar sueldos a €/hora entre nueve portales falla rápido cuando una sola línea mezcla tres periodos. Un texto como '12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)' junta tarifa horaria, anual y mensual; multiplicadores simples disparaban el cálculo hasta 70,8 €/h.",
            "Los avisos de horario generan otro error común. Frases como 'Horario: 1ª servicio media jornada 6:00 a 18:00 h. Plus: 75 € por servicio' juntan 'h.' con un bono fijo y confunden al detector de unidades.",
          ],
        },
        {
          heading: "Convertir cada fallo en un test sin red",
          paragraphs: [
            "En jobs-es guardé cada cadena que rompió el ranking dentro de tests/test_salary_guards.py y fijé un límite MAX_HOURLY que descarta comisiones infladas devolviendo None.",
          ],
          code: `("Salario inicial: 12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)", 12.9)
("Horario: ... 6:00 a 18:00 h. Plus: 75 € por servicio", None)
("6.000€ brutos/mes más comisiones", None)`,
        },
        {
          heading: "Degradar con motivo declarado",
          paragraphs: [
            "El mismo criterio rige las fuentes: si faltan credenciales de InfoJobs, el adaptador declara el motivo y queda inerte sin tumbar la ejecución ni recurrir a proxies residenciales.",
          ],
        },
      ],
    },
  },
  {
    slug: "local-first-pwa-and-resilient-llm-fallback-in-oniro",
    date: "2026-11-15",
    readingTime: { en: "4 min read", es: "4 min de lectura" },
    relatedRepo: {
      name: "oniro",
      slug: "oniro",
      url: "https://github.com/MgnumX/oniro",
    },
    title: {
      en: "Save First, Interpret Second: Resilient Local LLMs in Oniro",
      es: "Guardar primero, interpretar después: resiliencia con LLM local en Oniro",
    },
    summary: {
      en: "How oniro pairs FastAPI, SQLite, and a PWA shell so Ollama outages never lose entries and the Service Worker never caches /api.",
      es: "Cómo oniro combina FastAPI, SQLite y una PWA para no perder entradas si cae Ollama y evitar que sw.js cachee /api.",
    },
    tags: ["FastAPI", "SQLite", "PWA", "LLM"],
    sections: {
      en: [
        {
          heading: "Treating LLM inference as a retryable step",
          paragraphs: [
            "Local OpenAI-compatible servers such as Ollama running llama3.2 on CPU can take 10 to 60 seconds or be offline when someone logs a dream. Tying database writes to model availability would discard user notes.",
            "In oniro, POST /api/dreams inserts the row into SQLite first. If the LLM client raises an error or hits the 180-second timeout, the record remains saved with interpretation: null and can be retried via POST /api/dreams/{id}/interpret.",
          ],
        },
        {
          heading: "Strict Service Worker cache boundaries",
          paragraphs: [
            "An offline-capable PWA shell needs web/index.html, styles.css, app.js, and vendored motion.js cached locally. Caching /api/dreams responses would serve stale histories after edits or deletions, so web/sw.js excludes /api routes from cache storage.",
          ],
        },
      ],
      es: [
        {
          heading: "La inferencia LLM como paso reintentable",
          paragraphs: [
            "Un servidor local compatible con OpenAI, como Ollama con llama3.2 en CPU, tarda entre 10 y 60 segundos o puede estar apagado cuando alguien anota un sueño.",
            "En oniro, POST /api/dreams escribe en SQLite primero. Si el modelo falla o agota los 180 s, el registro queda guardado con interpretation: null para reintentar luego en POST /api/dreams/{id}/interpret.",
          ],
        },
        {
          heading: "Fronteras estrictas en el Service Worker",
          paragraphs: [
            "La PWA cachea la interfaz (index.html, styles.css, app.js y vendor/motion.js) para abrir sin conexión, pero web/sw.js excluye las rutas /api para evitar historiales desactualizados al editar o borrar.",
          ],
        },
      ],
    },
  },
  {
    slug: "atomic-cache-invalidation-and-synthetic-testing-in-dj-ai",
    date: "2026-11-14",
    readingTime: { en: "3 min read", es: "3 min de lectura" },
    relatedRepo: {
      name: "dj-ai",
      slug: "dj-ai",
      url: "https://github.com/MgnumX/dj-ai",
    },
    title: {
      en: "Atomic JSON Caches & Honest Verification Boundaries in dj-ai",
      es: "Caché atómica y límites honestos de verificación en dj-ai",
    },
    summary: {
      en: "How dj-ai detects stale audio features by file size and nanosecond mtime, avoids corrupted JSON, and separates synthetic WAV verification from real-audio tuning.",
      es: "Cómo dj-ai invalida caché por tamaño y mtime_ns, evita JSON corruptos y distingue pruebas con WAV sintéticos de audio real.",
    },
    tags: ["Python", "Audio MIR", "pytest", "CLI"],
    sections: {
      en: [
        {
          heading: "Cheap, deterministic cache validation",
          paragraphs: [
            "Computing BPM, key, and energy across dozens of audio files is slow to repeat on every CLI run. In analyzer.py, dj-ai checks cached records against both file_size and file_mtime_ns (cache_vigente) and replaces cache/analysis.json atomically so interrupted runs do not leave truncated files.",
          ],
        },
        {
          heading: "Drawing clear lines around synthetic tests",
          paragraphs: [
            "Eight tests in tests/test_pure_logic.py verify Camelot mapping, harmonic compatibility, single-track edge cases, and cache expiration offline, and the full CLI was tested end-to-end on synthetic WAV files.",
            "Transition gain curves on real commercial recordings remain unbenchmarked, and stating that limit directly in the README keeps expectations accurate.",
          ],
        },
      ],
      es: [
        {
          heading: "Validación rápida y escritura atómica",
          paragraphs: [
            "Calcular BPM, tonalidad y energía en lote resulta lento si se repite en cada corrida. En analyzer.py, dj-ai compara file_size y file_mtime_ns contra la caché y reemplaza cache/analysis.json de forma atómica para evitar archivos truncados.",
          ],
        },
        {
          heading: "Separar pruebas sintéticas de audio real",
          paragraphs: [
            "Ocho pruebas en tests/test_pure_logic.py validan el mapeo Camelot, compatibilidad armónica, sets de un solo track y vigencia de caché, mientras el flujo completo se probó con WAV sintéticos.",
            "La mezcla sobre pistas musicales comerciales todavía requiere calibración de volumen, y declararlo en el README evita prometer resultados no medidos.",
          ],
        },
      ],
    },
  },
];

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return ENGINEERING_NOTES.find((n) => n.slug === slug);
}
