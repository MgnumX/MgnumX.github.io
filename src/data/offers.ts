import type { Locale } from "./i18n";

const pilot = { kind: "from", amount: 500 } as const;
const quote = { kind: "quote", amount: null } as const;

export const OFFERS = {
  landing: { rate: { kind: "fixed", amount: 250 }, brief: "agency" },
  website: { rate: { kind: "from", amount: 450 }, brief: "agency" },
  "automation-pilot": { rate: pilot, brief: "workflow" },
  "custom-integration": { rate: quote, brief: "integration" },
  support: { rate: quote, brief: "support" },
  "business-automation": { rate: pilot, brief: "workflow" },
  "applied-ai": { rate: quote, brief: "integration" },
  "data-integration": { rate: quote, brief: "integration" },
} as const;

export type OfferId = keyof typeof OFFERS;
export type Brief = (typeof OFFERS)[OfferId]["brief"];
export const PLAN_ORDER = ["landing", "website", "automation-pilot", "custom-integration", "support"] as const;
export type PartnerId = (typeof PLAN_ORDER)[number];
export type ServiceId = Exclude<OfferId, PartnerId>;

export function rateLabel(id: OfferId, locale: Locale) {
  const { kind, amount } = OFFERS[id].rate;
  if (kind === "quote") return locale === "en" ? "By quote" : "A cotizar";
  const prefix = kind === "from" ? (locale === "en" ? "from " : "desde ") : "";
  return `${prefix}US$${amount}`;
}

export function offerSchema(id: OfferId, name: string, description: string, page: string) {
  const base = { "@type": "Offer", name, description, url: `${page}#${id}` };
  const { kind, amount } = OFFERS[id].rate;
  if (kind === "fixed") return { ...base, price: String(amount), priceCurrency: "USD" };
  if (kind === "from") {
    return {
      ...base,
      priceSpecification: { "@type": "PriceSpecification", minPrice: String(amount), priceCurrency: "USD" },
    };
  }
  return base;
}

export const payment = {
  en: "A 50% deposit reserves the work. One consolidated revision is included. After approval, the remaining 50% is due before handoff.",
  es: "El 50 % de adelanto reserva el trabajo. Incluye una ronda consolidada de cambios. Tras la aprobación, pagas el 50 % restante antes de la entrega final.",
};

export const landingTime = {
  en: "48 consecutive hours to the first preview, starting only after we confirm availability and a start time, agree on scope, and I receive all approved materials, access and the 50% deposit.",
  es: "48 horas corridas hasta la primera versión para revisión. El plazo empieza solo al confirmar disponibilidad e inicio, acordar el alcance y recibir todos los materiales aprobados, accesos y el 50 % de adelanto.",
};

export const pilotScope = {
  en: "One documented workflow, one input and one output. You supply a sample and the expected result. We validate the run against that example. We flag invalid inputs. Additional integrations and hosting are quoted separately.",
  es: "Un proceso documentado, una entrada y una salida. Aportas una muestra y el resultado esperado. Validamos la ejecución con ese ejemplo. Señalamos entradas inválidas. Integraciones adicionales y alojamiento se cotizan aparte.",
};
