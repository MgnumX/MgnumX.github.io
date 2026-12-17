import type { CaseSlug } from "./projects";
import type { Locale } from "./i18n";

type Copy = Record<Locale, string>;
type Evidence = {
  kind: Copy;
  date: string;
  input: Copy;
  output: Copy;
  limit: Copy;
  source: string;
  action: keyof typeof NEXT_STEPS;
};

export const NEXT_STEPS = {
  workflow: { path: "/services/#business-automation", en: "Scope a workflow pilot", es: "Definir un piloto de automatización" },
  landing: { path: "/partners/#landing", en: "Check the agency landing package", es: "Ver la oferta de landing para agencias" },
  data: { path: "/services/#data-integration", en: "Plan a data integration", es: "Planear una integración de datos" },
  ai: { path: "/services/#applied-ai", en: "Explore AI with human review", es: "Explorar IA con revisión humana" },
  lab: { path: "/lab/", en: "Explore the lab", es: "Explorar el laboratorio" },
} as const;

// Dates describe the source snapshot or recorded run. RSS uses the case publication date.
export const EVIDENCE: Record<CaseSlug, Evidence> = {
  "ecolodge-don-felix": {
    kind: { en: "Family project · static demo", es: "Proyecto de familiar · demo estática" },
    date: "2026-12-17",
    input: { en: "Family brief: editorial funnel, honest limits, provisional photography.", es: "Encargo familiar: funnel editorial, límites honestos, fotografía provisional." },
    output: { en: "Static dist verified in browser at 1440 px with the canonical design system applied.", es: "Dist estático verificado en navegador a 1440 px con el sistema de diseño canónico aplicado." },
    limit: { en: "No real-time availability engine; WhatsApp number pending.", es: "Sin motor de disponibilidad en tiempo real; número de WhatsApp pendiente." },
    source: "/home/emilio/Escritorio/ECOLODGEDONFELIX/PRODUCT.md",
    action: "landing",
  },
  "optimus-fitness-center": {
    kind: { en: "Family project · pitch package + demo", es: "Proyecto de familiar · paquete comercial + demo" },
    date: "2026-12-17",
    input: { en: "Gym brief with evidence log and owner validation checklist.", es: "Encargo del gimnasio con evidence log y checklist de validación con la dueña." },
    output: { en: "Landing demo (Lighthouse mobile 99/100/100) plus audit, proposal and deck PDFs.", es: "Demo de landing (Lighthouse móvil 99/100/100) más PDFs de auditoría, propuesta y deck." },
    limit: { en: "noindex active until the owner validates address, hours and prices.", es: "noindex activo hasta que la dueña valide dirección, horarios y precios." },
    source: "/home/emilio/Descargas/optimus-fitness/README.md",
    action: "landing",
  },
  "libreta-barrio-fiado": {
    kind: { en: "Personal project · offline tests", es: "Proyecto propio · pruebas sin conexión" },
    date: "2026-11-28",
    input: { en: "A short credit entry with a name and an amount in soles.", es: "Un apunte de fiado con un nombre y un importe en soles." },
    output: { en: "The parser extracts the amount and suggests matching customers. All 21 checks passed.", es: "El analizador extrae el importe y sugiere clientes que coinciden. Pasó las 21 comprobaciones." },
    limit: { en: "Records stay on one device. There is no cross-device sync.", es: "Los registros quedan en un dispositivo. No hay sincronización entre equipos." },
    source: "https://github.com/MgnumX/libreta-barrio-fiado/blob/fe41d1448a1c4434530019f5d65c3ba95c4074e0/test/run_tests.mjs",
    action: "workflow",
  },
  webfactory: {
    kind: { en: "Open source · evaluation report", es: "Código abierto · informe de evaluación" },
    date: "2026-12-01",
    input: { en: "Three fictional briefs and six scenarios with missing or conflicting information.", es: "Tres encargos ficticios y seis escenarios con información incompleta o contradictoria." },
    output: { en: "The fixtures passed validation. Trial plans revealed unsupported time estimates in all three initial cases.", es: "Los ejemplos pasaron la validación. Los tres planes iniciales incluían plazos sin fundamento." },
    limit: { en: "The report covers planning. A paired comparison of finished sites is still pending.", es: "El informe cubre la planificación. Queda pendiente comparar los sitios terminados por pares." },
    source: "https://github.com/MgnumX/webfactory/blob/b6718f7027cc261642aea13b85e47072adbd1abc/evals/REPORT.md",
    action: "landing",
  },
  "international-lead-engine": {
    kind: { en: "Internal tool · published totals", es: "Herramienta interna · cifras agregadas" },
    date: "2026-12-08",
    input: { en: "87 public listings checked against their original text.", es: "87 publicaciones públicas contrastadas con el texto original." },
    output: { en: "The ranking flagged 14 listings for manual review, 2 in group S and 12 in group A.", es: "El sistema priorizó 14 publicaciones para revisión manual, 2 en el grupo S y 12 en el A." },
    limit: { en: "The ranking measures fit. Purchase intent and sales remain unverified. Code and records are private.", es: "La puntuación mide afinidad. La intención de compra y las ventas siguen sin verificar. El código y los registros son privados." },
    source: "https://github.com/MgnumX/MgnumX.github.io/blob/646e88c99fafdf98b9816fda27f4f5d3a169359b/src/data/projects.ts#L447-L457",
    action: "workflow",
  },
  oniro: {
    kind: { en: "Personal project · simulated outage", es: "Proyecto propio · fallo simulado" },
    date: "2026-11-28",
    input: { en: "A journal entry submitted while the language model is unavailable.", es: "Una entrada del diario enviada con el modelo de lenguaje fuera de servicio." },
    output: { en: "The API saves the text without an interpretation. All five API tests passed.", es: "La API guarda el texto sin interpretación. Pasaron las cinco pruebas de la API." },
    limit: { en: "The model was simulated. The test measures data retention during failure, leaving interpretation quality unassessed.", es: "La prueba con un modelo simulado comprueba que se conserva el texto. La calidad de la interpretación queda sin evaluar." },
    source: "https://github.com/MgnumX/oniro/blob/d78e3a6684f42d5e7e8711c71021ba0b5b9a1330/tests/test_api.py",
    action: "ai",
  },
  "retail-kpi-dashboard": {
    kind: { en: "Public demo · synthetic data", es: "Demo pública · datos sintéticos" },
    date: "2026-12-11",
    input: { en: "5,000 simulated retail orders generated with a fixed seed.", es: "5000 pedidos simulados que se generan con una semilla fija." },
    output: { en: "One interactive HTML report with totals, monthly trends and sales by category.", es: "Un informe HTML interactivo con totales, tendencias mensuales y ventas por categoría." },
    limit: { en: "All figures are fictional. Savings and changes in revenue have not been measured.", es: "Las cifras son ficticias. El ejercicio no mide ahorros ni cambios en los ingresos de un negocio real." },
    source: "https://github.com/MgnumX/retail-kpi-dashboard/blob/c7e31e6b5cdeb1cc42fadc179597c3c9aa56f194/generar_datos.py",
    action: "data",
  },
  "jobs-es": {
    kind: { en: "Open source · offline regression tests", es: "Código abierto · pruebas de regresión sin red" },
    date: "2026-11-28",
    input: { en: "Job listings with pay expressed over different periods.", es: "Ofertas de empleo con salarios expresados en distintos periodos." },
    output: { en: "Comparable hourly rates when the pay period is known. All 16 offline tests passed in this snapshot.", es: "Tarifas por hora comparables cuando se conoce el periodo. Pasaron las 16 pruebas sin red de esta versión." },
    limit: { en: "Saved examples cannot establish current coverage of each job board.", es: "Los ejemplos guardados no permiten saber qué cobertura tiene hoy cada portal." },
    source: "https://github.com/MgnumX/jobs-es/blob/ef8d11ceb1cc29761437730ed5e5f4d2c3a4e4b5/tests/test_salary_guards.py",
    action: "data",
  },
  "scraper-empleos": {
    kind: { en: "Personal project · offline tests", es: "Proyecto propio · pruebas sin red" },
    date: "2026-11-28",
    input: { en: "Job titles with accents, gender variants and different salary formats.", es: "Títulos de puestos con tildes, variantes de género y distintos formatos de salario." },
    output: { en: "Normalized titles and extracted salary text. All 12 offline tests passed.", es: "Títulos normalizados e importes extraídos. Pasaron las 12 pruebas sin red." },
    limit: { en: "Changes to live job boards require a separate check.", es: "Los cambios en los portales requieren una comprobación en vivo aparte." },
    source: "https://github.com/MgnumX/scraper-empleos/blob/4dd738773609ac0b36a4f4dc750d109ecb9afd8f/tests/test_base.py",
    action: "data",
  },
  "dj-ai": {
    kind: { en: "Lab · local experiment", es: "Laboratorio · experimento local" },
    date: "2026-11-28",
    input: { en: "Track metadata and synthetic WAV files.", es: "Metadatos de pistas y archivos WAV sintéticos." },
    output: { en: "A repeatable track sequence with a fixed seed. Eight logic tests passed.", es: "Una secuencia reproducible con semilla fija. Pasaron ocho pruebas de lógica." },
    limit: { en: "Live mixing quality is untested.", es: "Queda por evaluar la calidad de la mezcla en directo." },
    source: "https://github.com/MgnumX/dj-ai/blob/351c60dab56d3ee4071ebf3d972fd1b23fdd5aa0/tests/test_pure_logic.py",
    action: "lab",
  },
};
