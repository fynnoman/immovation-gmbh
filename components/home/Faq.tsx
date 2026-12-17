"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FAQ } from "@/lib/site";
import { Plus } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-28 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <span className="eyebrow"><i />Fragen</span>
          <h2 className="display h-md mt-6">Gut zu wissen.</h2>
          <p className="muted mt-5 max-w-[360px] text-[16.5px] leading-relaxed">Ihre Frage ist nicht dabei? Schreiben Sie uns, wir antworten persönlich.</p>
        </Reveal>
        <div className="space-y-3">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div className="card-d overflow-hidden !rounded-[24px]" style={{ borderColor: on ? "rgba(221,177,133,0.3)" : undefined }}>
                  <button onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-6 p-6 text-left">
                    <span className="text-[18px] font-semibold tracking-tight">{f.q}</span>
                    <motion.span animate={{ rotate: on ? 45 : 0 }} className="grid h-9 w-9 shrink-0 place-items-center rounded-full" style={{ background: on ? "var(--fade)" : "rgba(255,255,255,0.06)" }}>
                      <Plus size={16} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                        <p className="muted px-6 pb-6 text-[16px] leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
