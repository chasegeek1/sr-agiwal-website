"use client";

import { useEffect, useState } from "react";
import { EmiCalculator } from "./emi";
import { DepreciationCalculator } from "./depreciation";
import { CapitalGainsCalculator } from "./capital-gains";
import { IncomeTaxCalculator } from "./income-tax";
import { IfscLookup } from "./ifsc";

const TABS = [
  { slug: "emi", label: "Loan EMI", note: "Instalment, interest, total payable" },
  { slug: "depreciation", label: "Depreciation", note: "WDV & straight-line schedules" },
  { slug: "capital-gains", label: "Cost inflation index", note: "Indexed cost & LTCG" },
  { slug: "income-tax", label: "Income tax & TDS", note: "New-regime estimate & rates" },
  { slug: "ifsc", label: "IFSC lookup", note: "Resolve any bank branch" },
];

export function ToolsApp() {
  const [active, setActive] = useState("emi");

  useEffect(() => {
    const h = window.location.hash.replace("#", "");
    if (TABS.some((t) => t.slug === h)) setActive(h);
  }, []);

  function select(slug: string) {
    setActive(slug);
    history.replaceState(null, "", `#${slug}`);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-12">
      {/* tab rail */}
      <nav aria-label="Calculators" className="lg:sticky lg:top-24 lg:self-start">
        <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {TABS.map((t, i) => {
            const on = active === t.slug;
            return (
              <li key={t.slug} className="shrink-0 lg:shrink">
                <button
                  type="button"
                  onClick={() => select(t.slug)}
                  aria-current={on ? "true" : undefined}
                  className={`group flex w-full items-center gap-3 rounded-sm border px-4 py-3 text-left transition-colors ${
                    on
                      ? "border-ledger bg-card"
                      : "border-sage bg-transparent hover:border-ledger/50 hover:bg-card/60"
                  }`}
                >
                  <span
                    className={`font-mono text-xs ${
                      on ? "text-ledger" : "text-brass"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span
                      className={`block text-sm font-medium ${
                        on ? "text-ink" : "text-ink-soft group-hover:text-ink"
                      }`}
                    >
                      {t.label}
                    </span>
                    <span className="hidden text-xs text-ink-soft lg:block">
                      {t.note}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* active worksheet */}
      <div>
        {active === "emi" && <EmiCalculator />}
        {active === "depreciation" && <DepreciationCalculator />}
        {active === "capital-gains" && <CapitalGainsCalculator />}
        {active === "income-tax" && <IncomeTaxCalculator />}
        {active === "ifsc" && <IfscLookup />}

        <p className="mt-6 font-mono text-[0.62rem] leading-relaxed text-ink-soft">
          These calculators are working tools for quick estimates. For a filing
          position, confirm with us — the law changes more often than the
          arithmetic.
        </p>
      </div>
    </div>
  );
}
