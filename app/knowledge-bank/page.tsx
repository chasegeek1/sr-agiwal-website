import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { knowledgeBank, importantLinks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Knowledge Bank",
  description:
    "Working notes on GST, income tax and corporate law from S R Agiwal & Associates — written when the rules change.",
};

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${d} ${months[Number(m) - 1]} ${y}`;
}

export default function KnowledgeBankPage() {
  return (
    <>
      <PageHeader
        eyebrow="Knowledge bank"
        title={
          <>
            Notes from the desk,{" "}
            <span className="italic text-ledger">when the rules change.</span>
          </>
        }
        intro="Plain-language explainers on the compliance changes that actually affect how you file. No theory you can't use."
      />

      <section className="section">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_18rem] lg:gap-16">
          {/* article list */}
          <div className="divide-y divide-sage">
            {knowledgeBank.map((a, i) => (
              <Reveal key={a.title} delay={i * 60}>
                <article className="group grid gap-2 py-8 md:grid-cols-[7rem_1fr] md:gap-8">
                  <div className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-soft">
                    <span className="block text-ledger">{a.topic}</span>
                    <span className="mt-1 block">{formatDate(a.date)}</span>
                    <span className="mt-1 block text-brass">{a.read}</span>
                  </div>
                  <div>
                    <h2 className="font-display text-2xl leading-snug text-ink transition-colors group-hover:text-ledger">
                      <a href="#">{a.title}</a>
                    </h2>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
                      {a.excerpt}
                    </p>
                    <a
                      href="#"
                      className="mt-4 inline-block font-mono text-xs text-ledger underline-offset-4 hover:underline"
                    >
                      Read the full note →
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* sidebar: important links */}
          <aside className="lg:pt-2">
            <div className="sheet sticky top-24 rounded-sm p-6">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brass">
                Important links
              </p>
              <p className="mt-2 text-sm text-ink-soft">
                The official portals we work in, day to day.
              </p>
              <ul className="mt-5 space-y-1">
                {importantLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border-b border-sage/60 py-2.5 text-sm text-ink transition-colors hover:text-ledger"
                    >
                      {l.label}
                      <span className="text-brass">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
