import Link from "next/link";
import { firm, services, importantLinks, social, nav } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      {/* closing balance strip */}
      <div className="border-b border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow !text-ledger-bright before:!bg-brass">
              Balance carried forward
            </p>
            <h2 className="mt-4 max-w-xl font-display text-3xl text-paper md:text-4xl">
              Let&rsquo;s put your books in order.
            </h2>
          </div>
          <Link
            href="/contact"
            className="btn btn-primary self-start whitespace-nowrap md:self-auto"
          >
            Book a consultation →
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        {/* ledger of contact */}
        <div className="md:col-span-4">
          <p className="font-display text-xl text-paper">{firm.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-paper/65">
            Chartered accountants in Jaipur, balancing the books for individuals,
            corporates and PSUs for {firm.est.toLowerCase()}.
          </p>

          <dl className="mt-7 space-y-3 text-sm">
            <FootRow term="Office" value={firm.address} />
            <FootRow
              term="Phone"
              value={
                <a href={firm.phoneHref} className="hover:text-ledger-bright">
                  {firm.phone}
                </a>
              }
            />
            <FootRow
              term="Email"
              value={
                <a
                  href={`mailto:${firm.email}`}
                  className="hover:text-ledger-bright"
                >
                  {firm.email}
                </a>
              }
            />
          </dl>
        </div>

        <FootCol title="Useful links" className="md:col-span-2">
          {nav.map((n) => (
            <FootLink key={n.label} href={n.href}>
              {n.label}
            </FootLink>
          ))}
          <FootLink href="/terms">Terms of service</FootLink>
          <FootLink href="/privacy">Privacy policy</FootLink>
        </FootCol>

        <FootCol title="Services" className="md:col-span-3">
          {services.slice(0, 8).map((s) => (
            <FootLink key={s.slug} href={`/services#${s.slug}`}>
              {s.name}
            </FootLink>
          ))}
        </FootCol>

        <FootCol title="Important links" className="md:col-span-3">
          {importantLinks.slice(0, 6).map((l) => (
            <FootLink key={l.label} href={l.href} external>
              {l.label}
            </FootLink>
          ))}
        </FootCol>
      </div>

      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/45">
            {firm.copyright}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/60 transition-colors hover:text-ledger-bright"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FootRow({ term, value }: { term: string; value: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <dt className="w-14 shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/40">
        {term}
      </dt>
      <dd className="text-paper/75">{value}</dd>
    </div>
  );
}

function FootCol({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-brass-soft">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FootLink({
  href,
  external = false,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const cls =
    "text-sm text-paper/65 transition-colors hover:text-ledger-bright";
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {children} <span className="text-paper/30">↗</span>
        </a>
      ) : (
        <Link href={href} className={cls}>
          {children}
        </Link>
      )}
    </li>
  );
}
