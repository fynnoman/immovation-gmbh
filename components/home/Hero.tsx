"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Arrow, Check, Sparkle, Wrench, Building } from "@/components/ui/Icons";
import PhoneMock from "./PhoneMock";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section className="grain relative overflow-hidden pb-24 pt-[130px] md:pb-32 md:pt-[160px]">
      <div className="aurora"><span className="a1" /><span className="a2" /><span className="a3" /></div>
      <div className="grid-lines absolute inset-0" />

      <div className="wrap relative z-10 grid items-center gap-16 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="eyebrow"><i />Facility Services im Saarland</span>
          </motion.div>

          <h1 className="display mt-7" style={{ fontSize: "clamp(52px, 6.7vw, 108px)" }}>
            {["Ihr Gebäude.", "Perfekt", "betreut."].map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i > 0 ? "text-fade" : ""}`}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.1 + i * 0.09, ease }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="lead muted mt-8 max-w-[520px]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
          >
            Hausmeisterservice, Reinigung und Hausverwaltung aus einer Hand. Ein Partner, ein Ansprechpartner, null Reibungsverluste.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
          >
            <Link href="/kontakt" className="btn btn-bronze">
              Kostenlose Objektbegehung <Arrow className="arr" />
            </Link>
            <a href="#leistungen" className="btn btn-ghost">Leistungen ansehen</a>
          </motion.div>

          <motion.div
            className="mt-12 flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.75 }}
          >
            {[
              [Wrench, "Hausmeister"],
              [Sparkle, "Reinigung"],
              [Building, "Hausverwaltung"],
            ].map(([I, l]) => {
              const Icon = I as typeof Wrench;
              return (
                <span key={l as string} className="chip text-[var(--b-100)]">
                  <Icon size={15} /> {l as string}
                </span>
              );
            })}
            <span className="chip text-[var(--b-200)]"><Check size={14} /> Alles aus einer Hand</span>
          </motion.div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <PhoneMock />
        </div>
      </div>
    </section>
  );
}
