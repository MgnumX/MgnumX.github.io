import type { CaseSlug } from "./projects";
import { pilotScope, rateLabel, type ServiceId } from "./offers";
import type { Locale } from "./i18n";

export interface ServiceOffering {
  id: ServiceId;
  title: Record<Locale, string>;
  problem: Record<Locale, string>;
  outcome: Record<Locale, string>;
  scope: Record<Locale, string>;
  proof: (CaseSlug | "inventory-demo")[];
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: "business-automation",
    title: {
      en: "Business Process Automation",
      es: "Automatización de procesos",
    },
    problem: {
      en: "How much does it cost to automate an Excel report?",
      es: "¿Cuánto cuesta automatizar un reporte de Excel?",
    },
    outcome: {
      en: `I offer Python pilots ${rateLabel("business-automation", "en")}. For example, a daily export from your store can become a list of products to reorder, ready for review.`,
      es: `Ofrezco pilotos con Python ${rateLabel("business-automation", "es")}. Por ejemplo, el archivo diario de tu tienda puede convertirse en una lista de productos para reponer.`,
    },
    scope: pilotScope,
    proof: [
      "inventory-demo",
      "libreta-barrio-fiado",
      "international-lead-engine",
    ],
  },
  {
    id: "applied-ai",
    title: {
      en: "Applied AI Integration",
      es: "Integración de IA aplicada",
    },
    problem: {
      en: "What happens to a document if the AI service times out?",
      es: "¿Qué pasa con un documento si la IA deja de responder?",
    },
    outcome: {
      en: `I save the input before calling the model. A failed extraction stays pending so your team can retry it or review the original. We agree which fields a person must check.`,
      es: `Guardo la entrada antes de consultar al modelo. Si falla la extracción, queda pendiente para reintentarla o revisar el original. Acordamos qué campos debe verificar una persona.`,
    },
    scope: {
      en: "Provide an anonymized sample, volume and accuracy target. We check the output against reviewed examples. Provider fees are separate.",
      es: "Aportas una muestra anonimizada, volumen y precisión requerida. Validamos la salida con ejemplos revisados. Las tarifas del proveedor van aparte.",
    },
    proof: ["oniro"],
  },
  {
    id: "data-integration",
    title: {
      en: "Data & System Integration",
      es: "Integración de datos y sistemas",
    },
    problem: {
      en: "How do you check an API integration before launch?",
      es: "¿Cómo se comprueba una integración por API antes de publicarla?",
    },
    outcome: {
      en: `For a sales dashboard, I match order IDs and totals against the source and flag missing or duplicated records. We can apply the same check to a CSV import.`,
      es: `En un panel de ventas, comparo los códigos de pedido y los importes con el origen y señalo registros duplicados o ausentes. Podemos hacer la misma prueba al importar un CSV.`,
    },
    scope: {
      en: "Specify sources, destinations and sync frequency. We reconcile a test batch with the source. Additional connectors are quoted separately.",
      es: "Defines orígenes, destinos y frecuencia de sincronización. Comparamos un lote de prueba con el origen. Cada conector extra se cotiza aparte.",
    },
    proof: [
      "retail-kpi-dashboard",
      "jobs-es",
    ],
  },
];

export function getServiceById(id: string): ServiceOffering | undefined {
  return SERVICE_OFFERINGS.find((s) => s.id === id);
}
