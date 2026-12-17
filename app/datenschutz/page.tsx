import LegalPage from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

export const metadata = { title: "Datenschutz", robots: { index: false, follow: true }, alternates: { canonical: "/datenschutz" } };

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutz">
      <h2>Verantwortlicher</h2>
      <p>{SITE.legal}, {SITE.city}. Telefon: {SITE.phone}, E-Mail: {SITE.email}</p>
      <h2>Kontaktaufnahme</h2>
      <p>Wenn Sie uns per E-Mail oder über das Kontaktformular kontaktieren, öffnet sich Ihr E-Mail-Programm. Die Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet.</p>
      <h2>Hosting</h2>
      <p><span className="ph">[Hosting-Anbieter und Auftragsverarbeitung]</span></p>
      <h2>Bilder</h2>
      <p>Bilder werden von Unsplash (images.unsplash.com) geladen. Dabei wird Ihre IP-Adresse an den Anbieter übermittelt. <span className="ph">[Vor Livegang durch eigene Fotos ersetzen oder lokal hosten]</span></p>
      <h2>Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer Aufsichtsbehörde.</p>
    </LegalPage>
  );
}
