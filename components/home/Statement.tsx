"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

const text =
  "Wir übernehmen Verantwortung für Ihr Gebäude. Technik, Sauberkeit und Verwaltung aus einer Hand, mit festen Ansprechpartnern und nachvollziehbaren Abläufen. Damit Ihre Immobilie ihren Wert behält und Sie den Kopf frei haben.";

function Word({ w, i, n, p, hl }: { w: string; i: number; n: number; p: MotionValue<number>; hl: boolean }) {
  const start = i / n;
  const o = useTransform(p, [start - 0.04, start + 0.04], [0.16, 1]);
  return (
    <motion.span style={{ opacity: o }} className="inline-block pr-[0.26em]">
      <span className={hl ? "text-fade" : ""}>{w}</span>
    </motion.span>
  );
}

export default function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.45"] });
  const words = text.split(" ");
  const highlight = new Set(["Verantwortung", "Hand,", "Wert"]);

  return (
    <section className="dark py-20 md:py-44">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3"><span className="label">Unser Anspruch</span></div>
        <div ref={ref} className="display lg:col-span-9" style={{ fontSize: "clamp(30px, 3.7vw, 60px)", lineHeight: 1.12, letterSpacing: "-0.03em" }}>
          {words.map((w, i) => (
            <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} hl={highlight.has(w)} />
          ))}
        </div>
      </div>
    </section>
  );
}
