import Reveal from "@/components/ui/Reveal";
import { img, PHOTOS } from "@/lib/site";

const groups = [
  { t: "Eigentümer­gemeinschaften", s: "Verwaltung, Technik und Sauberkeit für die gesamte Anlage.", p: PHOTOS.apartmentsBlue },
  { t: "Vermieter & Kapitalanleger", s: "Ihre Immobilie arbeitet. Sie nicht.", p: PHOTOS.houseDay },
  { t: "Büros & Kanzleien", s: "Repräsentative Räume, jeden Morgen.", p: PHOTOS.meeting },
  { t: "Gewerbe & Praxen", s: "Hygiene und Betriebssicherheit ohne Kompromiss.", p: PHOTOS.towers },
];

export default function Audience() {
  return (
    <section className="light py-28 md:py-36">
      <div className="wrap">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow"><i />Für wen</span>
            <h2 className="display h-md mt-6 max-w-[640px]">Gebaut für Menschen, die Verantwortung tragen.</h2>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g, i) => (
            <Reveal key={g.t} delay={i * 0.07}>
              <div className="zoom group relative h-[440px] overflow-hidden rounded-[30px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(g.p, 900)} alt={g.t} className="photo" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 35%, rgba(31,19,11,0.92))" }} />
                <div className="absolute inset-x-0 bottom-0 p-6 text-[var(--cream)]">
                  <div className="display text-[24px] leading-[1.05]" style={{ hyphens: "manual" }}>{g.t}</div>
                  <div className="mt-2 text-[14.5px] text-white/70">{g.s}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
