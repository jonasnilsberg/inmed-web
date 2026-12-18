import type { ImageMetadata } from "astro";
import type { Lang } from "./ui";
import coast from "@/assets/images/photos/untitled-8005155.jpg";
import appointment from "@/assets/images/photos/appointment-book-blur-care-40568.jpg";
import salad from "@/assets/images/photos/salad-2756467.jpg";
import acupuncture from "@/assets/images/photos/acupuncture-2277444.jpg";
import balance from "@/assets/images/photos/balance-1372677.jpg";
import urine from "@/assets/images/photos/128377.jpg";
import other from "@/assets/images/photos/ultrasound-scan.jpg";
import stool from "@/assets/images/photos/stool-sample-in-lab-1296x728-header.jpg";
import blood from "@/assets/images/photos/hovedbilde-blodprovetaking.jpg";

type Card = { title: string; text: string; href: string; image: ImageMetadata };

export const heroImage = coast;

// Norwegian copy from old inmed.no; English is a draft translation — proofread.
export const home: Record<Lang, {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; text: string; secondary: string };
  approach: { eyebrow: string; title: string; text: string; pillars: { title: string; text: string }[] };
  visits: { title: string; items: { duration: string; title: string; text: string }[] };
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
      items: [
        { duration: "60 min", title: "Utredningstime", text: "Første time for kartlegging og utredning." },
        { duration: "30 min", title: "Oppfølgingstime", text: "Ordinær legetime, gynekologisk undersøkelse eller ultralyd." },
        { duration: "", title: "Oppfølging av sykemeldte", text: "Inkludert oppfølgingsmøter med NAV." },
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
        "Telefontid mandag–torsdag 08.00–15.00. Vi har stengt fredager.",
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
      items: [
        { duration: "60 min", title: "Assessment", text: "First appointment for mapping and assessment." },
        { duration: "30 min", title: "Follow-up", text: "Regular GP appointment, gynaecological examination or ultrasound." },
        { duration: "", title: "Sick leave follow-up", text: "Including follow-up meetings with NAV." },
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
};
