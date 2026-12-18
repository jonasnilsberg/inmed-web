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
const r = (dayNo: string, dayEn: string, no: string, en = no): Row => ({ day: { no: dayNo, en: dayEn }, hours: { no, en } });

export const phoneHours: Row[] = [
  r("Mandag–torsdag", "Monday–Thursday", "08.00–15.00", "08:00–15:00"),
  r("Fredag", "Friday", "09.00–12.00", "09:00–12:00"),
];

export const openingHours: Row[] = [
  r("Mandag", "Monday", "08.00–16.00", "08:00–16:00"),
  r("Tirsdag", "Tuesday", "08.00–16.00", "08:00–16:00"),
  r("Onsdag", "Wednesday", "08.00–16.00", "08:00–16:00"),
  r("Torsdag", "Thursday", "08.00–16.00", "08:00–16:00"),
  r("Fredag", "Friday", "Etter avtale", "By appointment"),
  r("Lørdag–søndag", "Saturday–Sunday", "Stengt", "Closed"),
];
