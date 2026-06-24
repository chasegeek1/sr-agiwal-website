import Link from "next/link";
import { HeroSlider } from "@/components/hero-slider";
import { ServiceSelector } from "@/components/service-selector";
import { Reveal } from "@/components/reveal";
import { GalleryStrip } from "@/components/gallery-strip";
import {
  firm,
  services,
  pillars,
  knowledgeBank,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden border-b border-sage">
        <div className="ruled pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-24">
          <div>
            <p className="eyebrow">Chartered Accountants · Jaipur</p>
            <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.02] tracking-tight text-ink sm:text-6xl">
              Tax, GST and audit&mdash;
              <span className="block italic text-ledger">
                balanced to the last rupee.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Book a consultation with {firm.principal}
              {" "}and team for income tax, GST, audit and the next stage of
              business growth&mdash;wherever you operate, filed on time, every
              time.
            </p>

            <div className="mt-8 max-w-xl">
              <ServiceSelector />
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              <HeroStat figure="10+ yrs" label="In practice" />
              <HeroStat figure="9" label="Service lines" />
              <HeroStat figure="PSU → SME" label="Clients served" />
            </dl>
          </div>

          <div className="lg:pl-6">
            <HeroSlider />
          </div>
        </div>
      </section>

      {/* ===================== PILLARS ===================== */}
      <section className="border-b border-sage bg-card">
        <div className="mx-auto grid max-w-7xl gap-px bg-sage sm:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 90}
              className="bg-card px-6 py-10 sm:px-8"
            >
              <span className="font-mono text-xs text-brass">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-2xl text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {p.line}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== ABOUT ===================== */}
      <section className="section">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">The firm</p>
            <h2 className="mt-5 font-display text-4xl text-ink sm:text-[2.75rem]">
              A trusted financial consultant for more than a decade.
            </h2>
          </Reveal>
          <Reveal delay={120} className="space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>
              {firm.name} is a trusted financial consultant and has served a wide
              range of clients across various sectors&mdash;including individuals,
              corporates, PSUs and business houses&mdash;for {firm.est.toLowerCase()}.
            </p>
            <p>
              We offer consultations not only in GST, Income Tax and Corporate
              laws, but also Management Consultancy, Business Automation Advisory,
              Investment and Financial Planning, and Data &amp; Analytics&mdash;for
              every business size.
            </p>
            <p className="flex items-center gap-3 pt-2 font-mono text-sm uppercase tracking-[0.16em] text-ledger">
              <span className="h-px w-8 bg-brass" />
              {firm.tagline}
            </p>
            <div className="pt-3">
              <Link href="/about" className="btn btn-ghost">
                Read the firm&rsquo;s story →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== SERVICES LEDGER ===================== */}
      <section className="border-y border-sage bg-paper-deep section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">The service ledger</p>
              <h2 className="mt-5 max-w-xl font-display text-4xl text-ink sm:text-[2.75rem]">
                Nine lines of work, one set of clean books.
              </h2>
            </div>
            <Link
              href="/services"
              className="font-mono text-sm text-ledger underline-offset-4 hover:underline"
            >
              View all services →
            </Link>
          </div>

          <div className="mt-12 overflow-hidden rounded-sm border border-sage bg-card">
            {services.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services#${s.slug}`}
                className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-b border-sage px-5 py-5 transition-colors last:border-b-0 hover:bg-sage-soft sm:grid-cols-[4rem_minmax(0,14rem)_1fr_auto] sm:gap-6 sm:px-8"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <span className="font-mono text-sm text-brass">{s.code}</span>
                <span className="font-display text-lg text-ink">{s.name}</span>
                <span className="hidden text-sm text-ink-soft sm:block">
                  {s.blurb}
                </span>
                <span className="font-mono text-ledger transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== KNOWLEDGE BANK ===================== */}
      <section className="section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Knowledge bank</p>
              <h2 className="mt-5 max-w-lg font-display text-4xl text-ink sm:text-[2.75rem]">
                Notes from the desk, when the rules change.
              </h2>
            </div>
            <Link
              href="/knowledge-bank"
              className="font-mono text-sm text-ledger underline-offset-4 hover:underline"
            >
              All articles →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {knowledgeBank.slice(0, 3).map((a, i) => (
              <Reveal key={a.title} delay={i * 100}>
                <Link
                  href="/knowledge-bank"
                  className="sheet group flex h-full flex-col rounded-sm p-6 transition-transform hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.14em]">
                    <span className="text-ledger">{a.topic}</span>
                    <span className="text-ink-soft">{a.read}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl leading-snug text-ink">
                    {a.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                    {a.excerpt}
                  </p>
                  <span className="mt-5 font-mono text-xs text-ledger">
                    Read note →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== GALLERY ===================== */}
      <section className="border-t border-sage bg-ink section text-paper">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow !text-ledger-bright before:!bg-brass">
            Office moments
          </p>
          <h2 className="mt-5 max-w-xl font-display text-4xl text-paper sm:text-[2.75rem]">
            A working practice, not a call centre.
          </h2>
          <p className="mt-4 max-w-md text-paper/60">
            Filing seasons, audit walkthroughs and the occasional celebration
            from the Jaipur office&mdash;a contact sheet of the people behind your
            books.
          </p>
          <div className="mt-12">
            <GalleryStrip />
          </div>
        </div>
      </section>
    </>
  );
}

function HeroStat({ figure, label }: { figure: string; label: string }) {
  return (
    <div>
      <dt className="font-mono text-xl font-semibold tabular-nums text-ink">
        {figure}
      </dt>
      <dd className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-soft">
        {label}
      </dd>
    </div>
  );
}
