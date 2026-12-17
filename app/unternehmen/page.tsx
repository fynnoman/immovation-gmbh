import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { img, PHOTOS, SITE } from "@/lib/site";
import Statement from "@/components/home/Statement";
import Principles from "@/components/home/Principles";
import Facts from "@/components/home/Facts";
import CtaContact from "@/components/home/CtaContact";
import ParallaxImage from "@/components/ui/ParallaxImage";

export const metadata: Metadata = { title: "Unternehmen", description: `${SITE.legal}: Facility Services aus einer Hand im ${SITE.region}.` };

export default function Unternehmen() {
  return (
    <>
      <section className="pt-[130px] md:pt-[180px]">
        <div className="wrap">
          <Reveal className="text-[14px] text-[var(--muted)]">
            <Link href="/" className="hover:text-[var(--ink)]">Startseite</Link> <span className="mx-2">/</span> <span className="text-[var(--ink)]">Unternehmen</span>
          </Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-8">
              <span className="label">Unternehmen</span>
              <h1 className="display h-xl mt-6">Ein Partner für <span className="text-fade">das ganze Gebäude.</span></h1>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:pb-2">
              <p className="lead muted">
                Die {SITE.legal} vereint Hausmeisterservice, Reinigung und Hausverwaltung unter einem Dach. Von {SITE.city} aus betreuen wir Immobilien im gesamten {SITE.region}.
              </p>
            </Reveal>
          </div>
        </div>
        <div className="wrap mt-14">
          <ParallaxImage src={img(PHOTOS.towers, 2400)} alt="" className="h-[44svh] min-h-[300px] md:h-[58vh] md:min-h-[400px]" />
        </div>
      </section>

      <section className="py-20 md:py-36">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><span className="label">Unsere Idee</span></Reveal>
          <Reveal delay={0.05} className="grid gap-8 md:grid-cols-2 lg:col-span-8">
            <p className="text-[18px] leading-relaxed text-[var(--ink-3)]">
              Wer eine Immobilie besitzt oder verwaltet, arbeitet oft mit mehreren Dienstleistern gleichzeitig. Der Hausmeister meldet einen Schaden, die Verwaltung erfährt es später, die Reinigung kommt mit wechselndem Personal. Am Ende koordiniert der Eigentümer selbst.
            </p>
            <p className="text-[18px] leading-relaxed text-[var(--ink-3)]">
              Wir haben Immovation gegründet, um das zu ändern. Technik, Sauberkeit und Verwaltung arbeiten bei uns in einem Team, mit klaren Zuständigkeiten, festen Ansprechpartnern und dokumentierten Abläufen.
            </p>
          </Reveal>
        </div>
      </section>

      <Statement />
      <Principles />
      <Facts />
      <CtaContact />
    </>
  );
}
