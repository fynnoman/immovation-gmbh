import Link from "next/link";
import { SITE, SERVICES } from "@/lib/site";
import Logo from "@/components/ui/Logo";

export default function SiteFooter() {
  return (
    <footer className="dark">
      <div className="wrap pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-[var(--line-d)] pb-14 md:grid-cols-12 md:gap-12 md:pb-16">
          <div className="col-span-2 md:col-span-4">
            <Logo light />
            <p className="muted mt-6 max-w-[320px] text-[15px] leading-relaxed">
              Hausmeisterservice, Reinigung und Hausverwaltung aus einer Hand. Für Immobilien im gesamten {SITE.region}.
            </p>
          </div>
          <FCol title="Leistungen" className="md:col-span-2">
            {SERVICES.map((s) => <FLink key={s.slug} href={`/leistungen/${s.slug}`}>{s.title}</FLink>)}
          </FCol>
          <FCol title="Unternehmen" className="md:col-span-2">
            <FLink href="/unternehmen">Über uns</FLink>
            <FLink href="/#ablauf">Ablauf</FLink>
            <FLink href="/einsatzgebiet">Einsatzgebiet</FLink>
            <FLink href="/kontakt">Kontakt</FLink>
          </FCol>
          <FCol title="Kontakt" className="col-span-2 md:col-span-2">
            <a href={SITE.phoneHref} className="muted hover:text-[var(--paper)]">{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="muted hover:text-[var(--paper)]">{SITE.email}</a>
            <span className="muted">{SITE.city} · {SITE.region}</span>
          </FCol>
          <FCol title="Rechtliches" className="md:col-span-2">
            <FLink href="/impressum">Impressum</FLink>
            <FLink href="/datenschutz">Datenschutz</FLink>
          </FCol>
        </div>
        <div className="flex flex-col justify-between gap-2 pb-28 pt-7 md:pb-7 text-[13px] text-[rgba(246,242,236,0.45)] md:flex-row">
          <span>© {new Date().getFullYear()} {SITE.legal}</span>
          <span>Facility Services · {SITE.city} · {SITE.region}</span>
        </div>
      </div>
    </footer>
  );
}

function FCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="mb-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--b-300)]">{title}</div>
      <div className="flex flex-col gap-3 text-[15px]">{children}</div>
    </div>
  );
}
function FLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="muted transition-colors hover:text-[var(--paper)]">{children}</Link>;
}
