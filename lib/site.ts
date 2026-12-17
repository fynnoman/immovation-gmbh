export const SITE = {
  name: "Immovation GmbH",
  legal: "Immovation GmbH in Gründung",
  legalShort: "Immovation GmbH i. G.",
  short: "Immovation",
  email: "info@immovation.app",
  phone: "+49 151 68488999",
  phoneHref: "tel:+4915168488999",
  city: "Saarlouis",
  region: "Saarland",
};

export const hy = (t: string) =>
  t.replace("Hausmeisterservice", "Hausmeister\u00adservice").replace("Hausverwaltung", "Haus\u00adverwaltung");

export const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const PHOTOS = {
  towers: "1486406146926-c627a92ad1ab",
  house: "1600585154340-be6161a56a0c",
  houseDay: "1600566753190-17f0baa2a6c3",
  apartments: "1574362848149-11496d93a7c7",
  apartmentsBlue: "1545324418-cc1a3fa10c00",
  keys: "1560518883-ce09059eeffa",
  electrician: "1621905251189-08b45d6a269e",
  repair: "1558618666-fcd25c85cd64",
  window: "1581578731548-c64695cc6952",
  spray: "1628177142898-93e36e4e3a50",
  vacuum: "1527515637462-cff94eecc1ac",
  bath: "1584622650111-993a426fbf0a",
  corridor: "1497366216548-37526070297c",
  living: "1600607687939-ce8a6c25118c",
  meeting: "1517245386807-bb43f82c33c4",
  plans: "1503387762-592deb58ef4e",
};

export type Service = {
  slug: "hausmeisterservice" | "reinigung" | "hausverwaltung";
  title: string;
  kicker: string;
  claim: string;
  intro: string;
  photo: string;
  items: { title: string; text: string }[];
  points: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "hausmeisterservice",
    title: "Hausmeisterservice",
    kicker: "Technik & Objekt",
    claim: "Das Objekt läuft. Jeden Tag.",
    intro:
      "Kontrollgänge, Kleinreparaturen, Haustechnik und Außenanlagen. Wir sind vor Ort, bevor aus einer Kleinigkeit ein Schaden wird.",
    photo: PHOTOS.electrician,
    items: [
      { title: "Kontrollgänge", text: "Regelmäßige Begehungen mit dokumentiertem Zustand von Technik, Fluren und Außenflächen." },
      { title: "Kleinreparaturen", text: "Leuchtmittel, Türschließer, Armaturen und alles, was im Alltag nicht warten sollte." },
      { title: "Haustechnik", text: "Sichtkontrolle von Heizung, Lüftung und Anlagen. Koordination der Fachfirmen bei Wartung und Störung." },
      { title: "Winterdienst", text: "Räumen und Streuen nach Plan, damit Gehwege und Zugänge sicher bleiben." },
      { title: "Grünpflege", text: "Rasen, Hecken, Beete und Laub. Gepflegte Außenanlagen, die zum Objekt passen." },
      { title: "Müll & Container", text: "Bereitstellung, Sauberkeit der Standplätze und Sperrmüllkoordination." },
    ],
    points: ["Feste Ansprechpartner pro Objekt", "Dokumentation jedes Einsatzes", "Koordination aller Fachgewerke"],
  },
  {
    slug: "reinigung",
    title: "Reinigung",
    kicker: "Jede Fläche, jeder Anspruch",
    claim: "Sauber ist unser Standard.",
    intro:
      "Von der wöchentlichen Treppenhausreinigung bis zur Bauendreinigung. Geschulte Teams, feste Pläne und Qualität, die man sieht.",
    photo: PHOTOS.window,
    items: [
      { title: "Unterhaltsreinigung", text: "Planbare Reinigung in festen Intervallen für Wohnanlagen und Gewerbe." },
      { title: "Treppenhausreinigung", text: "Treppen, Geländer, Eingänge und Aufzüge. Der erste Eindruck jedes Hauses." },
      { title: "Büro- & Praxisreinigung", text: "Diskret außerhalb Ihrer Geschäftszeiten, mit hygienischen Standards für sensible Bereiche." },
      { title: "Glas- & Fensterreinigung", text: "Fenster, Rahmen, Glasfassaden und Wintergärten streifenfrei." },
      { title: "Grundreinigung", text: "Tiefenreinigung von Böden und Sanitärbereichen, wenn die Unterhaltsreinigung nicht mehr reicht." },
      { title: "Bauend- & Sonderreinigung", text: "Übergabefertig nach Umbau, Sanierung oder Auszug." },
    ],
    points: ["Feste Teams statt wechselnder Gesichter", "Reinigungspläne mit Nachweis", "Kurzfristige Sondereinsätze"],
  },
  {
    slug: "hausverwaltung",
    title: "Hausverwaltung",
    kicker: "Kaufmännisch & rechtlich",
    claim: "Verwalten heißt entlasten.",
    intro:
      "WEG-, Miet- und Sondereigentumsverwaltung mit digitalen Abläufen. Transparente Abrechnungen, schnelle Antworten, klare Zuständigkeiten.",
    photo: PHOTOS.keys,
    items: [
      { title: "WEG-Verwaltung", text: "Eigentümerversammlungen, Beschlussumsetzung, Wirtschaftsplan und Jahresabrechnung." },
      { title: "Mietverwaltung", text: "Mieterkommunikation, Mieteingang, Nebenkostenabrechnung und Vermietung." },
      { title: "Sondereigentum", text: "Betreuung einzelner Wohnungen für Kapitalanleger, komplett aus einer Hand." },
      { title: "Gewerbeverwaltung", text: "Gewerbeflächen und gemischt genutzte Objekte mit allen Besonderheiten." },
      { title: "Buchhaltung", text: "Saubere Objektbuchhaltung, Rücklagen und Zahlungsverkehr im Blick." },
      { title: "Instandhaltung", text: "Planung und Steuerung von Maßnahmen, direkt verzahnt mit unserem Hausmeisterservice." },
    ],
    points: ["Digitale Abläufe und Belege", "Verzahnt mit Technik und Reinigung", "Persönlich erreichbar"],
  },
];

export const FAQ = [
  {
    q: "Kann ich einzelne Leistungen buchen?",
    a: "Ja. Sie können Reinigung, Hausmeisterservice oder Hausverwaltung einzeln beauftragen. Den größten Vorteil haben Sie, wenn alles zusammenläuft, denn dann gibt es nur noch einen Ansprechpartner.",
  },
  {
    q: "Für welche Objekte arbeiten Sie?",
    a: "Für Wohnanlagen, Eigentümergemeinschaften, Mehrfamilienhäuser, Büros, Praxen und Gewerbeimmobilien im gesamten Saarland.",
  },
  {
    q: "Wie schnell kann es losgehen?",
    a: "Nach einer gemeinsamen Objektbegehung erstellen wir Ihr Angebot. Sobald es freigegeben ist, planen wir den Start mit Ihnen gemeinsam, ohne Lücke in der Betreuung.",
  },
  {
    q: "Wie läuft ein Wechsel von meinem bisherigen Dienstleister?",
    a: "Wir übernehmen die Übergabe: Unterlagen, Schlüssel, Verträge und offene Vorgänge. Sie müssen sich um nichts kümmern.",
  },
  {
    q: "Wie werden Einsätze dokumentiert?",
    a: "Jeder Einsatz wird digital festgehalten. Sie sehen, was wann erledigt wurde, und haben bei Rückfragen sofort den Nachweis.",
  },
];
