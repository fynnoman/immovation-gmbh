"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Logo from "@/components/ui/Logo";
import { SERVICES, SITE, img } from "@/lib/site";
import { Arrow } from "@/components/ui/Icons";

const ease = [0.16, 1, 0.3, 1] as const;

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [hover, setHover] = useState(0);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={() => setMega(false)}>
      {/* Topbar */}
      <div
        className="dark overflow-hidden text-[12.5px] transition-all duration-500"
        style={{ height: scrolled ? 0 : 38 }}
      >
        <div className="wrap flex h-[38px] items-center justify-between">
          <span className="muted hidden sm:block">{SITE.legal} · Facility Services im {SITE.region}</span>
          <span className="muted sm:hidden">{SITE.legalShort}</span>
          <span className="flex items-center gap-6">
            <a href={SITE.phoneHref} className="transition-colors hover:text-[var(--b-300)]">{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="hidden transition-colors hover:text-[var(--b-300)] md:inline">{SITE.email}</a>
          </span>
        </div>
      </div>

      {/* Main bar */}
      <div
        className="transition-all duration-500"
        style={{
          background: scrolled || mega ? "rgba(246,242,236,0.96)" : "rgba(246,242,236,0.9)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="wrap flex h-[64px] items-center justify-between md:h-[76px]">
          <Logo />
          <nav className="hidden h-full items-center text-[15px] font-medium lg:flex">
            <button
              onMouseEnter={() => setMega(true)}
              onClick={() => setMega((m) => !m)}
              className="relative flex h-full items-center gap-1.5 px-5"
            >
              Leistungen
              <span className="text-[10px] transition-transform duration-300" style={{ transform: mega ? "rotate(180deg)" : "none" }}>▾</span>
              <span className="absolute inset-x-5 bottom-0 h-[2px] origin-left transition-transform duration-500" style={{ background: "var(--fade)", transform: `scaleX(${mega ? 1 : 0})` }} />
            </button>
            {[
              ["Unternehmen", "/unternehmen"],
              ["Einsatzgebiet", "/einsatzgebiet"],
              ["Kontakt", "/kontakt"],
            ].map(([l, h]) => (
              <Link key={h} href={h} onMouseEnter={() => setMega(false)} className="group relative flex h-full items-center px-5">
                {l}
                <span className="absolute inset-x-5 bottom-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: "var(--fade)" }} />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden md:block">
              <Link href="/kontakt" className="btn btn-ink !h-[46px] !px-5 !text-[14px]">
                Objektbegehung anfragen <Arrow size={16} className="arr" />
              </Link>
            </span>
            <button aria-label="Menü öffnen" onClick={() => setOpen(true)} className="grid h-[46px] w-[46px] place-items-center border border-[var(--line)] lg:hidden" style={{ borderRadius: 3 }}>
              <span className="block h-[1.5px] w-4 bg-current shadow-[0_5px_0_currentColor,0_-5px_0_currentColor]" />
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {mega && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.55, ease }}
              className="hidden overflow-hidden lg:block"
            >
              <div className="wrap grid grid-cols-[1.1fr_1fr] gap-10 border-t border-[var(--line)] py-10">
                <div>
                  <div className="label">Leistungen</div>
                  <div className="mt-6">
                    {SERVICES.map((s, i) => (
                      <Link
                        key={s.slug}
                        href={`/leistungen/${s.slug}`}
                        onMouseEnter={() => setHover(i)}
                        onClick={() => setMega(false)}
                        className="group flex items-center justify-between border-b border-[var(--line)] py-5"
                      >
                        <span>
                          <span className="display block text-[34px] transition-colors duration-300" style={{ color: hover === i ? "var(--b-600)" : undefined }}>{s.title}</span>
                          <span className="muted mt-1 block text-[14px]">{s.kicker}</span>
                        </span>
                        <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="relative h-[330px] overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <motion.img
                      key={hover}
                      src={img(SERVICES[hover].photo, 1100)}
                      alt=""
                      className="photo warm"
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease }}
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0" style={{ background: "var(--fade-v)" }} />
                  <div className="absolute bottom-6 left-6 right-6 text-[var(--paper)]">
                    <div className="display text-[26px]">{SERVICES[hover].claim}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
            className="dark fixed inset-0 z-[60] flex flex-col overflow-y-auto p-5 pb-[max(20px,env(safe-area-inset-bottom))]"
          >
            <div className="flex items-center justify-between">
              <Logo light />
              <button aria-label="Menü schließen" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center border border-[var(--line-d)] text-xl" style={{ borderRadius: 3 }}>×</button>
            </div>
            <nav className="mt-12 flex flex-col">
              {[
                ["Startseite", "/"],
                ["Hausmeisterservice", "/leistungen/hausmeisterservice"],
                ["Reinigung", "/leistungen/reinigung"],
                ["Hausverwaltung", "/leistungen/hausverwaltung"],
                ["Unternehmen", "/unternehmen"],
                ["Einsatzgebiet", "/einsatzgebiet"],
                ["Kontakt", "/kontakt"],
              ].map(([l, h], i) => (
                <motion.div key={h} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + 0.05 * i, duration: 0.6, ease }}>
                  <Link href={h} onClick={() => setOpen(false)} className="display hair-b block py-3.5 text-[30px]">{l}</Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto grid gap-2">
              <a href={SITE.phoneHref} className="btn btn-line w-full">{SITE.phone}</a>
              <Link href="/kontakt" onClick={() => setOpen(false)} className="btn btn-paper w-full">Objektbegehung anfragen</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
