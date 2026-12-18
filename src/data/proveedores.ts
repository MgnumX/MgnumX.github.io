import type { Locale } from "./i18n";

export const PERU_WHATSAPP_NUMBER = "51917122781";

export function buildWhatsAppHref(message: string) {
  return `https://wa.me/${PERU_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PROVEEDORES_COPY: Record<
  Locale,
  {
    meta: { title: string; description: string };
    hero: {
      eyebrow: string;
      h1Lead: string;
      h1Emphasis: string;
      lead: string;
      subnote: string;
      ctaWhatsApp: string;
      ctaRates: string;
      whatsappText: string;
    };
    services: {
      heading: string;
      lead: string;
      items: { tag: string; title: string; body: string }[];
    };
    pricing: {
      heading: string;
      lead: string;
      note: string;
      plans: {
        id: string;
        name: string;
        price: string;
        duration: string;
        forWho: string;
        includes: string[];
      }[];
    };
    portalSample: {
      heading: string;
      lead: string;
      badge: string;
      orgName: string;
      orgSub: string;
      qaLabel: string;
      qaChecks: string[];
      rows: { code: string; title: string; status: string }[];
    };
    proofs: {
      heading: string;
      lead: string;
      items: { tag: string; title: string; body: string; cta: string; href: string }[];
    };
    faq: {
      heading: string;
      items: { q: string; a: string }[];
    };
    contact: {
      heading: string;
      lead: string;
      whatsappCta: string;
      whatsappText: string;
      mailLabel: string;
    };
  }
> = {
  en: {
    meta: {
      title: "MgnumX — Software Delivery Partner for Peru TI Vendors",
      description:
        "White-label frontend, Python automation and Playwright QA for companies executing institutional and PROCOMPITE projects in Peru.",
    },
    hero: {
      eyebrow: "Peru B2B Vertical · White-label",
      h1Lead: "Software delivery partner for",
      h1Emphasis: "institutional projects.",
      lead: "External remote technical capacity (frontend, Python/Excel automation and Playwright QA) under your company's brand.",
      subnote: "Fixed-price pilots in Peruvian Soles · 50% deposit / 50% on verified delivery · RHE 4th Category",
      ctaWhatsApp: "Message on WhatsApp",
      ctaRates: "See PEN rates",
      whatsappText: "Hello Juan Emilio, I saw MgnumX Peru Delivery Partner and want to scope a remote technical pilot.",
    },
    services: {
      heading: "Three concrete capabilities",
      lead: "Scoped deliverables under your technical direction so your team meets deadlines without fixed payroll.",
      items: [
        {
          tag: "FRONTEND",
          title: "Institutional portals & modules",
          body: "Responsive HTML5, CSS3, JavaScript and Astro interfaces built cleanly for mobile and desktop viewports.",
        },
        {
          tag: "AUTOMATION",
          title: "Python, Excel & CSV workflows",
          body: "Validation, cleaning and automated report generation from spreadsheets, plus local-first SQLite tools.",
        },
        {
          tag: "QA PLAYWRIGHT",
          title: "Automated E2E verification",
          body: "Deterministic browser tests covering logins, forms, links and responsive layouts before client handoff.",
        },
      ],
    },
    pricing: {
      heading: "Indicative PEN packages",
      lead: "Fixed scope and clear acceptance criteria agreed in writing before starting.",
      note: "Billed via Electronic Fee Receipt (RHE, 4th Category). Domain, hosting and third-party APIs are billed directly to the client.",
      plans: [
        {
          id: "piloto-qa-frontend",
          name: "Frontend or QA Playwright Pilot",
          price: "S/ 1,200",
          duration: "7 calendar days",
          forWho: "Responsive module or E2E Playwright test suite for up to 8 critical flows.",
          includes: ["50% upfront / 50% on delivery", "100% remote white-label execution", "Git source + test report"],
        },
        {
          id: "piloto-python-portal",
          name: "Portal / Python Automation Pilot",
          price: "S/ 1,500",
          duration: "7–10 calendar days",
          forWho: "Excel/CSV cleanup & report automation or institutional portal section.",
          includes: ["50% upfront / 50% on delivery", "Input validation & error flags", "One consolidated revision"],
        },
        {
          id: "paquete-multisede",
          name: "Multi-site / PROCOMPITE Rollout",
          price: "From S/ 1,800",
          duration: "10–14 calendar days",
          forWho: "Bulk data loading + multi-instance QA or local-first SQLite operations tool.",
          includes: ["40% / 30% / 30% milestones", "Automated regression checks", "Handoff & runbook included"],
        },
      ],
    },
    portalSample: {
      heading: "Reference institutional portal layout",
      lead: "Fictional example showing clean structure, accessible tables and automated QA checks — no real State contracts are claimed.",
      badge: "FICTIONAL SAMPLE · NO REAL CLIENT",
      orgName: "Instituto Superior Tecnológico Modelo — Portal de Transparencia",
      orgSub: "Reference HTML5/CSS3 layout · Fictional sample content",
      qaLabel: "Sample QA checklist (fictional)",
      qaChecks: ["Layout at 390 & 1440 px", "Link validation", "Zero console errors"],
      rows: [
        { code: "DOC-01", title: "TUPA y Tarifario Institucional 2027", status: "Vigente" },
        { code: "DOC-02", title: "Cronograma Académico y Matrícula", status: "Actualizado" },
        { code: "DOC-03", title: "Mesa de Partes Digital y Consultas", status: "Activo" },
      ],
    },
    proofs: {
      heading: "Verifiable technical demos",
      lead: "Every item below links to live public demos or repositories on mgnumx.github.io.",
      items: [
        {
          tag: "EXCEL / CSV · PYTHON",
          title: "Inventory replenishment demo",
          body: "Live CSV processing example separating low-stock items and flagging invalid inputs.",
          cta: "Try live demo",
          href: "/#inventory-demo",
        },
        {
          tag: "QA PLAYWRIGHT",
          title: "E2E browser test suite",
          body: "Four deterministic E2E specs executed against SauceDemo and The Internet (qa-playwright-demo), plus this site's Playwright CI suite.",
          cta: "Inspect Lab",
          href: "/lab/",
        },
        {
          tag: "WEB DELIVERY",
          title: "WebFactory & local tourism funnel",
          body: "Repeatable static web pipeline and Ecolodge Don Félix Astro 7 case study.",
          cta: "Read WebFactory",
          href: "/work/webfactory/",
        },
      ],
    },
    faq: {
      heading: "Scope & legal clarity",
      items: [
        {
          q: "Can you work on projects executed for public entities?",
          a: "It depends on each tender's rules and contract terms. I only provide external technical support when the bidding documents, contractual conditions and applicable authorisations allow it. Contractual responsibility and client ownership remain with your company.",
        },
        {
          q: "Do you claim prior State contracts or university degrees?",
          a: "No. I am an independent self-taught developer in Quillabamba, Cusco, backed by public repositories and automated tests.",
        },
        {
          q: "How are payments structured?",
          a: "50% deposit before starting and 50% upon verified delivery (or 40/30/30 on multi-site pilots). No free work or deferred financing.",
        },
        {
          q: "Looking for international USD agency rates?",
          a: "Visit the international agency page (/partners/) for USD white-label landing and website rates.",
        },
      ],
    },
    contact: {
      heading: "Scope a 7-day paid pilot",
      lead: "Write by WhatsApp or email with the deliverable you need and your target date.",
      whatsappCta: "Chat on WhatsApp (+51 917 122 781)",
      whatsappText: "Hello Juan Emilio, I saw MgnumX Peru Delivery Partner and want to discuss a paid pilot.",
      mailLabel: "Email draft (5 questions)",
    },
  },
  es: {
    meta: {
      title: "Software Delivery Partner para Proveedores en Perú · MgnumX",
      description:
        "Desarrollo frontend, automatización Python/Excel y QA Playwright bajo marca blanca para empresas que ejecutan proyectos institucionales y PROCOMPITE en Perú.",
    },
    hero: {
      eyebrow: "Vertical Perú · Marca Blanca B2B",
      h1Lead: "Software Delivery Partner para",
      h1Emphasis: "proyectos institucionales.",
      lead: "Capacidad técnica externa y remota (frontend, automatización Python/Excel y QA con Playwright) bajo la marca y dirección de tu empresa.",
      subnote: "Pilotos de precio fijo en soles · 50 % inicio / 50 % entrega verificada · RHE 4ta Categoría",
      ctaWhatsApp: "Escribir por WhatsApp",
      ctaRates: "Ver paquetes en S/",
      whatsappText: "Hola Juan Emilio, vi tu vertical de Proveedores Perú en MgnumX y quiero consultar por un piloto técnico.",
    },
    services: {
      heading: "Tres frentes concretos de ejecución",
      lead: "Entregables cerrados bajo tu dirección técnica para absorber picos de trabajo sin sumar costos fijos de planilla.",
      items: [
        {
          tag: "FRONTEND",
          title: "Portales, landings y módulos",
          body: "Maquetación ligera en HTML5, CSS3, JavaScript y Astro, adaptable a móvil y escritorio sin dependencias pesadas.",
        },
        {
          tag: "AUTOMATIZACIÓN",
          title: "Excel, CSV, Python y SQLite",
          body: "Limpieza y validación de cargas masivas, generación automática de reportes y herramientas local-first sin servidor caro.",
        },
        {
          tag: "QA PLAYWRIGHT",
          title: "Pruebas E2E automatizadas",
          body: "Suites deterministas en Playwright para validar login, formularios, enlaces y vistas antes de pasar a acta de conformidad.",
        },
      ],
    },
    pricing: {
      heading: "Paquetes orientativos en soles",
      lead: "Alcance, entregables y criterios de aceptación cerrados por escrito antes de escribir código.",
      note: "Facturación con Recibo por Honorarios Electrónico (RHE, 4ta Categoría). Dominio, hosting y licencias de terceros van por cuenta del cliente.",
      plans: [
        {
          id: "piloto-qa-frontend",
          name: "Piloto Frontend o QA Playwright",
          price: "S/ 1,200",
          duration: "7 días calendario",
          forWho: "Maquetación responsive de 1 módulo web o suite QA E2E de hasta 8 flujos críticos.",
          includes: ["50 % al iniciar / 50 % contra entrega en verde", "Ejecución 100 % remota y confidencial", "Código fuente en Git + reporte QA"],
        },
        {
          id: "piloto-python-portal",
          name: "Piloto Portal o Automatización Python",
          price: "S/ 1,500",
          duration: "7 a 10 días calendario",
          forWho: "Script Python de limpieza/reportes Excel-CSV o módulo completo de portal institucional.",
          includes: ["50 % al iniciar / 50 % contra entrega", "Validación explícita de entradas inválidas", "Una ronda consolidada de ajustes"],
        },
        {
          id: "paquete-multisede",
          name: "Paquete Multi-sede / PROCOMPITE",
          price: "Desde S/ 1,800",
          duration: "10 a 14 días calendario",
          forWho: "Carga masiva + QA E2E en múltiples sedes o sistema operativo local-first en SQLite.",
          includes: ["Hitos 40 % / 30 % / 30 % por entrega", "Pruebas de regresión automatizadas", "Manual breve de uso y despliegue"],
        },
      ],
    },
    portalSample: {
      heading: "Muestra referencial de portal institucional",
      lead: "Maqueta ficticia sin JavaScript adicional para mostrar estructura limpia, tabla accesible y verificación QA — sin atribuir contratos estatales.",
      badge: "EJEMPLO FICTICIO · SIN CLIENTES INVENTADOS",
      orgName: "Instituto Superior Tecnológico Modelo — Portal de Transparencia",
      orgSub: "Maqueta HTML5/CSS3 referencial · Contenido ficticio de ejemplo",
      qaLabel: "Checklist QA de muestra (ficticio)",
      qaChecks: ["Diseño a 390 y 1440 px", "Revisión de enlaces", "Consola sin errores"],
      rows: [
        { code: "DOC-01", title: "TUPA y Tarifario Institucional 2027", status: "Vigente" },
        { code: "DOC-02", title: "Cronograma Académico y Matrícula", status: "Actualizado" },
        { code: "DOC-03", title: "Mesa de Partes Digital y Consultas", status: "Activo" },
      ],
    },
    proofs: {
      heading: "Evidencias técnicas verificables",
      lead: "Cada tarjeta enlaza a demos públicas o repositorios reales en mgnumx.github.io.",
      items: [
        {
          tag: "EXCEL / CSV · PYTHON",
          title: "Demo de reposición de inventario",
          body: "Ejemplo en vivo que procesa archivos CSV, separa faltantes y señala entradas inválidas.",
          cta: "Probar demo en vivo",
          href: "/es/#inventory-demo",
        },
        {
          tag: "QA PLAYWRIGHT",
          title: "Suite de pruebas E2E",
          body: "Cuatro specs E2E deterministas ejecutados sobre SauceDemo y The Internet (qa-playwright-demo), más la suite Playwright CI de este sitio.",
          cta: "Ver Laboratorio QA",
          href: "/es/lab/",
        },
        {
          tag: "ENTREGA WEB",
          title: "WebFactory y caso Ecolodge Don Félix",
          body: "Proceso repetible de entrega web y sitio turístico local en Quillabamba con Astro 7.",
          cta: "Ver WebFactory",
          href: "/es/work/webfactory/",
        },
      ],
    },
    faq: {
      heading: "Reglas claras antes de cotizar",
      items: [
        {
          q: "¿Puedes apoyar en proyectos ejecutados para entidades públicas?",
          a: "Depende de las bases y del contrato de cada proceso. Solo ejecuto apoyo técnico externo cuando los términos de referencia, las condiciones contractuales y las autorizaciones aplicables lo permiten. La responsabilidad contractual y la relación con la entidad permanecen siempre en tu empresa.",
        },
        {
          q: "¿Cuentas con título universitario o experiencia estatal previa?",
          a: "No. Soy desarrollador autodidacta independiente en Quillabamba, Cusco. Respaldo mi trabajo con código público, demos en vivo y pruebas automatizadas.",
        },
        {
          q: "¿Cómo se paga y se aprueban los avances?",
          a: "50 % de adelanto para iniciar y 50 % contra entrega verificada (o 40/30/30 en paquetes multi-sede). No realizo trabajo gratuito ni financio proyectos.",
        },
        {
          q: "¿Buscas tarifas internacionales en USD para agencias?",
          a: "Puedes revisar la página internacional de agencias (/es/partners/) con paquetes en dólares.",
        },
      ],
    },
    contact: {
      heading: "Cotiza un piloto pagado en 7 días",
      lead: "Escríbeme por WhatsApp o correo indicando el entregable y la fecha límite.",
      whatsappCta: "Escribir por WhatsApp (+51 917 122 781)",
      whatsappText: "Hola Juan Emilio, vi la página de Proveedores Perú en MgnumX y quiero consultar por un piloto.",
      mailLabel: "Borrador de correo (5 preguntas)",
    },
  },
};
