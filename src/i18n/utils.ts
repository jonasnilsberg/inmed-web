import { ui, defaultLang, type Lang, type UiKey } from "./ui";

export function getLang(locale: string | undefined): Lang {
  return locale && locale in ui ? (locale as Lang) : defaultLang;
}

export function useT(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** Localized route segments, keyed by canonical (Norwegian) path */
const routes: Record<string, Partial<Record<Lang, string>>> = {
  "/blogg": { en: "/blog", de: "/blog" },
  "/tjenester": { en: "/services", de: "/leistungen" },
  "/priser": { en: "/prices", de: "/preise" },
  "/om-inmed": { en: "/about", de: "/ueber-uns" },
  "/bestill-time": { en: "/booking", de: "/termin" },
  "/kontakt-oss": { en: "/contact", de: "/kontakt" },
  "/personvern": { en: "/privacy", de: "/datenschutz" },
};

/** Build a localized path from a canonical Norwegian path */
export function localePath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  const match = Object.keys(routes).find((r) => path === r || path.startsWith(r + "/"));
  const translated = match ? (routes[match][lang] ?? match) + path.slice(match.length) : path;
  return `/${lang}${translated === "/" ? "" : translated}` || `/${lang}`;
}

/** hreflang alternates for a canonical path that exists in every language */
export const alternatesFor = (path: string) =>
  Object.fromEntries((Object.keys(ui) as Lang[]).map((l) => [l, localePath(path, l)])) as Record<Lang, string>;
