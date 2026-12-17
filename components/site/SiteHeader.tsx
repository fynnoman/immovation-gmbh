"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Logo from "@/components/ui/Logo";
import { SERVICES, img } from "@/lib/site";
import { Arrow } from "@/components/ui/Icons";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div
        onMouseLeave={() => setMega(false)}
        className="mx-auto max-w-[1320px] rounded-[26px] transition-all duration-500"
        style={{
          background: scrolled || mega ? "rgba(21,16,12,0.72)" : "rgba(21,16,12,0)",
          border: `1px solid ${scrolled || mega ? "rgba(255,235,215,0.1)" : "transparent"}`,
          backdropFilter: scrolled || mega ? "blur(24px) saturate(150%)" : "none",
          WebkitBackdropFilter: scrolled || mega ? "blur(24px) saturate(150%)" : "none",
        }}
      >
        <div className="flex h-[60px] items-center justify-between pl-5 pr-2">
          <Logo />
          <nav className="hidden items-center gap-1 text-[14.5px] font-medium lg:flex">
            <button onMouseEnter={() => setMega(true)} onClick={() => setMega((m) => !m)} className="rounded-full px-4 py-2 text-[var(--b-100)] transition-colors hover:bg-white/5">
              Leistungen
            </button>
            {[
              ["Hausmeister", "/leistungen/hausmeisterservice"],
              ["Reinigung", "/leistungen/reinigung"],
              ["Hausverwaltung", "/leistungen/hausverwaltung"],
              ["Unternehmen", "/unternehmen"],
            ].map(([l, h]) => (
              <Link key={h} href={h} onMouseEnter={() => setMega(false)} className="rounded-full px-4 py-2 text-[var(--b-100)]/80 transition-colors hover:bg-white/5 hover:text-white">
                {l}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden md:block">
              <Link href="/kontakt" className="btn btn-light !h-[44px] !px-5 !text-[14px]">
                Angebot anfragen
              </Link>
            </span>
            <button aria-label="Menü" onClick={() => setOpen(true)} className="grid h-[44px] w-[44px] place-items-center rounded-full bg-white/8 lg:hidden">
              <span className="block h-[1.5px] w-4 bg-current shadow-[0_5px_0_currentColor,0_-5px_0_currentColor]" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mega && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="hidden overflow-hidden lg:block"
            >
              <div className="grid grid-cols-3 gap-3 p-3 pt-1">
                {SERVICES.map((s) => (
                  <Link key={s.slug} href={`/leistungen/${s.slug}`} onClick={() => setMega(false)} className="zoom tint group relative h-[210px] overflow-hidden rounded-[20px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img(s.photo, 800)} alt="" className="photo" />
                    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-5">
                      <div>
                        <div className="text-[12px] text-[var(--b-200)]">{s.kicker}</div>
                        <div className="display mt-1 text-[24px]">{s.title}</div>
                      </div>
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur transition-transform duration-500 group-hover:translate-x-1">
                        <Arrow size={16} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-[var(--ink)] p-6"
          >
            <div className="aurora"><span className="a1" /></div>
            <div className="relative flex items-center justify-between">
              <Logo />
              <button aria-label="Schließen" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-xl">
                ×
              </button>
            </div>
            <nav className="relative mt-14 flex flex-col gap-1">
              {[
                ["Start", "/"],
                ["Hausmeisterservice", "/leistungen/hausmeisterservice"],
                ["Reinigung", "/leistungen/reinigung"],
                ["Hausverwaltung", "/leistungen/hausverwaltung"],
                ["Unternehmen", "/unternehmen"],
                ["Kontakt", "/kontakt"],
              ].map(([l, h], i) => (
                <motion.div key={h} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <Link href={h} onClick={() => setOpen(false)} className="display block py-2 text-[40px]">
                    {l}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <Link href="/kontakt" onClick={() => setOpen(false)} className="btn btn-bronze relative mt-auto w-full">
              Angebot anfragen
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
