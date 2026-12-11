import type { APIRoute } from "astro";
import { ENGINEERING_NOTES } from "../data/writing";
import { getCaseStudyProjects } from "../data/projects";

function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const GET: APIRoute = () => {
  const site = "https://mgnumx.github.io";
  const items = [
    ...ENGINEERING_NOTES.map((n) => ({
      title: n.title.en,
      link: `${site}/writing/${n.slug}/`,
      date: new Date(`${n.date}T00:00:00Z`).toUTCString(),
      desc: n.summary.en,
    })),
    ...getCaseStudyProjects().map((p) => ({
      title: `Case Study: ${p.name}`,
      link: `${site}/work/${p.slug}/`,
      date: new Date(`${p.publishedAt ?? "2026-11-28"}T00:00:00Z`).toUTCString(),
      desc: p.tagline.en,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>MgnumX — Juan Emilio Morillo Sánchez (EN)</title>
    <link>${site}/</link>
    <description>Engineering notes and software case studies on Python automation, scrapers, offline PWAs, FastAPI, and applied AI.</description>
    <language>en</language>
    <atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml" />
    ${items
      .map(
        (i) => `<item>
      <title>${esc(i.title)}</title>
      <link>${esc(i.link)}</link>
      <guid>${esc(i.link)}</guid>
      <pubDate>${i.date}</pubDate>
      <description>${esc(i.desc)}</description>
    </item>`
      )
      .join("\n    ")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
