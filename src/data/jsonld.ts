import type { Lang } from "@/i18n/ui";
import { clinic } from "./clinic";

const SITE = "https://inmed.no";
export const CLINIC_ID = `${SITE}/#clinic`;
export const AUTHOR_ID = `${SITE}/#berit-nilsberg`;

/** schema.org MedicalClinic, on every page */
export const clinicJsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": CLINIC_ID,
  name: "InMed",
  url: lang === "no" ? `${SITE}/` : `${SITE}/en`,
  logo: `${SITE}/apple-touch-icon.png`,
  telephone: clinic.phone.href.replace("tel:", ""),
  email: clinic.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: clinic.address.street,
    postalCode: clinic.address.postal.split(" ")[0],
    addressLocality: clinic.address.postal.split(" ").slice(1).join(" "),
    addressCountry: "NO",
  },
  geo: { "@type": "GeoCoordinates", latitude: clinic.geo.lat, longitude: clinic.geo.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:00", closes: "16:00" },
  ],
  sameAs: clinic.social.map((s) => s.href),
  founder: { "@id": AUTHOR_ID },
});

export const articleJsonLd = (a: {
  title: string; description: string; url: string; image: string; published: Date; lang: Lang;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.title,
  description: a.description,
  url: a.url,
  mainEntityOfPage: a.url,
  image: [a.image],
  datePublished: a.published.toISOString().slice(0, 10),
  inLanguage: a.lang === "no" ? "nb" : "en",
  author: {
    "@type": "Person",
    "@id": AUTHOR_ID,
    name: "Berit Nilsberg",
    jobTitle: a.lang === "no" ? "Lege, spesialist i allmennmedisin" : "Physician, specialist in general practice",
    url: `${SITE}${a.lang === "no" ? "/om-inmed" : "/en/about"}`,
  },
  publisher: { "@id": CLINIC_ID },
});
