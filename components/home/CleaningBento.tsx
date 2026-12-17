import Link from "next/link";
import { img, PHOTOS } from "@/lib/site";
import { ArrowUR } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";

const tiles = [
  { t: "Treppenhaus & Eingang", s: "Der erste Eindruck jedes Hauses.", p: PHOTOS.apartments, cls: "md:col-span-2 md:row-span-2" },
  { t: "Glas & Fenster", s: "Streifenfrei, innen wie außen.", p: PHOTOS.window, cls: "" },
  { t: "Büro & Praxis", s: "Diskret nach Feierabend.", p: PHOTOS.corridor, cls: "" },
  { t: "Sanitär & Grundreinigung", s: "Tiefenrein, wenn es darauf ankommt.", p: PHOTOS.bath, cls: "" },
  { t: "Bauend- & Sonderreinigung", s: "Übergabefertig nach jedem Projekt.", p: PHOTOS.living, cls: "" },
];

export default function CleaningBento() {
  return (
    <section className="light relative py-28 md:py-36">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <span className="eyebrow"><i />Reinigung</span>
            <h2 className="display h-lg mt-6 max-w-[780px]">
              Jede Fläche.<br /><span style={{ color: "var(--b-600)" }}>Jeder Anspruch.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[380px]">
            <p className="muted text-[17px] leading-relaxed">
              Wohnanlage, Kanzlei oder Neubau. Wir reinigen nach festem Plan, mit festen Teams und einem Ergebnis, das Sie sehen.
            </p>
            <Link href="/leistungen/reinigung" className="btn btn-dark mt-6">Alle Reinigungsleistungen</Link>
          </Reveal>
        </div>

        <div className="mt-16 grid auto-rows-[260px] gap-4 md:grid-cols-4 md:auto-rows-[280px]">
          {tiles.map((t, i) => (
            <Reveal key={t.t} delay={i * 0.06} className={`${t.cls}`}>
              <Link href="/leistungen/reinigung" className="zoom tint group relative block h-full overflow-hidden rounded-[30px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(t.p, i === 0 ? 1400 : 800)} alt={t.t} className="photo" />
                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-6 text-[var(--cream)]">
                  <div>
                    <div className={`display ${i === 0 ? "text-[clamp(28px,3vw,44px)]" : "text-[22px]"}`}>{t.t}</div>
                    <div className="mt-1 text-[14px] text-white/70">{t.s}</div>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[var(--ink)] transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUR size={16} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={0.3} className="md:col-span-4">
            <div className="relative flex h-full flex-col items-start justify-between gap-6 overflow-hidden rounded-[30px] p-8 md:flex-row md:items-center md:p-10" style={{ background: "var(--fade)" }}>
              <div className="display max-w-[640px] text-[clamp(26px,2.8vw,40px)] text-white">
                Unterhaltsreinigung im festen Rhythmus. Täglich, wöchentlich oder nach Bedarf.
              </div>
              <Link href="/kontakt" className="btn btn-light shrink-0">Reinigungsplan anfragen</Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
