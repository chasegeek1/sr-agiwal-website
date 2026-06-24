"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultRow, Worksheet, inr } from "./ui";

/* Cost Inflation Index — base year 2001-02 = 100 (CBDT notified). */
const CII: Record<string, number> = {
  "2001-02": 100, "2002-03": 105, "2003-04": 109, "2004-05": 113,
  "2005-06": 117, "2006-07": 122, "2007-08": 129, "2008-09": 137,
  "2009-10": 148, "2010-11": 167, "2011-12": 184, "2012-13": 200,
  "2013-14": 220, "2014-15": 240, "2015-16": 254, "2016-17": 264,
  "2017-18": 272, "2018-19": 280, "2019-20": 289, "2020-21": 301,
  "2021-22": 317, "2022-23": 331, "2023-24": 348, "2024-25": 363,
};
const YEARS = Object.keys(CII);

export function CapitalGainsCalculator() {
  const [buyYear, setBuyYear] = useState("2012-13");
  const [sellYear, setSellYear] = useState("2024-25");
  const [buyAmt, setBuyAmt] = useState<number | "">(1000000);
  const [sellAmt, setSellAmt] = useState<number | "">(2500000);

  const r = useMemo(() => {
    const cost = typeof buyAmt === "number" ? buyAmt : 0;
    const sale = typeof sellAmt === "number" ? sellAmt : 0;
    const indexed = (cost * CII[sellYear]) / CII[buyYear];
    const indexedGain = sale - indexed;
    const plainGain = sale - cost;
    return { cost, sale, indexed, indexedGain, plainGain };
  }, [buyAmt, sellAmt, buyYear, sellYear]);

  return (
    <Worksheet
      inputs={
        <>
          <div className="grid grid-cols-2 gap-3">
            <YearSelect label="Year of purchase" value={buyYear} onChange={setBuyYear} />
            <YearSelect label="Year of sale" value={sellYear} onChange={setSellYear} />
          </div>
          <NumberField
            label="Purchase cost"
            value={buyAmt}
            onChange={setBuyAmt}
            prefix="₹"
            step={10000}
          />
          <NumberField
            label="Sale consideration"
            value={sellAmt}
            onChange={setSellAmt}
            prefix="₹"
            step={10000}
          />
          <p className="font-mono text-[0.6rem] leading-relaxed text-ink-soft">
            CII {buyYear} = {CII[buyYear]} · CII {sellYear} = {CII[sellYear]}.
            Base year 2001-02 = 100.
          </p>
        </>
      }
      output={
        <div>
          <ResultRow label="Original cost" value={inr(r.cost)} />
          <ResultRow label="Indexed cost of acquisition" value={inr(r.indexed)} />
          <ResultRow label="Sale consideration" value={inr(r.sale)} />
          <ResultRow
            label="Long-term capital gain (indexed)"
            value={inr(r.indexedGain)}
            emphasis
          />
          <p className="mt-4 font-mono text-[0.62rem] leading-relaxed text-ink-soft">
            Without indexation the gain would be{" "}
            <span className="text-ink">{inr(r.plainGain)}</span>. Indexation
            raises the cost base by{" "}
            <span className="text-ledger">
              {inr(r.indexed - r.cost)}
            </span>
            , lowering the taxable gain. Indicative only — special asset rules
            and the latest Finance Act may apply.
          </p>
        </div>
      }
    />
  );
}

function YearSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-soft">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-sm border border-sage bg-paper px-3 py-2.5 font-mono text-sm text-ink outline-none transition-colors focus:border-ledger"
      >
        {YEARS.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </label>
  );
}
