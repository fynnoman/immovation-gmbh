"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { SERVICES, img, hy, type Service } from "@/lib/site";
import { Arrow } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

function Block({ s, onActive }: { s: Service; onActive: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive();
  }, [inView, onActive]);

  return (
    <div ref={ref} className="hair-t py-12 md:py-20">
      <div className="label">{s.kicker}</div>
      <h3 className="display h-lg mt-5" style={{ hyphens: "manual" }}>{hy(s.title)}</h3>
      <p className="display mt-3 text-[clamp(22px,2vw,30px)] text-[var(--b-600)]">{s.claim}</p>
      <p className="lead muted mt-6 max-w-[560px]">{s.intro}</p>

      {/* mobile image */}
      <div className="relative mt-8 h-[260px] overflow-hidden lg:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" decoding="async" src={img(s.photo, 1000)} alt={s.title} className="photo warm" />
      </div>

      <ul className="mt-10 grid sm:grid-cols-2">
        {s.items.map((it) => (
          <li key={it.title} className="hair-t py-5 sm:pr-8">
            <div className="text-[16.5px] font-semibold tracking-tight">{it.title}</div>
            <div className="muted mt-1.5 text-[14.5px] leading-relaxed">{it.text}</div>
          </li>
        ))}
      </ul>
      <Link href={`/leistungen/${s.slug}`} className="btn btn-ink mt-8 w-full sm:w-auto md:mt-10">
        Mehr zu {s.title} <Arrow className="arr" />
      </Link>
    </div>
  );
}

export default function ServicesSticky() {
  const [active, setActive] = useState(0);

  return (
    <section id="leistungen" className="py-20 md:py-36">
      <div className="wrap">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5"><span className="label">Leistungen</span>
            <h2 className="display h-lg mt-6">Drei Disziplinen. Ein Vertrag.</h2>
          </div>
          <p className="lead muted lg:col-span-5 lg:col-start-8 lg:self-end">
            Sie können jede Leistung einzeln beauftragen. Den größten Nutzen haben Sie, wenn Technik, Reinigung und Verwaltung ineinandergreifen.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[110px] h-[calc(100vh-150px)] max-h-[760px] overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  exit={{ opacity: 1 }}
                  transition={{ duration: 0.9, ease }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async" src={img(SERVICES[active].photo, 1400)} alt="" className="photo warm" />
                  <div className="absolute inset-0" style={{ background: "var(--fade-v)" }} />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-8 text-[var(--paper)]">
                <div className="display text-[30px]">{SERVICES[active].title}</div>
                <div className="flex gap-1.5">
                  {SERVICES.map((_, i) => (
                    <span key={i} className="h-[3px] w-8 transition-colors duration-500" style={{ background: i === active ? "var(--b-300)" : "rgba(246,242,236,0.3)" }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            {SERVICES.map((s, i) => (
              <Block key={s.slug} s={s} onActive={() => setActive(i)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
