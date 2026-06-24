import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { firm, social } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a consultation with S R Agiwal & Associates, Jaipur. Call +91 77377 11604 or send an enquiry.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Book a consultation"
        title={
          <>
            Bring us the deadline.{" "}
            <span className="italic text-ledger">We&rsquo;ll bring the order.</span>
          </>
        }
        intro="Tell us what you're working to — a notice, a filing, an audit, a plan — and we'll come back within one working day."
      />

      <section className="section">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <Suspense fallback={<div className="sheet rounded-sm p-8 text-ink-soft">Loading form…</div>}>
            <ContactForm />
          </Suspense>

          <aside className="space-y-8">
            <DetailBlock term="Office">
              <p className="text-ink">{firm.address}</p>
            </DetailBlock>
            <DetailBlock term="Phone">
              <a href={firm.phoneHref} className="text-ink hover:text-ledger">
                {firm.phone}
              </a>
            </DetailBlock>
            <DetailBlock term="Email">
              <a
                href={`mailto:${firm.email}`}
                className="break-all text-ink hover:text-ledger"
              >
                {firm.email}
              </a>
            </DetailBlock>
            <DetailBlock term="Hours">
              <p className="text-ink">Mon–Sat · 10:00–19:00 IST</p>
            </DetailBlock>
            <DetailBlock term="Elsewhere">
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs uppercase tracking-[0.12em] text-ledger hover:text-ledger-deep"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </DetailBlock>
          </aside>
        </div>
      </section>
    </>
  );
}

function DetailBlock({
  term,
  children,
}: {
  term: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-l-2 border-brass pl-4">
      <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brass">
        {term}
      </p>
      <div className="mt-1.5 text-sm leading-relaxed">{children}</div>
    </div>
  );
}
