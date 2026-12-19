import type { ImageMetadata } from "astro";
import type { Lang } from "./ui";
import room from "@/assets/images/photos/img-2519.jpg";
import room2 from "@/assets/images/photos/img-2533.jpg";
import room3 from "@/assets/images/photos/img-2535.jpg";
import lab1 from "@/assets/images/partners/lab1.png";
import eubiotek from "@/assets/images/partners/eubiotek.png";
import nordic from "@/assets/images/partners/nordic.png";
import fmk from "@/assets/images/partners/funksjonell-medisinsk-klinikk.png";
import troset from "@/assets/images/icons/troset-black.png";

export const gallery: ImageMetadata[] = [room, room2, room3];

export const partners: { name: string; href: string; logo: ImageMetadata }[] = [
  { name: "Lab1", href: "https://www.lab1.no", logo: lab1 },
  { name: "EU BioTek", href: "https://eubiotek.no", logo: eubiotek },
  { name: "Nordic Laboratories", href: "https://nordiclabs.com", logo: nordic },
  { name: "Funksjonell Medisinsk Klinikk", href: "https://www.fmed.no", logo: fmk },
  { name: "Troset", href: "https://www.troset.com", logo: troset },
];

// Norwegian copy from old inmed.no (Om InMed + Vårt konsept). English is a draft — proofread.
export const about: Record<Lang, {
  meta: { title: string; description: string };
  title: string;
  intro: string;
  paragraphs: string[];
  valuesTitle: string;
  values: { title: string; text: string }[];
  staffTitle: string;
  bio: string[];
  cvTitle: string;
  cv: string[];
  partnersTitle: string;
}> = {
  no: {
    meta: { title: "Om InMed", description: "InMed er en legepraksis på Hitra som behandler årsakene til sykdom – med vekt på livsstil, kosthold og helhetlig medisin." },
    title: "Hvem er vi?",
    intro: "InMed er en legepraksis der vårt hovedmål er å behandle årsakene til sykdom, og ikke kun symptomene.",
    paragraphs: [
      "For å behandle årsakene benyttes både konvensjonell vestlig medisin, funksjonell medisin og tradisjonell kinesisk medisin. En viktig del av behandlingen vil være nødvendige tiltak innen livsstilsendring.",
      "På verdensbasis ser vi i dag en fremvekst av kompliserte, kroniske sykdommer og plager som forringer livskvaliteten til millioner av mennesker. Denne utviklingen ser vi også i Norge. Dette er sykdommer som er ressurs- og tidkrevende å behandle, og ofte er resultatet av konvensjonell behandling symptomreduksjon.",
      "InMed har hovedvekt på ikke-medikamentell behandling, og bruker kosthold- og livsstilsendring som hovedmetode for å behandle årsakene til sykdommene. Vi tilbyr også akupunktur og vanlige legetimer for kjente tilstander og enkle problemstillinger. InMed er et tillegg til fastlegeordningen.",
    ],
    valuesTitle: "Fem kjerneverdier",
    values: [
      { title: "Livsstil og mat som medisin", text: "Mange kroniske sykdommer kan langt på vei bedres – og kureres helt – ved å gjøre nødvendige grep innen kosthold og livsstil. Vårt moderne levesett med mye stress og bearbeidet mat er ikke optimalt for helsen. Både stress og kosthold kan være utløsende og vedlikeholdende faktorer for sykdom." },
      { title: "Balanse og glede i livet", text: "Vi tror på balanse i alle aspekter av livet: mellom hvile og aktivitet, stress og avslapning, og ulike mattyper. Med god balanse er det lettere å fylle livet med glede, humor og lek. Vi har ikke tro på rigide systemer uten rom for skjønn og intuisjon." },
      { title: "Ærlighet mot seg selv og andre", text: "Ærlighet er like vanskelig som det er viktig. Det handler om å godta seg selv som man er, og være åpen og transparent i møte med andre. Man må være ærlig for å finne ut hva som fungerer for seg selv – både når det gjelder kosthold, livsstil og holdninger." },
      { title: "Nysgjerrig og kunnskapssøkende", text: "Å være nysgjerrig og hele tiden lete etter ny kunnskap er livsviktig i et fagfelt i stadig endring. Ny forskning publiseres daglig, og for å tilby pasientene best mulig behandling må ny kunnskap tas i bruk." },
      { title: "Mangfoldets positive betydning", text: "Mangfold er positivt på alle områder i livet. Vi skal spise et mangfold av mat, ha et mangfold av tarmbakterier, være sammen med et mangfold av mennesker og gjøre et mangfold av aktiviteter som gir glede og overskudd." },
    ],
    staffTitle: "Våre ansatte",
    bio: [
      "Berit har jobbet som lege i over 30 år, hvorav 17 år som fastlege i Hitra kommune. I fastlegejobben så hun at det er mange pasienter helsevesenet ikke kan hjelpe godt nok – særlig folk med kroniske lidelser som smerter og utmattelse, men også kroniske tarmplager og betennelser.",
      "I 2014 begynte Berit på en master i tradisjonell kinesisk medisin (TKM) for å få bedre verktøy i behandlingen av slike pasienter. TKM ser hele mennesket og omgivelsene på en mer helhetlig måte enn det som er vanlig i vestlig medisin. Hun har i tillegg utdanning i funksjonell medisin og manuell terapi. Ved å bruke både vestlige og østlige metoder er tanken at man har større mulighet til både å behandle og forebygge sykdom.",
    ],
    cvTitle: "Utdanning og erfaring",
    cv: [
      "Medisinutdanning fra Eberhard-Karls-Universität Tübingen, Tyskland",
      "1995–1999: St. Olavs Hospital – skadepoliklinikken, røntgenavdelingen og avdeling for fysikalsk medisin",
      "1999–2002: Omnia Trondheim Medisinske Senter (allmennlege og medisinsk ansvarlig)",
      "2002–2019: Fastlege, Hitra legekontor. Spesialist i allmennmedisin siden 2004",
      "2011: Instruktør i mindfulness. Fordypning i mindfulness 2018/19",
      "2012–2014: Utdanning i manuell terapi, DGMM-ÄMM, Tyskland",
      "2014–2018: Master i tradisjonell kinesisk medisin, Technische Universität München",
      "2022: Idrettslege, NIMF",
      "2024: IFM Certified Practitioner (FMCP-M), Institute for Functional Medicine",
    ],
    partnersTitle: "Samarbeidspartnere",
  },
  en: {
    meta: { title: "About InMed", description: "InMed is a medical practice on Hitra, Norway, treating the causes of illness – with a focus on lifestyle, nutrition and holistic medicine." },
    title: "Who are we?",
    intro: "InMed is a medical practice whose main goal is to treat the causes of illness, not just the symptoms.",
    paragraphs: [
      "To treat the causes we use conventional Western medicine, functional medicine and traditional Chinese medicine. Necessary lifestyle changes are an important part of treatment.",
      "Worldwide, we are seeing a rise in complex, chronic diseases and conditions that reduce the quality of life of millions of people – and we see the same in Norway. These conditions take time and resources to treat, and conventional treatment often results only in symptom reduction.",
      "InMed focuses on non-pharmaceutical treatment, using diet and lifestyle change as the main method to treat the causes of illness. We also offer acupuncture and regular GP appointments for known conditions and simple issues. InMed is a supplement to the regular GP scheme.",
    ],
    valuesTitle: "Five core values",
    values: [
      { title: "Lifestyle and food as medicine", text: "Many chronic diseases can be greatly improved – even cured – through changes in diet and lifestyle. Our modern way of life, with lots of stress and processed food, is not optimal for our health. Both stress and diet can trigger and sustain illness." },
      { title: "Balance and joy in life", text: "We believe in balance in every part of life: between rest and activity, stress and relaxation, and different kinds of food. With good balance it is easier to fill life with joy, humour and play. We do not believe in rigid systems without room for judgement and intuition." },
      { title: "Honesty with yourself and others", text: "Honesty is as difficult as it is important. It is about accepting yourself as you are, and being open and transparent with others. You need to be honest to find out what works for you – in diet, lifestyle and attitudes." },
      { title: "Curious and knowledge-seeking", text: "Being curious and always looking for new knowledge is vital in a field that is constantly changing. New research is published daily, and to offer patients the best possible treatment, new knowledge must be put to use." },
      { title: "The value of diversity", text: "Diversity is positive in every area of life. We should eat a diversity of food, have a diversity of gut bacteria, spend time with a diversity of people and do a diversity of activities that bring joy and energy." },
    ],
    staffTitle: "Our staff",
    bio: [
      "Berit has worked as a physician for over 30 years, 17 of them as a GP in Hitra municipality. As a GP she saw that many patients do not get the help they need – especially people with chronic conditions such as pain and fatigue, as well as chronic digestive problems and inflammation.",
      "In 2014 Berit began a master's in traditional Chinese medicine (TCM) to gain better tools for treating these patients. TCM looks at the whole person and their surroundings more holistically than is usual in Western medicine. She is also trained in functional medicine and manual therapy. Combining Western and Eastern methods gives a better chance of both treating and preventing illness.",
    ],
    cvTitle: "Education and experience",
    cv: [
      "Medical degree, Eberhard Karls University of Tübingen, Germany",
      "1995–1999: St. Olav's Hospital – emergency outpatient clinic, radiology and physical medicine",
      "1999–2002: Omnia Trondheim Medical Centre (GP and medical lead)",
      "2002–2019: GP, Hitra medical centre. Specialist in general practice since 2004",
      "2011: Mindfulness instructor. Advanced mindfulness training 2018/19",
      "2012–2014: Training in manual therapy, DGMM-ÄMM, Germany",
      "2014–2018: Master's in traditional Chinese medicine, Technical University of Munich",
      "2022: Sports physician, NIMF",
      "2024: IFM Certified Practitioner (FMCP-M), Institute for Functional Medicine",
    ],
    partnersTitle: "Partners",
  },
  de: {
    meta: { title: "Über InMed", description: "InMed ist eine Arztpraxis auf Hitra, Norwegen, die die Ursachen von Krankheiten behandelt – mit Schwerpunkt auf Lebensstil, Ernährung und ganzheitlicher Medizin." },
    title: "Wer sind wir?",
    intro: "InMed ist eine Arztpraxis, deren wichtigstes Ziel es ist, die Ursachen von Krankheiten zu behandeln – nicht nur die Symptome.",
    paragraphs: [
      "Um die Ursachen zu behandeln, nutzen wir konventionelle westliche Medizin, funktionelle Medizin und traditionelle chinesische Medizin. Ein wichtiger Teil der Behandlung sind notwendige Veränderungen des Lebensstils.",
      "Weltweit beobachten wir heute eine Zunahme komplexer, chronischer Krankheiten und Beschwerden, die die Lebensqualität von Millionen Menschen beeinträchtigen. Diese Entwicklung sehen wir auch in Norwegen. Solche Erkrankungen sind ressourcen- und zeitaufwendig in der Behandlung, und oft führt die konventionelle Behandlung nur zu einer Linderung der Symptome.",
      "InMed setzt den Schwerpunkt auf nicht-medikamentöse Behandlung und nutzt Ernährungs- und Lebensstiländerungen als wichtigste Methode, um die Ursachen von Krankheiten zu behandeln. Wir bieten außerdem Akupunktur sowie reguläre Arzttermine für bekannte Erkrankungen und einfache Anliegen an. InMed ist eine Ergänzung zum norwegischen Hausarztsystem.",
    ],
    valuesTitle: "Fünf Grundwerte",
    values: [
      { title: "Lebensstil und Ernährung als Medizin", text: "Viele chronische Krankheiten lassen sich durch notwendige Veränderungen bei Ernährung und Lebensstil deutlich verbessern – oder sogar ganz heilen. Unsere moderne Lebensweise mit viel Stress und verarbeiteten Lebensmitteln ist nicht optimal für die Gesundheit. Sowohl Stress als auch Ernährung können Krankheiten auslösen und aufrechterhalten." },
      { title: "Balance und Freude im Leben", text: "Wir glauben an Balance in allen Lebensbereichen: zwischen Ruhe und Aktivität, Stress und Entspannung sowie verschiedenen Arten von Lebensmitteln. Mit einer guten Balance fällt es leichter, das Leben mit Freude, Humor und Spiel zu füllen. Wir glauben nicht an starre Systeme ohne Raum für Urteilsvermögen und Intuition." },
      { title: "Ehrlichkeit sich selbst und anderen gegenüber", text: "Ehrlichkeit ist ebenso schwierig wie wichtig. Es geht darum, sich selbst so anzunehmen, wie man ist, und anderen offen und transparent zu begegnen. Man muss ehrlich sein, um herauszufinden, was für einen selbst funktioniert – bei Ernährung, Lebensstil und Einstellungen." },
      { title: "Neugierig und wissensdurstig", text: "Neugierig zu sein und ständig nach neuem Wissen zu suchen, ist in einem Fachgebiet, das sich stetig verändert, unerlässlich. Täglich wird neue Forschung veröffentlicht, und um Patientinnen und Patienten die bestmögliche Behandlung zu bieten, muss neues Wissen angewendet werden." },
      { title: "Der Wert der Vielfalt", text: "Vielfalt ist in allen Lebensbereichen positiv. Wir sollten eine Vielfalt an Lebensmitteln essen, eine Vielfalt an Darmbakterien haben, Zeit mit einer Vielfalt an Menschen verbringen und eine Vielfalt an Aktivitäten ausüben, die Freude und Energie schenken." },
    ],
    staffTitle: "Unser Team",
    bio: [
      "Berit arbeitet seit über 30 Jahren als Ärztin, davon 17 Jahre als Hausärztin in der Gemeinde Hitra. Als Hausärztin sah sie, dass das Gesundheitssystem vielen Patientinnen und Patienten nicht ausreichend helfen kann – besonders Menschen mit chronischen Leiden wie Schmerzen und Erschöpfung, aber auch mit chronischen Darmbeschwerden und Entzündungen.",
      "2014 begann Berit einen Master in traditioneller chinesischer Medizin (TCM), um bessere Werkzeuge für die Behandlung dieser Patientinnen und Patienten zu erhalten. Die TCM betrachtet den ganzen Menschen und sein Umfeld ganzheitlicher, als es in der westlichen Medizin üblich ist. Zudem hat sie eine Ausbildung in funktioneller Medizin und manueller Therapie. Durch die Verbindung westlicher und östlicher Methoden gibt es mehr Möglichkeiten, Krankheiten sowohl zu behandeln als auch vorzubeugen.",
    ],
    cvTitle: "Ausbildung und Berufserfahrung",
    cv: [
      "Medizinstudium an der Eberhard Karls Universität Tübingen",
      "1995–1999: St. Olavs Hospital (Trondheim) – Unfallambulanz, Radiologie und physikalische Medizin",
      "1999–2002: Omnia Trondheim Medisinske Senter (Allgemeinärztin und medizinische Leitung)",
      "2002–2019: Hausärztin, Hitra legekontor. Fachärztin für Allgemeinmedizin seit 2004",
      "2011: Achtsamkeitstrainerin. Vertiefung in Achtsamkeit 2018/19",
      "2012–2014: Ausbildung in manueller Medizin, DGMM-ÄMM",
      "2014–2018: Master in traditioneller chinesischer Medizin, Technische Universität München",
      "2022: Sportärztin, NIMF",
      "2024: IFM Certified Practitioner (FMCP-M), Institute for Functional Medicine",
    ],
    partnersTitle: "Partner",
  },
};
