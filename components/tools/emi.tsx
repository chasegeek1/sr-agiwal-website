"use client";

import { useMemo, useState } from "react";
import { NumberField, RangeField, ResultRow, Worksheet, inr } from "./ui";

export function EmiCalculator() {
  const [principal, setPrincipal] = useState<number | "">(2500000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const result = useMemo(() => {
    const P = typeof principal === "number" ? principal : 0;
    const r = rate / 12 / 100;
    const n = years * 12;
    if (P <= 0 || n <= 0) return { emi: 0, total: 0, interest: 0 };
    const emi =
      r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    return { emi, total, interest: total - P };
  }, [principal, rate, years]);

  const P = typeof principal === "number" ? principal : 0;
  const interestShare = result.total > 0 ? (result.interest / result.total) * 100 : 0;

  return (
    <Worksheet
      inputs={
        <>
          <NumberField
            label="Loan amount"
            value={principal}
            onChange={setPrincipal}
            prefix="₹"
            step={50000}
          />
          <RangeField
            label="Interest rate (p.a.)"
            value={rate}
            onChange={setRate}
            min={5}
            max={20}
            step={0.05}
            format={(v) => `${v.toFixed(2)}%`}
          />
          <RangeField
            label="Tenure"
            value={years}
            onChange={setYears}
            min={1}
            max={30}
            step={1}
            format={(v) => `${v} yr${v > 1 ? "s" : ""}`}
          />
        </>
      }
      output={
        <div>
          <div className="mb-4">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-soft">
              Monthly instalment
            </p>
            <p className="mt-1 font-mono text-3xl font-semibold tabular-nums text-ledger">
              {inr(result.emi)}
            </p>
          </div>
          <ResultRow label="Principal" value={inr(P)} />
          <ResultRow label="Total interest" value={inr(result.interest)} />
          <ResultRow label="Total payable" value={inr(result.total)} emphasis />

          {/* principal vs interest bar */}
          <div className="mt-5">
            <div className="flex h-2.5 overflow-hidden rounded-full border border-sage">
              <span
                className="bg-ledger"
                style={{ width: `${100 - interestShare}%` }}
              />
              <span
                className="bg-brass"
                style={{ width: `${interestShare}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[0.6rem] uppercase tracking-[0.1em] text-ink-soft">
              <span>
                <span className="text-ledger">■</span> Principal
              </span>
              <span>
                <span className="text-brass">■</span> Interest{" "}
                {interestShare.toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
      }
    />
  );
}
