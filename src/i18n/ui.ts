export const languages = { no: "Norsk", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "no";

export const ui = {
  no: {
    "nav.home": "Hjem",
    "nav.about": "Om oss",
    "nav.blog": "Blogg",
    "nav.booking": "Bestill time",
    "nav.contact": "Kontakt",
    "blog.title": "Blogg",
    "blog.readMore": "Les mer",
  },
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.blog": "Blog",
    "nav.booking": "Book appointment",
    "nav.contact": "Contact",
    "blog.title": "Blog",
    "blog.readMore": "Read more",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)["no"];
