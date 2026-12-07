import type { Locale } from "./i18n";
import { AUTHOR_PROFILE } from "./profile";

export const PARTNERS_EMAIL = AUTHOR_PROFILE.email;

export const PARTNERS_COPY = {
  en: {
    meta: {
      title: "White-label web development for agencies | MgnumX",
      description:
        "Landing pages US$250, professional websites US$450, custom automations from US$500. White-label development under your agency's brand, with a free brief.",
    },
    hero: {
      h1: "White-label web development for agencies",
      lead:
        "I build landing pages, websites and automations that your agency ships as its own. You keep the client relationship; I stay behind the code.",
      prices: "Landing page US$250 · Professional website US$450 · Automations from US$500",
      ctaPrimary: "Email MgnumX",
      ctaSecondary: "See rates",
      docketTitle: "Delivery sheet",
      docket: [
        ["Visible brand", "Your agency's"],
        ["MgnumX credit", "None"],
        ["Brief", "Free download"],
        ["Deposit", "50%"],
        ["Revisions", "One round"],
        ["Guarantee", "48 h on standard landings"],
      ],
      note: "No contact with your client. No public mention without your permission.",
    },
    pricing: {
      heading: "Clear rates. Scope in the brief.",
      lead:
        "Three ways to start. Scope is confirmed before work begins, so the proposal and the price do not move halfway through.",
      note:
        "Every project includes delivery under your agency's brand, commercial confidentiality and one revision round. The 50% deposit reserves the work.",
      plans: [
        {
          name: "Landing page",
          price: "US$250",
          qualifier: "Fixed price",
          forWho: "For a campaign, a launch or one specific offer.",
          includes: [
            "One landing page",
            "Responsive design in your identity",
            "One revision round",
            "48-hour guarantee on standard scope",
          ],
          cta: "Request this landing",
        },
        {
          name: "Professional website",
          price: "US$450",
          qualifier: "Fixed price",
          forWho: "For a complete presence, not just a campaign.",
          includes: [
            "A complete website",
            "Structure, navigation and mobile version",
            "One revision round",
            "Delivery under your agency's brand",
          ],
          cta: "Request a website",
        },
        {
          name: "Automations",
          price: "From US$500",
          qualifier: "Scoped per project",
          forWho: "To replace manual work with a flow that runs on its own.",
          includes: [
            "Review of the current process",
            "Custom implementation",
            "One revision round",
            "Delivery under your agency's brand",
          ],
          cta: "Describe my process",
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
          body: "I design and develop the piece. One revision round is included.",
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
          q: "What does the 48-hour guarantee cover?",
          a: "Standard landing pages only, with scope accepted before work starts. If the project needs integrations or extra content, the timeline is agreed in the proposal.",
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
      title: "Desarrollo web en marca blanca para agencias | MgnumX",
      description:
        "Landings por US$250, webs profesionales por US$450 y automatizaciones desde US$500. Desarrollo white-label bajo la marca de tu agencia, con brief gratuito.",
    },
    hero: {
      h1: "Desarrollo web en marca blanca para agencias",
      lead:
        "Construyo landings, sitios y automatizaciones que tu agencia entrega como propios. Tú mantienes la relación con el cliente; yo me quedo detrás del código.",
      prices: "Landing US$250 · Web profesional US$450 · Automatizaciones desde US$500",
      ctaPrimary: "Escribir a MgnumX",
      ctaSecondary: "Ver tarifas",
      docketTitle: "Ficha de entrega",
      docket: [
        ["Marca visible", "La de tu agencia"],
        ["Crédito a MgnumX", "Ninguno"],
        ["Brief", "Gratuito y descargable"],
        ["Adelanto", "50 %"],
        ["Revisiones", "Una ronda"],
        ["Garantía", "48 h en landings estándar"],
      ],
      note: "Sin contacto con tu cliente. Sin mención pública sin tu permiso.",
    },
    pricing: {
      heading: "Tarifas claras. Alcance en el brief.",
      lead:
        "Tres formas de empezar. El alcance se confirma antes de trabajar, para que la propuesta y el precio no cambien a mitad del proyecto.",
      note:
        "Todos los trabajos incluyen entrega bajo la marca de tu agencia, confidencialidad comercial y una ronda de revisiones. El 50 % de adelanto reserva el trabajo.",
      plans: [
        {
          name: "Landing page",
          price: "US$250",
          qualifier: "Precio fijo",
          forWho: "Para una campaña, un lanzamiento o una oferta concreta.",
          includes: [
            "Una página de aterrizaje",
            "Diseño responsive con tu identidad",
            "Una ronda de revisiones",
            "Garantía de 48 h si el alcance es estándar",
          ],
          cta: "Pedir esta landing",
        },
        {
          name: "Web profesional",
          price: "US$450",
          qualifier: "Precio fijo",
          forWho: "Para una presencia completa, no solo una campaña.",
          includes: [
            "Sitio web completo",
            "Estructura, navegación y versión móvil",
            "Una ronda de revisiones",
            "Entrega bajo la marca de tu agencia",
          ],
          cta: "Pedir una web",
        },
        {
          name: "Automatizaciones",
          price: "Desde US$500",
          qualifier: "Según alcance",
          forWho: "Para reemplazar trabajo manual con un flujo que corre solo.",
          includes: [
            "Análisis del proceso actual",
            "Implementación a medida",
            "Una ronda de revisiones",
            "Entrega bajo la marca de tu agencia",
          ],
          cta: "Contar mi proceso",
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
          body: "Diseño y desarrollo la pieza. Incluye una ronda de revisiones.",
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
          q: "¿Qué cubre la garantía de 48 horas?",
          a: "Solo landings estándar, con el alcance aceptado antes de empezar. Si el proyecto pide integraciones o contenido extra, el plazo se acuerda en la propuesta.",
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
