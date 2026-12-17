"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SITE } from "@/lib/site";
import { Arrow, Check } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";
import { LogoMark } from "@/components/ui/Logo";

const OBJEKTE = ["Wohnanlage / WEG", "Mehrfamilienhaus", "Büro & Kanzlei", "Arztpraxis", "Gewerbeobjekt"];
const GRUPPEN: { name: string; items: string[] }[] = [
  { name: "Hausmeisterservice", items: ["Kontrollgänge", "Kleinreparaturen", "Winterdienst", "Grünpflege", "Müll & Container"] },
  { name: "Reinigung", items: ["Unterhaltsreinigung", "Treppenhausreinigung", "Glas- & Fensterreinigung", "Grundreinigung", "Bauendreinigung"] },
  { name: "Hausverwaltung", items: ["WEG-Verwaltung", "Mietverwaltung", "Sondereigentum", "Gewerbeverwaltung"] },
];
const INTERVALLE = ["Wöchentlich", "14-tägig", "Monatlich", "Nach Bedarf"];

export default function Configurator() {
  const [objekt, setObjekt] = useState(OBJEKTE[0]);
  const [sel, setSel] = useState<string[]>(["Treppenhausreinigung", "Kontrollgänge", "Winterdienst", "WEG-Verwaltung"]);
  const [intervall, setIntervall] = useState(INTERVALLE[0]);
  const toggle = (x: string) => setSel((s) => (s.includes(x) ? s.filter((y) => y !== x) : [...s, x]));

  const grouped = useMemo(
    () => GRUPPEN.map((g) => ({ name: g.name, items: g.items.filter((i) => sel.includes(i)) })).filter((g) => g.items.length),
    [sel],
  );

  function send() {
    const body = [
      "Guten Tag,",
      "",
      "ich interessiere mich für folgendes Leistungspaket:",
      "",
      `Objekt: ${objekt}`,
      `Intervall: ${intervall}`,
      ...grouped.map((g) => `${g.name}: ${g.items.join(", ")}`),
      "",
      "Bitte kontaktieren Sie mich für eine Objektbegehung.",
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Anfrage Leistungspaket")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="py-20 md:py-36" style={{ background: "var(--paper-2)" }}>
      <div className="wrap">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="label">Leistungspaket</span>
            <h2 className="display h-lg mt-6">Stellen Sie Ihr Paket zusammen.</h2>
          </div>
          <p className="lead muted lg:col-span-4 lg:col-start-9 lg:self-end">
            Wählen Sie Objekt und Leistungen. Rechts entsteht Ihre Leistungsübersicht, die Sie direkt als Anfrage senden können.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Step n="Objektart">
              <div className="flex flex-wrap gap-2">
                {OBJEKTE.map((o) => (
                  <Pill key={o} on={o === objekt} onClick={() => setObjekt(o)}>{o}</Pill>
                ))}
              </div>
            </Step>
            {GRUPPEN.map((g) => (
              <Step key={g.name} n={g.name}>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <Pill key={i} on={sel.includes(i)} onClick={() => toggle(i)} check>{i}</Pill>
                  ))}
                </div>
              </Step>
            ))}
            <Step n="Intervall">
              <div className="grid grid-cols-2 border border-[var(--line)] bg-white sm:grid-cols-4" style={{ borderRadius: 3 }}>
                {INTERVALLE.map((x) => (
                  <button key={x} onClick={() => setIntervall(x)} className="relative h-12 text-[14px] font-medium">
                    {x === intervall && <motion.span layoutId="iv" className="absolute inset-0 bg-[var(--ink)]" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                    <span className="relative" style={{ color: x === intervall ? "var(--paper)" : undefined }}>{x}</span>
                  </button>
                ))}
              </div>
            </Step>
          </div>

          <div className="lg:col-span-5">
            <div id="paket" className="sticky top-[110px] scroll-mt-24 bg-white p-6 shadow-[0_40px_80px_-40px_rgba(46,28,16,0.35)] md:p-9" style={{ borderTop: "4px solid", borderImage: "var(--fade) 1" }}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--b-600)]">Leistungsübersicht</div>
                  <div className="display mt-2 text-[28px]">{objekt}</div>
                </div>
                <LogoMark size={26} />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-px bg-[var(--line)] text-[13.5px]">
                <div className="bg-white py-3 pr-3"><span className="muted block text-[12px]">Intervall</span>{intervall}</div>
                <div className="bg-white py-3 pl-3"><span className="muted block text-[12px]">Ansprechpartner</span>Einer für alles</div>
              </div>
              <div className="mt-4 min-h-[220px]">
                <AnimatePresence initial={false}>
                  {grouped.length === 0 && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="muted py-6 text-[15px]">
                      Wählen Sie links mindestens eine Leistung.
                    </motion.p>
                  )}
                  {grouped.map((g) => (
                    <motion.div key={g.name} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                      <div className="hair-t pt-4 pb-3">
                        <div className="text-[14px] font-semibold">{g.name}</div>
                        <ul className="mt-2 space-y-1.5">
                          {g.items.map((i) => (
                            <motion.li key={i} layout initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2.5 text-[14.5px] text-[var(--ink-3)]">
                              <Check size={14} className="text-[var(--b-600)]" /> {i}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              <button onClick={send} disabled={!grouped.length} className="btn btn-ink mt-6 w-full disabled:opacity-40">
                Als Anfrage senden <Arrow className="arr" />
              </button>
              <p className="muted mt-3 text-center text-[12.5px]">Unverbindlich. Das Angebot folgt nach der kostenlosen Objektbegehung.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="hair-t grid gap-3 py-6 md:grid-cols-[180px_1fr] md:gap-4 md:py-7">
      <div className="text-[15px] font-semibold md:pt-2">{n}</div>
      <div>{children}</div>
    </div>
  );
}

function Pill({ on, onClick, children, check }: { on: boolean; onClick: () => void; children: React.ReactNode; check?: boolean }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex h-11 items-center gap-2 border px-4 text-[14px] font-medium transition-all duration-300"
      style={{
        borderRadius: 3,
        background: on ? "var(--ink)" : "#fff",
        color: on ? "var(--paper)" : "var(--ink)",
        borderColor: on ? "var(--ink)" : "var(--line)",
      }}
    >
      {check && (
        <span className="grid h-4 w-4 place-items-center border transition-colors" style={{ borderRadius: 2, borderColor: on ? "var(--b-300)" : "var(--line)", background: on ? "var(--b-400)" : "transparent" }}>
          {on && <Check size={11} className="text-[var(--ink)]" />}
        </span>
      )}
      {children}
    </button>
  );
}
