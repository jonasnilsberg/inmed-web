import type { Lang } from "@/i18n/ui";

/** Clinic facts. Opening/phone hours will move to PocketBase. */
export const clinic = {
  phone: { display: "+47 901 90 189", href: "tel:+4790190189" },
  email: "post@inmed.no",
  address: { street: "Nedre Vikan 2C", postal: "7240 Hitra" },
  geo: { lat: 63.600977, lng: 8.984493 },
  mapHref: "https://www.openstreetmap.org/?mlat=63.600977&mlon=8.984493#map=17/63.600977/8.984493",
  social: [
    { name: "Facebook", href: "https://www.facebook.com/inmedhitra/" },
    { name: "Instagram", href: "https://www.instagram.com/inmed_hitra/" },
  ],
};

type Row = { day: Record<Lang, string>; hours: Record<Lang, string> };
const r = (no: string, en: string, de: string, hours: Record<Lang, string>): Row => ({ day: { no, en, de }, hours });
const h = (from: string, to: string): Record<Lang, string> => ({ no: `${from}.00–${to}.00`, en: `${from}:00–${to}:00`, de: `${from}:00–${to}:00` });
const closed = { no: "Stengt", en: "Closed", de: "Geschlossen" };

export const phoneHours: Row[] = [
  r("Mandag–torsdag", "Monday–Thursday", "Montag–Donnerstag", h("08", "15")),
  r("Fredag–søndag", "Friday–Sunday", "Freitag–Sonntag", closed),
];

export const openingHours: Row[] = [
  r("Mandag", "Monday", "Montag", h("08", "16")),
  r("Tirsdag", "Tuesday", "Dienstag", h("08", "16")),
  r("Onsdag", "Wednesday", "Mittwoch", h("08", "16")),
  r("Torsdag", "Thursday", "Donnerstag", h("08", "16")),
  r("Fredag–søndag", "Friday–Sunday", "Freitag–Sonntag", closed),
];
