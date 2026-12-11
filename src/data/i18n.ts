export type Locale = "en" | "es";

export interface NavItem {
  key: "home" | "work" | "services" | "partners" | "lab" | "about" | "writing" | "contact";
  label: string;
  href: string;
}

export const UI_COPY: Record<
  Locale,
  {
    langLabel: string;
    skipToContent: string;
    nav: NavItem[];
    themeToggleLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    switchLangLabel: string;
    switchLangShort: string;
    heroCtaWork: string;
    heroCtaContact: string;
    snapshotTitle: string;
    snapshotLocationLabel: string;
    snapshotFocusLabel: string;
    snapshotTestsLabel: string;
    snapshotContactLabel: string;
    audienceHeading: string;
    featuredHeading: string;
    featuredLead: string;
    viewAllWork: string;
    readCaseStudy: string;
    viewRepo: string;
    liveDemo: string;
    solveHeading: string;
    solveLead: string;
    analyticsHeading: string;
    analyticsLead: string;
    labHeading: string;
    labLead: string;
    exploreLab: string;
    writingHeading: string;
    writingLead: string;
    readNote: string;
    allWriting: string;
    contactHeading: string;
    contactLead: string;
    copyEmail: string;
    copiedEmail: string;
    openMail: string;
    footerNote: string;
    backToWork: string;
    caseSections: {
      problem: string;
      context: string;
      solution: string;
      architecture: string;
      decisions: string;
      implementation: string;
      results: string;
      limitations: string;
      nextSteps: string;
      links: string;
    };
    workFilters: {
      all: string;
      featured: string;
      analytics: string;
      lab: string;
    };
    aboutTitle: string;
    aboutSubtitle: string;
    skillsHeading: string;
    exploredHeading: string;
    exploredLead: string;
    principlesHeading: string;
    evidenceNote: string;
    draftBadge: string;
    draftNotice: string;
  }
