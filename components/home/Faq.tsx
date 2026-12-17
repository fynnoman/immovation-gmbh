"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FAQ } from "@/lib/site";
import { Plus } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";

export default function Faq({ items = FAQ, title = "Häufige Fragen." }: { items?: { q: string; a: string }[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <span className="label">Fragen</span>
          <h2 className="display h-md mt-6">{title}</h2>
          <p className="muted mt-5 max-w-[340px] text-[16.5px] leading-relaxed">Ihre Frage ist nicht dabei? Rufen Sie uns an oder schreiben Sie uns.</p>
        </Reveal>
        <div className="border-t border-[var(--ink)] lg:col-span-8">
          {items.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-b border-[var(--line)]">
                <button onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="text-[19px] font-medium tracking-tight transition-colors" style={{ color: on ? "var(--b-600)" : undefined }}>{f.q}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center border border-[var(--line)]" style={{ borderRadius: 3 }}>
                    <motion.span animate={{ rotate: on ? 45 : 0 }} className="grid place-items-center"><Plus size={16} /></motion.span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                      <p className="muted max-w-[700px] pb-7 text-[16px] leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
