// Allowed phone countries. Keep in sync with pocketbase/pb_hooks/lib/booking.js PHONE_COUNTRIES.
// Stored format: country code + national number, digits only (e.g. "4791234567").
// min/max = national number length (without trunk 0).
export const PHONE_COUNTRIES = [
  { iso: "NO", dial: "47", min: 8, max: 8 },
  { iso: "SE", dial: "46", min: 7, max: 10 },
  { iso: "DK", dial: "45", min: 8, max: 8 },
  { iso: "FI", dial: "358", min: 6, max: 10 },
  { iso: "IS", dial: "354", min: 7, max: 9 },
  { iso: "DE", dial: "49", min: 7, max: 12 },
  { iso: "GB", dial: "44", min: 9, max: 10 },
  { iso: "PL", dial: "48", min: 9, max: 9 },
  { iso: "LT", dial: "370", min: 8, max: 8 },
  { iso: "LV", dial: "371", min: 8, max: 8 },
  { iso: "EE", dial: "372", min: 7, max: 8 },
  { iso: "UA", dial: "380", min: 9, max: 9 },
  { iso: "RO", dial: "40", min: 9, max: 9 },
  { iso: "BG", dial: "359", min: 8, max: 9 },
  { iso: "CZ", dial: "420", min: 9, max: 9 },
  { iso: "SK", dial: "421", min: 9, max: 9 },
  { iso: "HU", dial: "36", min: 8, max: 9 },
  { iso: "HR", dial: "385", min: 8, max: 9 },
  { iso: "RS", dial: "381", min: 8, max: 9 },
] as const;

export type PhoneCountry = (typeof PHONE_COUNTRIES)[number]["iso"];

const byIso = (iso: string) => PHONE_COUNTRIES.find((c) => c.iso === iso) ?? PHONE_COUNTRIES[0];

/** Norway first, rest sorted by localized name */
export function countryOptions(locale: string) {
  const names = new Intl.DisplayNames([locale], { type: "region" });
  const [no, ...rest] = PHONE_COUNTRIES.map((c) => ({ ...c, name: names.of(c.iso) ?? c.iso }));
  return [no, ...rest.sort((a, b) => a.name.localeCompare(b.name, locale))];
}

/** National input + country → stored digits, or null if invalid */
export function toStored(iso: string, national: string): string | null {
  const c = byIso(iso);
  let n = national.replace(/[\s\-().]/g, "");
  if (n.startsWith("+" + c.dial)) n = n.slice(1 + c.dial.length);
  else if (n.startsWith("00" + c.dial)) n = n.slice(2 + c.dial.length);
  n = n.replace(/^0+/, "");
  return /^\d+$/.test(n) && n.length >= c.min && n.length <= c.max ? c.dial + n : null;
}

/** Stored digits → country + national (legacy 8-digit = Norway) */
export function splitStored(stored: string): { iso: PhoneCountry; national: string } {
  if (/^\d{8}$/.test(stored)) return { iso: "NO", national: stored };
  const c = [...PHONE_COUNTRIES].sort((a, b) => b.dial.length - a.dial.length).find((c) => stored.startsWith(c.dial));
  return c ? { iso: c.iso, national: stored.slice(c.dial.length) } : { iso: "NO", national: stored };
}

/** Display: "+47 912 34 567" / "+49 15112345678" */
export function formatPhone(stored: string): string {
  const { iso, national } = splitStored(stored);
  const dial = byIso(iso).dial;
  const n = iso === "NO" && national.length === 8 ? national.replace(/(\d{3})(\d{2})(\d{3})/, "$1 $2 $3") : national;
  return `+${dial} ${n}`;
}

export const telHref = (stored: string) => {
  const { iso, national } = splitStored(stored);
  return `tel:+${byIso(iso).dial}${national}`;
};
