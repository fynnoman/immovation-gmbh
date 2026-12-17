const words = [
  "Unterhaltsreinigung", "Hausmeisterservice", "WEG-Verwaltung", "Treppenhausreinigung", "Winterdienst",
  "Glasreinigung", "Mietverwaltung", "Grünpflege", "Büroreinigung", "Haustechnik", "Grundreinigung", "Sondereigentum",
];

export default function Marquee() {
  const row = (
    <div className="marquee-track" aria-hidden>
      {words.map((w) => (
        <span key={w} className="display flex items-center gap-[14px] whitespace-nowrap text-[clamp(28px,3.4vw,48px)] text-[var(--b-100)]/85">
          {w}
          <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: "var(--fade)" }} />
        </span>
      ))}
    </div>
  );
  return (
    <section className="border-y border-[var(--line-d)] py-8">
      <div className="marquee">{row}{row}</div>
    </section>
  );
}
