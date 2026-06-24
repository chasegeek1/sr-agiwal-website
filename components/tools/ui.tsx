"use client";

/* Shared worksheet UI for the calculators. Everything numeric is set in the
   mono "figures" voice with tabular alignment, like a real ledger worksheet. */

export function inr(n: number, withSymbol = true): string {
  if (!isFinite(n)) return "—";
  const rounded = Math.round(n);
  const s = rounded.toLocaleString("en-IN");
  return withSymbol ? `₹${s}` : s;
}

export function NumberField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  min = 0,
  max,
  step = 1,
  hint,
}: {
  label: string;
  value: number | "";
  onChange: (v: number | "") => void;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-soft">
          {label}
        </span>
        {hint && <span className="font-mono text-[0.6rem] text-brass">{hint}</span>}
      </span>
      <span className="flex items-center rounded-sm border border-sage bg-paper transition-colors focus-within:border-ledger">
        {prefix && (
          <span className="pl-3 font-mono text-sm text-ink-soft">{prefix}</span>
        )}
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) =>
            onChange(e.target.value === "" ? "" : Number(e.target.value))
          }
          className="w-full bg-transparent px-3 py-2.5 text-right font-mono text-sm tabular-nums text-ink outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
        />
        {suffix && (
          <span className="pr-3 font-mono text-sm text-ink-soft">{suffix}</span>
        )}
      </span>
    </label>
  );
}

export function RangeField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  format,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  format: (v: number) => string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-soft">
          {label}
        </span>
        <span className="font-mono text-sm tabular-nums text-ledger">
          {format(value)}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="ledger-range w-full"
      />
    </label>
  );
}

export function ResultRow({
  label,
  value,
  emphasis,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
}) {
  return (
    <div
      className={`flex items-baseline justify-between gap-4 py-2.5 ${
        emphasis ? "border-t-2 border-double border-ink" : "border-b border-sage"
      }`}
    >
      <span
        className={`text-sm ${
          emphasis
            ? "font-mono uppercase tracking-[0.12em] text-ink"
            : "text-ink-soft"
        }`}
      >
        {label}
      </span>
      <span
        className={`font-mono tabular-nums ${
          emphasis
            ? "text-lg font-semibold text-ledger"
            : "text-sm font-medium text-ink"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export function Worksheet({
  inputs,
  output,
}: {
  inputs: React.ReactNode;
  output: React.ReactNode;
}) {
  return (
    <div className="grid gap-px overflow-hidden rounded-sm border border-sage bg-sage md:grid-cols-2">
      <div className="bg-card p-6 sm:p-7">
        <p className="mb-5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brass">
          Inputs
        </p>
        <div className="space-y-4">{inputs}</div>
      </div>
      <div className="bg-paper-deep p-6 sm:p-7">
        <p className="mb-5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brass">
          Worked result
        </p>
        {output}
      </div>
    </div>
  );
}
