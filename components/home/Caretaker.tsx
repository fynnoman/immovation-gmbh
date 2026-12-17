import { Wrench, Leaf, Snow, Shield, Bolt, Building } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";
import { img, PHOTOS } from "@/lib/site";
import Link from "next/link";

const items = [
  { i: Shield, t: "Kontrollgänge", s: "Regelmäßig, dokumentiert, mit Fotonachweis." },
  { i: Wrench, t: "Kleinreparaturen", s: "Sofort erledigt statt lange gesammelt." },
  { i: Bolt, t: "Haustechnik", s: "Heizung, Licht, Lüftung im Blick behalten." },
  { i: Snow, t: "Winterdienst", s: "Räumen und Streuen nach festem Plan." },
  { i: Leaf, t: "Grünpflege", s: "Rasen, Hecken und Außenanlagen in Form." },
  { i: Building, t: "Fachfirmen", s: "Wir koordinieren alle Gewerke für Sie." },
];

export default function Caretaker() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[40px] border border-[var(--line-d)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img(PHOTOS.house, 2000)} alt="" className="photo" style={{ filter: "brightness(0.4) saturate(0.8)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(12,9,7,0.4), rgba(12,9,7,0.92) 70%), linear-gradient(120deg, rgba(141,91,52,0.5), transparent 60%)" }} />

          <div className="relative z-10 p-8 md:p-16">
            <Reveal className="max-w-[720px]">
              <span className="eyebrow"><i />Hausmeisterservice</span>
              <h2 className="display h-lg mt-6">Wir kümmern uns.<br /><span className="text-fade">Bevor es teuer wird.</span></h2>
              <p className="lead muted mt-6 max-w-[540px]">
                Ein guter Hausmeister merkt, was andere übersehen. Unsere Teams sind regelmäßig vor Ort und kennen Ihr Objekt.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((it, i) => (
                <Reveal key={it.t} delay={i * 0.05}>
                  <div className="glass group h-full rounded-[26px] p-6 transition-transform duration-500 hover:-translate-y-1">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl text-white" style={{ background: "var(--fade)" }}>
                      <it.i size={22} />
                    </div>
                    <div className="display mt-6 text-[24px]">{it.t}</div>
                    <div className="muted mt-2 text-[15px]">{it.s}</div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2} className="mt-10">
              <Link href="/leistungen/hausmeisterservice" className="btn btn-light">Zum Hausmeisterservice</Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
