export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="light min-h-screen pb-28 pt-[150px]">
      <div className="wrap max-w-[860px]">
        <h1 className="display h-lg">{title}</h1>
        <div className="legal mt-12">{children}</div>
      </div>
    </section>
  );
}
