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
  // Only our own SVG illustrations (src/assets) — rasterized like photos
  image: { dangerouslyProcessSVG: true },
  adapter: node({ mode: "standalone" }),
  integrations: [
    preact(),
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/admin"),
      i18n: { defaultLocale: "no", locales: { no: "nb-NO", en: "en", de: "de" } },
    }),
  ],
  i18n: {
    defaultLocale: "no",
    locales: ["no", "en", "de"],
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
    "/blogg/sibo-small-intestine-bacterial-overgrowth-feilplasserte-bakterier-skaper-mye-ubehag": "/blogg/sibo-feilplasserte-bakterier",
    "/blogg/hva-er-lekk-tarm-og-kan-tilstanden-påvirke-helsen-vår": "/blogg/hva-er-lekk-tarm",
    "/blogg/hvorfor-noen-matvarer-kan-gi-ubehag-og-plager-og-hva-man-kan-gjøre-med-det": "/blogg/matvarer-som-gir-ubehag-og-plager",
    "/blogg/hva-er-fasciebehandling-og-hvilke-plager-kan-det-hjelpe-mot": "/blogg/hva-er-fasciebehandling",
    "/blogg/den-mørke-tida-påvirker-oss-både-fysisk-og-psykisk-dette-kan-du-gjøre-for-at-tiden-skal-bli-litt-lettere": "/blogg/den-morke-tida",
    "/blogg/effektene-av-mindfulness-ved-fibromyalgi": "/blogg/mindfulness-ved-fibromyalgi",
    "/blogg/spørs-hva-jeg-får-igjen-forresten": "/blogg/mindfulness-demper-betennelser",
    "/blogg/sykler-100-mil-i-denne-doningen-kvinnefotballen": "/blogg/dirty-dozen-og-clean-fifteen-2019",
    "/blogg/mor-og-to-døtrer-sjuke-russisk-rulett-å-bu-her": "/blogg/akupunktur-ved-smertetilstander",
  },
});
