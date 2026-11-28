export type Locale = "en" | "es";

export interface NavItem {
  key: "home" | "work" | "lab" | "about" | "writing" | "contact";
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
    snapshotReposLabel: string;
    snapshotContactLabel: string;
    featuredHeading: string;
    featuredLead: string;
    viewAllWork: string;
    readCaseStudy: string;
    viewRepo: string;
    liveDemo: string;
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
    principlesHeading: string;
    evidenceNote: string;
    draftNotice: string;
  }
> = {
  en: {
    langLabel: "English",
    skipToContent: "Skip to main content",
    nav: [
      { key: "home", label: "Home", href: "/" },
      { key: "work", label: "Work", href: "/work/" },
      { key: "lab", label: "Lab", href: "/lab/" },
      { key: "about", label: "About", href: "/about/" },
      { key: "writing", label: "Writing", href: "/writing/" },
      { key: "contact", label: "Contact", href: "/contact/" },
    ],
    themeToggleLabel: "Toggle light or dark theme",
    menuOpenLabel: "Open navigation menu",
    menuCloseLabel: "Close navigation menu",
    switchLangLabel: "Cambiar a Español",
    switchLangShort: "ES",
    heroCtaWork: "Explore selected work",
    heroCtaContact: "Get in touch",
    snapshotTitle: "VERIFIED SNAPSHOT",
    snapshotLocationLabel: "Base",
    snapshotFocusLabel: "Focus",
    snapshotReposLabel: "Public code",
    snapshotContactLabel: "Direct",
    featuredHeading: "Selected Engineering Work",
    featuredLead:
      "Five projects prioritized by technical depth: automated scrapers with regression guardrails, offline-first PWAs, local LLM tooling, and audio signal pipelines.",
    viewAllWork: "All projects",
    readCaseStudy: "Case study",
    viewRepo: "Source",
    liveDemo: "Live demo",
    analyticsHeading: "Data Engineering & BI",
    analyticsLead:
      "Earlier ETL, SQL window-function analysis, and interactive Plotly/BI pipelines built on reproducible synthetic datasets.",
    labHeading: "Lab & QA Experiments",
    labLead:
      "Focused prototypes and automated browser testing sandboxes separated from production tooling.",
    exploreLab: "Open Lab",
    writingHeading: "Engineering Notes",
    writingLead:
      "Technical notes documenting architectural trade-offs and parser edge cases observed directly in my repositories.",
    readNote: "Read note",
    allWriting: "All notes",
    contactHeading: "Direct Contact",
    contactLead:
      "Available for practical automation, Python tooling, data pipelines, and web application work.",
    copyEmail: "Copy email",
    copiedEmail: "Copied",
    openMail: "Send email",
    footerNote:
      "Built in Astro with static HTML, self-hosted fonts, and zero tracking.",
    backToWork: "Back to Work",
    caseSections: {
      problem: "01 / Problem",
      context: "02 / Context",
      solution: "03 / Solution",
      architecture: "04 / Architecture",
      decisions: "05 / Technical Decisions",
      implementation: "06 / Implementation",
      results: "07 / Verifiable Results",
      limitations: "08 / Known Limitations",
      nextSteps: "09 / Next Improvements",
      links: "10 / Repository & Demo",
    },
    workFilters: {
      all: "All (10)",
      featured: "Case Studies (5)",
      analytics: "Data & BI (3)",
      lab: "Lab & QA (2)",
    },
    aboutTitle: "About Juan Emilio Morillo Sánchez",
    aboutSubtitle:
      "Self-taught developer in Quillabamba, Cusco, Peru building practical tools from messy constraints.",
    skillsHeading: "Skills Backed by Public Code",
    principlesHeading: "How I Build Software",
    evidenceNote:
      "Every capability listed here links to concrete repositories and test suites in public GitHub history.",
    draftNotice:
      "Note: These engineering notes synthesize verified architectural decisions documented in the corresponding repositories.",
  },
  es: {
    langLabel: "Español",
    skipToContent: "Ir al contenido principal",
    nav: [
      { key: "home", label: "Inicio", href: "/es/" },
      { key: "work", label: "Proyectos", href: "/es/work/" },
      { key: "lab", label: "Lab", href: "/es/lab/" },
      { key: "about", label: "Sobre mí", href: "/es/about/" },
      { key: "writing", label: "Notas", href: "/es/writing/" },
      { key: "contact", label: "Contacto", href: "/es/contact/" },
    ],
    themeToggleLabel: "Cambiar entre tema claro y oscuro",
    menuOpenLabel: "Abrir menú de navegación",
    menuCloseLabel: "Cerrar menú de navegación",
    switchLangLabel: "Switch to English",
    switchLangShort: "EN",
    heroCtaWork: "Ver proyectos destacados",
    heroCtaContact: "Contactar",
    snapshotTitle: "FICHA VERIFICABLE",
    snapshotLocationLabel: "Ubicación",
    snapshotFocusLabel: "Enfoque",
    snapshotReposLabel: "Código público",
    snapshotContactLabel: "Contacto",
    featuredHeading: "Proyectos Destacados",
    featuredLead:
      "Cinco proyectos priorizados por rigor técnico: scrapers con guardarraíles salariales, PWAs offline-first, apps con LLM local y pipelines de audio.",
    viewAllWork: "Todos los proyectos",
    readCaseStudy: "Caso de estudio",
    viewRepo: "Código",
    liveDemo: "Demo en vivo",
    analyticsHeading: "Ingeniería de Datos y BI",
    analyticsLead:
      "Pipelines ETL, análisis SQL con funciones de ventana y dashboards interactivos construidos sobre datasets sintéticos reproducibles.",
    labHeading: "Laboratorio y QA",
    labLead:
      "Prototipos creativos y suites de pruebas E2E separados del software principal.",
    exploreLab: "Explorar Lab",
    writingHeading: "Notas de Ingeniería",
    writingLead:
      "Apuntes técnicos sobre decisiones de arquitectura y casos límite reales documentados en mis repositorios.",
    readNote: "Leer nota",
    allWriting: "Todas las notas",
    contactHeading: "Contacto Directo",
    contactLead:
      "Disponible para proyectos de automatización en Python, pipelines de datos, integraciones LLM y aplicaciones web prácticas.",
    copyEmail: "Copiar correo",
    copiedEmail: "Copiado",
    openMail: "Enviar correo",
    footerNote:
      "Generado en Astro como HTML estático, fuentes autoalojadas y cero rastreadores.",
    backToWork: "Volver a Proyectos",
    caseSections: {
      problem: "01 / Problema",
      context: "02 / Contexto",
      solution: "03 / Solución",
      architecture: "04 / Arquitectura",
      decisions: "05 / Decisiones Técnicas",
      implementation: "06 / Implementación",
      results: "07 / Resultados Verificables",
      limitations: "08 / Limitaciones Actuales",
      nextSteps: "09 / Próximas Mejoras",
      links: "10 / Repositorio y Demo",
    },
    workFilters: {
      all: "Todos (10)",
      featured: "Casos de Estudio (5)",
      analytics: "Datos y BI (3)",
      lab: "Lab y QA (2)",
    },
    aboutTitle: "Sobre Juan Emilio Morillo Sánchez",
    aboutSubtitle:
      "Desarrollador autodidacta en Quillabamba, Cusco, Perú creando herramientas prácticas desde problemas reales.",
    skillsHeading: "Capacidades Respaldadas por Código",
    principlesHeading: "Cómo Construyo Software",
    evidenceNote:
      "Cada capacidad citada aquí remite a repositorios y suites de pruebas públicos verificables en GitHub.",
    draftNotice:
      "Nota: Estas notas técnicas sintetizan decisiones de arquitectura documentadas directamente en los repositorios citados.",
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
