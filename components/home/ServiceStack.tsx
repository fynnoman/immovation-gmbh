import Link from "next/link";
import { SERVICES, img } from "@/lib/site";
import { Arrow, Check } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";

const bgs = [
  "linear-gradient(140deg, #2e1c10 0%, #15100c 70%)",
  "linear-gradient(140deg, #6d4426 0%, #2e1c10 75%)",
  "linear-gradient(140deg, #ad7646 0%, #4a2e1a 80%)",
];

export default function ServiceStack() {
  return (
    <section id="leistungen" className="relative py-28 md:py-40">
      <div className="wrap">
        <Reveal className="mx-auto max-w-[900px] text-center">
          <span className="eyebrow"><i />Leistungen</span>
          <h2 className="display h-lg mt-6">
            Drei Disziplinen.<br /><span className="text-fade">Ein Partner.</span>
          </h2>
          <p className="lead muted mx-auto mt-6 max-w-[600px]">
            Technik, Sauberkeit und Verwaltung greifen ineinander. Bei uns sprechen alle dieselbe Sprache, und Sie haben einen Ansprechpartner für alles.
          </p>
        </Reveal>

        <div className="mt-20 md:mt-28">
          {SERVICES.map((s, i) => (
            <div key={s.slug} className="sticky mb-6 md:mb-10" style={{ top: 90 + i * 22 }}>
              <div
                className="relative grid min-h-[600px] overflow-hidden rounded-[36px] border border-[var(--line-d)] md:grid-cols-2"
                style={{ background: bgs[i], boxShadow: "0 -30px 80px -40px rgba(0,0,0,0.9)" }}
              >
                <div className="relative z-10 flex min-w-0 flex-col p-7 md:p-14">
                  <div className="flex items-center gap-3 text-[14px] text-[var(--b-200)]">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-[13px] font-semibold">{i + 1}</span>
                    {s.kicker}
                  </div>
                  <h3 className="display mt-8 text-[clamp(34px,5vw,76px)]" style={{ hyphens: "manual" }}>{s.title.replace("Hausmeisterservice", "Hausmeister\u00adservice").replace("Hausverwaltung", "Haus\u00adverwaltung")}</h3>
                  <p className="mt-3 text-[clamp(20px,1.8vw,26px)] font-medium tracking-tight text-[var(--b-200)]">{s.claim}</p>
                  <p className="muted mt-6 max-w-[460px] text-[16.5px] leading-relaxed">{s.intro}</p>
                  <ul className="mt-8 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-[15.5px]">
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--b-300)] text-[var(--ink)]"><Check size={13} /></span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-10">
                    <Link href={`/leistungen/${s.slug}`} className="btn btn-light">
                      Mehr zu {s.title} <Arrow className="arr" />
                    </Link>
                  </div>
                </div>
                <div className="zoom relative min-h-[320px] md:m-4 md:overflow-hidden md:rounded-[26px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(s.photo, 1400)} alt={s.title} className="photo" style={{ filter: "saturate(0.85) contrast(1.05)" }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(141,91,52,0.35), transparent 55%)" }} />
                  <div className="glass absolute bottom-5 left-5 right-5 rounded-[20px] p-4 md:bottom-6 md:left-6 md:right-auto md:w-[280px]" style={{ background: "rgba(20,14,10,0.62)" }}>
                    <div className="text-[11.5px] text-white/60">Leistungsumfang</div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {s.items.slice(0, 4).map((it) => (
                        <span key={it.title} className="rounded-full bg-white/10 px-2.5 py-1 text-[11.5px]">{it.title}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
