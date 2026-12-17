"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { Check, Doc, Chat, Building } from "@/components/ui/Icons";

const tabs = [
  {
    k: "WEG",
    title: "WEG-Verwaltung",
    text: "Versammlungen vorbereiten, Beschlüsse umsetzen, Wirtschaftsplan und Jahresabrechnung pünktlich liefern.",
    rows: ["Eigentümerversammlung vorbereitet", "Wirtschaftsplan erstellt", "Beschluss zur Fassade umgesetzt", "Rücklage aktualisiert"],
  },
  {
    k: "Miete",
    title: "Mietverwaltung",
    text: "Mieterkommunikation, Mieteingang und Nebenkostenabrechnung. Sie bekommen Ergebnisse, keine Rückfragen.",
    rows: ["Mieteingänge geprüft", "Nebenkostenabrechnung versendet", "Wohnungsübergabe protokolliert", "Mieteranfrage beantwortet"],
  },
  {
    k: "SEV",
    title: "Sondereigentum",
    text: "Ihre Kapitalanlage, komplett betreut. Vom Mieter bis zur Abstimmung mit der WEG-Verwaltung.",
    rows: ["Hausgeldabrechnung geprüft", "Neuvermietung abgeschlossen", "Reparatur beauftragt", "Monatsbericht bereitgestellt"],
  },
];

export default function Management() {
  const [t, setT] = useState(0);
  const tab = tabs[t];

  return (
    <section className="light relative overflow-hidden py-28 md:py-40">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <span className="eyebrow"><i />Hausverwaltung</span>
          <h2 className="display h-lg mt-6">
            Verwaltung,<br /><span style={{ color: "var(--b-600)" }}>die mitdenkt.</span>
          </h2>
          <p className="lead muted mt-6 max-w-[480px]">
            Digitale Abläufe, transparente Abrechnungen und schnelle Antworten. Und weil Technik und Reinigung im Haus sind, wird aus einer Meldung sofort eine Lösung.
          </p>
          <div className="mt-10 flex flex-wrap gap-2">
            {tabs.map((x, i) => (
              <button
                key={x.k}
                onClick={() => setT(i)}
                className="relative rounded-full px-5 py-3 text-[14.5px] font-semibold"
                style={{ color: i === t ? "#fff" : "var(--ink)" }}
              >
                {i === t && <motion.span layoutId="mtab" className="absolute inset-0 rounded-full" style={{ background: "var(--ink)" }} transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                {i !== t && <span className="absolute inset-0 rounded-full border border-[var(--line-l)]" />}
                <span className="relative">{x.title}</span>
              </button>
            ))}
          </div>
          <Link href="/leistungen/hausverwaltung" className="btn btn-dark mt-8">Mehr zur Hausverwaltung</Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative rounded-[40px] p-3" style={{ background: "var(--fade-soft)" }}>
            <div className="relative overflow-hidden rounded-[32px] bg-[var(--ink)] p-6 text-[var(--cream)] md:p-9" style={{ minHeight: 520 }}>
              <div className="aurora opacity-70"><span className="a1" /></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: "var(--fade)" }}><Building size={18} /></div>
                  <div>
                    <div className="text-[13px] text-white/55">Ihr Objekt</div>
                    <div className="font-semibold">Mehrfamilienhaus am Park</div>
                  </div>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1.5 text-[12px]">Live</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={tab.k}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <div className="display mt-10 text-[clamp(30px,3vw,44px)]">{tab.title}</div>
                  <p className="mt-3 max-w-[440px] text-[15.5px] text-white/65">{tab.text}</p>

                  <div className="mt-8 space-y-2.5">
                    {tab.rows.map((r, i) => (
                      <motion.div
                        key={r}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-center gap-3 rounded-2xl bg-white/[0.05] px-4 py-3.5 ring-1 ring-white/[0.07]"
                      >
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--b-300)] text-[var(--ink)]"><Check size={13} /></span>
                        <span className="flex-1 text-[14.5px]">{r}</span>
                        <span className="text-[12px] text-white/40">Erledigt</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="relative mt-6 grid grid-cols-2 gap-2.5">
                <div className="flex items-center gap-3 rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/[0.07]">
                  <Doc size={18} className="text-[var(--b-300)]" /><span className="text-[13.5px]">Belege digital</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/[0.07]">
                  <Chat size={18} className="text-[var(--b-300)]" /><span className="text-[13.5px]">Direkter Draht</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
