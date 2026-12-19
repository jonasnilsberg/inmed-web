import type { Lang } from "./ui";

// TODO(#2): fill in controller, org.nr, journal system, hosting provider. English is a draft — proofread.
// Retention numbers must match pocketbase/pb_hooks/lib/booking.js cleanup() + RETENTION_* env.

type Section = { title: string; body: string[] }; // body: paragraphs, inline HTML allowed (links/lists)

export const privacy: Record<Lang, { title: string; intro: string; updated: string; sections: Section[] }> = {
  no: {
    title: "Personvernerklæring",
    intro: "Her forklarer vi hvordan InMed behandler personopplysninger når du bruker inmed.no – særlig når du bestiller time.",
    updated: "Sist oppdatert: desember 2026",
    sections: [
      {
        title: "Behandlingsansvarlig",
        body: [
          "<mark>TODO: InMed AS / Berit Nilsberg (enkeltpersonforetak), org.nr. XXX XXX XXX</mark>",
          "Nedre Vikan 2C, 7240 Hitra · <a href=\"tel:+4790190189\">901 90 189</a> · <a href=\"mailto:post@inmed.no\">post@inmed.no</a>",
        ],
      },
      {
        title: "Hvilke opplysninger vi behandler",
        body: [
          "<strong>Timebestilling:</strong> fornavn, etternavn, mobilnummer, dato og klokkeslett for timen og type time (utredning eller oppfølging). Legen kan legge inn en kort kommentar til timen.",
          "<strong>SMS:</strong> når bekreftelse, påminnelse eller avbestilling er sendt.",
          "<strong>Tekniske logger:</strong> IP-adresse, tidspunkt og hvilken side som ble besøkt. Dette brukes til drift, sikkerhet og for å stoppe misbruk av bestillingsskjemaet.",
          "Vi ber ikke om opplysninger om helsetilstanden din når du bestiller time på nett.",
        ],
      },
      {
        title: "Formål og behandlingsgrunnlag",
        body: [
          "Vi bruker opplysningene for å administrere timeavtalen din og sende deg SMS med bekreftelse, påminnelse dagen før og eventuell avbestilling.",
          "Grunnlaget er at behandlingen er nødvendig for å inngå og oppfylle avtalen om helsehjelp (personvernforordningen art. 6 nr. 1 b). Fordi en time hos lege kan si noe om helsen din, behandles opplysningene også med grunnlag i art. 9 nr. 2 h (helsehjelp), og under taushetsplikt.",
          "Tekniske logger behandles med grunnlag i vår berettigede interesse i å holde nettsiden sikker og tilgjengelig (art. 6 nr. 1 f).",
        ],
      },
      {
        title: "Pasientjournal",
        body: [
          "Bestillingssystemet på nettsiden er bare en timebok og inneholder ikke pasientjournalen din. Journalen føres i et eget journalsystem etter pasientjournalloven og helsepersonelloven. <mark>TODO: bekreft journalsystem</mark>",
        ],
      },
      {
        title: "Hvor lenge vi lagrer opplysningene",
        body: [
          "<ul><li>Timeavtaler slettes automatisk 12 måneder etter timen.</li><li>Navn og mobilnummer slettes automatisk når du ikke har hatt noen time hos oss på 24 måneder.</li><li>Tekniske logger slettes etter 7 dager.</li></ul>",
          "Du kan be om at opplysningene slettes tidligere.",
        ],
      },
      {
        title: "Hvem opplysningene deles med",
        body: [
          "Vi selger ikke opplysninger og deler dem ikke for markedsføring. Disse leverandørene behandler opplysninger på våre vegne, med databehandleravtale:",
          "<ul><li><strong>GatewayAPI</strong> (Danmark, EU) – sender SMS. Mottar mobilnummer og meldingstekst.</li><li><mark>TODO: driftsleverandør (server), land</mark> – drift av nettsiden og bestillingssystemet.</li></ul>",
          "Opplysningene lagres innenfor EU/EØS. <mark>TODO: bekreft serverens land</mark>",
        ],
      },
      {
        title: "Informasjonskapsler og sporing",
        body: [
          "Nettsiden bruker ikke informasjonskapsler (cookies) til sporing eller analyse, og vi bruker ikke annonseverktøy.",
          "Kartet på kontaktsiden lastes fra OpenStreetMap, som da ser IP-adressen din. Se <a href=\"https://osmfoundation.org/wiki/Privacy_Policy\" rel=\"noopener\" target=\"_blank\">OpenStreetMaps personvernerklæring</a>.",
        ],
      },
      {
        title: "Sikkerhet",
        body: [
          "All trafikk til nettsiden er kryptert (HTTPS). Bare ansatte hos InMed har tilgang til timeboken, med personlig innlogging.",
        ],
      },
      {
        title: "Dine rettigheter",
        body: [
          "Du har rett til innsyn i opplysningene vi har om deg, og til å få dem rettet eller slettet. Du kan også be om begrenset behandling, protestere mot behandlingen og be om å få opplysningene utlevert (dataportabilitet).",
          "Kontakt oss på <a href=\"mailto:post@inmed.no\">post@inmed.no</a> eller <a href=\"tel:+4790190189\">901 90 189</a>. Vi svarer innen 30 dager.",
          "Mener du at vi behandler opplysninger i strid med regelverket, kan du klage til <a href=\"https://www.datatilsynet.no\" rel=\"noopener\" target=\"_blank\">Datatilsynet</a>.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    intro: "This explains how InMed processes personal data when you use inmed.no – especially when you book an appointment.",
    updated: "Last updated: December 2026",
    sections: [
      {
        title: "Data controller",
        body: [
          "<mark>TODO: InMed AS / Berit Nilsberg (sole proprietorship), org. no. XXX XXX XXX</mark>",
          "Nedre Vikan 2C, 7240 Hitra, Norway · <a href=\"tel:+4790190189\">+47 901 90 189</a> · <a href=\"mailto:post@inmed.no\">post@inmed.no</a>",
        ],
      },
      {
        title: "What we process",
        body: [
          "<strong>Appointment booking:</strong> first name, last name, mobile number, date and time of the appointment and the appointment type (assessment or follow-up). The doctor may add a short note to the appointment.",
          "<strong>SMS:</strong> when a confirmation, reminder or cancellation was sent.",
          "<strong>Technical logs:</strong> IP address, time and the page visited. These are used for operations, security and to stop misuse of the booking form.",
          "We do not ask for information about your health when you book online.",
        ],
      },
      {
        title: "Purpose and legal basis",
        body: [
          "We use the data to manage your appointment and to send you SMS confirmations, a reminder the day before and any cancellation.",
          "The legal basis is that processing is necessary to enter into and perform the agreement on healthcare (GDPR Art. 6(1)(b)). As an appointment with a doctor may reveal something about your health, the data is also processed under Art. 9(2)(h) (provision of healthcare) and subject to professional secrecy.",
          "Technical logs are processed on the basis of our legitimate interest in keeping the website secure and available (Art. 6(1)(f)).",
        ],
      },
      {
        title: "Medical records",
        body: [
          "The booking system on the website is only an appointment book and does not contain your medical records. Medical records are kept in a separate system under the Norwegian Patient Records Act and Health Personnel Act. <mark>TODO: confirm records system</mark>",
        ],
      },
      {
        title: "How long we keep data",
        body: [
          "<ul><li>Appointments are deleted automatically 12 months after the appointment date.</li><li>Name and mobile number are deleted automatically when you have had no appointment with us for 24 months.</li><li>Technical logs are deleted after 7 days.</li></ul>",
          "You can ask us to delete your data sooner.",
        ],
      },
      {
        title: "Who we share data with",
        body: [
          "We do not sell data or share it for marketing. These providers process data on our behalf under a data processing agreement:",
          "<ul><li><strong>GatewayAPI</strong> (Denmark, EU) – sends SMS. Receives mobile number and message text.</li><li><mark>TODO: hosting provider, country</mark> – runs the website and booking system.</li></ul>",
          "Data is stored within the EU/EEA. <mark>TODO: confirm server country</mark>",
        ],
      },
      {
        title: "Cookies and tracking",
        body: [
          "The website does not use cookies for tracking or analytics, and we use no advertising tools.",
          "The map on the contact page is loaded from OpenStreetMap, which sees your IP address. See <a href=\"https://osmfoundation.org/wiki/Privacy_Policy\" rel=\"noopener\" target=\"_blank\">OpenStreetMap's privacy policy</a>.",
        ],
      },
      {
        title: "Security",
        body: [
          "All traffic to the website is encrypted (HTTPS). Only InMed staff can access the appointment book, using personal logins.",
        ],
      },
      {
        title: "Your rights",
        body: [
          "You have the right to access the data we hold about you, and to have it corrected or deleted. You can also ask us to restrict processing, object to processing and request your data in a portable format.",
          "Contact us at <a href=\"mailto:post@inmed.no\">post@inmed.no</a> or <a href=\"tel:+4790190189\">+47 901 90 189</a>. We reply within 30 days.",
          "If you believe we process data unlawfully, you can complain to the Norwegian Data Protection Authority, <a href=\"https://www.datatilsynet.no/en/\" rel=\"noopener\" target=\"_blank\">Datatilsynet</a>.",
        ],
      },
    ],
  },
  de: {
    title: "Datenschutzerklärung",
    intro: "Hier erklären wir, wie InMed personenbezogene Daten verarbeitet, wenn Sie inmed.no nutzen – insbesondere bei der Terminbuchung.",
    updated: "Zuletzt aktualisiert: Dezember 2026",
    sections: [
      {
        title: "Verantwortlicher",
        body: [
          "<mark>TODO: InMed AS / Berit Nilsberg (Einzelunternehmen), Org.-Nr. XXX XXX XXX</mark>",
          "Nedre Vikan 2C, 7240 Hitra, Norwegen · <a href=\"tel:+4790190189\">+47 901 90 189</a> · <a href=\"mailto:post@inmed.no\">post@inmed.no</a>",
        ],
      },
      {
        title: "Welche Daten wir verarbeiten",
        body: [
          "<strong>Terminbuchung:</strong> Vorname, Nachname, Handynummer, Datum und Uhrzeit des Termins sowie die Terminart (Erstuntersuchung oder Folgetermin). Die Ärztin kann eine kurze Notiz zum Termin hinzufügen.",
          "<strong>SMS:</strong> wann eine Bestätigung, Erinnerung oder Absage gesendet wurde.",
          "<strong>Technische Protokolle:</strong> IP-Adresse, Zeitpunkt und aufgerufene Seite. Diese dienen dem Betrieb, der Sicherheit und der Verhinderung von Missbrauch des Buchungsformulars.",
          "Bei der Online-Buchung fragen wir nicht nach Angaben zu Ihrem Gesundheitszustand.",
        ],
      },
      {
        title: "Zweck und Rechtsgrundlage",
        body: [
          "Wir verwenden die Daten, um Ihren Termin zu verwalten und Ihnen per SMS eine Bestätigung, eine Erinnerung am Vortag und gegebenenfalls eine Absage zu senden.",
          "Rechtsgrundlage ist, dass die Verarbeitung für den Abschluss und die Erfüllung des Behandlungsvertrags erforderlich ist (Art. 6 Abs. 1 lit. b DSGVO). Da ein Arzttermin Rückschlüsse auf Ihre Gesundheit zulassen kann, werden die Daten zudem auf Grundlage von Art. 9 Abs. 2 lit. h DSGVO (Gesundheitsversorgung) und unter ärztlicher Schweigepflicht verarbeitet.",
          "Technische Protokolle werden auf Grundlage unseres berechtigten Interesses verarbeitet, die Website sicher und verfügbar zu halten (Art. 6 Abs. 1 lit. f DSGVO).",
        ],
      },
      {
        title: "Patientenakte",
        body: [
          "Das Buchungssystem auf der Website ist nur ein Terminkalender und enthält nicht Ihre Patientenakte. Die Patientenakte wird in einem separaten System nach dem norwegischen Patientenaktengesetz (pasientjournalloven) und Gesundheitspersonalgesetz (helsepersonelloven) geführt. <mark>TODO: Aktensystem bestätigen</mark>",
        ],
      },
      {
        title: "Wie lange wir Daten speichern",
        body: [
          "<ul><li>Termine werden 12 Monate nach dem Termindatum automatisch gelöscht.</li><li>Name und Handynummer werden automatisch gelöscht, wenn Sie 24 Monate lang keinen Termin bei uns hatten.</li><li>Technische Protokolle werden nach 7 Tagen gelöscht.</li></ul>",
          "Sie können eine frühere Löschung Ihrer Daten verlangen.",
        ],
      },
      {
        title: "An wen Daten weitergegeben werden",
        body: [
          "Wir verkaufen keine Daten und geben sie nicht zu Werbezwecken weiter. Folgende Dienstleister verarbeiten Daten in unserem Auftrag auf Grundlage eines Auftragsverarbeitungsvertrags:",
          "<ul><li><strong>GatewayAPI</strong> (Dänemark, EU) – versendet SMS. Erhält Handynummer und Nachrichtentext.</li><li><mark>TODO: Hosting-Anbieter, Land</mark> – Betrieb der Website und des Buchungssystems.</li></ul>",
          "Die Daten werden innerhalb der EU/des EWR gespeichert. <mark>TODO: Serverstandort bestätigen</mark>",
        ],
      },
      {
        title: "Cookies und Tracking",
        body: [
          "Die Website verwendet keine Cookies für Tracking oder Analyse, und wir nutzen keine Werbewerkzeuge.",
          "Die Karte auf der Kontaktseite wird von OpenStreetMap geladen, das dabei Ihre IP-Adresse sieht. Siehe <a href=\"https://osmfoundation.org/wiki/Privacy_Policy\" rel=\"noopener\" target=\"_blank\">Datenschutzerklärung von OpenStreetMap</a>.",
        ],
      },
      {
        title: "Sicherheit",
        body: [
          "Der gesamte Datenverkehr zur Website ist verschlüsselt (HTTPS). Nur Mitarbeitende von InMed haben mit persönlichem Login Zugriff auf den Terminkalender.",
        ],
      },
      {
        title: "Ihre Rechte",
        body: [
          "Sie haben das Recht auf Auskunft über die Daten, die wir über Sie gespeichert haben, sowie auf Berichtigung oder Löschung. Sie können außerdem die Einschränkung der Verarbeitung verlangen, der Verarbeitung widersprechen und Ihre Daten in einem übertragbaren Format anfordern.",
          "Kontaktieren Sie uns unter <a href=\"mailto:post@inmed.no\">post@inmed.no</a> oder <a href=\"tel:+4790190189\">+47 901 90 189</a>. Wir antworten innerhalb von 30 Tagen.",
          "Wenn Sie der Meinung sind, dass wir Daten rechtswidrig verarbeiten, können Sie sich bei der norwegischen Datenschutzbehörde <a href=\"https://www.datatilsynet.no/en/\" rel=\"noopener\" target=\"_blank\">Datatilsynet</a> beschweren.",
        ],
      },
    ],
  },
};
