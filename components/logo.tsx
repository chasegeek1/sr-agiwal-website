import Link from "next/link";

/* The mark: a ruled ledger leaf with an audit tick struck through it —
   the firm's whole craft (entries reconciled, then ticked) in one glyph. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3"
      aria-label="S R Agiwal & Associates — home"
    >
      <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center">
        <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
          <rect
            x="4.5"
            y="3.5"
            width="31"
            height="33"
            rx="1.5"
            fill="var(--color-card)"
            stroke="var(--color-ink)"
            strokeWidth="1.4"
          />
          <line x1="12.5" y1="4" x2="12.5" y2="36" stroke="var(--color-rust)" strokeWidth="0.8" opacity="0.55" />
          {[12, 18, 24, 30].map((y) => (
            <line key={y} x1="15" y1={y} x2="31" y2={y} stroke="var(--color-sage)" strokeWidth="0.8" />
          ))}
          <path
            d="M14 22.5 L18.5 28 L30 12.5"
            fill="none"
            stroke="var(--color-ledger)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="tick group-hover:[stroke:var(--color-ledger-deep)]"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.05rem] font-semibold tracking-tight text-ink">
            S R Agiwal
          </span>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-ink-soft">
            &amp; Associates
          </span>
        </span>
      )}
    </Link>
  );
}
