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
          lastmod: "2026-12-07",
          ...(links ? { links } : {}),
        };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
