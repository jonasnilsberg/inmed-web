import type { CollectionEntry } from "astro:content";
import type { Lang } from "./ui";

export const blogCopy = {
  no: {
    locale: "nb-NO",
    back: "Alle artikler",
    author: "Berit Nilsberg",
    role: "Lege, spesialist i allmennmedisin",
    minRead: (n: number) => `${n} min lesing`,
    sources: "Kilder",
    disclaimer:
      "Artikkelen er generell informasjon og erstatter ikke individuell medisinsk vurdering. Ta kontakt med lege ved spørsmål om din egen helse.",
    ctaTitle: "Vil du vite mer?",
    ctaText: "Bestill en time, så ser vi på din situasjon sammen.",
    related: "Les også",
    latest: "Nyeste artikkel",
    intro: "Fagartikler om funksjonell medisin, kosthold, tarmhelse, stress og behandling.",
  },
  en: {
    locale: "en-GB",
    back: "All articles",
    author: "Berit Nilsberg",
    role: "Physician, specialist in general practice",
    minRead: (n: number) => `${n} min read`,
    sources: "Sources",
    disclaimer:
      "This article is general information and does not replace an individual medical assessment. Contact a doctor if you have questions about your own health.",
    ctaTitle: "Want to know more?",
    ctaText: "Book an appointment and we will look at your situation together.",
    related: "Read next",
    latest: "Latest article",
    intro: "Articles on functional medicine, diet, gut health, stress and treatment.",
  },
  de: {
    locale: "de-DE",
    back: "Alle Artikel",
    author: "Berit Nilsberg",
    role: "Ärztin, Fachärztin für Allgemeinmedizin",
    minRead: (n: number) => `${n} Min. Lesezeit`,
    sources: "Quellen",
    disclaimer:
      "Dieser Artikel dient der allgemeinen Information und ersetzt keine individuelle ärztliche Beurteilung. Wenden Sie sich bei Fragen zu Ihrer eigenen Gesundheit an eine Ärztin oder einen Arzt.",
    ctaTitle: "Möchten Sie mehr erfahren?",
    ctaText: "Buchen Sie einen Termin, dann schauen wir uns Ihre Situation gemeinsam an.",
    related: "Weiterlesen",
    latest: "Neuester Artikel",
    intro: "Fachartikel über funktionelle Medizin, Ernährung, Darmgesundheit, Stress und Behandlung.",
  },
} as const;

export const postSlug = (p: CollectionEntry<"blog">) => p.id.split("/")[1];

/** Reading time in minutes (~200 wpm, ignoring markup) */
export function readingTime(body = ""): number {
  const words = body
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\]\([^)]*\)/g, "]")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const formatDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(blogCopy[lang].locale, { day: "numeric", month: "long", year: "numeric" });

/** "https://www.ncbi.nlm.nih.gov/..." -> "ncbi.nlm.nih.gov" */
export const domainOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};
