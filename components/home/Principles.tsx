import Reveal from "@/components/ui/Reveal";
import { Shield, Chat, Doc, Building } from "@/components/ui/Icons";
import { img, PHOTOS } from "@/lib/site";

const items = [
  { i: Shield, t: "Verlässlichkeit", s: "Was wir zusagen, wird erledigt. Termingerecht und nachvollziehbar." },
  { i: Chat, t: "Erreichbarkeit", s: "Ein fester Ansprechpartner, der Ihr Objekt kennt und schnell reagiert." },
  { i: Doc, t: "Nachweisbarkeit", s: "Jeder Einsatz wird digital dokumentiert. Sie haben jederzeit Einblick." },
  { i: Building, t: "Werterhalt", s: "Wir denken langfristig, damit Ihre Immobilie ihren Wert behält." },
];

export default function Principles() {
  return (
    <section className="py-20 md:py-36">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="label">Grundsätze</span>
            <h2 className="display h-lg mt-6">Wofür wir einstehen.</h2>
            <div className="relative mt-10 hidden h-[360px] overflow-hidden lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async" src={img(PHOTOS.plans, 1200)} alt="" className="photo warm" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(130deg, rgba(74,46,26,0.5), transparent 60%)" }} />
            </div>
          </Reveal>
          <div className="grid border-l border-t border-[var(--line)] sm:grid-cols-2 lg:col-span-7">
            {items.map((it, k) => (
              <Reveal key={it.t} delay={k * 0.06} className="group relative overflow-hidden border-b border-r border-[var(--line)] p-6 md:p-10">
                <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100" style={{ background: "var(--fade)" }} />
                <it.i size={28} className="text-[var(--b-600)]" />
                <div className="display mt-6 text-[26px] md:mt-14 md:text-[30px]">{it.t}</div>
                <p className="muted mt-3 text-[15.5px] leading-relaxed">{it.s}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
