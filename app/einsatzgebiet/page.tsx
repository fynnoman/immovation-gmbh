import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { AREAS, SERVICES, SITE } from "@/lib/site";
import { Arrow } from "@/components/ui/Icons";
import Faq from "@/components/home/Faq";
import CtaContact from "@/components/home/CtaContact";
import JsonLd from "@/components/seo/JsonLd";
import { webPageSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

const description = `Hausmeisterservice, Gebäudereinigung und Hausverwaltung in Saarlouis, Saarbrücken, Völklingen, Dillingen, Merzig, Lebach und im gesamten Saarland.`;

export const metadata: Metadata = {
  title: "Einsatzgebiet Saarland",
  description,
  alternates: { canonical: "/einsatzgebiet" },
};

const faq = [
  { q: "In welchen Orten ist Immovation tätig?", a: `Unser Sitz ist ${SITE.city}. Wir betreuen Objekte im gesamten Saarland, darunter ${AREAS.slice(0, 8).join(", ")} und viele weitere Gemeinden.` },
  { q: "Bieten Sie alle Leistungen überall im Saarland an?", a: "Ja. Hausmeisterservice, Gebäudereinigung und Hausverwaltung bieten wir im gesamten Saarland an. Den genauen Leistungsumfang stimmen wir nach der Objektbegehung ab." },
  { q: "Ist die Objektbegehung auch außerhalb von Saarlouis kostenlos?", a: "Ja. Die Objektbegehung ist im gesamten Einsatzgebiet kostenlos und unverbindlich." },
];

export default function Einsatzgebiet() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema("WebPage", "/einsatzgebiet", "Einsatzgebiet Saarland", description),
          breadcrumbSchema([{ name: "Startseite", path: "/" }, { name: "Einsatzgebiet", path: "/einsatzgebiet" }]),
          faqSchema(faq, "/einsatzgebiet"),
        ]}
      />
      <section className="pb-20 pt-[130px] md:pb-28 md:pt-[180px]">
        <div className="wrap">
          <Reveal className="text-[14px] text-[var(--muted)]">
            <Link href="/" className="hover:text-[var(--ink)]">Startseite</Link> <span className="mx-2">/</span> <span className="text-[var(--ink)]">Einsatzgebiet</span>
          </Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-8">
              <span className="label">Einsatzgebiet</span>
              <h1 className="display h-xl mt-6">Im ganzen <span className="text-fade">Saarland</span> für Sie da.</h1>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:pb-2">
              <p className="lead muted">
                Von unserem Sitz in {SITE.city} betreuen wir Wohnanlagen, Mehrfamilienhäuser, Büros, Praxen und Gewerbeobjekte im gesamten {SITE.region}.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-16">
            <ul className="grid grid-cols-2 border-l border-t border-[var(--line)] sm:grid-cols-3 lg:grid-cols-4">
              {AREAS.map((a) => (
                <li key={a} className="group relative border-b border-r border-[var(--line)] p-5 md:p-6">
                  <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: "var(--fade)" }} />
                  <span className="display block text-[20px] md:text-[24px]">{a}</span>
                  <span className="muted mt-1 block text-[13px]">Hausmeister · Reinigung · Verwaltung</span>
                </li>
              ))}
              <li className="border-b border-r border-[var(--line)] bg-[var(--ink)] p-5 text-[var(--paper)] md:p-6">
                <span className="display block text-[20px] md:text-[24px]">Ihr Ort fehlt?</span>
                <Link href="/kontakt" className="mt-1 inline-flex items-center gap-2 text-[13px] text-[var(--b-300)]">Einfach anfragen <Arrow size={14} /></Link>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="dark py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><span className="label">Leistungen vor Ort</span><h2 className="display h-md mt-6">Was wir im Saarland übernehmen.</h2></Reveal>
          <div className="lg:col-span-8">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/leistungen/${s.slug}`} className="group flex items-center justify-between gap-6 border-b border-[var(--line-d)] py-7">
                <span>
                  <span className="display block text-[clamp(26px,3vw,40px)] transition-colors group-hover:text-[var(--b-300)]">{s.seoTitle}</span>
                  <span className="muted mt-2 block max-w-[560px] text-[15px]">{s.seoDescription}</span>
                </span>
                <Arrow size={22} className="shrink-0 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq items={faq} title="Fragen zum Einsatzgebiet." />
      <CtaContact />
    </>
  );
}
