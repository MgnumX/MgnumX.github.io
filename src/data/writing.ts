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
      en: "Real listings mix hourly, monthly, annual, and non-salary bonuses in the same paragraph. Here is how jobs-es locks those edge cases down with offline fixture tests.",
      es: "Las ofertas reales mezclan €/hora, bruto mensual, anual y pluses no salariales en una misma línea. Así los bloquea jobs-es con tests sin red.",
    },
    tags: ["Python", "Scraping", "pytest", "Data Quality"],
    sections: {
      en: [
        {
          heading: "The failure mode in real HTML listings",
          paragraphs: [
            "When normalizing job compensation to euros per hour across nine Spanish portals, a single regex match frequently picks the wrong number. A listing like '12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)' contains hourly, annual, and monthly figures side by side; naive multipliers produced absurd rankings like 70.8 €/h.",
            "Even worse, operational lines such as 'Horario: 1ª servicio media jornada 6:00 a 18:00 h. Plus: 75 € por servicio' combine the token h. (hours) with a bonus amount, tricking unit-window regexes into treating a one-off bonus as an hourly wage.",
          ],
        },
        {
          heading: "Encoding failures directly into pytest",
          paragraphs: [
            "Instead of tweaking regexes blindly, jobs-es captures every broken production string in tests/test_salary_guards.py and bounds plausible output with MAX_HOURLY so implausible commission claims ('6.000€ brutos/mes más comisiones') return None.",
          ],
          code: `("Salario inicial: 12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)", 12.9)
("Horario: ... 6:00 a 18:00 h. Plus: 75 € por servicio", None)
("6.000€ brutos/mes más comisiones", None)`,
        },
        {
          heading: "Explicit degradation over silent brittle hacks",
          paragraphs: [
            "The same engineering rule applies to adapters: when InfoJobs API credentials are missing, infojobs.py declares itself inert with an explicit reason rather than crashing the run or resorting to fragile mobile-app reverse engineering.",
          ],
        },
      ],
      es: [
        {
          heading: "Cómo fallan las ofertas reales en HTML",
          paragraphs: [
            "Al normalizar salarios a €/hora entre nueve portales españoles, una expresión regular simple suele elegir la cifra equivocada. Un texto como '12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)' mezcla tarifa horaria, anual y mensual; multiplicadores ingenuos disparaban el ranking hasta 70,8 €/h.",
            "Peor aún, líneas de turno como 'Horario: 1ª servicio media jornada 6:00 a 18:00 h. Plus: 75 € por servicio' combinan la palabra h. con un plus fijo y engañan al detector de unidades.",
          ],
        },
        {
          heading: "Convertir cada fallo en un test sin red",
          paragraphs: [
            "En jobs-es, cada cadena real que rompió el ranking quedó fijada en tests/test_salary_guards.py junto a un techo MAX_HOURLY que descarta comisiones inverosímiles devolviendo None.",
          ],
          code: `("Salario inicial: 12,90€/h brutos (SBA: 22.700€ / 2.070€ brutos/mes)", 12.9)
("Horario: ... 6:00 a 18:00 h. Plus: 75 € por servicio", None)
("6.000€ brutos/mes más comisiones", None)`,
        },
        {
          heading: "Degradar con motivo declarado",
          paragraphs: [
            "El mismo criterio aplica a las fuentes: sin credenciales de la API oficial de InfoJobs, el adaptador declara su motivo y queda inerte sin tumbar la corrida ni depender de proxies residenciales.",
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
      en: "Notes from building a FastAPI + SQLite + PWA dream journal where Ollama outages never lose user entries and the Service Worker never caches /api.",
      es: "Lecciones de Oniro (FastAPI + SQLite + PWA): por qué el diario guarda aunque caiga Ollama y por qué sw.js nunca cachea /api.",
    },
    tags: ["FastAPI", "SQLite", "PWA", "LLM"],
    sections: {
      en: [
        {
          heading: "Treating LLM inference as fallible enrichment",
          paragraphs: [
            "Local OpenAI-compatible endpoints (such as Ollama running llama3.2 on CPU) can take 10–60 seconds or be offline when a user wakes up and writes down a dream. Coupling persistence to model availability would throw away the primary user input.",
            "In oniro, POST /api/dreams writes the entry into SQLite first. If the LLM client raises an error or hits the 180-second timeout, the record stays safely stored with interpretation: null and exposes POST /api/dreams/{id}/interpret for explicit retry.",
          ],
        },
        {
          heading: "Service Worker cache boundaries",
          paragraphs: [
            "An offline-capable PWA shell needs web/index.html, styles.css, app.js, and vendored motion.js cached locally—but caching /api/dreams responses inside a Service Worker causes stale histories after edits or deletes. web/sw.js explicitly excludes /api routes from cache storage.",
          ],
        },
      ],
      es: [
        {
          heading: "La inferencia LLM como paso falible",
          paragraphs: [
            "Un endpoint local compatible con OpenAI (como Ollama ejecutando llama3.2 en CPU) puede tardar entre 10 y 60 segundos o estar apagado justo cuando la persona escribe su sueño.",
            "Por eso oniro persiste primero en SQLite: si el modelo falla o agota los 180 s, el sueño queda guardado con interpretation: null y puede reinterpretarse luego vía POST /api/dreams/{id}/interpret.",
          ],
        },
        {
          heading: "Fronteras estrictas en el Service Worker",
          paragraphs: [
            "La PWA cachea el shell visual (index.html, styles.css, app.js y vendor/motion.js), pero web/sw.js excluye explícitamente las rutas /api para no mostrar historiales viejos tras crear o borrar entradas.",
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
      en: "How dj-ai detects stale audio features by file size and nanosecond mtime, avoids corrupted cache files, and separates synthetic WAV verification from real-audio tuning.",
      es: "Cómo dj-ai invalida caché por tamaño y mtime_ns, escribe JSON de forma atómica y distingue pruebas con WAV sintéticos de audio real.",
    },
    tags: ["Python", "Audio MIR", "pytest", "CLI"],
    sections: {
      en: [
        {
          heading: "Cheap, reliable cache invalidation",
          paragraphs: [
            "Audio feature extraction (BPM, key, energy levels) is expensive to recompute on every CLI run. dj-ai validates cached entries in analyzer.py using both file_size and file_mtime_ns (cache_vigente), and writes updated JSON through atomic file replacement so interrupted runs never corrupt cache/analysis.json.",
          ],
        },
        {
          heading: "Stating what synthetic tests prove—and what they do not",
          paragraphs: [
            "Automated tests in tests/test_pure_logic.py verify Camelot mapping, harmonic compatibility, single-track edge cases, and cache invalidation offline, and the full CLI pipeline was tested end-to-end on synthetic WAV files.",
            "What remains explicitly unverified is mixing loudness and transition quality across real commercial recordings—documenting that boundary directly in the README prevents misleading expectations.",
          ],
        },
      ],
      es: [
        {
          heading: "Invalidación simple y escritura atómica",
          paragraphs: [
            "Calcular BPM, tonalidad y energía en lote es costoso. dj-ai valida la vigencia de cada entrada en analyzer.py comparando file_size y file_mtime_ns, y escribe el JSON de caché de forma atómica para no corromper cache/analysis.json si el comando se corta.",
          ],
        },
        {
          heading: "Qué prueban los tests sintéticos y qué no",
          paragraphs: [
            "tests/test_pure_logic.py valida el mapeo Camelot, la compatibilidad armónica, sets de un solo track y la expiración de caché, mientras el pipeline completo se probó con WAV sintéticos.",
            "La mezcla sobre pistas musicales reales sigue pendiente de calibración, y dejarlo explícito en la documentación evita prometer resultados no medidos.",
          ],
        },
      ],
    },
  },
];

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return ENGINEERING_NOTES.find((n) => n.slug === slug);
}
