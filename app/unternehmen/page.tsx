import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import { img, PHOTOS, SITE } from "@/lib/site";
import Compare from "@/components/home/Compare";
import CtaContact from "@/components/home/CtaContact";

export const metadata: Metadata = { title: "Unternehmen", description: "Immovation GmbH: Facility Services aus einer Hand im Saarland." };

const values = [
  { t: "Verlässlich", s: "Was wir zusagen, passiert. Termingerecht und dokumentiert." },
  { t: "Erreichbar", s: "Feste Ansprechpartner, die Ihr Objekt kennen und schnell reagieren." },
  { t: "Digital", s: "Klare Abläufe, digitale Nachweise und Transparenz in jedem Schritt." },
  { t: "Aus einer Hand", s: "Technik, Reinigung und Verwaltung, abgestimmt in einem Team." },
];

export default function Unternehmen() {
  return (
    <>
      <section className="grain relative overflow-hidden pb-24 pt-[140px] md:pt-[180px]">
        <div className="aurora"><span className="a1" /><span className="a3" /></div>
        <div className="wrap relative z-10">
          <Reveal>
            <span className="eyebrow"><i />Unternehmen</span>
            <h1 className="display h-xl mt-6 max-w-[1100px]">Wir machen Immobilien <span className="text-fade">einfach.</span></h1>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 grid gap-10 md:grid-cols-2">
            <p className="lead muted">
              Die {SITE.name} vereint Hausmeisterservice, Reinigung und Hausverwaltung unter einem Dach. Aus {SITE.city} betreuen wir Objekte im gesamten {SITE.region}.
            </p>
            <p className="lead muted">
              Unser Antrieb: Eigentümer, Verwaltungen und Unternehmen sollen sich nicht um ihre Immobilie kümmern müssen. Das übernehmen wir, vollständig und verlässlich.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="wrap grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <Reveal className="relative h-[480px] overflow-hidden rounded-[36px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(PHOTOS.plans, 1800)} alt="" className="photo" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(130deg, rgba(109,68,38,0.45), transparent 60%)" }} />
          </Reveal>
          <Reveal delay={0.1} className="relative flex h-[480px] flex-col justify-end overflow-hidden rounded-[36px] p-10" >
            <div className="absolute inset-0" style={{ background: "var(--fade)" }} />
            <div className="display relative text-[clamp(30px,3vw,46px)] text-white">Ein Team. Ein Standard. Für jedes Objekt.</div>
          </Reveal>
        </div>
      </section>

      <section className="light py-28">
        <div className="wrap">
          <Reveal><h2 className="display h-md max-w-[700px]">Wofür wir stehen.</h2></Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.06}>
                <div className="card-l h-full p-8">
                  <div className="h-12 w-12 rounded-2xl" style={{ background: "var(--fade)" }} />
                  <div className="display mt-8 text-[28px]">{v.t}</div>
                  <p className="muted mt-3 text-[15.5px] leading-relaxed">{v.s}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Compare />
      <CtaContact />
    </>
  );
}
