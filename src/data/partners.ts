import type { Locale } from "./i18n";
import { landingTime, payment, pilotScope, rateLabel, type PartnerId } from "./offers";

interface Plan {
  name: string;
  forWho: string;
  includes: readonly string[];
  cta: string;
}

export const PARTNERS_COPY = {
  en: {
    meta: {
      title: "White-label Development & Automation | MgnumX",
      description: `White-label development for agencies. Landing pages ${rateLabel("landing", "en")}, websites ${rateLabel("website", "en")} and automation pilots ${rateLabel("automation-pilot", "en")}. You manage your client.`,
    },
    hero: {
      h1: "White-label development for agencies",
      highlight: "White-label",
      lead: "I build from your approved design and copy, under your brand. You manage the client relationship and approvals.",
      price: `Landing page ${rateLabel("landing", "en")} · Up to 5 sections · 1 revision`,
      ctaPrimary: "Prepare my brief",
      ctaSecondary: "See rates",
    },
    pricing: {
      heading: "Agency rates and scope",
      lead: "I deliver under your brand and keep the work confidential. We agree on scope and timing in writing before I start.",
      note: payment.en,
      plans: {
        landing: {
          name: "Landing implementation",
          forWho: "One responsive page for a campaign, built from your approved design and copy.",
          includes: [
            "Up to 5 sections in one language. Supply brand assets and access.",
            "Source, preview and QA checklist. Check the layout, links and CTA at 390 and 1440 px. One consolidated revision.",
            landingTime.en,
            "Design, copywriting, CMS, hosting and integrations are separate.",
          ],
          cta: "Request this landing",
        },
        website: {
          name: "Website implementation",
          forWho: "Up to 3 static pages in one language using a shared template.",
          includes: [
            "Supply approved design, copy, brand assets and access.",
            "Review links, metadata and calls to action on mobile and desktop. Includes handoff notes and one consolidated revision.",
            "Additional pages, CMS, hosting and integrations are separate.",
          ],
          cta: "Request a website",
        },
        "automation-pilot": {
          name: "Automation pilot",
          forWho: "For a recurring task with a clear expected result.",
          includes: [pilotScope.en, "A working flow and run instructions. One consolidated revision."],
          cta: "Describe my workflow",
        },
        "custom-integration": {
          name: "Custom integration",
          forWho: "For agencies connecting APIs, data sources or internal tools.",
          includes: [
            "Supply system specs and test access. We agree on a sample transfer.",
            "I deliver a connector and validate its output with you. One consolidated revision.",
            "Extra systems and provider fees are separate.",
          ],
          cta: "Scope an integration",
        },
        support: {
          name: "Ongoing technical support",
          forWho: "Maintenance and fixes for an existing system under contract.",
          includes: [
            "Supply the incident details and access. We agree on a response window and hours cap.",
            "Review the fix with a repeatable check and a change log.",
            "New features and hours above the cap require a separate agreement.",
          ],
          cta: "Discuss support",
        },
      } satisfies Record<PartnerId, Plan>,
    },
    process: {
      heading: "From your brief to delivery",
      lead: "A short process with scope settled before any code is written.",
      steps: [
        {
          title: "Brief",
          body: "You complete the brief with the goal, scope and materials. If something is missing, we settle it before quoting.",
        },
        {
          title: "Proposal and deposit",
          body: "We confirm scope, timeline and price. The 50% deposit reserves the work.",
        },
        {
          title: "Build",
          body: "I implement the agreed piece from your approved design and materials. One revision round is included.",
        },
        {
          title: "Delivery",
          body: "You receive the files and access under your agency's brand. Your client gets no contact or credit from me.",
        },
      ],
    },
    work: {
      heading: "My own work as proof",
      lead:
        "These projects are mine and public. On a white-label engagement, the credit belongs to your agency.",
      items: [
        {
          kind: "image" as const,
          name: "Libreta (Barrio Fiado)",
          tag: "WEB APP · OFFLINE-FIRST",
          body:
            "An offline PWA for neighbourhood store credit. Mobile interface, command parser and WhatsApp receipts, with 21 automated tests.",
          caseLabel: "Read the case study",
          caseHref: "/work/libreta-barrio-fiado/",
          liveLabel: "Live demo",
          liveHref: "https://mgnumx.github.io/libreta-barrio-fiado/",
          image: "/images/projects/libreta-barrio-fiado.webp",
          imageSmall: "/images/projects/libreta-barrio-fiado-480.webp",
          imageAlt:
            "Libreta app screenshot showing the Quillabamba Beta badge, a zero balance and the quick command bar",
        },
        {
          kind: "diagram" as const,
          name: "jobs-es",
          tag: "PYTHON AUTOMATION",
          body:
            "A Python pipeline that normalises job listings from nine Spanish portals into €/h, with a 24-hour cache and 16 automated tests.",
          caseLabel: "Read the case study",
          caseHref: "/work/jobs-es/",
          liveLabel: "Repository",
          liveHref: "https://github.com/MgnumX/jobs-es",
        },
      ],
    },
    brief: {
      heading: "The brief first. The quote second.",
      lead: "Answer five questions by email or download the full brief for your team.",
      cta: "Download the English brief",
      fileMeta: "Markdown · Free · No sign-up",
      altCta: "Descargar el brief en español",
      altHref: "/briefs/mgnumx-white-label-brief-es.md",
    },
    faq: {
      heading: "What we should settle first",
      items: [
        {
          q: "Does MgnumX appear on the site or in the code?",
          a: "No. The work ships under your agency's brand. I add no credit, link or mention without your authorisation.",
        },
        {
          q: "Do I talk to your client?",
          a: "No. The relationship, approvals and delivery stay with your agency. We coordinate everything with you.",
        },
        {
          q: "How is confidentiality handled?",
          a: "The work and its materials are treated as confidential. I do not publish the project or name your client without permission.",
        },
        {
          q: "What does the 48-hour timeline cover?",
          a: landingTime.en,
        },
        {
          q: "How many revisions are included?",
          a: "One round per project. Any additional change is agreed before it is made.",
        },
        {
          q: "How does payment work?",
          a: payment.en,
        },
        {
          q: "Which languages do you work in?",
          a: "Spanish and English. This page and the brief are available in both.",
        },
      ],
    },
    contact: {
      heading: "Tell me what your agency needs",
      lead: "Send your answers or attach your brief. I will follow up with questions or a scoped proposal.",
      checklistTitle: "To make the first reply useful",
      checklist: [
        "Service: landing, website or automation",
        "Ideal timeline",
        "Whether you already have a brief or brand materials",
        "Who approves on your agency's side",
      ],
    },
  },
  es: {
    meta: {
      title: "Desarrollo de marca blanca para agencias | MgnumX",
      description: `Desarrollo de marca blanca para agencias. Landing por ${rateLabel("landing", "es")}, web ${rateLabel("website", "es")} y piloto de automatización ${rateLabel("automation-pilot", "es")}. Tú mantienes la relación con el cliente.`,
    },
    hero: {
      h1: "Desarrollo de marca blanca para agencias",
      highlight: "marca blanca",
      lead: "Implemento tu diseño y tus textos aprobados bajo tu marca. Tú mantienes la relación con el cliente y gestionas las aprobaciones.",
      price: `Landing ${rateLabel("landing", "es")} · Hasta 5 secciones · 1 revisión`,
      ctaPrimary: "Preparar mi brief",
      ctaSecondary: "Ver tarifas",
    },
    pricing: {
      heading: "Tarifas y alcance para agencias",
      lead: "Entrego bajo tu marca y mantengo la confidencialidad. Acordamos el alcance y los plazos por escrito antes de empezar.",
      note: payment.es,
      plans: {
        landing: {
          name: "Implementación de landing",
          forWho: "Una página adaptable para tu campaña, a partir de tu diseño y textos aprobados.",
          includes: [
            "Hasta 5 secciones en un idioma. Aportas materiales de marca y accesos.",
            "Entrego código, vista previa y lista de pruebas. Revisas diseño, enlaces y CTA a 390 y 1440 px. Una ronda consolidada de cambios.",
            landingTime.es,
            "Diseño, redacción, CMS, alojamiento e integraciones se cotizan aparte.",
          ],
          cta: "Solicitar esta landing",
        },
        website: {
          name: "Implementación de web",
          forWho: "Hasta 3 páginas estáticas en un idioma con una plantilla compartida.",
          includes: [
            "Aportas diseño, textos, materiales de marca y accesos aprobados.",
            "Revisas enlaces, metadatos y llamadas a la acción en móvil y escritorio. Incluye instrucciones y una ronda consolidada de cambios.",
            "Páginas adicionales, CMS, alojamiento e integraciones se cotizan aparte.",
          ],
          cta: "Solicitar una web",
        },
        "automation-pilot": {
          name: "Piloto de automatización",
          forWho: "Para una tarea recurrente con un resultado esperado claro.",
          includes: [pilotScope.es, "Entrego el flujo y las instrucciones de ejecución. Una ronda consolidada de cambios."],
          cta: "Describir mi proceso",
        },
        "custom-integration": {
          name: "Integración a medida",
          forWho: "Para conectar APIs, fuentes de datos o herramientas internas.",
          includes: [
            "Aportas documentación y accesos de prueba. Acordamos una transferencia de ejemplo.",
            "Entrego el conector y validamos la salida. Una ronda consolidada de cambios.",
            "Otros sistemas y tarifas del proveedor se cotizan aparte.",
          ],
          cta: "Definir mi integración",
        },
        support: {
          name: "Soporte técnico continuo",
          forWho: "Mantenimiento y correcciones por contrato para un sistema existente.",
          includes: [
            "Aportas la incidencia y los accesos. Pactamos ventana de atención y tope de horas.",
            "Revisas la corrección con una prueba repetible y el registro de cambios.",
            "Nuevas funciones y horas adicionales requieren otro acuerdo.",
          ],
          cta: "Consultar por soporte",
        },
      } satisfies Record<PartnerId, Plan>,
    },
    process: {
      heading: "De tu brief a la entrega",
      lead: "Un proceso corto, con el alcance cerrado antes de escribir código.",
      steps: [
        {
          title: "Brief",
          body: "Completas el brief con objetivo, alcance y materiales. Si falta algo, lo resolvemos antes de cotizar.",
        },
        {
          title: "Propuesta y adelanto",
          body: "Confirmamos alcance, plazo y precio. El 50 % de adelanto reserva el trabajo.",
        },
        {
          title: "Construcción",
          body: "Implemento la pieza acordada a partir de tu diseño y materiales aprobados. Incluye una ronda de revisiones.",
        },
        {
          title: "Entrega",
          body: "Recibes los archivos y accesos bajo la marca de tu agencia. Tu cliente no recibe contacto ni crédito mío.",
        },
      ],
    },
    work: {
      heading: "Trabajo propio como prueba",
      lead:
        "Estos proyectos son míos y están públicos. En un encargo white-label, el crédito es de tu agencia.",
      items: [
        {
          kind: "image" as const,
          name: "Libreta (Barrio Fiado)",
          tag: "WEB APP · SIN CONEXIÓN",
          body:
            "Una PWA sin conexión para el fiado de barrio. Interfaz móvil, parser de comandos y recibos para WhatsApp, con 21 tests automatizados.",
          caseLabel: "Ver el caso",
          caseHref: "/work/libreta-barrio-fiado/",
          liveLabel: "Demo en vivo",
          liveHref: "https://mgnumx.github.io/libreta-barrio-fiado/",
          image: "/images/projects/libreta-barrio-fiado.webp",
          imageSmall: "/images/projects/libreta-barrio-fiado-480.webp",
          imageAlt:
            "Captura de Libreta con la insignia Beta Quillabamba, saldo en cero y la barra de comandos rápidos",
        },
        {
          kind: "diagram" as const,
          name: "jobs-es",
          tag: "AUTOMATIZACIÓN EN PYTHON",
          body:
            "Un pipeline en Python que normaliza ofertas de nueve portales españoles a €/h, con caché de 24 horas y 16 tests automatizados.",
          caseLabel: "Ver el caso",
          caseHref: "/work/jobs-es/",
          liveLabel: "Repositorio",
          liveHref: "https://github.com/MgnumX/jobs-es",
        },
      ],
    },
    brief: {
      heading: "El brief primero. La cotización después.",
      lead: "Responde cinco preguntas por correo o descarga el brief completo para tu equipo.",
      cta: "Descargar el brief en español",
      fileMeta: "Markdown · Gratis · Sin registro",
      altCta: "Download the English brief",
      altHref: "/briefs/mgnumx-white-label-brief-en.md",
    },
    faq: {
      heading: "Lo que conviene acordar antes",
      items: [
        {
          q: "¿MgnumX aparece en el sitio o en el código?",
          a: "No. La entrega va bajo la marca de tu agencia. No agrego crédito, enlace ni mención sin tu autorización.",
        },
        {
          q: "¿Hablo con tu cliente?",
          a: "No. La relación, las aprobaciones y la entrega quedan en tu agencia. Coordinamos todo con vos.",
        },
        {
          q: "¿Cómo se maneja la confidencialidad?",
          a: "El trabajo y los materiales se tratan como confidenciales. No publico el proyecto ni menciono a tu cliente sin permiso.",
        },
        {
          q: "¿Qué cubre el plazo de 48 horas?",
          a: landingTime.es,
        },
        {
          q: "¿Cuántas revisiones incluye?",
          a: "Una ronda por proyecto. Cualquier cambio adicional se acuerda antes de ejecutarlo.",
        },
        {
          q: "¿Cómo se paga?",
          a: payment.es,
        },
        {
          q: "¿En qué idiomas trabajás?",
          a: "Español e inglés. Esta página y el brief están disponibles en los dos.",
        },
      ],
    },
    contact: {
      heading: "Contame qué necesita tu agencia",
      lead: "Envía tus respuestas o adjunta tu brief. Te responderé con preguntas o una propuesta con alcance.",
      checklistTitle: "Para que la primera respuesta sea útil",
      checklist: [
        "Servicio: landing, web o automatización",
        "Plazo ideal",
        "Si ya tienes brief o materiales de marca",
        "Quién aprueba del lado de tu agencia",
      ],
    },
  },
} satisfies Record<Locale, unknown>;
