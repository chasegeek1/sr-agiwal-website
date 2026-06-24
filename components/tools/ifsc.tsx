"use client";

import { useState } from "react";

type Bank = {
  BANK: string;
  BRANCH: string;
  ADDRESS: string;
  CITY: string;
  STATE: string;
  MICR: string | null;
  IFSC: string;
  UPI: boolean;
  RTGS: boolean;
  NEFT: boolean;
  IMPS: boolean;
};

export function IfscLookup() {
  const [code, setCode] = useState("");
  const [data, setData] = useState<Bank | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function lookup(e: React.FormEvent) {
    e.preventDefault();
    const ifsc = code.trim().toUpperCase();
    setData(null);
    setError(null);
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) {
      setError("That doesn't look like a valid IFSC (e.g. SBIN0001234).");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`https://ifsc.razorpay.com/${ifsc}`);
      if (!res.ok) throw new Error("not found");
      setData((await res.json()) as Bank);
    } catch {
      setError("No branch found for that IFSC. Check the code and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-sm border border-sage bg-card">
      <form onSubmit={lookup} className="border-b border-sage p-6 sm:p-7">
        <label className="block">
          <span className="mb-1.5 block font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-soft">
            IFSC code
          </span>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="SBIN0001234"
              className="w-full rounded-sm border border-sage bg-paper px-4 py-3 font-mono text-sm uppercase tracking-[0.08em] text-ink outline-none transition-colors focus:border-ledger"
              maxLength={11}
            />
            <button type="submit" className="btn btn-primary whitespace-nowrap">
              {loading ? "Looking up…" : "Look up branch →"}
            </button>
          </div>
        </label>
        <p className="mt-2 font-mono text-[0.6rem] text-ink-soft">
          Live lookup via the public IFSC directory. First four letters are the
          bank, the fifth is always 0.
        </p>
      </form>

      <div className="p-6 sm:p-7">
        {error && <p className="font-mono text-sm text-rust">{error}</p>}
        {!error && !data && (
          <p className="font-mono text-sm text-ink-soft">
            Enter an IFSC to resolve the bank, branch and address.
          </p>
        )}
        {data && (
          <div>
            <p className="font-display text-2xl text-ink">{data.BANK}</p>
            <p className="mt-1 font-mono text-sm text-ledger">{data.IFSC}</p>
            <dl className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              <Row term="Branch" value={data.BRANCH} />
              <Row term="MICR" value={data.MICR ?? "—"} />
              <Row term="City" value={data.CITY} />
              <Row term="State" value={data.STATE} />
              <Row term="Address" value={data.ADDRESS} span />
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              {(["NEFT", "RTGS", "IMPS", "UPI"] as const).map((m) => (
                <span
                  key={m}
                  className={`rounded-full border px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.1em] ${
                    data[m]
                      ? "border-ledger text-ledger"
                      : "border-sage text-ink-soft/50 line-through"
                  }`}
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({
  term,
  value,
  span,
}: {
  term: string;
  value: string;
  span?: boolean;
}) {
  return (
    <div className={span ? "sm:col-span-2" : ""}>
      <dt className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-brass">
        {term}
      </dt>
      <dd className="mt-0.5 text-sm text-ink">{value}</dd>
    </div>
  );
}
