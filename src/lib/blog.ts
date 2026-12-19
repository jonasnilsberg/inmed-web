import { getCollection } from "astro:content";
import { languages, type Lang } from "@/i18n/ui";
import { localePath } from "@/i18n/utils";

/** Static paths for a localized /blogg/[slug] route, with hreflang alternates */
export async function blogPaths(lang: Lang) {
  const posts = await getCollection("blog", (p) => p.id.startsWith(`${lang}/`) && !p.data.draft);
  const all = await getCollection("blog", (p) => !p.data.draft);
  return posts.map((post) => {
    const slug = post.id.slice(post.id.indexOf("/") + 1);
    const alternates: Partial<Record<Lang, string>> = {};
    for (const l of Object.keys(languages) as Lang[])
      if (all.some((p) => p.id === `${l}/${slug}`)) alternates[l] = localePath(`/blogg/${slug}`, l);
    return { params: { slug }, props: { post, alternates } };
  });
}
