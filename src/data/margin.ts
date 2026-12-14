import { OFFERS } from "./offers";
import type { Scenario } from "../scripts/margin";

export const marginPath = "/tools/agency-margin/";
export const presets = ["landing", "website", "automation-pilot"] as const;
export const example: Scenario = {
  price: "800", vendor: String(OFFERS.landing.rate.amount), hours: "3",
  hourly: "25", extra: "25", target: "40",
};

export const marginMeta = {
  en: {
    name: "White-label margin calculator",
    title: "White-label margin calculator for agencies | MgnumX",
    description: "Calculate your agency’s margin, markup and minimum resale price for white-label work. Include team hours and direct costs. Free, private and in USD.",
    plans: { landing: "Landing page", website: "Website", "automation-pilot": "Automation" },
  },
  es: {
    name: "Calculadora de margen de marca blanca",
    title: "Calculadora de margen para agencias white-label | MgnumX",
    description: "Calcula el margen de tu agencia, el recargo y el precio mínimo de reventa en marca blanca. Incluye horas y costes directos. Gratis y en dólares.",
    plans: { landing: "Landing", website: "Web", "automation-pilot": "Automatización" },
  },
};
