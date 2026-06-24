"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { services } from "@/lib/content";

/* Mirrors the original hero's service picker: choose a service, then
   either find the right expert or jump straight to booking. */
export function ServiceSelector() {
  const router = useRouter();
  const [slug, setSlug] = useState("");

  return (
    <div className="sheet flex flex-col gap-3 rounded-sm p-3 sm:flex-row sm:items-stretch">
      <label className="flex-1">
        <span className="sr-only">Choose a service</span>
        <select
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="h-full w-full cursor-pointer appearance-none rounded-sm border border-sage bg-paper px-4 py-3 font-mono text-sm text-ink outline-none transition-colors focus:border-ledger"
        >
          <option value="">What do you need help with?</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.code} · {s.name}
            </option>
          ))}
        </select>
      </label>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() =>
            router.push(slug ? `/services#${slug}` : "/services")
          }
          className="btn btn-ghost flex-1 whitespace-nowrap"
        >
          Find experts
        </button>
        <button
          type="button"
          onClick={() =>
            router.push(slug ? `/contact?service=${slug}` : "/contact")
          }
          className="btn btn-primary flex-1 whitespace-nowrap"
        >
          Book appointment
        </button>
      </div>
    </div>
  );
}
