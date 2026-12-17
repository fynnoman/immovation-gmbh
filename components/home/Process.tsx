import Reveal from "@/components/ui/Reveal";

const steps = [
  { t: "Erstgespräch", s: "Sie schildern Objekt und Bedarf. Wir hören zu und stellen die richtigen Fragen." },
  { t: "Objektbegehung", s: "Wir sehen uns alles vor Ort an. Kostenlos und unverbindlich." },
  { t: "Angebot", s: "Ein klares Leistungsverzeichnis mit festen Intervallen und transparenten Kosten." },
  { t: "Start", s: "Wir übernehmen, organisieren die Übergabe und sind ab Tag eins für Sie da." },
];

export default function Process() {
  return (
    <section className="relative py-28 md:py-40">
      <div className="wrap">
        <Reveal className="max-w-[760px]">
          <span className="eyebrow"><i />Ablauf</span>
          <h2 className="display h-lg mt-6">In vier Schritten<br /><span className="text-fade">bestens betreut.</span></h2>
        </Reveal>
        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.08}>
              <div className="card-d group relative h-full overflow-hidden p-7 transition-colors duration-500 hover:border-[rgba(221,177,133,0.35)]">
                <div className="absolute -right-6 -top-10 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-60" style={{ background: "var(--b-500)" }} />
                <div className="display text-fade text-[88px] leading-none">{i + 1}</div>
                <div className="mt-2 h-px w-full bg-[var(--line-d)]" />
                <div className="display mt-6 text-[26px]">{s.t}</div>
                <p className="muted mt-3 text-[15px] leading-relaxed">{s.s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
