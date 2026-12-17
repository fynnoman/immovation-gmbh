"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";
import { Arrow, Check } from "@/components/ui/Icons";

const topics = ["Hausmeisterservice", "Reinigung", "Hausverwaltung", "Alles aus einer Hand"];

export default function ContactForm() {
  const [sel, setSel] = useState<string[]>(["Alles aus einer Hand"]);
  const toggle = (t: string) => setSel((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get("name")}`,
      `Telefon: ${d.get("tel") || "-"}`,
      `E-Mail: ${d.get("email")}`,
      `Firma / Objekt: ${d.get("objekt") || "-"}`,
      `Interesse: ${sel.join(", ") || "-"}`,
      "",
      `${d.get("msg") || ""}`,
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Anfrage über die Website")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="pb-3">
        <div className="mb-3 text-[14px] font-semibold">Wobei dürfen wir helfen?</div>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => {
            const on = sel.includes(t);
            return (
              <button
                type="button"
                key={t}
                onClick={() => toggle(t)}
                className="inline-flex h-11 items-center gap-2 border px-4 text-[14px] font-medium transition-all duration-300"
                style={{ borderRadius: 3, background: on ? "var(--ink)" : "#fff", color: on ? "var(--paper)" : "var(--ink)", borderColor: on ? "var(--ink)" : "var(--line)" }}
              >
                {on && <Check size={13} />} {t}
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input required name="name" className="field" placeholder="Name *" autoComplete="name" />
        <input name="tel" className="field" placeholder="Telefon" autoComplete="tel" />
      </div>
      <input required type="email" name="email" className="field" placeholder="E-Mail *" autoComplete="email" />
      <input name="objekt" className="field" placeholder="Firma oder Objektadresse" />
      <textarea name="msg" className="field" placeholder="Ihre Nachricht" />
      <button className="btn btn-ink w-full !h-[58px]">Anfrage senden <Arrow className="arr" /></button>
      <p className="muted pt-1 text-[12.5px]">Unverbindlich. Mit dem Absenden öffnet sich Ihr E-Mail-Programm. Hinweise zum Datenschutz finden Sie in unserer Datenschutzerklärung.</p>
    </form>
  );
}
