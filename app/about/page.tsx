import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { firm } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "S R Agiwal & Associates — a Jaipur chartered accountancy firm led by CA Anshul Agiwal, serving individuals, corporates and PSUs for more than a decade.",
};

const values = [
  {
    code: "Dr.",
    title: "Personalised, not packaged",
    body: "Every engagement starts with your numbers, not a template. We size the work to the business in front of us — a freelancer's ITR and a PSU audit are not the same job.",
  },
  {
    code: "Cr.",
    title: "On time, every time",
    body: "Compliance runs on deadlines. We build the calendar backwards from the due date so filings, audits and refunds land early enough to fix surprises.",
  },
  {
    code: "Bal.",
    title: "Plain answers",
    body: "You get the position in language you can act on — what to do, by when, and what it costs — without the jargon that hides the actual decision.",
  },
];

const figures = [
  { figure: "10+", label: "Years in practice" },
  { figure: "9", label: "Service lines" },
  { figure: "PSU → SME", label: "Clients served" },
  { figure: "Jaipur", label: "Home office, anywhere reach" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="The firm"
        title={
          <>
            A trusted financial consultant,{" "}
            <span className="italic text-ledger">decade on decade.</span>
          </>
        }
        intro={`${firm.name} has served individuals, corporates, PSUs and business houses for more than a decade — a single desk you can bring tax, compliance and growth questions to.`}
      />

      {/* narrative */}
      <section className="section">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal className="space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>
              {firm.name} is a trusted financial consultant and has served a wide
              range of clients across various sectors&mdash;including individuals,
              corporates, PSUs and business houses&mdash;for more than a decade.
            </p>
            <p>
              We offer a wide range of consultations not only in GST, Income Tax
              and Corporate laws, but also provide Management Consultancy,
              Business Automation Advisory, Investment and Financial Planning, and
              services in Data &amp; Analytics&mdash;for each and every business
              size.
            </p>
            <p>
              The practice is led by {firm.principal}, working with a team that
              treats your books as a live record to be kept clean&mdash;not a
              once-a-year scramble. From strategy to delivery, the aim is the
              same: on time, every time.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="sheet rounded-sm p-7">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brass">
                Principal
              </p>
              <p className="mt-3 font-display text-2xl text-ink">
                {firm.principal}
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                Chartered Accountant · Founder
              </p>
              <div className="my-6 h-px bg-sage" />
              <dl className="grid grid-cols-2 gap-6">
                {figures.map((f) => (
                  <div key={f.label}>
                    <dt className="font-mono text-2xl font-semibold tabular-nums text-ledger">
                      {f.figure}
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-ink-soft">
                      {f.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* values as a ledger */}
      <section className="border-y border-sage bg-paper-deep section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow">How we work</p>
          <h2 className="mt-5 max-w-xl font-display text-4xl text-ink sm:text-[2.75rem]">
            Three entries that never change.
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-sage bg-sage md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90} className="bg-card p-7">
                <span className="font-mono text-sm text-brass">{v.code}</span>
                <h3 className="mt-3 font-display text-xl text-ink">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {v.body}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12">
            <Link href="/contact" className="btn btn-primary">
              Book a consultation →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
