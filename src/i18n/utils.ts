import { ui, defaultLang, type Lang, type UiKey } from "./ui";

export function getLang(locale: string | undefined): Lang {
  return locale && locale in ui ? (locale as Lang) : defaultLang;
}

export function useT(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** Localized route segments, keyed by canonical (Norwegian) path */
const routes: Record<string, Partial<Record<Lang, string>>> = {
  "/blogg": { en: "/blog" },
  "/tjenester": { en: "/services" },
  "/priser": { en: "/prices" },
  "/om-inmed": { en: "/about" },
  "/bestill-time": { en: "/booking" },
  "/kontakt-oss": { en: "/contact" },
  "/personvern": { en: "/privacy" },
};

/** Build a localized path from a canonical Norwegian path */
export function localePath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  const match = Object.keys(routes).find((r) => path === r || path.startsWith(r + "/"));
  const translated = match ? (routes[match][lang] ?? match) + path.slice(match.length) : path;
  return `/${lang}${translated === "/" ? "" : translated}` || `/${lang}`;
}
