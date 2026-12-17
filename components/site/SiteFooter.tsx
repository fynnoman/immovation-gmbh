import Link from "next/link";
import { SITE, SERVICES } from "@/lib/site";
import { LogoMark } from "@/components/ui/Logo";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--line-d)] bg-[var(--ink)] pt-20">
      <div className="wrap relative z-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <LogoMark size={34} />
            <p className="muted mt-6 max-w-[320px] text-[15px] leading-relaxed">
              Hausmeisterservice, Reinigung und Hausverwaltung aus einer Hand. Für Objekte im gesamten {SITE.region}.
            </p>
          </div>
          <div>
            <div className="mb-4 text-[13px] text-[var(--b-300)]">Leistungen</div>
            <ul className="space-y-3 text-[15px]">
              {SERVICES.map((s) => (
                <li key={s.slug}><Link className="muted transition-colors hover:text-white" href={`/leistungen/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-4 text-[13px] text-[var(--b-300)]">Unternehmen</div>
            <ul className="space-y-3 text-[15px]">
              <li><Link className="muted hover:text-white" href="/unternehmen">Über uns</Link></li>
              <li><Link className="muted hover:text-white" href="/kontakt">Kontakt</Link></li>
              <li><Link className="muted hover:text-white" href="/impressum">Impressum</Link></li>
              <li><Link className="muted hover:text-white" href="/datenschutz">Datenschutz</Link></li>
            </ul>
          </div>
          <div>
            <div className="mb-4 text-[13px] text-[var(--b-300)]">Kontakt</div>
            <ul className="space-y-3 text-[15px]">
              <li><a className="muted hover:text-white" href={SITE.phoneHref}>{SITE.phone}</a></li>
              <li><a className="muted hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li className="muted">{SITE.city} · {SITE.region}</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-[var(--line-d)] py-6 text-[13px] text-[var(--b-100)]/45 md:flex-row">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <span>Facility Services · {SITE.region}</span>
        </div>
      </div>
      <div
        aria-hidden
        className="display pointer-events-none -mb-[0.2em] select-none text-center text-fade"
        style={{ fontSize: "clamp(70px, 18.5vw, 300px)", lineHeight: 0.8, opacity: 0.9 }}
      >
        immovation
      </div>
      <div className="aurora" style={{ top: "40%" }}><span className="a3" /></div>
    </footer>
  );
}
