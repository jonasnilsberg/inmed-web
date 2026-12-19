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

const t = (no: string, en: string, de: string): L => ({ no, en, de });
const i = (no: string, en: string, de: string, price: string | null): PriceItem => ({ label: t(no, en, de), price });
/** Product names: same in every language */
const p = (name: string, price: string | null = null): PriceItem => i(name, name, name, price);

export const priceGroups: PriceGroup[] = [
  {
    id: "legepraksis",
    title: t("Legepraksis", "Medical practice", "Arztpraxis"),
    validFrom: t("Gjeldende fra 1. september 2026", "Valid from 1 September 2026", "Gültig ab 1. September 2026"),
    items: [
      i("Legetime inntil 60 minutter", "GP appointment up to 60 minutes", "Arzttermin bis 60 Minuten", "2 250"),
      i("Legetime inntil 30 minutter (oppfølging av kjente og/eller enkle problemstillinger)", "GP appointment up to 30 minutes (follow-up of known and/or simple issues)", "Arzttermin bis 30 Minuten (Nachsorge bekannter und/oder einfacher Anliegen)", "1 050"),
      i("Legetime inntil 15 minutter (enkle problemstillinger, f.eks. nyoppståtte infeksjoner)", "GP appointment up to 15 minutes (simple issues, e.g. new infections)", "Arzttermin bis 15 Minuten (einfache Anliegen, z. B. neu aufgetretene Infektionen)", "600"),
      i("Behandlingstime", "Treatment appointment", "Behandlungstermin", "1 050"),
      i("Telefonkonsultasjon (inntil 30 min: 1 050)", "Phone consultation (up to 30 min: 1 050)", "Telefonische Beratung (bis 30 Min.: 1 050)", "400"),
      i("Førerkortattest", "Driving licence certificate", "Ärztliches Attest für den Führerschein", "1 250"),
      i("Enkle attester", "Simple certificates", "Einfache Atteste", "550"),
    ],
  },
  {
    id: "legepraksis-tillegg",
    title: t("Tillegg", "Additional charges", "Zuschläge"),
    items: [
      i("EKG", "ECG", "EKG", "350"),
      i("Lungefunksjonstest", "Lung function test", "Lungenfunktionstest", "350"),
      i("Ultralydundersøkelse", "Ultrasound examination", "Ultraschalluntersuchung", "300–700"),
      i("Hurtigtester (urinstix/CRP/HbA1c)", "Rapid tests (urine dipstick/CRP/HbA1c)", "Schnelltests (Urinstix/CRP/HbA1c)", "50–150"),
      i("Prøver for innsending", "Samples sent to lab", "Proben zum Versand ans Labor", "300"),
      i("Injeksjoner", "Injections", "Injektionen", "150–500"),
      i("Henvisning", "Referral", "Überweisung", "200–500"),
      i("Resept faste medisiner (ved behov: 400)", "Prescription, regular medication (as needed: 400)", "Rezept für Dauermedikation (bei Bedarf: 400)", "250"),
      i("Forbruksmateriell gynekologi", "Gynaecology consumables", "Verbrauchsmaterial Gynäkologie", "300"),
      i("Kirurgitillegg", "Minor surgery supplement", "Zuschlag kleine Chirurgie", "500–1 000"),
      i("Journalutskrift/journaloverføring (+100 ved forsendelse per post)", "Medical record copy/transfer (+100 by post)", "Kopie/Übermittlung der Patientenakte (+100 bei Postversand)", "250"),
      i("Undersøkelser eller medisinsk vurdering ved behandling", "Examination or medical assessment during treatment", "Untersuchung oder ärztliche Beurteilung bei Behandlung", "300"),
      i("Utskrifter (prøvesvar, oppskrifter etc.)", "Printouts (test results, recipes etc.)", "Ausdrucke (Befunde, Rezepte usw.)", "100–250"),
      i("Oppsummering og anbefalinger ved onlinekonsultasjoner", "Summary and recommendations after online consultations", "Zusammenfassung und Empfehlungen nach Online-Konsultationen", "250"),
    ],
    notes: [
      t("Spesialprøver fra Nordic Lab og EU BIOTEK har egne priser, f.eks. kr 4 100 for matintoleranse 96 matvarer (IgG/IgA).",
        "Special tests from Nordic Lab and EU BIOTEK are priced separately, e.g. NOK 4 100 for food intolerance, 96 foods (IgG/IgA).",
        "Spezialtests von Nordic Lab und EU BIOTEK haben eigene Preise, z. B. NOK 4 100 für Nahrungsmittelunverträglichkeit, 96 Lebensmittel (IgG/IgA)."),
      t("Ved manglende oppmøte eller avbestilling senere enn 24 timer før konsultasjon faktureres kr 1 050 for 30 min og kr 2 250 for 60 min.",
        "Missed appointments or cancellations later than 24 hours before are charged NOK 1 050 for 30 min and NOK 2 250 for 60 min.",
        "Bei Nichterscheinen oder Absage später als 24 Stunden vor dem Termin werden NOK 1 050 für 30 Min. und NOK 2 250 für 60 Min. berechnet."),
    ],
  },
  {
    id: "akupunktur",
    title: t("Akupunktur", "Acupuncture", "Akupunktur"),
    items: [
      i("Første time (60–90 minutter inkl. vurdering/utredning)", "First appointment (60–90 minutes incl. assessment)", "Erster Termin (60–90 Minuten inkl. Untersuchung/Abklärung)", "2 000"),
      i("Oppfølgingstimer 30–45 minutter", "Follow-up appointments 30–45 minutes", "Folgetermine 30–45 Minuten", "700–950"),
      i("Akupunktur + ledd-/fasciebehandling", "Acupuncture + joint/fascia treatment", "Akupunktur + Gelenk-/Faszienbehandlung", "950"),
    ],
  },
  {
    id: "mindfulness",
    title: t("Mindfulness", "Mindfulness", "Achtsamkeit"),
    items: [
      i("Kveldskurs, 6 kvelder à 2 timer", "Evening course, 6 evenings of 2 hours", "Abendkurs, 6 Abende à 2 Stunden", "3 500"),
      i("Helgekurs, 2 dager à 6 timer", "Weekend course, 2 days of 6 hours", "Wochenendkurs, 2 Tage à 6 Stunden", "3 500"),
    ],
  },
  {
    id: "kosthold",
    title: t("Kosthold", "Nutrition", "Ernährung"),
    items: [
      i("Matkurs 3 timer (teori og praksis inkl. måltid)", "Cooking course, 3 hours (theory and practice incl. meal)", "Kochkurs, 3 Stunden (Theorie und Praxis inkl. Mahlzeit)", "800–1 250"),
      i("Kostholdsveiledning 45 minutter", "Dietary guidance, 45 minutes", "Ernährungsberatung, 45 Minuten", "590"),
    ],
  },
  {
    id: "blodprover",
    title: t("Blodprøver", "Blood tests", "Blutuntersuchungen"),
    items: [
      i("Matvareintoleranse", "Food intolerance", "Nahrungsmittelunverträglichkeit", "3 500–7 100"),
      i("Fettsyretest", "Fatty acid test", "Fettsäuretest", "900"),
      i("Binyretretthet (Adrenal Stress Test)", "Adrenal Stress Test", "Nebennierenerschöpfung (Adrenal Stress Test)", null),
    ],
  },
  {
    id: "urinprover",
    title: t("Urinprøver", "Urine tests", "Urinproben"),
    items: [p("OAT"), p("Metabolomix+"), p("DUTCH"), p("DUTCH+"), p("Intestinal Permeability & Absorption (IPA)"), p("Organix Comprehensive")],
  },
  {
    id: "avforingsprover",
    title: t("Avføringsprøver", "Stool tests", "Stuhlproben"),
    items: [p("CSAP"), p("GI MAP")],
  },
  {
    id: "andre-tester",
    title: t("Andre tester", "Other tests", "Weitere Tests"),
    items: [
      i("Mineral- og tungmetallanalyse", "Mineral and heavy metal analysis", "Mineralstoff- und Schwermetallanalyse", "900"),
      i("SIBO pusteprøve", "SIBO breath test", "SIBO-Atemtest", null),
    ],
  },
];

export function getPriceGroups(ids: string[]): PriceGroup[] {
  return ids.map((id) => priceGroups.find((g) => g.id === id)).filter((g): g is PriceGroup => !!g);
}
