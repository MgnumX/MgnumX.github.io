import type { Locale } from "./i18n";
import { AUTHOR_PROFILE } from "./profile";

export const PARTNERS_EMAIL = AUTHOR_PROFILE.email;

export const PARTNERS_COPY = {
  en: {
    meta: {
      title: "White-label Development & Automation | MgnumX",
      description:
        "White-label web development and automation for agencies. Pilots from US$500, landing pages US$250, websites US$450, delivered under your brand.",
    },
    hero: {
      h1: "White-label development & automation for agencies",
      lead:
        "I build landing pages, websites and automations that your agency ships as its own. You keep the client relationship; I stay behind the code.",
      prices: "Automation pilot from US$500 · Landing page US$250 · Professional website US$450",
      ctaPrimary: "Email MgnumX",
      ctaSecondary: "See rates",
      docketTitle: "Delivery sheet",
      docket: [
        ["Visible brand", "Your agency's"],
        ["MgnumX credit", "None"],
        ["Brief", "Free download"],
        ["Deposit", "50%"],
        ["Revisions", "One round"],
        ["48 h", "Standard landings, materials complete before start"],
      ],
      note: "No contact with your client. No public mention without your permission.",
    },
    pricing: {
      heading: "Clear rates. Scope in the brief.",
      lead:
        "Five ways to start. Scope is confirmed before work begins, so the proposal and the price do not move halfway through.",
      note:
        "Every project includes delivery under your agency's brand, commercial confidentiality and one revision round. The 50% deposit reserves the work. Web prices assume approved design, copy, brand materials and access.",
      plans: [
        {
          id: "automation-pilot" as const,
          name: "Automation pilot",
          price: "From US$500",
          qualifier: "Scoped per project",
          forWho: "One documented manual process replaced by a flow that runs on its own.",
          includes: [
            "Review of the current process",
            "One input source, one output",
            "One acceptance case",
            "One revision round",
          ],
          cta: "Describe my process",
        },
        {
          id: "custom-integration" as const,
          name: "Custom integration",
          price: "Quoted by scope",
          qualifier: "Scoped per project",
          forWho: "APIs, data sync or an internal tool that does not fit a fixed package.",
          includes: [
            "Source and destination review",
            "Written scope before quoting",
            "Implementation and handoff",
            "One revision round",
          ],
          cta: "Describe the integration",
        },
        {
          id: "landing" as const,
          name: "Landing implementation",
          price: "US$250",
          qualifier: "Fixed price",
          forWho: "For a campaign or launch with design and copy approved.",
          includes: [
            "One landing page, up to five sections",
            "Responsive implementation of supplied design",
            "One revision round",
            "48 h once materials are complete",
          ],
          cta: "Request this landing",
        },
        {
          id: "website" as const,
          name: "Website implementation",
          price: "US$450",
          qualifier: "Fixed price",
          forWho: "For a complete site with approved design, copy and brand materials.",
          includes: [
            "Site structure and page count fixed in the brief",
            "Responsive implementation of supplied design",
            "One revision round",
            "Delivery under your agency's brand",
          ],
          cta: "Request a website",
        },
        {
          id: "support" as const,
          name: "Ongoing technical support",
          price: "Quoted by contract",
          qualifier: "Monthly or per incident",
          forWho: "For agencies that need a technical partner after delivery.",
          includes: [
            "Maintenance and fixes",
            "Agreed response window",
            "Scope and limits in writing",
            "Confidentiality included",
          ],
          cta: "Discuss support",
        },
      ],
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
      lead:
        "Download the brief, fill it in with your team and email it over. It is free, needs no sign-up, and lets me give you a concrete scope.",
      cta: "Download the English brief",
      fileMeta: "Markdown · Free · No sign-up",
      altCta: "Descargar el brief en español",
      altHref: "/briefs/mgnumx-white-label-brief-es.md",
      note: "If you prefer to start by email, write to me and I will send the questions.",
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
          a: "One standard landing of up to five sections, implemented from approved design, copy and assets, with scope accepted and the 50% deposit paid. Integrations, extra content or missing assets move the timeline to the proposal.",
        },
        {
          q: "How many revisions are included?",
          a: "One round per project. Any additional change is agreed before it is made.",
        },
        {
          q: "How does payment work?",
          a: "A 50% deposit reserves the work. The full terms are set out in the proposal.",
        },
        {
          q: "Which languages do you work in?",
          a: "Spanish and English. This page and the brief are available in both.",
        },
      ],
    },
    contact: {
      heading: "Tell me what your agency needs",
      lead:
        "Email juane.morillo@outlook.com with the service, the timeline and the brief if you already have one. I reply with concrete questions or a scope proposal.",
      button: "Email juane.morillo@outlook.com",
      copyLabel: "Copy email",
      copiedLabel: "Copied",
      checklistTitle: "To make the first reply useful",
      checklist: [
        "Service: landing, website or automation",
        "Ideal timeline",
        "Whether you already have a brief or brand materials",
        "Who approves on your agency's side",
      ],
      subject: "White-label enquiry",
    },
  },
  es: {
    meta: {
      title: "Desarrollo y Automatización White-label | MgnumX",
      description:
        "Desarrollo web y automatización de negocio en marca blanca para agencias. Pilotos desde US$500, landings por US$250 y webs por US$450, bajo tu marca.",
    },
    hero: {
      h1: "Desarrollo y automatización white-label para agencias",
      lead:
        "Construyo landings, sitios y automatizaciones que tu agencia entrega como propios. Tú mantienes la relación con el cliente; yo me quedo detrás del código.",
      prices: "Piloto de automatización desde US$500 · Landing US$250 · Web profesional US$450",
      ctaPrimary: "Escribir a MgnumX",
      ctaSecondary: "Ver tarifas",
      docketTitle: "Ficha de entrega",
      docket: [
        ["Marca visible", "La de tu agencia"],
        ["Crédito a MgnumX", "Ninguno"],
        ["Brief", "Gratuito y descargable"],
        ["Adelanto", "50 %"],
        ["Revisiones", "Una ronda"],
        ["48 h", "Landings estándar, materiales completos antes de empezar"],
      ],
      note: "Sin contacto con tu cliente. Sin mención pública sin tu permiso.",
    },
    pricing: {
      heading: "Tarifas claras. Alcance en el brief.",
      lead:
        "Cinco formas de empezar. El alcance se confirma antes de trabajar, para que la propuesta y el precio no cambien a mitad del proyecto.",
      note:
        "Todos los trabajos incluyen entrega bajo la marca de tu agencia, confidencialidad comercial y una ronda de revisiones. El 50 % de adelanto reserva el trabajo. Los precios web asumen diseño, textos, marca y accesos aprobados.",
      plans: [
        {
          id: "automation-pilot" as const,
          name: "Piloto de automatización",
          price: "Desde US$500",
          qualifier: "Según alcance",
          forWho: "Un proceso manual documentado reemplazado por un flujo que corre solo.",
          includes: [
            "Análisis del proceso actual",
            "Una fuente de entrada y una salida",
            "Un caso de aceptación",
            "Una ronda de revisiones",
          ],
          cta: "Contar mi proceso",
        },
        {
          id: "custom-integration" as const,
          name: "Integración a medida",
          price: "Presupuesto por alcance",
          qualifier: "Según alcance",
          forWho: "APIs, sincronización o una herramienta interna que no entra en un paquete fijo.",
          includes: [
            "Revisión de origen y destino",
            "Alcance escrito antes de cotizar",
            "Implementación y entrega",
            "Una ronda de revisiones",
          ],
          cta: "Describir la integración",
        },
        {
          id: "landing" as const,
          name: "Implementación de landing",
          price: "US$250",
          qualifier: "Precio fijo",
          forWho: "Para una campaña o lanzamiento con diseño y textos aprobados.",
          includes: [
            "Una landing de hasta cinco secciones",
            "Implementación responsive del diseño entregado",
            "Una ronda de revisiones",
            "48 h cuando los materiales están completos",
          ],
          cta: "Pedir esta landing",
        },
        {
          id: "website" as const,
          name: "Implementación de web",
          price: "US$450",
          qualifier: "Precio fijo",
          forWho: "Para un sitio completo con diseño, textos y marca aprobados.",
          includes: [
            "Estructura y cantidad de páginas fijadas en el brief",
            "Implementación responsive del diseño entregado",
            "Una ronda de revisiones",
            "Entrega bajo la marca de tu agencia",
          ],
          cta: "Pedir una web",
        },
        {
          id: "support" as const,
          name: "Soporte técnico continuo",
          price: "Presupuesto por contrato",
          qualifier: "Mensual o por incidencia",
          forWho: "Para agencias que necesitan un socio técnico después de la entrega.",
          includes: [
            "Mantenimiento y correcciones",
            "Ventana de respuesta acordada",
            "Alcance y límites por escrito",
            "Confidencialidad incluida",
          ],
          cta: "Conversar sobre soporte",
        },
      ],
    },
    process: {
      heading: "De tu brief a la entrega",
      lead: "Un proceso corto, con el alcance cerrado antes de escribir código.",
      steps: [
        {
          title: "Brief",
          body: "Completás el brief con objetivo, alcance y materiales. Si falta algo, lo resolvemos antes de cotizar.",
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
          body: "Recibís los archivos y accesos bajo la marca de tu agencia. Tu cliente no recibe contacto ni crédito mío.",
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
      lead:
        "Descargá el brief, completalo con tu equipo y enviámelo. Es gratuito, no requiere registro y me permite darte un alcance concreto.",
      cta: "Descargar el brief en español",
      fileMeta: "Markdown · Gratis · Sin registro",
      altCta: "Download the English brief",
      altHref: "/briefs/mgnumx-white-label-brief-en.md",
      note: "Si preferís empezar por correo, escribime y te envío las preguntas.",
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
          a: "Una landing estándar de hasta cinco secciones, implementada desde diseño, textos y materiales aprobados, con alcance aceptado y el 50 % de adelanto pagado. Integraciones, contenido extra o materiales faltantes pasan el plazo a la propuesta.",
        },
        {
          q: "¿Cuántas revisiones incluye?",
          a: "Una ronda por proyecto. Cualquier cambio adicional se acuerda antes de ejecutarlo.",
        },
        {
          q: "¿Cómo se paga?",
          a: "50 % de adelanto para reservar el trabajo. Las condiciones completas quedan en la propuesta.",
        },
        {
          q: "¿En qué idiomas trabajás?",
          a: "Español e inglés. Esta página y el brief están disponibles en los dos.",
        },
      ],
    },
    contact: {
      heading: "Contame qué necesita tu agencia",
      lead:
        "Escribí a juane.morillo@outlook.com con el servicio, el plazo y el brief si ya lo tenés. Te respondo con preguntas concretas o una propuesta de alcance.",
      button: "Escribir a juane.morillo@outlook.com",
      copyLabel: "Copiar correo",
      copiedLabel: "Copiado",
      checklistTitle: "Para que la primera respuesta sea útil",
      checklist: [
        "Servicio: landing, web o automatización",
        "Plazo ideal",
        "Si ya tenés brief o materiales de marca",
        "Quién aprueba del lado de tu agencia",
      ],
      subject: "Consulta white-label",
    },
  },
} satisfies Record<Locale, unknown>;
