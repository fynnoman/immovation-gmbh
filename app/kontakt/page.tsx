import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/home/ContactForm";
import { SITE } from "@/lib/site";
import Faq from "@/components/home/Faq";

export const metadata: Metadata = { title: "Kontakt", description: "Kostenlose Objektbegehung anfragen: Hausmeisterservice, Reinigung und Hausverwaltung im Saarland." };

export default function Kontakt() {
  return (
    <>
      <section className="grain relative overflow-hidden pb-24 pt-[140px] md:pt-[170px]">
        <div className="aurora"><span className="a1" /><span className="a2" /></div>
        <div className="wrap relative z-10 grid gap-14 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <span className="eyebrow"><i />Kontakt</span>
            <h1 className="display h-xl mt-6">Sprechen<br /><span className="text-fade">wir.</span></h1>
            <p className="lead muted mt-8 max-w-[460px]">
              Erzählen Sie uns von Ihrem Objekt. Wir melden uns persönlich und vereinbaren eine kostenlose Begehung vor Ort.
            </p>
            <div className="mt-10 grid max-w-[460px] gap-3">
              <a href={SITE.phoneHref} className="card-d flex items-center justify-between !rounded-[22px] p-5 transition-colors hover:border-[rgba(221,177,133,0.35)]">
                <span><span className="block text-[12.5px] text-white/50">Telefon</span><span className="text-[17px] font-medium">{SITE.phone}</span></span>
                <span className="text-[var(--b-300)]">→</span>
              </a>
              <a href={`mailto:${SITE.email}`} className="card-d flex items-center justify-between !rounded-[22px] p-5 transition-colors hover:border-[rgba(221,177,133,0.35)]">
                <span><span className="block text-[12.5px] text-white/50">E-Mail</span><span className="text-[17px] font-medium">{SITE.email}</span></span>
                <span className="text-[var(--b-300)]">→</span>
              </a>
              <div className="card-d !rounded-[22px] p-5">
                <span className="block text-[12.5px] text-white/50">Einsatzgebiet</span>
                <span className="text-[17px] font-medium">{SITE.city} und gesamtes {SITE.region}</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass rounded-[32px] p-6 md:p-9"><ContactForm /></div>
          </Reveal>
        </div>
      </section>
      <Faq />
    </>
  );
}
