import { AUTHOR_PROFILE } from "./profile";
import type { Locale } from "./i18n";
import type { Brief } from "./offers";

type Questions = [string, string, string, string, string];

export const QUESTIONS: Record<Brief, Record<Locale, Questions>> = {
  workflow: {
    en: [
      "What do you do by hand, and how often?",
      "Which tool or file supplies the data?",
      "What did the last manual output look like, and what was missing?",
      "Which exception needs special handling?",
      "What did the last mistake or delay caused by this process cost you?",
    ],
    es: [
      "¿Qué haces a mano y con qué frecuencia?",
      "¿De qué herramienta o archivo vienen los datos?",
      "¿Cómo se veía la última versión manual de este resultado y qué le faltaba?",
      "¿Qué excepción requiere atención especial?",
      "¿Qué te costó el último error o retraso que causó este proceso?",
    ],
  },
  agency: {
    en: [
      "What do you need built, with how many pages or sections?",
      "Are the design, copy and assets approved?",
      "Which platform should it run on?",
      "What is the deadline and time zone?",
      "Who approves the work at your agency?",
    ],
    es: [
      "¿Qué pieza necesitas y cuántas páginas o secciones tiene?",
      "¿Ya están aprobados el diseño, los textos y los materiales?",
      "¿En qué plataforma debe funcionar?",
      "¿Cuál es la fecha límite y en qué zona horaria?",
      "¿Quién aprueba el trabajo en tu agencia?",
    ],
  },
  integration: {
    en: [
      "Which systems need to work together?",
      "What volume do you process and how often?",
      "What output do you expect and who reviews it?",
      "What data restrictions apply?",
      "When did this integration or manual data transfer last fail or delay your team, and how did you handle it?",
    ],
    es: [
      "¿Qué sistemas necesitas conectar?",
      "¿Qué volumen procesas y con qué frecuencia?",
      "¿Qué salida esperas y quién la revisa?",
      "¿Qué restricciones tienen los datos?",
      "¿Cuándo fue la última vez que esta integración o transferencia manual falló o retrasó a tu equipo y cómo lo resolvieron?",
    ],
  },
  support: {
    en: [
      "Which system needs support?",
      "What issue are you seeing?",
      "Who is affected and how?",
      "What response window do you need?",
      "What is the hours cap?",
    ],
    es: [
      "¿Qué sistema requiere soporte?",
      "¿Qué incidencia observas?",
      "¿A quién afecta y cómo?",
      "¿Qué ventana de atención necesitas?",
      "¿Cuál es el tope de horas?",
    ],
  },
};

export const subjects = {
  workflow: { en: "Workflow enquiry", es: "Consulta sobre mi proceso" },
  inventory: { en: "Inventory replenishment", es: "Reposición de inventario" },
  agency: { en: "Agency brief", es: "Brief de agencia" },
};

export function buildContactMailto(locale: Locale, brief: Brief, name: string) {
  const subject = encodeURIComponent(`[${locale.toUpperCase()}] ${name}`);
  const body = encodeURIComponent(QUESTIONS[brief][locale].join("\r\n"));
  return `mailto:${AUTHOR_PROFILE.email}?subject=${subject}&body=${body}`;
}
