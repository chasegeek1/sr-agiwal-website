"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { services, firm } from "@/lib/content";

type Status = "idle" | "error" | "sent";

export function ContactForm() {
  const params = useSearchParams();
  const preset = params.get("service") ?? "";
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: preset,
    message: "",
  });

  const set = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      return;
    }
    // No backend wired yet — open the user's mail client addressed to the firm,
    // so the enquiry is never silently lost.
    const chosen = services.find((s) => s.slug === form.service)?.name ?? "General enquiry";
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${chosen}\n\n${form.message}`
    );
    window.location.href = `mailto:${firm.email}?subject=${encodeURIComponent(
      `Consultation request — ${chosen}`
    )}&body=${body}`;
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="sheet flex flex-col items-start gap-4 rounded-sm p-8">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ledger">
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path
              d="M6 12.5 L10 16.5 L18 7.5"
              fill="none"
              stroke="var(--color-ledger)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="tick"
            />
          </svg>
        </span>
        <h3 className="font-display text-2xl text-ink">Entry posted.</h3>
        <p className="text-ink-soft">
          Your mail client is opening with the request drafted. We reply within
          one working day. Prefer to call? {firm.phone}.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn btn-ghost"
        >
          Send another →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="sheet rounded-sm p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" required>
          <input
            type="text"
            value={form.name}
            onChange={set("name")}
            autoComplete="name"
            className={inputCls}
            placeholder="Full name"
          />
        </Field>
        <Field label="Email" required>
          <input
            type="email"
            value={form.email}
            onChange={set("email")}
            autoComplete="email"
            className={inputCls}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Phone">
          <input
            type="tel"
            value={form.phone}
            onChange={set("phone")}
            autoComplete="tel"
            className={inputCls}
            placeholder="+91 …"
          />
        </Field>
        <Field label="Service">
          <select value={form.service} onChange={set("service")} className={inputCls}>
            <option value="">General enquiry</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="mt-5">
        <Field label="What can we help with?" required>
          <textarea
            value={form.message}
            onChange={set("message")}
            rows={5}
            className={`${inputCls} resize-y`}
            placeholder="A line or two about your situation and the deadline you're working to."
          />
        </Field>
      </div>

      {status === "error" && (
        <p className="mt-4 font-mono text-xs text-rust">
          Please add your name, a valid email and a short message.
        </p>
      )}

      <button type="submit" className="btn btn-primary mt-6 w-full sm:w-auto">
        Post enquiry →
      </button>
    </form>
  );
}

const inputCls =
  "w-full rounded-sm border border-sage bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft/50 focus:border-ledger";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-soft">
        {label}
        {required && <span className="text-rust"> *</span>}
      </span>
      {children}
    </label>
  );
}
