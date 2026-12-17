"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";
import { Arrow } from "@/components/ui/Icons";

const topics = ["Hausmeisterservice", "Reinigung", "Hausverwaltung", "Alles aus einer Hand"];

export default function ContactForm() {
  const [sel, setSel] = useState<string[]>(["Alles aus einer Hand"]);
  const toggle = (t: string) => setSel((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get("name")}`,
      `Firma / Objekt: ${d.get("objekt") || "-"}`,
      `E-Mail: ${d.get("email")}`,
      `Interesse: ${sel.join(", ") || "-"}`,
      "",
      `${d.get("msg") || ""}`,
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Anfrage über die Website")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <div className="mb-3 text-[13px] text-white/55">Wobei dürfen wir helfen?</div>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => {
            const on = sel.includes(t);
            return (
              <button
                type="button"
                key={t}
                onClick={() => toggle(t)}
                className="rounded-full px-4 py-2.5 text-[14px] font-medium transition-all duration-300"
                style={{
                  background: on ? "var(--fade)" : "rgba(255,245,235,0.06)",
                  border: `1px solid ${on ? "transparent" : "rgba(255,235,215,0.1)"}`,
                  color: on ? "#fff" : "var(--b-100)",
                }}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid gap-3 pt-3 sm:grid-cols-2">
        <input required name="name" className="field" placeholder="Ihr Name" autoComplete="name" />
        <input required type="email" name="email" className="field" placeholder="E-Mail" autoComplete="email" />
      </div>
      <input name="objekt" className="field" placeholder="Firma oder Objekt (optional)" />
      <textarea name="msg" className="field" placeholder="Erzählen Sie uns kurz von Ihrem Objekt" />
      <button className="btn btn-bronze w-full !h-[58px] !text-[16px]">
        Anfrage senden <Arrow className="arr" />
      </button>
      <p className="pt-1 text-center text-[12.5px] text-white/40">Unverbindlich. Wir melden uns persönlich bei Ihnen.</p>
    </form>
  );
}
