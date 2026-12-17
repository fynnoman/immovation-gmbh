import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/home/ContactForm";
import { SITE } from "@/lib/site";
import Faq from "@/components/home/Faq";
import { Arrow } from "@/components/ui/Icons";
import JsonLd from "@/components/seo/JsonLd";
import { webPageSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Kontakt & kostenlose Objektbegehung",
  description: "Kontakt zu Immovation: Telefon +49 151 68488999, info@immovation.app. Kostenlose Objektbegehung für Hausmeisterservice, Reinigung und Hausverwaltung.",
  alternates: { canonical: "/kontakt" },
};

export default function Kontakt() {
  return (
    <>
      <JsonLd data={[webPageSchema("ContactPage", "/kontakt", "Kontakt", metadata.description as string), breadcrumbSchema([{ name: "Startseite", path: "/" }, { name: "Kontakt", path: "/kontakt" }])]} />
      <section className="pb-20 pt-[130px] md:pt-[180px]">
        <div className="wrap">
          <Reveal className="text-[14px] text-[var(--muted)]">
            <Link href="/" className="hover:text-[var(--ink)]">Startseite</Link> <span className="mx-2">/</span> <span className="text-[var(--ink)]">Kontakt</span>
          </Reveal>
          <div className="mt-10 grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="label">Kontakt</span>
              <h1 className="display h-xl mt-6">Sprechen wir.</h1>
              <p className="lead muted mt-8 max-w-[440px]">
                Schildern Sie uns Ihr Objekt. Wir melden uns persönlich und vereinbaren eine kostenlose Begehung vor Ort.
              </p>
              <div className="mt-12 border-t border-[var(--ink)]">
                {[
                  ["Telefon", SITE.phone, SITE.phoneHref],
                  ["E-Mail", SITE.email, `mailto:${SITE.email}`],
                ].map(([k, v, h]) => (
                  <a key={k} href={h} className="group flex items-center justify-between border-b border-[var(--line)] py-6">
                    <span>
                      <span className="block text-[13px] font-semibold text-[var(--b-600)]">{k}</span>
                      <span className="display mt-1 block text-[22px] md:text-[26px]">{v}</span>
                    </span>
                    <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
                  </a>
                ))}
                <div className="border-b border-[var(--line)] py-6">
                  <span className="block text-[13px] font-semibold text-[var(--b-600)]">Einsatzgebiet</span>
                  <span className="display mt-1 block text-[22px] md:text-[26px]">{SITE.city} und gesamtes {SITE.region}</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <div className="bg-white p-5 md:p-10" style={{ borderTop: "4px solid", borderImage: "var(--fade) 1" }}>
                <div className="display mb-8 text-[30px]">Anfrage stellen</div>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <Faq />
    </>
  );
}
