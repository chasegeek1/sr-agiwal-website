/* Consistent inner-page masthead: a ruled band carrying an account-code
   eyebrow, a display title and a short standfirst. */
export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-sage">
      <div className="ruled pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-6 max-w-3xl font-display text-[2.4rem] font-semibold leading-[1.04] tracking-tight text-ink sm:text-[3.25rem]">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
