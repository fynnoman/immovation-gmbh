"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { img, PHOTOS } from "@/lib/site";
import { Arrow } from "@/components/ui/Icons";

const cards = [
  { t: "Unterhaltsreinigung", s: "Feste Intervalle für Wohnanlagen und Gewerbe. Planbar und dokumentiert.", p: PHOTOS.vacuum },
  { t: "Treppenhaus & Eingang", s: "Treppen, Geländer, Briefkastenanlagen und Aufzüge. Der erste Eindruck jedes Hauses.", p: PHOTOS.apartments },
  { t: "Glas & Fenster", s: "Fenster, Rahmen und Glasflächen streifenfrei, innen wie außen.", p: PHOTOS.window },
  { t: "Büro & Kanzlei", s: "Diskret außerhalb Ihrer Geschäftszeiten.", p: PHOTOS.corridor },
  { t: "Praxis & Sanitär", s: "Hygienische Standards für sensible Bereiche.", p: PHOTOS.bath },
  { t: "Grund- & Bauendreinigung", s: "Übergabefertig nach Umbau, Sanierung oder Auszug.", p: PHOTOS.living },
];

export default function CleaningScroller() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const m = () => {
      if (!track.current) return;
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={section} className="dark relative" style={{ height: `calc(100svh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="wrap mb-6 flex items-end justify-between gap-8 pt-16 md:mb-10">
          <div>
            <span className="label">Reinigung</span>
            <h2 className="display h-lg mt-5">Jede Fläche.<br /><span className="text-fade">Jeder Anspruch.</span></h2>
          </div>
          <Link href="/leistungen/reinigung" className="btn btn-line hidden md:inline-flex">Alle Reinigungsleistungen <Arrow className="arr" /></Link>
        </div>

        <motion.div ref={track} style={{ x }} className="flex gap-5 pl-5 pr-5 md:pl-10 md:pr-10 xl:pl-[max(40px,calc((100vw-1360px)/2+40px))]">
          {cards.map((c) => (
            <Link
              key={c.t}
              href="/leistungen/reinigung"
              className="group relative h-[50svh] min-h-[340px] w-[80vw] shrink-0 overflow-hidden sm:w-[420px] md:h-[52vh] md:min-h-[380px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async" src={img(c.p, 900)} alt={c.t} className="photo warm transition-transform duration-[1.4s] group-hover:scale-105" style={{ transitionTimingFunction: "var(--ease)" }} />
              <div className="absolute inset-0" style={{ background: "var(--fade-v)" }} />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="display text-[26px] md:text-[30px]">{c.t}</div>
                <p className="mt-2 max-w-[340px] text-[14.5px] leading-relaxed text-[rgba(246,242,236,0.72)]">{c.s}</p>
              </div>
            </Link>
          ))}
        </motion.div>

        <div className="wrap mt-6 md:mt-10">
          <div className="h-[2px] w-full bg-[var(--line-d)]">
            <motion.div className="h-full" style={{ width: bar, background: "var(--fade)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
