import type { ImageMetadata } from "astro";
import type { Lang } from "./ui";
import berit from "@/assets/images/photos/berit-nilsberg.jpg";
import clinicTea from "@/assets/images/photos/clinic-tea.jpg";
import appointment from "@/assets/images/services/legepraksis.svg";
import salad from "@/assets/images/services/kosthold.svg";
import acupuncture from "@/assets/images/services/akupunktur.svg";
import balance from "@/assets/images/services/mindfulness.svg";
import urine from "@/assets/images/photos/128377.jpg";
import other from "@/assets/images/photos/ultrasound-scan.jpg";
import stool from "@/assets/images/photos/stool-sample-in-lab-1296x728-header.jpg";
import blood from "@/assets/images/photos/hovedbilde-blodprovetaking.jpg";

type Card = { title: string; text: string; href: string; image: ImageMetadata };

export const heroImage = clinicTea;
export const beritImage = berit;

// Norwegian copy from old inmed.no; English is a draft translation — proofread.
export const home: Record<Lang, {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; text: string; secondary: string; cardTitle: string; cardText: string };
  berit: { eyebrow: string; name: string; role: string; paragraphs: string[]; credentials: string[]; more: string };
  approach: { eyebrow: string; title: string; text: string; pillars: { title: string; text: string }[] };
  visits: { title: string; intro: string; first: string; items: { duration: string; title: string; text: string }[] };
  services: { eyebrow: string; title: string; items: Card[] };
  tests: { eyebrow: string; title: string; intro: string; items: Card[] };
  articles: { eyebrow: string; title: string; all: string };
  info: { title: string; items: string[]; cta: string };
}> = {
  no: {
    meta: {
      title: "Legepraksis på Hitra",
      description: "InMed er en legepraksis på Hitra som behandler årsakene til sykdom – med vestlig medisin, funksjonell medisin og tradisjonell kinesisk medisin.",
    },
    hero: {
      eyebrow: "Legepraksis på Hitra",
      title: "Når symptombehandling ikke er nok",
      text: "Vårt hovedmål er å behandle årsakene til sykdom, og ikke kun symptomene. Vi kombinerer konvensjonell vestlig medisin, funksjonell medisin og tradisjonell kinesisk medisin.",
      secondary: "Våre tjenester",
      cardTitle: "Klinikk på Hitra",
      cardText: "Nedre Vikan 2C, 7240 Hitra",
    },
    berit: {
      eyebrow: "Om legen",
      name: "Berit Nilsberg",
      role: "Lege og daglig leder",
      paragraphs: [
        "Berit har jobbet som lege i over 30 år, hvorav 17 år som fastlege i Hitra kommune. Der så hun at mange pasienter ikke får god nok hjelp av helsevesenet – særlig folk med kroniske smerter, utmattelse, tarmplager og betennelser.",
        "For å få bedre verktøy tok hun master i tradisjonell kinesisk medisin, og utdanning i funksjonell medisin og manuell terapi. Ved å kombinere vestlige og østlige metoder er målet å både behandle og forebygge sykdom.",
      ],
      credentials: [
        "Spesialist i allmennmedisin",
        "Master i tradisjonell kinesisk medisin, TU München",
        "IFM Certified Practitioner (funksjonell medisin)",
        "Instruktør i mindfulness",
      ],
      more: "Les mer om InMed",
    },
    approach: {
      eyebrow: "Vår tilnærming",
      title: "Tre retninger, ett mål: å finne årsaken",
      text: "Kartlegging av underliggende årsaker, utløsende faktorer og kroppens ubalanser er grunnlaget for behandlingen. Livsstil og mat står sentralt.",
      pillars: [
        { title: "Vestlig medisin", text: "Ordinære legetimer for oppfølging og behandling av kjente eller nye plager. Henvisning i både offentlig og privat helsevesen ved behov." },
        { title: "Funksjonell medisin", text: "En medisinsk tilnærming som fokuserer på å identifisere og behandle de underliggende årsakene til sykdom." },
        { title: "Tradisjonell kinesisk medisin", text: "Akupunktur og østlige behandlingsprinsipper med røtter flere tusen år tilbake." },
      ],
    },
    visits: {
      title: "Timetyper",
      intro: "Nye pasienter starter alltid med en utredningstime. Deretter følger vi opp med kortere timer etter behov.",
      first: "Første time",
      items: [
        { duration: "60 min", title: "Utredningstime", text: "Første time for kartlegging og utredning." },
        { duration: "30 min", title: "Oppfølgingstime", text: "Ordinær legetime, gynekologisk undersøkelse eller ultralyd." },
        { duration: "Etter avtale", title: "Oppfølging av sykemeldte", text: "Inkludert oppfølgingsmøter med NAV." },
      ],
    },
    services: {
      eyebrow: "Tjenester",
      title: "Hva vi tilbyr",
      items: [
        { title: "Legepraksis", text: "Vestlig og østlig medisin, i tillegg til funksjonell medisin.", href: "/tjenester/funksjonell-medisin", image: appointment },
        { title: "Kosthold", text: "Med riktig mat av god kvalitet kan man både forebygge og behandle en rekke sykdommer.", href: "/tjenester/kosthold", image: salad },
        { title: "Akupunktur", text: "Mot smerter, allergi, søvnforstyrrelser, bihuleplager og fordøyelsesplager.", href: "/tjenester/akupunktur", image: acupuncture },
        { title: "Mindfulness", text: "Oppmerksomt nærvær – et anerkjent verktøy for stressmestring.", href: "/tjenester/mindfulness", image: balance },
      ],
    },
    tests: {
      eyebrow: "Tester",
      title: "Grundig kartlegging",
      intro: "Vi benytter et bredt utvalg av tester for å forstå hva som skjer i kroppen.",
      items: [
        { title: "Blodprøver", text: "Tester som tas i venøst eller kapillært blod.", href: "/tjenester/tester/blodprover", image: blood },
        { title: "Avføringsprøver", text: "Kartlegging av tarm og tarmflora.", href: "/tjenester/tester/avforingsprover", image: stool },
        { title: "Urinprøver", text: "Blant annet organiske syrer testes i urin.", href: "/tjenester/tester/urinprover", image: urine },
        { title: "Andre tester", text: "Oversikt over andre tester og analyser.", href: "/tjenester/tester/andre-tester", image: other },
      ],
    },
    articles: { eyebrow: "Artikler", title: "Les mer om funksjonell medisin", all: "Alle artikler" },
    info: {
      title: "Greit å vite",
      items: [
        "Vi har ikke øyeblikkelig hjelp. Telefonnummer til legevakt er 116 117.",
        "Sykemeldinger vurderes kun for faste pasienter og pasienter i et behandlingsforløp med fokus på funksjonell medisin.",
        "Telefontid mandag–torsdag 08.00–15.00. Stengt fredag.",
      ],
      cta: "Bestill time",
    },
  },
  en: {
    meta: {
      title: "Medical practice on Hitra",
      description: "InMed is a medical practice on Hitra, Norway, treating the root causes of illness – combining Western medicine, functional medicine and traditional Chinese medicine.",
    },
    hero: {
      eyebrow: "Medical practice on Hitra",
      title: "When treating symptoms is not enough",
      text: "Our main goal is to treat the causes of illness, not just the symptoms. We combine conventional Western medicine, functional medicine and traditional Chinese medicine.",
      secondary: "Our services",
      cardTitle: "Clinic on Hitra",
      cardText: "Nedre Vikan 2C, 7240 Hitra",
    },
    berit: {
      eyebrow: "About the doctor",
      name: "Berit Nilsberg",
      role: "Physician and managing director",
      paragraphs: [
        "Berit has worked as a physician for over 30 years, 17 of them as a GP in Hitra municipality. There she saw that many patients do not get the help they need from the healthcare system – especially people with chronic pain, fatigue, digestive problems and inflammation.",
        "To gain better tools she completed a master's in traditional Chinese medicine, and training in functional medicine and manual therapy. By combining Western and Eastern methods, the aim is to both treat and prevent illness.",
      ],
      credentials: [
        "Specialist in general practice",
        "Master's in traditional Chinese medicine, TU Munich",
        "IFM Certified Practitioner (functional medicine)",
        "Mindfulness instructor",
      ],
      more: "More about InMed",
    },
    approach: {
      eyebrow: "Our approach",
      title: "Three traditions, one goal: finding the cause",
      text: "Mapping underlying causes, triggers and the body's imbalances forms the basis of treatment. Lifestyle and food are central.",
      pillars: [
        { title: "Western medicine", text: "Regular GP appointments for follow-up and treatment of known or new conditions. Referrals to public and private healthcare when needed." },
        { title: "Functional medicine", text: "A medical approach focused on identifying and treating the underlying causes of illness." },
        { title: "Traditional Chinese medicine", text: "Acupuncture and Eastern treatment principles with roots thousands of years back." },
      ],
    },
    visits: {
      title: "Appointment types",
      intro: "New patients always start with an assessment appointment. After that we follow up with shorter appointments as needed.",
      first: "First visit",
      items: [
        { duration: "60 min", title: "Assessment", text: "First appointment for mapping and assessment." },
        { duration: "30 min", title: "Follow-up", text: "Regular GP appointment, gynaecological examination or ultrasound." },
        { duration: "By arrangement", title: "Sick leave follow-up", text: "Including follow-up meetings with NAV." },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "What we offer",
      items: [
        { title: "Medical practice", text: "Western and Eastern medicine, as well as functional medicine.", href: "/tjenester/funksjonell-medisin", image: appointment },
        { title: "Nutrition", text: "The right food of good quality can both prevent and treat many diseases.", href: "/tjenester/kosthold", image: salad },
        { title: "Acupuncture", text: "For pain, allergies, sleep disorders, sinus and digestive problems.", href: "/tjenester/akupunktur", image: acupuncture },
        { title: "Mindfulness", text: "A recognised tool for stress management.", href: "/tjenester/mindfulness", image: balance },
      ],
    },
    tests: {
      eyebrow: "Tests",
      title: "Thorough assessment",
      intro: "We use a wide range of tests to understand what is happening in the body.",
      items: [
        { title: "Blood tests", text: "Venous or capillary blood tests.", href: "/tjenester/tester/blodprover", image: blood },
        { title: "Stool tests", text: "Assessment of the gut and gut flora.", href: "/tjenester/tester/avforingsprover", image: stool },
        { title: "Urine tests", text: "Including organic acids.", href: "/tjenester/tester/urinprover", image: urine },
        { title: "Other tests", text: "Overview of other tests and analyses.", href: "/tjenester/tester/andre-tester", image: other },
      ],
    },
    articles: { eyebrow: "Articles", title: "Learn more about functional medicine", all: "All articles" },
    info: {
      title: "Good to know",
      items: [
        "We do not provide emergency care. The out-of-hours service number is 116 117.",
        "Sick leave is only assessed for regular patients and patients in a functional medicine treatment programme.",
        "Phone hours Monday–Thursday 08:00–15:00. Closed on Fridays.",
      ],
      cta: "Book appointment",
    },
  },
  de: {
    meta: {
      title: "Arztpraxis auf Hitra",
      description: "InMed ist eine Arztpraxis auf Hitra, Norwegen, die die Ursachen von Krankheiten behandelt – mit westlicher Medizin, funktioneller Medizin und traditioneller chinesischer Medizin.",
    },
    hero: {
      eyebrow: "Arztpraxis auf Hitra",
      title: "Wenn Symptombehandlung nicht ausreicht",
      text: "Unser wichtigstes Ziel ist es, die Ursachen von Krankheiten zu behandeln – nicht nur die Symptome. Wir verbinden konventionelle westliche Medizin, funktionelle Medizin und traditionelle chinesische Medizin.",
      secondary: "Unsere Leistungen",
      cardTitle: "Praxis auf Hitra",
      cardText: "Nedre Vikan 2C, 7240 Hitra",
    },
    berit: {
      eyebrow: "Über die Ärztin",
      name: "Berit Nilsberg",
      role: "Ärztin und Geschäftsführerin",
      paragraphs: [
        "Berit arbeitet seit über 30 Jahren als Ärztin, davon 17 Jahre als Hausärztin in der Gemeinde Hitra. Dort sah sie, dass viele Patientinnen und Patienten vom Gesundheitssystem nicht ausreichend Hilfe bekommen – besonders Menschen mit chronischen Schmerzen, Erschöpfung, Darmbeschwerden und Entzündungen.",
        "Um bessere Werkzeuge zu erhalten, absolvierte sie einen Master in traditioneller chinesischer Medizin sowie Ausbildungen in funktioneller Medizin und manueller Therapie. Durch die Verbindung westlicher und östlicher Methoden sollen Krankheiten sowohl behandelt als auch vorgebeugt werden.",
      ],
      credentials: [
        "Fachärztin für Allgemeinmedizin",
        "Master in traditioneller chinesischer Medizin, TU München",
        "IFM Certified Practitioner (funktionelle Medizin)",
        "Achtsamkeitstrainerin",
      ],
      more: "Mehr über InMed",
    },
    approach: {
      eyebrow: "Unser Ansatz",
      title: "Drei Richtungen, ein Ziel: die Ursache finden",
      text: "Die Abklärung zugrunde liegender Ursachen, auslösender Faktoren und Ungleichgewichte im Körper bildet die Grundlage der Behandlung. Lebensstil und Ernährung stehen im Mittelpunkt.",
      pillars: [
        { title: "Westliche Medizin", text: "Reguläre Arzttermine zur Nachsorge und Behandlung bekannter oder neuer Beschwerden. Bei Bedarf Überweisung ins öffentliche und private Gesundheitswesen." },
        { title: "Funktionelle Medizin", text: "Ein medizinischer Ansatz, der darauf abzielt, die zugrunde liegenden Ursachen von Krankheiten zu erkennen und zu behandeln." },
        { title: "Traditionelle chinesische Medizin", text: "Akupunktur und östliche Behandlungsprinzipien mit jahrtausendealten Wurzeln." },
      ],
    },
    visits: {
      title: "Terminarten",
      intro: "Neue Patientinnen und Patienten beginnen immer mit einer Erstuntersuchung. Danach folgen bei Bedarf kürzere Termine.",
      first: "Erster Termin",
      items: [
        { duration: "60 Min.", title: "Erstuntersuchung", text: "Erster Termin zur Bestandsaufnahme und Abklärung." },
        { duration: "30 Min.", title: "Folgetermin", text: "Regulärer Arzttermin, gynäkologische Untersuchung oder Ultraschall." },
        { duration: "Nach Vereinbarung", title: "Begleitung bei Krankschreibung", text: "Einschließlich Folgegesprächen mit NAV (norwegische Arbeits- und Sozialverwaltung)." },
      ],
    },
    services: {
      eyebrow: "Leistungen",
      title: "Was wir anbieten",
      items: [
        { title: "Arztpraxis", text: "Westliche und östliche Medizin sowie funktionelle Medizin.", href: "/tjenester/funksjonell-medisin", image: appointment },
        { title: "Ernährung", text: "Mit der richtigen, hochwertigen Ernährung lassen sich viele Krankheiten vorbeugen und behandeln.", href: "/tjenester/kosthold", image: salad },
        { title: "Akupunktur", text: "Bei Schmerzen, Allergien, Schlafstörungen, Nebenhöhlen- und Verdauungsbeschwerden.", href: "/tjenester/akupunktur", image: acupuncture },
        { title: "Achtsamkeit", text: "Mindfulness – ein anerkanntes Werkzeug zur Stressbewältigung.", href: "/tjenester/mindfulness", image: balance },
      ],
    },
    tests: {
      eyebrow: "Tests",
      title: "Gründliche Abklärung",
      intro: "Wir nutzen eine breite Auswahl an Tests, um zu verstehen, was im Körper vor sich geht.",
      items: [
        { title: "Blutuntersuchungen", text: "Tests aus venösem oder kapillärem Blut.", href: "/tjenester/tester/blodprover", image: blood },
        { title: "Stuhlproben", text: "Untersuchung von Darm und Darmflora.", href: "/tjenester/tester/avforingsprover", image: stool },
        { title: "Urinproben", text: "Unter anderem werden organische Säuren im Urin getestet.", href: "/tjenester/tester/urinprover", image: urine },
        { title: "Weitere Tests", text: "Übersicht über weitere Tests und Analysen.", href: "/tjenester/tester/andre-tester", image: other },
      ],
    },
    articles: { eyebrow: "Artikel", title: "Mehr über funktionelle Medizin", all: "Alle Artikel" },
    info: {
      title: "Gut zu wissen",
      items: [
        "Wir bieten keine Notfallversorgung an. Der ärztliche Bereitschaftsdienst (legevakt) ist unter 116 117 erreichbar.",
        "Krankschreibungen werden nur für feste Patientinnen und Patienten sowie für Personen in einer Behandlung mit Schwerpunkt funktionelle Medizin geprüft.",
        "Telefonzeiten Montag–Donnerstag 08:00–15:00 Uhr. Freitags geschlossen.",
      ],
      cta: "Termin buchen",
    },
  },
};
