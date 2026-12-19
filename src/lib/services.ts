import { getCollection, type CollectionEntry } from "astro:content";
import { languages, type Lang } from "@/i18n/ui";
import { localePath } from "@/i18n/utils";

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

/** Static paths for a localized /tjenester/[...slug] route, with hreflang alternates */
export async function servicePaths(lang: Lang) {
  const all = await getServices(lang);
  const langs = (Object.keys(languages) as Lang[]).filter((l) => l !== lang);
  const slugs = await Promise.all(langs.map(async (l) => [l, new Set((await getServices(l)).map(serviceSlug))] as const));
  return all.map((entry) => {
    const slug = serviceSlug(entry);
    const alternates: Partial<Record<Lang, string>> = { [lang]: localePath(`/tjenester/${slug}`, lang) };
    for (const [l, s] of slugs) if (s.has(slug)) alternates[l] = localePath(`/tjenester/${slug}`, l);
    return { params: { slug }, props: { entry, alternates } };
  });
}
