// @ts-check
import { defineConfig } from "astro/config";
import node from "@astrojs/node";
import preact from "@astrojs/preact";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://inmed.no",
  // Static by default; pages needing live data set `export const prerender = false`
  output: "static",
  adapter: node({ mode: "standalone" }),
  integrations: [
    preact(),
    mdx(),
    sitemap({
      i18n: { defaultLocale: "no", locales: { no: "nb-NO", en: "en" } },
    }),
  ],
  i18n: {
    defaultLocale: "no",
    locales: ["no", "en"],
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
});
