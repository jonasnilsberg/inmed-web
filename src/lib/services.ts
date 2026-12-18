import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "@/i18n/ui";

export type Service = CollectionEntry<"services">;

/** "no/tester/blodprover" -> "tester/blodprover" */
export const serviceSlug = (s: Service) => s.id.slice(3);

export async function getServices(lang: Lang) {
  const all = await getCollection("services", (s) => s.id.startsWith(`${lang}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Top-level services (not individual tests) */
export const topLevel = (all: Service[]) => all.filter((s) => !serviceSlug(s).includes("/"));
/** Children of a section, e.g. tests under "tester" */
export const childrenOf = (all: Service[], parent: string) =>
  all.filter((s) => serviceSlug(s).startsWith(`${parent}/`));

/** Static paths for /tjenester/[...slug] or /en/services/[...slug] */
export async function servicePaths(lang: Lang) {
  const all = await getServices(lang);
  const other = lang === "no" ? "en" : "no";
  const otherSlugs = new Set((await getServices(other)).map(serviceSlug));
  return all.map((entry) => ({
    params: { slug: serviceSlug(entry) },
    props: { entry, hasOther: otherSlugs.has(serviceSlug(entry)) },
  }));
}
