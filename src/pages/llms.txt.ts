import { marginPath, marginMeta } from "../data/margin";
import type { APIRoute } from "astro";
import { EVIDENCE } from "../data/evidence";
import { localePath, type Locale } from "../data/i18n";
import { rateLabel } from "../data/offers";
import { PARTNERS_COPY } from "../data/partners";
import { PROVEEDORES_COPY } from "../data/proveedores";
import { AUTHOR_PROFILE } from "../data/profile";
import { getCaseStudyProjects } from "../data/projects";
import { absoluteUrl } from "../data/seo";
import { SERVICE_OFFERINGS } from "../data/services";
import { ENGINEERING_NOTES } from "../data/writing";

// A reading index for people and tools that choose to use it. No separate
// claims, prices or private project details are maintained here.
function section(locale: Locale) {
  const en = locale === "en";
  const entry = (name: string, path: string, description = "") =>
    `- [${name}](${absoluteUrl(localePath(locale, path))})${description ? " — " + description : ""}`;
  const plans = PARTNERS_COPY[locale];
  return [
    en ? "## English" : "## Español",
    "",
    entry("MgnumX", "/", AUTHOR_PROFILE.heroLead[locale]),
    entry(AUTHOR_PROFILE.fullName, "/about/", AUTHOR_PROFILE.location[locale]),
    entry(en ? "Contact" : "Contacto", "/contact/"),
    entry(en ? "Services" : "Servicios", "/services/"),
    ...SERVICE_OFFERINGS.map(s => entry(s.title[locale], `/services/#${s.id}`, `${rateLabel(s.id, locale)}. ${s.scope[locale]}`)),
    entry(plans.hero.h1, "/partners/", plans.meta.description),
    entry(en ? "Peru Vendors" : "Proveedores Perú", "/proveedores/", PROVEEDORES_COPY[locale].meta.description),
    entry(marginMeta[locale].name, marginPath, marginMeta[locale].description),
    entry(en ? "Sample handoff" : "Ejemplo de entrega", "/partners/#handoff"),
    entry(en ? "Inventory demo" : "Demo de inventario", "/#inventory-demo",
      en ? "Synthetic data." : "Datos ficticios."),
    "",
    en ? "### Guides and engineering notes" : "### Guías y notas técnicas",
    "",
    entry(en ? "Writing" : "Publicaciones", "/writing/"),
    ...ENGINEERING_NOTES.map(n => entry(n.title[locale], `/writing/${n.slug}/`, n.summary[locale])),
    entry("RSS", "/rss.xml"),
    "",
    en ? "### Personal projects and experiments" : "### Proyectos propios y experimentos",
    "",
    entry(en ? "Project index" : "Índice de proyectos", "/work/"),
    entry(en ? "Lab" : "Laboratorio", "/lab/"),
    ...getCaseStudyProjects().map(p => {
      const e = EVIDENCE[p.slug];
      return entry(p.name, `/work/${p.slug}/#evidence`, `${e.kind[locale]} · ${e.date}. ${e.output[locale]} ${e.limit[locale]}`);
    }),
    entry(
      "Atlas 3.0 — MCP Memory Gateway",
      "/work/atlas-memory-gateway/",
      en
        ? "Single-tool stdio MCP memory gateway (157-token schema) built with Python stdlib, SQLite WAL + FTS5 and systemd."
        : "Gateway de memoria MCP de una sola herramienta (157 tokens) con Python stdlib, SQLite WAL + FTS5 y systemd.",
    ),
  ].join("\n");
}

export const GET: APIRoute = () => {
  const { fullName, alias, links } = AUTHOR_PROFILE;
  const body = [
    `# ${alias} — ${fullName}`,
    "> Independent automation developer in Quillabamba, Cusco, Peru. Python, data integration and white-label delivery for agencies.",
    `[GitHub](${links.github}) · [LinkedIn](${links.linkedin})`,
    section("en"), section("es"),
  ].join("\n\n");
  return new Response(body + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
