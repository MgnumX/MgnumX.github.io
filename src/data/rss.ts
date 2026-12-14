import { absoluteUrl } from "./seo";
import { localePath, type Locale } from "./i18n";
import { ENGINEERING_NOTES } from "./writing";
import { getCaseStudyProjects } from "./projects";

function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function feed(locale: Locale): Response {
  const url = (path: string) => absoluteUrl(localePath(locale, path));
  const caseLabel = locale === "en" ? "Case Study" : "Caso de estudio";
  const description = locale === "en"
    ? "Engineering notes and personal projects in automation, offline apps, data and applied AI."
    : "Notas técnicas y proyectos propios de automatización, aplicaciones sin conexión, datos e IA aplicada.";
  const items = [
    ...ENGINEERING_NOTES.map((n) => ({
      title: n.title[locale],
      link: url(`/writing/${n.slug}/`),
      date: n.date,
      desc: n.summary[locale],
    })),
    ...getCaseStudyProjects().map((p) => ({
      title: `${caseLabel}: ${p.name}`,
      link: url(`/work/${p.slug}/`),
      date: p.publishedAt,
      desc: p.tagline[locale],
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>MgnumX — Juan Emilio Morillo Sánchez (${locale.toUpperCase()})</title>
    <link>${url("/")}</link>
    <description>${esc(description)}</description>
    <language>${locale}</language>
    <atom:link href="${url("/rss.xml")}" rel="self" type="application/rss+xml" />
    ${items
      .map(
        (i) => `<item>
      <title>${esc(i.title)}</title>
      <link>${esc(i.link)}</link>
      <guid>${esc(i.link)}</guid>
      <pubDate>${new Date(i.date + "T00:00:00Z").toUTCString()}</pubDate>
      <description>${esc(i.desc)}</description>
    </item>`
      )
      .join("\n    ")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
