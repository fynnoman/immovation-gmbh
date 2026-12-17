"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { Check } from "@/components/ui/Icons";

const ohne = [
  "Drei Firmen, drei Verträge, drei Rechnungen",
  "Hausmeister meldet, Verwaltung erfährt es Tage später",
  "Reinigung wechselt ständig das Personal",
  "Niemand fühlt sich zuständig",
  "Nachweise fehlen, wenn es darauf ankommt",
];
const mit = [
  "Ein Vertrag und ein Ansprechpartner für alles",
  "Schaden gemeldet, Auftrag erteilt, erledigt",
  "Feste Teams, die Ihr Objekt kennen",
  "Klare Zuständigkeit für jede Aufgabe",
  "Jeder Einsatz digital dokumentiert",
];

export default function Compare() {
  const [on, setOn] = useState(true);
  const list = on ? mit : ohne;

  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      <div className="aurora opacity-60"><span className="a2" /></div>
      <div className="wrap relative grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow"><i />Warum Immovation</span>
          <h2 className="display h-lg mt-6">
            Ein Anruf<br />statt <span className="text-fade">drei.</span>
          </h2>
          <p className="lead muted mt-6 max-w-[480px]">
            Wer Technik, Reinigung und Verwaltung getrennt vergibt, wird selbst zum Koordinator. Mit uns läuft alles zusammen.
          </p>

          <div className="mt-10 inline-flex items-center gap-4 rounded-full border border-[var(--line-d)] bg-white/[0.04] p-1.5">
            {[false, true].map((v) => (
              <button
                key={String(v)}
                onClick={() => setOn(v)}
                className="relative rounded-full px-5 py-2.5 text-[14.5px] font-semibold transition-colors"
                style={{ color: on === v ? "var(--ink)" : "var(--b-100)" }}
              >
                {on === v && (
                  <motion.span layoutId="cmp" className="absolute inset-0 rounded-full" style={{ background: v ? "var(--fade)" : "var(--cream)" }} transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                <span className="relative" style={{ color: on === v && v ? "#fff" : undefined }}>{v ? "Mit Immovation" : "Ohne"}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[36px] p-2" style={{ background: on ? "var(--fade)" : "var(--coal)", transition: "background 0.6s var(--ease)" }}>
            <div className="rounded-[30px] bg-[var(--ink)]/85 p-6 backdrop-blur md:p-10">
              <div className="flex items-center justify-between">
                <div className="text-[14px] text-white/60">{on ? "Mit Immovation" : "Ohne zentrale Betreuung"}</div>
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-2.5 w-2.5 rounded-full" style={{ background: on ? "var(--b-300)" : "rgba(255,255,255,0.15)", opacity: on ? 1 - d * 0.25 : 1 }} />
                  ))}
                </div>
              </div>
              <ul className="mt-8 space-y-3">
                <AnimatePresence mode="popLayout">
                  {list.map((l, i) => (
                    <motion.li
                      key={l}
                      initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                      transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-center gap-4 rounded-[20px] border border-[var(--line-d)] bg-white/[0.04] px-5 py-4 text-[16px]"
                    >
                      <span
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full"
                        style={{ background: on ? "var(--b-300)" : "rgba(255,255,255,0.08)", color: on ? "var(--ink)" : "rgba(255,255,255,0.5)" }}
                      >
                        {on ? <Check size={15} /> : <span className="text-[18px] leading-none">×</span>}
                      </span>
                      <span className={on ? "" : "text-white/60"}>{l}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
