import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { SERVICES, img, hy, FAQ as FAQ_GENERAL } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";
import { Arrow, Check } from "@/components/ui/Icons";
import Process from "@/components/home/Process";
import Faq from "@/components/home/Faq";
import CtaContact from "@/components/home/CtaContact";
import ParallaxImage from "@/components/ui/ParallaxImage";
import JsonLd from "@/components/seo/JsonLd";
import { serviceSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  const path = `/leistungen/${s.slug}`;
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    alternates: { canonical: path },
    openGraph: { title: `${s.seoTitle} · Immovation`, description: s.seoDescription, url: path, images: [{ url: img(s.photo, 1200), width: 1200, height: 800, alt: s.title }] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(s),
          faqSchema(s.faq, `/leistungen/${s.slug}`),
          breadcrumbSchema([
            { name: "Startseite", path: "/" },
            { name: "Leistungen", path: "/#leistungen" },
            { name: s.title, path: `/leistungen/${s.slug}` },
          ]),
        ]}
      />
      <section className="pt-[130px] md:pt-[180px]">
        <div className="wrap">
          <Reveal className="text-[14px] text-[var(--muted)]">
            <Link href="/" className="hover:text-[var(--ink)]">Startseite</Link> <span className="mx-2">/</span>
            <Link href="/#leistungen" className="hover:text-[var(--ink)]">Leistungen</Link> <span className="mx-2">/</span>
            <span className="text-[var(--ink)]">{s.title}</span>
          </Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-8">
              <span className="label">{s.kicker}</span>
              <h1 className="display h-xl mt-6" style={{ hyphens: "manual" }}>{hy(s.title)}</h1>
              <p className="display text-fade mt-4 text-[clamp(26px,3vw,46px)]">{s.claim}</p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:pb-2">
              <p className="lead muted">{s.intro}</p>
              <Link href="/kontakt" className="btn btn-ink mt-8 w-full sm:w-auto">Objektbegehung anfragen <Arrow className="arr" /></Link>
            </Reveal>
          </div>
        </div>
        <div className="wrap mt-14">
          <ParallaxImage src={img(s.photo, 2400)} alt={s.title} className="h-[46svh] min-h-[320px] md:h-[62vh] md:min-h-[420px]" />
        </div>
      </section>

      <section className="py-20 md:py-36">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-[140px]">
              <span className="label">Leistungsumfang</span>
              <h2 className="display h-md mt-6">Was wir für Sie übernehmen.</h2>
              <ul className="mt-10 space-y-3">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-[16px]">
                    <span className="grid h-6 w-6 place-items-center text-[var(--paper)]" style={{ background: "var(--b-600)", borderRadius: 2 }}><Check size={13} /></span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div className="border-t border-[var(--ink)] lg:col-span-8">
            {s.items.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.04}>
                <div className="group relative grid gap-3 border-b border-[var(--line)] py-9 md:grid-cols-[1fr_1.2fr] md:gap-10">
                  <span className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100" style={{ background: "var(--fade)" }} />
                  <div className="display text-[clamp(26px,2.4vw,36px)] transition-colors duration-300 group-hover:text-[var(--b-600)]">{it.title}</div>
                  <p className="muted text-[16.5px] leading-relaxed">{it.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process />

      <section className="py-20 md:py-28">
        <div className="wrap">
          <Reveal><span className="label">Weitere Leistungen</span></Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/leistungen/${o.slug}`} className="group relative block h-[280px] overflow-hidden text-[var(--paper)] md:h-[380px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" src={img(o.photo, 1200)} alt={o.title} className="photo warm transition-transform duration-[1.4s] group-hover:scale-105" />
                <div className="absolute inset-0" style={{ background: "var(--fade-v)" }} />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                  <div>
                    <div className="text-[13px] text-[var(--b-300)]">{o.kicker}</div>
                    <div className="display mt-2 text-[30px] md:text-[40px]">{o.title}</div>
                  </div>
                  <Arrow size={22} className="transition-transform duration-500 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq items={[...s.faq, ...FAQ_GENERAL.slice(0, 2)]} title={`Fragen zu ${s.title}.`} />
      <CtaContact />
    </>
  );
}
