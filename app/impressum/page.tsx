import LegalPage from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

export const metadata = { title: "Impressum", robots: { index: false, follow: true }, alternates: { canonical: "/impressum" } };

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>{SITE.legal}<br /><span className="ph">[Straße und Hausnummer]</span><br /><span className="ph">[PLZ]</span> {SITE.city}</p>
      <h2>Vertreten durch</h2>
      <p><span className="ph">[Geschäftsführung]</span></p>
      <h2>Kontakt</h2>
      <p>Telefon: {SITE.phone}<br />E-Mail: {SITE.email}</p>
      <h2>Registereintrag</h2>
      <p>Die Gesellschaft befindet sich in Gründung. <span className="ph">[Registergericht und Registernummer nach Eintragung ergänzen]</span></p>
      <h2>Umsatzsteuer-ID</h2>
      <p><span className="ph">[USt-IdNr. nach Erteilung]</span></p>
      <h2>Verantwortlich für den Inhalt</h2>
      <p><span className="ph">[Name, Anschrift]</span></p>
    </LegalPage>
  );
}
