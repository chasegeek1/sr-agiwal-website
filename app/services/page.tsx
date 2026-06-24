import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "GST, income tax, audit, accounting, corporate law, management consultancy, business automation, data & analytics and financial planning — from S R Agiwal & Associates, Jaipur.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The service ledger"
        title={
          <>
            Nine lines of work,{" "}
            <span className="italic text-ledger">one clean set of books.</span>
          </>
        }
        intro="From a single GST return to a full statutory audit, every engagement is posted, reconciled and signed off the same disciplined way."
      />

      {/* index */}
      <section className="border-b border-sage bg-card">
        <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 py-2">
            {services.map((s) => (
              <li key={s.slug}>
                <a
                  href={`#${s.slug}`}
                  className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-soft transition-colors hover:text-ledger"
                >
                  <span className="text-brass">{s.code}</span> {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* entries */}
      <section className="section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="divide-y divide-sage">
            {services.map((s) => (
              <article
                key={s.slug}
                id={s.slug}
                className="grid scroll-mt-28 gap-6 py-12 md:grid-cols-[5rem_1fr_minmax(0,28rem)] md:gap-10"
              >
                <span className="font-mono text-3xl text-brass">{s.code}</span>
                <div>
                  <h2 className="font-display text-3xl text-ink">{s.name}</h2>
                  <p className="mt-2 font-mono text-sm text-ledger">
                    {s.blurb}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-5">
                  <p className="text-lg leading-relaxed text-ink-soft">
                    {s.detail}
                  </p>
                  <Link
                    href={`/contact?service=${s.slug}`}
                    className="btn btn-ghost"
                  >
                    Enquire about {s.name.toLowerCase()} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
