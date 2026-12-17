export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="min-h-screen pb-28 pt-[160px]">
      <div className="wrap max-w-[900px]">
        <span className="label">Rechtliches</span>
        <h1 className="display h-lg mt-6">{title}</h1>
        <div className="legal mt-12 border-t border-[var(--ink)] pt-4">{children}</div>
      </div>
    </section>
  );
}
