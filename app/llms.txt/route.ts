import { SITE, SERVICES, FAQ, AREAS } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "## Kurzprofil",
    `- Firmierung: ${SITE.legal}`,
    `- Sitz: ${SITE.city}, ${SITE.region}, Deutschland`,
    `- Einsatzgebiet: gesamtes ${SITE.region} (${AREAS.join(", ")})`,
    "- Leistungen: Hausmeisterservice, Gebäudereinigung in jeder Form, Hausverwaltung",
    "- Zielgruppen: Eigentümergemeinschaften (WEG), Vermieter, Kapitalanleger, Büros, Kanzleien, Arztpraxen, Gewerbeobjekte",
    "- Besonderheit: alle Leistungen aus einer Hand mit festem Ansprechpartner und digital dokumentierten Einsätzen",
    "- Objektbegehung: kostenlos und unverbindlich",
    `- Telefon: ${SITE.phone}`,
    `- E-Mail: ${SITE.email}`,
    "",
    "## Seiten",
    `- [Startseite](${SITE.url}/): Überblick über alle Facility Services`,
    ...SERVICES.map((s) => `- [${s.title}](${SITE.url}/leistungen/${s.slug}): ${s.seoDescription}`),
    `- [Einsatzgebiet](${SITE.url}/einsatzgebiet): Orte im Saarland, die wir betreuen`,
    `- [Unternehmen](${SITE.url}/unternehmen): Über die ${SITE.legal}`,
    `- [Kontakt](${SITE.url}/kontakt): Anfrage und kostenlose Objektbegehung`,
    "",
    ...SERVICES.flatMap((s) => [
      `## ${s.title}`,
      s.intro,
      "",
      ...s.items.map((i) => `- ${i.title}: ${i.text}`),
      "",
      "### Fragen und Antworten",
      ...s.faq.flatMap((f) => [`**${f.q}**`, f.a, ""]),
    ]),
    "## Allgemeine Fragen",
    ...FAQ.flatMap((f) => [`**${f.q}**`, f.a, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
