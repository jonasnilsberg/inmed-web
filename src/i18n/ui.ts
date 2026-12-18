export const languages = { no: "Norsk", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "no";

export const ui = {
  no: {
    "nav.home": "Hjem",
    "nav.services": "Tjenester",
    "nav.about": "Om InMed",
    "nav.blog": "Artikler",
    "nav.booking": "Bestill time",
    "nav.contact": "Kontakt",
    "nav.menu": "Meny",
    "nav.close": "Lukk",
    "blog.title": "Artikler",
    "blog.readMore": "Les mer",
    "footer.contact": "Kontakt",
    "footer.phoneHours": "Telefontid",
    "footer.address": "Adresse",
    "footer.emergency": "Vi har ikke øyeblikkelig hjelp. Legevakt: 116 117",
  },
  en: {
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.about": "About InMed",
    "nav.blog": "Articles",
    "nav.booking": "Book appointment",
    "nav.contact": "Contact",
    "nav.menu": "Menu",
    "nav.close": "Close",
    "blog.title": "Articles",
    "blog.readMore": "Read more",
    "footer.contact": "Contact",
    "footer.phoneHours": "Phone hours",
    "footer.address": "Address",
    "footer.emergency": "We do not provide emergency care. Out-of-hours service: 116 117",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)["no"];
