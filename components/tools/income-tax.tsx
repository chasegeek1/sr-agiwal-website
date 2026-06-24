"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultRow, Worksheet, inr } from "./ui";

/* New tax regime — FY 2024-25 (AY 2025-26), the default regime. */
const SLABS = [
  { upto: 300000, rate: 0 },
  { upto: 700000, rate: 0.05 },
  { upto: 1000000, rate: 0.1 },
  { upto: 1200000, rate: 0.15 },
  { upto: 1500000, rate: 0.2 },
  { upto: Infinity, rate: 0.3 },
];
const STD_DEDUCTION = 75000;

const TDS = [
  { sec: "192", head: "Salary", rate: "Slab rate" },
  { sec: "194A", head: "Interest (banks/post office)", rate: "10%" },
  { sec: "194C", head: "Contractor — individual / HUF", rate: "1%" },
  { sec: "194C", head: "Contractor — others", rate: "2%" },
  { sec: "194H", head: "Commission / brokerage", rate: "2%" },
  { sec: "194I", head: "Rent — plant & machinery", rate: "2%" },
  { sec: "194I", head: "Rent — land / building", rate: "10%" },
  { sec: "194J", head: "Professional / technical fees", rate: "10% / 2%" },
  { sec: "194Q", head: "Purchase of goods", rate: "0.1%" },
];

export function IncomeTaxCalculator() {
  const [income, setIncome] = useState<number | "">(1200000);
  const [salaried, setSalaried] = useState(true);

  const r = useMemo(() => {
    const gross = typeof income === "number" ? income : 0;
    const taxable = Math.max(0, gross - (salaried ? STD_DEDUCTION : 0));
    let tax = 0;
    let prev = 0;
    const bands: { range: string; rate: number; tax: number }[] = [];
    for (const s of SLABS) {
      if (taxable > prev) {
        const slabAmt = Math.min(taxable, s.upto) - prev;
        const slabTax = slabAmt * s.rate;
        tax += slabTax;
        bands.push({
          range:
            s.upto === Infinity
              ? `Above ${inr(prev)}`
              : `${inr(prev)} – ${inr(s.upto)}`,
          rate: s.rate,
          tax: slabTax,
        });
      }
      prev = s.upto;
      if (taxable <= s.upto) break;
    }
    // 87A rebate: taxable income up to 7,00,000 → tax nil (new regime)
    const rebate = taxable <= 700000 ? tax : 0;
    const afterRebate = tax - rebate;
    const cess = afterRebate * 0.04;
    return {
      taxable,
      bands,
      baseTax: tax,
      rebate,
      cess,
      total: afterRebate + cess,
    };
  }, [income, salaried]);

  return (
    <div className="space-y-8">
      <Worksheet
        inputs={
          <>
            <NumberField
              label="Gross annual income"
              value={income}
              onChange={setIncome}
              prefix="₹"
              step={25000}
            />
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={salaried}
                onChange={(e) => setSalaried(e.target.checked)}
                className="h-4 w-4 accent-[var(--color-ledger)]"
              />
              <span className="text-sm text-ink-soft">
                Salaried — apply ₹75,000 standard deduction
              </span>
            </label>
            <p className="font-mono text-[0.6rem] leading-relaxed text-ink-soft">
              New tax regime, FY 2024-25 (AY 2025-26). Rebate u/s 87A makes tax
              nil up to ₹7,00,000 taxable income. Indicative — surcharge on high
              incomes not applied.
            </p>
          </>
        }
        output={
          <div>
            <div className="mb-4">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-soft">
                Estimated tax payable
              </p>
              <p className="mt-1 font-mono text-3xl font-semibold tabular-nums text-ledger">
                {inr(r.total)}
              </p>
            </div>
            <ResultRow label="Taxable income" value={inr(r.taxable)} />
            <ResultRow label="Tax before rebate" value={inr(r.baseTax)} />
            {r.rebate > 0 && (
              <ResultRow label="Less: 87A rebate" value={`− ${inr(r.rebate)}`} />
            )}
            <ResultRow label="Health & education cess (4%)" value={inr(r.cess)} />
            <ResultRow label="Total tax" value={inr(r.total)} emphasis />
          </div>
        }
      />

      {/* TDS reference */}
      <div className="overflow-hidden rounded-sm border border-sage bg-card">
        <p className="border-b border-sage px-5 py-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brass">
          Common TDS rates — resident payees
        </p>
        <table className="w-full text-sm">
          <tbody className="font-mono">
            {TDS.map((t, i) => (
              <tr
                key={`${t.sec}-${i}`}
                className="border-b border-sage/60 last:border-0"
              >
                <td className="w-20 px-5 py-2.5 text-brass">{t.sec}</td>
                <td className="px-2 py-2.5 text-ink-soft">{t.head}</td>
                <td className="px-5 py-2.5 text-right font-medium text-ink">
                  {t.rate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
