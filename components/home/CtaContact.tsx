import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { SITE, img, PHOTOS } from "@/lib/site";
import { Arrow } from "@/components/ui/Icons";

export default function CtaContact() {
  return (
    <section className="relative overflow-hidden text-[var(--paper)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img loading="lazy" decoding="async" src={img(PHOTOS.apartmentsBlue, 2200)} alt="" className="photo" style={{ filter: "grayscale(1) contrast(1.1)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(120deg, rgba(46,28,16,0.97) 0%, rgba(109,68,38,0.9) 50%, rgba(168,116,63,0.82) 100%)" }} />
      <div className="wrap relative grid gap-12 py-20 md:py-36 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <span className="label !text-[var(--b-300)]">Kontakt</span>
          <h2 className="display h-lg mt-6">Lernen wir Ihr Objekt kennen.</h2>
          <p className="lead mt-6 max-w-[520px] text-[rgba(246,242,236,0.78)]">Kostenlose Objektbegehung, klares Angebot, ein Ansprechpartner. Wir melden uns persönlich.</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="grid gap-px bg-[rgba(246,242,236,0.2)]">
            <a href={SITE.phoneHref} className="group flex items-center justify-between bg-[rgba(23,17,12,0.35)] p-5 md:p-6 transition-colors hover:bg-[rgba(23,17,12,0.6)]">
              <span><span className="block text-[12.5px] text-[var(--b-300)]">Telefon</span><span className="display text-[22px] md:text-[26px]">{SITE.phone}</span></span>
              <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
            </a>
            <a href={`mailto:${SITE.email}`} className="group flex items-center justify-between bg-[rgba(23,17,12,0.35)] p-5 md:p-6 transition-colors hover:bg-[rgba(23,17,12,0.6)]">
              <span><span className="block text-[12.5px] text-[var(--b-300)]">E-Mail</span><span className="display text-[22px] md:text-[26px]">{SITE.email}</span></span>
              <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
            </a>
            <Link href="/kontakt" className="btn btn-paper !h-[64px] w-full !rounded-none">Anfrage stellen <Arrow className="arr" /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
