import Reveal from "@/components/ui/Reveal";
import ContactForm from "./ContactForm";
import { SITE } from "@/lib/site";
import { Check } from "@/components/ui/Icons";

export default function CtaContact() {
  return (
    <section id="kontakt" className="relative pb-28 md:pb-36">
      <div className="wrap">
        <div className="grain relative overflow-hidden rounded-[44px]" style={{ background: "linear-gradient(150deg, #4a2e1a 0%, #1f130b 55%, #0c0907 100%)" }}>
          <div className="aurora"><span className="a2" style={{ opacity: 0.6 }} /></div>
          <div className="relative grid gap-14 p-8 md:p-16 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <span className="eyebrow"><i />Kontakt</span>
              <h2 className="display h-md mt-6">Zeigen Sie uns<br /><span className="text-fade">Ihr Objekt.</span></h2>
              <p className="lead muted mt-6 max-w-[440px]">Kostenlose Objektbegehung, klares Angebot, kein Kleingedrucktes.</p>
              <ul className="mt-10 space-y-3">
                {["Persönliche Antwort", "Begehung vor Ort", "Ein Angebot für alle Leistungen"].map((x) => (
                  <li key={x} className="flex items-center gap-3 text-[16px]">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--b-300)] text-[var(--ink)]"><Check size={13} /></span>{x}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col gap-2 text-[18px] font-medium text-[var(--b-200)]">
                <a href={SITE.phoneHref} className="w-fit underline decoration-[var(--b-600)] underline-offset-[6px]">{SITE.phone}</a>
                <a href={`mailto:${SITE.email}`} className="w-fit underline decoration-[var(--b-600)] underline-offset-[6px]">{SITE.email}</a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass rounded-[32px] p-6 md:p-8">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
