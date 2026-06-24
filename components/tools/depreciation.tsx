"use client";

import { useMemo, useState } from "react";
import { NumberField, RangeField, Worksheet, inr } from "./ui";

type Method = "wdv" | "slm";

export function DepreciationCalculator() {
  const [cost, setCost] = useState<number | "">(1000000);
  const [salvage, setSalvage] = useState<number | "">(50000);
  const [life, setLife] = useState(5);
  const [method, setMethod] = useState<Method>("wdv");

  const schedule = useMemo(() => {
    const C = typeof cost === "number" ? cost : 0;
    const S = typeof salvage === "number" ? salvage : 0;
    const rows: { year: number; opening: number; dep: number; closing: number }[] = [];
    if (C <= 0 || life <= 0) return rows;

    if (method === "slm") {
      const dep = (C - S) / life;
      let opening = C;
      for (let y = 1; y <= life; y++) {
        const closing = opening - dep;
        rows.push({ year: y, opening, dep, closing });
        opening = closing;
      }
    } else {
      // WDV rate that depreciates cost down to salvage over the life
      const ratio = S > 0 && S < C ? Math.pow(S / C, 1 / life) : 0.85 ** (1 / 1);
      const rate = S > 0 && S < C ? 1 - ratio : 1 - Math.pow(0.1, 1 / life);
      let opening = C;
      for (let y = 1; y <= life; y++) {
        const dep = opening * rate;
        const closing = opening - dep;
        rows.push({ year: y, opening, dep, closing });
        opening = closing;
      }
    }
    return rows;
  }, [cost, salvage, life, method]);

  const totalDep = schedule.reduce((a, r) => a + r.dep, 0);
  const effRate =
    method === "wdv" && schedule.length
      ? (schedule[0].dep / schedule[0].opening) * 100
      : null;

  return (
    <Worksheet
      inputs={
        <>
          <NumberField
            label="Asset cost"
            value={cost}
            onChange={setCost}
            prefix="₹"
            step={10000}
          />
          <NumberField
            label="Salvage / residual value"
            value={salvage}
            onChange={setSalvage}
            prefix="₹"
            step={5000}
          />
          <RangeField
            label="Useful life"
            value={life}
            onChange={setLife}
            min={1}
            max={20}
            step={1}
            format={(v) => `${v} yr${v > 1 ? "s" : ""}`}
          />
          <div>
            <span className="mb-1.5 block font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-soft">
              Method
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(["wdv", "slm"] as Method[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`rounded-sm border px-3 py-2 font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
                    method === m
                      ? "border-ledger bg-ledger text-paper"
                      : "border-sage bg-paper text-ink-soft hover:border-ledger"
                  }`}
                >
                  {m === "wdv" ? "Written-down" : "Straight-line"}
                </button>
              ))}
            </div>
          </div>
        </>
      }
      output={
        <div>
          <div className="mb-3 flex items-baseline justify-between">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-soft">
              {method === "wdv" ? "Written-down value" : "Straight-line"} schedule
            </p>
            {effRate !== null && (
              <p className="font-mono text-[0.62rem] text-brass">
                ≈ {effRate.toFixed(1)}% p.a.
              </p>
            )}
          </div>

          <div className="overflow-hidden rounded-sm border border-sage">
            <table className="w-full font-mono text-[0.72rem] tabular-nums">
              <thead>
                <tr className="bg-card text-ink-soft">
                  <th className="px-2 py-1.5 text-left font-medium">Yr</th>
                  <th className="px-2 py-1.5 text-right font-medium">Opening</th>
                  <th className="px-2 py-1.5 text-right font-medium">Dep.</th>
                  <th className="px-2 py-1.5 text-right font-medium">Closing</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((r) => (
                  <tr key={r.year} className="border-t border-sage/70">
                    <td className="px-2 py-1.5 text-brass">{r.year}</td>
                    <td className="px-2 py-1.5 text-right text-ink-soft">
                      {inr(r.opening, false)}
                    </td>
                    <td className="px-2 py-1.5 text-right text-rust">
                      {inr(r.dep, false)}
                    </td>
                    <td className="px-2 py-1.5 text-right text-ink">
                      {inr(r.closing, false)}
                    </td>
                  </tr>
                ))}
                {schedule.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-2 py-4 text-center text-ink-soft">
                      Enter an asset cost to see the schedule.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-3 flex justify-between border-t-2 border-double border-ink pt-2 font-mono text-sm tabular-nums">
            <span className="uppercase tracking-[0.1em] text-ink-soft">
              Total depreciation
            </span>
            <span className="font-semibold text-ledger">{inr(totalDep)}</span>
          </p>
        </div>
      }
    />
  );
}
