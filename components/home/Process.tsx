"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Arrow } from "@/components/ui/Icons";

const steps = [
  { t: "Erstgespräch", s: "Sie schildern Objekt und Bedarf, telefonisch oder per E-Mail. Wir hören zu und stellen die richtigen Fragen." },
  { t: "Objektbegehung", s: "Wir sehen uns Ihr Objekt vor Ort an. Kostenlos und unverbindlich." },
  { t: "Angebot", s: "Ein klares Leistungsverzeichnis mit festen Intervallen und transparenten Kosten." },
  { t: "Übernahme", s: "Wir organisieren die Übergabe von Schlüsseln, Unterlagen und laufenden Vorgängen." },
  { t: "Betreuung", s: "Ab dem ersten Tag mit festem Ansprechpartner und dokumentierten Einsätzen." },
];

function Step({ i, n, p, t, s }: { i: number; n: number; p: MotionValue<number>; t: string; s: string }) {
  const a = i / n;
  const o = useTransform(p, [a - 0.12, a, a + 0.18], [0.25, 1, i === n - 1 ? 1 : 0.35]);
  const dot = useTransform(p, [a - 0.05, a], ["var(--line-d)", "#c39563"]);
  return (
    <motion.div style={{ opacity: o }} className="relative pb-12 pl-8 md:pb-16 md:pl-14">
      <motion.span style={{ background: dot }} className="absolute left-[-6px] top-[14px] h-[13px] w-[13px] rounded-full" />
      <div className="display text-[clamp(34px,4.2vw,64px)]">{t}</div>
      <p className="mt-3 max-w-[520px] text-[16.5px] leading-relaxed text-[rgba(246,242,236,0.7)]">{s}</p>
    </motion.div>
  );
}

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.65", "end 0.6"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="ablauf" className="dark py-20 md:py-40">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[140px]">
            <span className="label">Ablauf</span>
            <h2 className="display h-lg mt-6">So starten wir zusammen.</h2>
            <p className="lead muted mt-6 max-w-[420px]">Vom ersten Gespräch bis zur laufenden Betreuung. Ohne Lücke, ohne Aufwand für Sie.</p>
            <Link href="/kontakt" className="btn btn-paper mt-8 w-full sm:w-auto md:mt-10">Erstgespräch vereinbaren <Arrow className="arr" /></Link>
          </div>
        </div>
        <div ref={ref} className="relative lg:col-span-7">
          <div className="absolute bottom-16 left-0 top-[20px] w-px bg-[var(--line-d)]">
            <motion.div className="w-full" style={{ height: h, background: "linear-gradient(180deg, #d9b48c, #8a5a32)" }} />
          </div>
          {steps.map((st, i) => (
            <Step key={st.t} i={i} n={steps.length} p={scrollYProgress} t={st.t} s={st.s} />
          ))}
        </div>
      </div>
    </section>
  );
}
