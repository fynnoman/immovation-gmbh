"use client";
import { motion } from "motion/react";
import { Check, Sparkle, Wrench, Snow, Doc } from "@/components/ui/Icons";

const ease = [0.16, 1, 0.3, 1] as const;

const feed = [
  { icon: Sparkle, t: "Treppenhausreinigung", s: "Heute · 07:30", tag: "Erledigt" },
  { icon: Wrench, t: "Kontrollgang Technik", s: "Heute · 09:10", tag: "Erledigt" },
  { icon: Snow, t: "Winterdienst", s: "Bereitschaft", tag: "Aktiv" },
  { icon: Doc, t: "Abrechnung versendet", s: "Gestern", tag: "Info" },
];

export default function PhoneMock() {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 60, rotate: -4 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1.4, delay: 0.25, ease }}
    >
      {/* glow */}
      <div className="absolute -inset-16 rounded-full opacity-70 blur-3xl" style={{ background: "radial-gradient(circle, rgba(200,147,95,0.45), transparent 65%)" }} />

      {/* phone */}
      <div
        className="relative w-[300px] rounded-[52px] p-[10px] sm:w-[330px]"
        style={{
          background: "linear-gradient(160deg, #3a2a1f, #120d0a 40%, #2a1d14)",
          boxShadow: "inset 0 0 0 1.5px rgba(255,230,205,0.18), 0 60px 120px -30px rgba(0,0,0,0.8), 0 0 0 1px rgba(0,0,0,0.6)",
        }}
      >
        <div className="relative overflow-hidden rounded-[43px] bg-[#0f0b08]" style={{ height: 640 }}>
          <div className="absolute left-1/2 top-3 z-20 h-[30px] w-[104px] -translate-x-1/2 rounded-full bg-black" />

          <div className="flex items-center justify-between px-7 pt-4 text-[12px] font-semibold">
            <span>9:41</span>
            <span className="flex gap-1"><i className="block h-2.5 w-4 rounded-[3px] border border-white/70" /></span>
          </div>

          <div className="px-5 pt-8">
            <div className="flex items-center justify-between">
              <div className="h-9 w-9 rounded-full" style={{ background: "var(--fade)" }} />
              <div className="rounded-full bg-white/8 px-3 py-1.5 text-[11px] text-white/70">Objekt wählen</div>
            </div>

            {/* main card */}
            <div className="relative mt-5 overflow-hidden rounded-[26px] p-5" style={{ background: "var(--fade)" }}>
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
              <div className="relative text-[12px] text-white/80">Wohnanlage Lindenhof</div>
              <div className="display relative mt-2 text-[34px] leading-none text-white">Alles im Plan</div>
              <div className="relative mt-4 flex gap-2">
                {["Reinigung", "Technik", "Verwaltung"].map((x) => (
                  <span key={x} className="flex items-center gap-1 rounded-full bg-black/20 px-2.5 py-1 text-[10.5px] text-white">
                    <Check size={10} /> {x}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {["Melden", "Termine", "Belege", "Chat"].map((x) => (
                <div key={x} className="flex flex-col items-center gap-1.5">
                  <div className="h-11 w-11 rounded-full bg-white/[0.07] ring-1 ring-white/10" />
                  <span className="text-[10px] text-white/60">{x}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[22px] bg-white/[0.05] p-3 ring-1 ring-white/[0.06]">
              <div className="px-1 pb-2 text-[11px] text-white/50">Heute</div>
              {feed.map((f, i) => (
                <motion.div
                  key={f.t}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + i * 0.12, duration: 0.7, ease }}
                  className="flex items-center gap-3 rounded-2xl px-1 py-2"
                >
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-[var(--b-800)] text-[var(--b-200)]">
                    <f.icon size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[12.5px] font-medium">{f.t}</div>
                    <div className="text-[10.5px] text-white/45">{f.s}</div>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] ${f.tag === "Aktiv" ? "bg-[var(--b-400)] text-black" : "bg-white/8 text-white/70"}`}>{f.tag}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* floating notifications */}
      <motion.div
        className="glass absolute -left-10 top-[440px] hidden w-[220px] rounded-[20px] p-3.5 sm:block md:-left-44" style={{ background: "rgba(30,23,18,0.92)" }}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
        transition={{ opacity: { delay: 1.3, duration: 0.8 }, x: { delay: 1.3, duration: 0.8, ease }, y: { delay: 2, duration: 6, repeat: Infinity, ease: "easeInOut" } }}
      >
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: "var(--fade)" }}><Check size={16} /></div>
          <div>
            <div className="text-[12.5px] font-semibold">Fenster gereinigt</div>
            <div className="text-[11px] text-white/55">Mit Fotonachweis</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="glass absolute -right-6 -bottom-8 hidden w-[230px] rounded-[20px] p-3.5 sm:block md:-right-16" style={{ background: "rgba(30,23,18,0.92)" }}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5, duration: 0.8 }, x: { delay: 1.5, duration: 0.8, ease }, y: { delay: 2.2, duration: 7, repeat: Infinity, ease: "easeInOut" } }}
      >
        <div className="text-[11px] text-white/55">Schaden gemeldet</div>
        <div className="mt-1 text-[13px] font-semibold">Haustür schließt schwer</div>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full" style={{ background: "var(--fade)" }} initial={{ width: "8%" }} animate={{ width: "82%" }} transition={{ delay: 2, duration: 2.4, ease }} />
        </div>
        <div className="mt-1.5 text-[10.5px] text-[var(--b-200)]">Hausmeister unterwegs</div>
      </motion.div>
    </motion.div>
  );
}
