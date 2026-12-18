import type { Lang } from "@/i18n/ui";

/**
 * Price list. Source: inmed.no priser ("Nye priser fra 1. september 2026"); where the older
 * per-service pages listed extra items or higher prices, those are included (owner decision),
 * plus kosthold + tester pages. Will move to PocketBase so prices can be edited without a deploy.
 * `price: null` = price on request.
 */
type L = Record<Lang, string>;
export type PriceItem = { label: L; price: string | null };
export type PriceGroup = { id: string; title: L; validFrom?: L; items: PriceItem[]; notes?: L[] };

const t = (no: string, en: string): L => ({ no, en });
const i = (no: string, en: string, price: string | null): PriceItem => ({ label: t(no, en), price });

export const priceGroups: PriceGroup[] = [
  {
    id: "legepraksis",
    title: t("Legepraksis", "Medical practice"),
    validFrom: t("Gjeldende fra 1. september 2026", "Valid from 1 September 2026"),
    items: [
      i("Legetime inntil 60 minutter", "GP appointment up to 60 minutes", "2 250"),
      i("Legetime inntil 30 minutter (oppfølging av kjente og/eller enkle problemstillinger)", "GP appointment up to 30 minutes (follow-up of known and/or simple issues)", "1 050"),
      i("Legetime inntil 15 minutter (enkle problemstillinger, f.eks. nyoppståtte infeksjoner)", "GP appointment up to 15 minutes (simple issues, e.g. new infections)", "600"),
      i("Behandlingstime", "Treatment appointment", "1 050"),
      i("Telefonkonsultasjon (inntil 30 min: 1 050)", "Phone consultation (up to 30 min: 1 050)", "400"),
      i("Førerkortattest", "Driving licence certificate", "1 250"),
      i("Enkle attester", "Simple certificates", "550"),
    ],
  },
  {
    id: "legepraksis-tillegg",
    title: t("Tillegg", "Additional charges"),
    items: [
      i("EKG", "ECG", "350"),
      i("Lungefunksjonstest", "Lung function test", "350"),
      i("Ultralydundersøkelse", "Ultrasound examination", "300–700"),
      i("Hurtigtester (urinstix/CRP/HbA1c)", "Rapid tests (urine dipstick/CRP/HbA1c)", "50–150"),
      i("Prøver for innsending", "Samples sent to lab", "300"),
      i("Injeksjoner", "Injections", "150–500"),
      i("Henvisning", "Referral", "200–500"),
      i("Resept faste medisiner (ved behov: 400)", "Prescription, regular medication (as needed: 400)", "250"),
      i("Forbruksmateriell gynekologi", "Gynaecology consumables", "300"),
      i("Kirurgitillegg", "Minor surgery supplement", "500–1 000"),
      i("Journalutskrift/journaloverføring (+100 ved forsendelse per post)", "Medical record copy/transfer (+100 by post)", "250"),
      i("Undersøkelser eller medisinsk vurdering ved behandling", "Examination or medical assessment during treatment", "300"),
      i("Utskrifter (prøvesvar, oppskrifter etc.)", "Printouts (test results, recipes etc.)", "100–250"),
      i("Oppsummering og anbefalinger ved onlinekonsultasjoner", "Summary and recommendations after online consultations", "250"),
    ],
    notes: [
      t("Spesialprøver fra Nordic Lab og EU BIOTEK har egne priser, f.eks. kr 4 100 for matintoleranse 96 matvarer (IgG/IgA).",
        "Special tests from Nordic Lab and EU BIOTEK are priced separately, e.g. NOK 4 100 for food intolerance, 96 foods (IgG/IgA)."),
      t("Ved manglende oppmøte eller avbestilling senere enn 24 timer før konsultasjon faktureres kr 1 050 for 30 min og kr 2 250 for 60 min.",
        "Missed appointments or cancellations later than 24 hours before are charged NOK 1 050 for 30 min and NOK 2 250 for 60 min."),
    ],
  },
  {
    id: "akupunktur",
    title: t("Akupunktur", "Acupuncture"),
    items: [
      i("Første time (60–90 minutter inkl. vurdering/utredning)", "First appointment (60–90 minutes incl. assessment)", "2 000"),
      i("Oppfølgingstimer 30–45 minutter", "Follow-up appointments 30–45 minutes", "700–950"),
      i("Akupunktur + ledd-/fasciebehandling", "Acupuncture + joint/fascia treatment", "950"),
    ],
  },
  {
    id: "mindfulness",
    title: t("Mindfulness", "Mindfulness"),
    items: [
      i("Kveldskurs, 6 kvelder à 2 timer", "Evening course, 6 evenings of 2 hours", "3 500"),
      i("Helgekurs, 2 dager à 6 timer", "Weekend course, 2 days of 6 hours", "3 500"),
    ],
  },
  {
    id: "kosthold",
    title: t("Kosthold", "Nutrition"),
    items: [
      i("Matkurs 3 timer (teori og praksis inkl. måltid)", "Cooking course, 3 hours (theory and practice incl. meal)", "800–1 250"),
      i("Kostholdsveiledning 45 minutter", "Dietary guidance, 45 minutes", "590"),
    ],
  },
  {
    id: "blodprover",
    title: t("Blodprøver", "Blood tests"),
    items: [
      i("Matvareintoleranse", "Food intolerance", "3 500–7 100"),
      i("Fettsyretest", "Fatty acid test", "900"),
      i("Binyretretthet (Adrenal Stress Test)", "Adrenal Stress Test", null),
    ],
  },
  {
    id: "urinprover",
    title: t("Urinprøver", "Urine tests"),
    items: [
      i("OAT", "OAT", null),
      i("Metabolomix+", "Metabolomix+", null),
      i("DUTCH", "DUTCH", null),
      i("DUTCH+", "DUTCH+", null),
      i("Intestinal Permeability & Absorption (IPA)", "Intestinal Permeability & Absorption (IPA)", null),
      i("Organix Comprehensive", "Organix Comprehensive", null),
    ],
  },
  {
    id: "avforingsprover",
    title: t("Avføringsprøver", "Stool tests"),
    items: [i("CSAP", "CSAP", null), i("GI MAP", "GI MAP", null)],
  },
  {
    id: "andre-tester",
    title: t("Andre tester", "Other tests"),
    items: [
      i("Mineral- og tungmetallanalyse", "Mineral and heavy metal analysis", "900"),
      i("SIBO pusteprøve", "SIBO breath test", null),
    ],
  },
];

export function getPriceGroups(ids: string[]): PriceGroup[] {
  return ids.map((id) => priceGroups.find((g) => g.id === id)).filter((g): g is PriceGroup => !!g);
}
