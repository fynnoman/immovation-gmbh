import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { SERVICES, img } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";
import { Arrow, Check } from "@/components/ui/Icons";
import Process from "@/components/home/Process";
import CtaContact from "@/components/home/CtaContact";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: `${s.title} im Saarland`, description: s.intro };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug);

  return (
    <>
      <section className="grain relative overflow-hidden pb-20 pt-[140px] md:pt-[170px]">
        <div className="aurora"><span className="a1" /><span className="a2" /></div>
        <div className="grid-lines absolute inset-0" />
        <div className="wrap relative z-10">
          <Reveal>
            <Link href="/#leistungen" className="chip text-[var(--b-200)]">← Alle Leistungen</Link>
          </Reveal>
          <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <span className="eyebrow"><i />{s.kicker}</span>
              <h1 className="display h-xl mt-6">{s.title}</h1>
              <p className="display text-fade mt-4 text-[clamp(28px,3.4vw,52px)]">{s.claim}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead muted">{s.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/kontakt" className="btn btn-bronze">Angebot anfragen <Arrow className="arr" /></Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="mt-16">
            <div className="relative h-[46vh] min-h-[340px] overflow-hidden rounded-[36px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(s.photo, 2200)} alt={s.title} className="photo" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(120deg, rgba(109,68,38,0.5), transparent 55%), linear-gradient(0deg, rgba(12,9,7,0.6), transparent 50%)" }} />
              <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <span key={p} className="glass flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px]"><Check size={14} /> {p}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="light py-28 md:py-36">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow"><i />Leistungsumfang</span>
            <h2 className="display h-md mt-6 max-w-[720px]">Was wir für Sie übernehmen.</h2>
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {s.items.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.05}>
                <div className="card-l group relative h-full overflow-hidden p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(74,46,26,0.35)]">
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100" style={{ background: "var(--fade)" }} />
                  <div className="display text-[15px] text-[var(--b-600)]">{String(i + 1).padStart(2, "0")}</div>
                  <div className="display mt-5 text-[28px]">{it.title}</div>
                  <p className="muted mt-3 text-[15.5px] leading-relaxed">{it.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process />

      <section className="pb-28">
        <div className="wrap">
          <Reveal><h2 className="display h-sm mb-8">Auch aus einer Hand</h2></Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/leistungen/${o.slug}`} className="zoom tint group relative block h-[320px] overflow-hidden rounded-[30px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(o.photo, 1200)} alt={o.title} className="photo" />
                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-7">
                  <div>
                    <div className="text-[13px] text-[var(--b-200)]">{o.kicker}</div>
                    <div className="display mt-1 text-[36px]">{o.title}</div>
                  </div>
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-[var(--ink)] transition-transform duration-500 group-hover:translate-x-1"><Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaContact />
    </>
  );
}
