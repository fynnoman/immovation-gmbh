"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Arrow } from "@/components/ui/Icons";
import { SERVICES, SITE, img, PHOTOS } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.12, 1]);

  return (
    <section className="pt-[130px] md:pt-[180px]">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="label">
              Facility Services im {SITE.region}
            </motion.div>
            <h1 className="display h-xl mt-7">
              {["Gebäudedienste,", "auf die Verlass ist."].map((l, i) => (
                <span key={l} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className={`block ${i === 1 ? "text-fade" : ""}`}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.1, delay: 0.1 + i * 0.1, ease }}
                  >
                    {l}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>
          <motion.div
            className="lg:col-span-4 lg:pb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease }}
          >
            <p className="lead muted">
              Hausmeisterservice, Reinigung und Hausverwaltung aus einer Hand. Für Eigentümergemeinschaften, Vermieter und Unternehmen.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/kontakt" className="btn btn-ink">Objektbegehung anfragen <Arrow className="arr" /></Link>
              <a href={SITE.phoneHref} className="btn btn-line">Anrufen</a>
            </div>
          </motion.div>
        </div>
      </div>

      <div ref={ref} className="wrap mt-12 md:mt-20">
        <motion.div
          className="relative h-[66svh] min-h-[500px] overflow-hidden md:h-[72vh] md:min-h-[520px]"
          initial={{ clipPath: "inset(12% 6% 0% 6%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.5, delay: 0.25, ease }}
        >
          <motion.div className="absolute inset-[-10%]" style={{ y, scale }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(PHOTOS.house, 2400)} alt="Gepflegtes Wohnobjekt am Abend" className="photo warm" fetchPriority="high" />
          </motion.div>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(23,17,12,0.05) 30%, rgba(23,17,12,0.88) 100%), linear-gradient(90deg, rgba(74,46,26,0.45), transparent 55%)" }} />

          <div className="absolute inset-x-0 bottom-0 grid text-[var(--paper)] md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.9 + i * 0.1, ease }}
              >
                <Link
                  href={`/leistungen/${s.slug}`}
                  className="group relative block border-t border-[rgba(246,242,236,0.25)] px-5 py-4 md:border-l md:p-8 md:first:border-l-0"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 group-hover:scale-y-100" style={{ background: "linear-gradient(0deg, rgba(168,116,63,0.55), rgba(168,116,63,0))" }} />
                  <span className="relative flex items-end justify-between gap-4">
                    <span>
                      <span className="hidden text-[13px] text-[var(--b-300)] md:block">{s.kicker}</span>
                      <span className="display block text-[24px] md:mt-2 md:text-[clamp(24px,2.2vw,34px)]">{s.title}</span>
                    </span>
                    <Arrow className="shrink-0 transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
