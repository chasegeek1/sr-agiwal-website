export function LegalProse({
  sections,
}: {
  sections: { h: string; p: string }[];
}) {
  return (
    <section className="section">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="divide-y divide-sage">
          {sections.map((s) => (
            <div
              key={s.h}
              className="grid gap-3 py-8 md:grid-cols-[10rem_1fr] md:gap-8"
            >
              <h2 className="font-mono text-sm uppercase tracking-[0.1em] text-ledger">
                {s.h}
              </h2>
              <p className="text-base leading-relaxed text-ink-soft">{s.p}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 font-mono text-xs text-ink-soft">
          Last updated · 2023. This page is a plain-language summary, not a
          substitute for the engagement letter.
        </p>
      </div>
    </section>
  );
}
