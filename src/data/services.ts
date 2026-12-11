import type { Locale } from "./i18n";

export interface ServiceOffering {
  id: string;
  title: Record<Locale, string>;
  problem: Record<Locale, string>;
  outcome: Record<Locale, string>;
  price: Record<Locale, string>;
  scope: Record<Locale, string>;
  proof: { label: string; slug?: string; url?: string }[];
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: "business-automation",
    title: {
      en: "Business Process Automation",
      es: "Automatización de Procesos de Negocio",
    },
    problem: {
      en:
        "Administrative work — reports, inventories, quotes, and data transfers — still runs by hand, which slows operations and introduces errors.",
      es:
        "Tareas administrativas — reportes, inventarios, cotizaciones y transferencias de datos — aún se hacen a mano, lo que ralentiza la operación y genera errores.",
    },
    outcome: {
      en:
        "A repeatable flow that runs without daily manual input, keeping the software you already use.",
      es:
        "Un flujo repetible que funciona sin intervención manual diaria, conservando el software que ya usas.",
    },
    price: {
      en: "From US$500",
      es: "Desde US$500",
    },
    scope: {
      en: "Subject to a written scope covering one process, one input source and one output.",
      es: "Sujeto a un alcance escrito que cubra un proceso, una fuente de entrada y una salida.",
    },
    proof: [
      { label: "Libreta (Barrio Fiado)", slug: "libreta-barrio-fiado" },
      { label: "International Lead Engine", url: "/work/international-lead-engine/" },
    ],
  },
  {
    id: "applied-ai",
    title: {
      en: "Applied AI Integration",
      es: "Integración de IA Aplicada",
    },
    problem: {
      en:
        "Sending private documents to third-party AI APIs creates lock-in, and brittle calls lose input when models time out.",
      es:
        "Enviar documentos privados a APIs de IA externas genera dependencia, y las llamadas frágiles pierden la entrada cuando los modelos tardan o fallan.",
    },
    outcome: {
      en:
        "Document processing, classification and assistants with human review, saving entries before enrichment and retrying safely.",
      es:
        "Procesamiento documental, clasificación y asistentes con revisión humana, guardando las entradas primero y reintentando la inferencia de forma segura.",
    },
    price: {
      en: "Custom quote",
      es: "Presupuesto personalizado",
    },
    scope: {
      en: "Priced after reviewing the documents, volume and required accuracy.",
      es: "Presupuesto tras revisar documentos, volumen y precisión requerida.",
    },
    proof: [{ label: "oniro", slug: "oniro" }],
  },
  {
    id: "data-integration",
    title: {
      en: "Data & System Integration",
      es: "Datos e Integración de Sistemas",
    },
    problem: {
      en:
        "Raw CSVs, manual UI checks and disconnected tools hide regressions until reports break in front of stakeholders.",
      es:
        "CSV sin validar, pruebas manuales y herramientas desconectadas ocultan regresiones hasta que los informes fallan ante los responsables.",
    },
    outcome: {
      en:
        "APIs, data extraction, dashboards and internal tools built on reproducible pipelines with verifiable tests.",
      es:
        "APIs, extracción de datos, tableros y herramientas internas sobre pipelines reproducibles con pruebas verificables.",
    },
    price: {
      en: "Custom quote",
      es: "Presupuesto personalizado",
    },
    scope: {
      en: "Priced after reviewing sources, destinations and sync frequency.",
      es: "Presupuesto tras revisar orígenes, destinos y frecuencia de sincronización.",
    },
    proof: [
      { label: "Retail KPI Dashboard", slug: "retail-kpi-dashboard" },
      { label: "jobs-es", slug: "jobs-es" },
    ],
  },
];

export function getServiceById(id: string): ServiceOffering | undefined {
  return SERVICE_OFFERINGS.find((s) => s.id === id);
}