> = {
  en: {
    langLabel: "English",
    skipToContent: "Skip to main content",
    nav: [
      { key: "home", label: "Home", href: "/" },
      { key: "work", label: "Work", href: "/work/" },
      { key: "services", label: "Services", href: "/services/" },
      { key: "partners", label: "Partners", href: "/partners/" },
      { key: "lab", label: "Lab", href: "/lab/" },
      { key: "about", label: "About", href: "/about/" },
      { key: "writing", label: "Writing", href: "/writing/" },
      { key: "contact", label: "Contact", href: "/contact/" },
    ],
    themeToggleLabel: "Toggle light or dark theme",
    menuOpenLabel: "Open navigation menu",
    menuCloseLabel: "Close navigation menu",
    switchLangLabel: "ES — Cambiar a Español",
    switchLangShort: "ES",
    heroCtaWork: "Inspect case studies",
    heroCtaContact: "Discuss a project",
    snapshotTitle: "VERIFIED LEDGER",
    snapshotLocationLabel: "Location",
    snapshotFocusLabel: "Core work",
    snapshotTestsLabel: "Executed tests",
    snapshotContactLabel: "Email",
    audienceHeading: "Start by what you need",
    featuredHeading: "Selected Work",
    featuredLead:
      "Business problems first, technical evidence second. Each case states what is live, what is a demo, and what remains unbuilt.",
    viewAllWork: "All work",
    readCaseStudy: "Case study",
    viewRepo: "Repository",
    liveDemo: "Live demo",
    solveHeading: "Where I can remove manual work",
    solveLead:
      "Three services, priced by scope. The first step is always the same: understand the process before quoting.",
    analyticsHeading: "Data Engineering & BI",
    analyticsLead:
      "SQL window-function analysis, Pandas ETL pipelines, and Plotly dashboards built on reproducible synthetic datasets.",
    labHeading: "Lab & QA Sandboxes",
    labLead:
      "Browser E2E testing suites and frontend experiments separated from core tooling.",
    exploreLab: "Open Lab",
    writingHeading: "Engineering Notes",
    writingLead:
      "Short technical notes derived from parser regressions, local LLM resilience, and cache design in public repos.",
    readNote: "Read note",
    allWriting: "All notes",
    contactHeading: "Start a conversation",
    contactLead:
      "Available for Python automation, data scraping pipelines, offline-capable web tools, and applied LLM integration.",
    copyEmail: "Copy email",
    copiedEmail: "Copied",
    openMail: "Send email",
    footerNote:
      "Static Astro build. Self-hosted fonts, zero third-party analytics.",
    backToWork: "Back to Work",
    caseSections: {
      problem: "Problem",
      context: "Context",
      solution: "Solution",
      architecture: "Architecture",
      decisions: "Technical Decisions",
      implementation: "Implementation",
      results: "Verified & Documented Results",
      limitations: "Known Limitations",
      nextSteps: "Next Improvements",
      links: "Repository & Demo",
    },
    workFilters: {
      all: "All",
      featured: "Case studies",
      analytics: "Data & BI",
      lab: "Lab & experiments",
    },
    aboutTitle: "About Juan Emilio Morillo Sánchez",
    aboutSubtitle:
      "Self-taught developer in Quillabamba, Cusco, Peru building practical tools from messy real-world constraints.",
    skillsHeading: "Demonstrated Capabilities",
    exploredHeading: "Explored Technologies & Sandboxes",
    exploredLead:
      "Tools used in prototypes, experiments, or single-demo repositories rather than production pipelines.",
    principlesHeading: "Engineering Approach",
    evidenceNote:
      "Every capability listed below links to public repositories and automated tests inspected in this portfolio.",
    draftBadge: "Verified Note",
    draftNotice:
      "Technical note documented directly from public source code and verified offline test suites.",
  },
  es: {
    langLabel: "Español",
    skipToContent: "Ir al contenido principal",
    nav: [
      { key: "home", label: "Inicio", href: "/es/" },
      { key: "work", label: "Proyectos", href: "/es/work/" },
      { key: "services", label: "Servicios", href: "/es/services/" },
      { key: "partners", label: "Agencias", href: "/es/partners/" },
      { key: "lab", label: "Lab", href: "/es/lab/" },
      { key: "about", label: "Sobre mí", href: "/es/about/" },
      { key: "writing", label: "Notas", href: "/es/writing/" },
      { key: "contact", label: "Contacto", href: "/es/contact/" },
    ],
    themeToggleLabel: "Cambiar entre tema claro y oscuro",
    menuOpenLabel: "Abrir menú de navegación",
    menuCloseLabel: "Cerrar menú de navegación",
    switchLangLabel: "EN — Switch to English",
    switchLangShort: "EN",
    heroCtaWork: "Ver casos de estudio",
    heroCtaContact: "Conversemos",
    snapshotTitle: "FICHA VERIFICADA",
    snapshotLocationLabel: "Ubicación",
    snapshotFocusLabel: "Enfoque",
    snapshotTestsLabel: "Tests ejecutados",
    snapshotContactLabel: "Correo",
    audienceHeading: "Elige tu recorrido",
    featuredHeading: "Trabajo seleccionado",
    featuredLead:
      "Primero el problema de negocio, después la evidencia técnica. Cada caso aclara qué está en producción, qué es demo y qué falta.",
    viewAllWork: "Ver todo el trabajo",
    readCaseStudy: "Caso de estudio",
    viewRepo: "Repositorio",
    liveDemo: "Demo en vivo",
    solveHeading: "Dónde puedo quitar trabajo manual",
    solveLead:
      "Tres servicios, cotizados por alcance. El primer paso siempre es el mismo: entender el proceso antes de cotizar.",
    analyticsHeading: "Ingeniería de Datos y BI",
    analyticsLead:
      "Consultas SQL con funciones de ventana, pipelines ETL en Pandas y tableros Plotly sobre datos sintéticos reproducibles.",
    labHeading: "Laboratorio y QA",
    labLead:
      "Suites de pruebas E2E con navegador y experimentos web separados del software principal.",
    exploreLab: "Explorar Lab",
    writingHeading: "Notas de Ingeniería",
    writingLead:
      "Apuntes técnicos nacidos de fallos reales de parseo, resiliencia con LLM locales y diseño de caché en repositorios públicos.",
    readNote: "Leer nota",
    allWriting: "Todas las notas",
    contactHeading: "Contacto directo",
    contactLead:
      "Disponible para automatización en Python, extracción y limpieza de datos, herramientas web offline e integraciones con modelos LLM.",
    copyEmail: "Copiar correo",
    copiedEmail: "Copiado",
    openMail: "Enviar correo",
    footerNote:
      "Sitio estático en Astro. Fuentes autoalojadas y cero rastreadores.",
    backToWork: "Volver a Proyectos",
    caseSections: {
      problem: "Problema",
      context: "Contexto",
      solution: "Solución",
      architecture: "Arquitectura",
      decisions: "Decisiones Técnicas",
      implementation: "Implementación",
      results: "Resultados Verificados y Documentados",
      limitations: "Limitaciones Conocidas",
      nextSteps: "Próximas Mejoras",
      links: "Repositorio y Demo",
    },
    workFilters: {
      all: "Todos",
      featured: "Casos de estudio",
      analytics: "Datos y BI",
      lab: "Lab y experimentos",
    },
    aboutTitle: "Sobre Juan Emilio Morillo Sánchez",
    aboutSubtitle:
      "Desarrollador autodidacta en Quillabamba, Cusco, Perú. Construyo software práctico a partir de restricciones reales.",
    skillsHeading: "Capacidades Demostradas en Código",
    exploredHeading: "Tecnologías Exploradas",
    exploredLead:
      "Herramientas probadas en prototipos, experimentos o demostraciones puntuales, diferenciadas del trabajo principal.",
    principlesHeading: "Cómo Trabajo",
    evidenceNote:
      "Cada capacidad listada enlaza a repositorios públicos y suites de pruebas verificadas.",
    draftBadge: "Nota verificada",
    draftNotice:
      "Nota técnica documentada directamente a partir del código fuente público y suites de tests verificadas.",
  },
};

export function localePath(locale: Locale, enPath: string): string {
  const normalized = enPath.startsWith("/") ? enPath : `/${enPath}`;
  if (locale === "en") return normalized;
  return normalized === "/" ? "/es/" : `/es${normalized}`;
}

export function alternateLocalePath(currentPath: string, targetLocale: Locale): string {
  const clean = currentPath.startsWith("/") ? currentPath : `/${currentPath}`;
  const isEs = clean === "/es" || clean.startsWith("/es/");
  const basePath = isEs ? clean.replace(/^\/es(?=\/|$)/, "") || "/" : clean;
  return localePath(targetLocale, basePath);
}
