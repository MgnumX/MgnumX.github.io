import type { Locale } from "./i18n";
import { AUTHOR_PROFILE } from "./profile";

export const CONTACT_BRIEF = {
  en: {
    heading: "A short brief, then a concrete reply",
    lead: "Send these five lines by email. No form, no account, no tracking.",
    questions: [
      "Service: automation, applied AI, data integration, or web implementation",
      "The manual process you want to remove",
      "The tools you already use",
      "The result you need",
      "Your ideal date",
    ],
    cta: "Open pre-filled email",
    subject: "Business automation enquiry",
    body: [
      "Service:",
      "Manual process to remove:",
      "Tools currently used:",
      "Desired result:",
      "Ideal date:",
    ],
  },
  es: {
    heading: "Un brief corto y una respuesta concreta",
    lead: "Enviá estas cinco líneas por correo. Sin formulario, sin cuenta, sin rastreo.",
    questions: [
      "Servicio: automatización, IA aplicada, datos o implementación web",
      "El proceso manual que querés eliminar",
      "Las herramientas que ya usás",
      "El resultado que necesitás",
      "Tu fecha ideal",
    ],
    cta: "Abrir correo prellenado",
    subject: "Consulta de automatización",
    body: [
      "Servicio:",
      "Proceso manual a eliminar:",
      "Herramientas actuales:",
      "Resultado esperado:",
      "Fecha ideal:",
    ],
  },
} as const satisfies Record<Locale, unknown>;

export function buildContactMailto(locale: Locale): string {
  const copy = CONTACT_BRIEF[locale];
  const subject = encodeURIComponent(copy.subject);
  const body = encodeURIComponent(copy.body.join("\n"));
  return `mailto:${AUTHOR_PROFILE.email}?subject=${subject}&body=${body}`;
}
