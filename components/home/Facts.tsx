import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

const rows: [string, string][] = [
  ["Unternehmen", SITE.legal],
  ["Sitz", `${SITE.city}, ${SITE.region}`],
  ["Einsatzgebiet", `Gesamtes ${SITE.region}`],
  ["Leistungen", "Hausmeisterservice, Reinigung in jeder Form, Hausverwaltung"],
  ["Für wen", "Eigentümergemeinschaften, Vermieter, Kapitalanleger, Büros, Praxen, Gewerbe"],
  ["Ansprechpartner", "Ein fester Ansprechpartner für alle Leistungen"],
  ["Objektbegehung", "Kostenlos und unverbindlich"],
  ["Kontakt", `${SITE.phone} · ${SITE.email}`],
];

export default function Facts() {
  return (
    <section className="bg-white py-20 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <span className="label">Auf einen Blick</span>
          <h2 className="display h-md mt-6">Immovation in Kürze.</h2>
          <p className="muted mt-6 text-[16.5px] leading-relaxed">
            Die {SITE.legal} bündelt Facility Services für Immobilien im {SITE.region}: technisch, infrastrukturell und kaufmännisch aus einer Hand.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <dl className="border-t border-[var(--ink)]">
            {rows.map(([k, v]) => (
              <div key={k} className="group grid gap-1 border-b border-[var(--line)] py-5 transition-colors duration-300 hover:bg-[var(--paper)] sm:grid-cols-[220px_1fr] sm:px-3">
                <dt className="text-[14px] font-semibold text-[var(--b-600)]">{k}</dt>
                <dd className="m-0 text-[16px]">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
