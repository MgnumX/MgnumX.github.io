import { copyFile, readFile } from "node:fs/promises";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://mgnumx.github.io",
  output: "static",
  trailingSlash: "always",
  integrations: [
    sitemap({
      namespaces: {
        xhtml: true,
        news: false,
        image: false,
        video: false,
      },
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en",
          es: "es",
        },
      },
      serialize(item) {
        const enLink = item.links?.find((link) => link.lang === "en");
        const links =
          item.links && enLink && !item.links.some((link) => link.lang === "x-default")
            ? [...item.links, { lang: "x-default", url: enLink.url }]
            : item.links;
        return {
          ...item,
          ...(links ? { links } : {}),
        };
      },
    }),
    {
      // Keep the two previously submitted URLs live. A single-file sitemap lets
      // crawlers discover all translations without a separate index fetch.
      name: "direct-sitemap",
      hooks: {
        "astro:build:done": async ({ dir }) => {
          const index = await readFile(new URL("sitemap-index.xml", dir), "utf8");
          if (index.split("<loc>").length !== 2 || !index.includes("/sitemap-0.xml</loc>")) {
            throw new Error("Review the direct sitemap before publishing multiple chunks");
          }
          await copyFile(new URL("sitemap-0.xml", dir), new URL("sitemap.xml", dir));
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
