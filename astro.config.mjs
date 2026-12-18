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
      filter: (page) => !page.includes("/admin"),
      i18n: { defaultLocale: "no", locales: { no: "nb-NO", en: "en" } },
    }),
  ],
  i18n: {
    defaultLocale: "no",
    locales: ["no", "en"],
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
  // Old Wagtail URLs -> new routes (keep links + search rankings)
  redirects: {
    "/tjenester/priser": "/priser",
    "/en/services/prices": "/en/prices",
    "/våre-tjenester": "/tjenester",
    "/våre-tjenester/funksjonell-medisin": "/tjenester/funksjonell-medisin",
    "/våre-tjenester/kosthold": "/tjenester/kosthold",
    "/våre-tjenester/akupunktur": "/tjenester/akupunktur",
    "/våre-tjenester/mindfulness": "/tjenester/mindfulness",
    "/våre-tjenester/tester": "/tjenester/tester",
    "/våre-tjenester/tester/blodprøver": "/tjenester/tester/blodprover",
    "/våre-tjenester/tester/urinprøver": "/tjenester/tester/urinprover",
    "/våre-tjenester/tester/avføringsprøver": "/tjenester/tester/avforingsprover",
    "/våre-tjenester/tester/andre-tester": "/tjenester/tester/andre-tester",
    "/om-inmed/vårt-konsept": "/om-inmed",
    "/kurs": "/tjenester",
    "/kurs/mindfulness": "/tjenester/mindfulness",
    "/kurs/kostkurs": "/tjenester/kosthold",
    "/kurs/introkurs-i-mindfulness-og-kost": "/tjenester",
    "/kurs/kursmateriell": "/",
  },
});
