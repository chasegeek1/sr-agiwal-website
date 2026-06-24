"use client";

import { useEffect, useRef, useState } from "react";

/* The signature element: a statement of services that posts its lines
   one by one on load and tallies to a balanced figure, finished with an
   audit tick. The firm's whole craft — entries reconciled, then signed. */

type Entry = { account: string; ref: string; figure: number };

const ENTRIES: Entry[] = [
  { account: "GST returns filed", ref: "GSTR", figure: 4200 },
  { account: "Income-tax & TDS", ref: "ITR", figure: 3100 },
  { account: "Statutory & internal audits", ref: "AUD", figure: 980 },
  { account: "Companies handled", ref: "ROC", figure: 540 },
  { account: "Years of practice", ref: "EST", figure: 10 },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

export function HeroLedger() {
  const reduced = useReducedMotion();
  const [posted, setPosted] = useState(0); // how many lines have posted
  const [balanced, setBalanced] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (reduced) {
      setPosted(ENTRIES.length);
      setBalanced(true);
      return;
    }
    let i = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const step = () => {
      i += 1;
      setPosted(i);
      if (i < ENTRIES.length) {
        timers.push(setTimeout(step, 420));
      } else {
        timers.push(setTimeout(() => setBalanced(true), 520));
      }
    };
    timers.push(setTimeout(step, 600));
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  return (
    <div className="sheet relative rounded-sm">
      {/* statement header */}
      <div className="flex items-center justify-between border-b border-sage px-5 py-3.5">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink-soft">
          Statement of work
        </p>
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink-soft">
          FY ending · ongoing
        </p>
      </div>

      {/* column headings */}
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-5 pb-2 pt-4">
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-brass">
          Ref
        </span>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-brass">
          Account
        </span>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-brass">
          Posted
        </span>
      </div>

      {/* ruled body */}
      <div className="ruled px-5">
        <ul role="list">
          {ENTRIES.map((e, idx) => {
            const isPosted = idx < posted;
            return (
              <li
                key={e.ref}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-4"
                style={{ height: "2.5rem" }}
              >
                <span
                  className={`font-mono text-[0.7rem] transition-colors ${
                    isPosted ? "text-brass" : "text-sage"
                  }`}
                >
                  {e.ref}
                </span>
                <span
                  className={`text-sm transition-colors ${
                    isPosted ? "text-ink" : "text-sage"
                  }`}
                >
                  {e.account}
                </span>
                <span className="text-right">
                  {isPosted ? (
                    <CountUp
                      target={e.figure}
                      animate={!reduced}
                      className="font-mono text-sm font-medium tabular-nums text-ledger post"
                    />
                  ) : (
                    <span className="font-mono text-sm text-sage">——</span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* tally / balanced */}
      <div className="mt-1 flex items-center justify-between border-t-2 border-double border-ink px-5 py-4">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink-soft">
          Reconciliation
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            className={`font-mono text-sm font-semibold uppercase tracking-wide transition-colors ${
              balanced ? "text-ledger" : "text-sage"
            }`}
          >
            {balanced ? "Balanced" : "Posting…"}
          </span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <circle
              cx="12"
              cy="12"
              r="11"
              fill="none"
              stroke={balanced ? "var(--color-ledger)" : "var(--color-sage)"}
              strokeWidth="1.4"
            />
            {balanced && (
              <path
                d="M7 12.5 L10.5 16 L17 8"
                fill="none"
                stroke="var(--color-ledger)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="tick"
              />
            )}
          </svg>
        </span>
      </div>
    </div>
  );
}

function CountUp({
  target,
  animate,
  className,
}: {
  target: number;
  animate: boolean;
  className?: string;
}) {
  const [val, setVal] = useState(animate ? 0 : target);

  useEffect(() => {
    if (!animate) {
      setVal(target);
      return;
    }
    let raf = 0;
    const duration = 700;
    let startTs: number | null = null;
    const tick = (ts: number) => {
      if (startTs === null) startTs = ts;
      const p = Math.min((ts - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, animate]);

  const display = target >= 1000 ? `${val.toLocaleString("en-IN")}+` : `${val}`;
  return <span className={className}>{display}</span>;
}
