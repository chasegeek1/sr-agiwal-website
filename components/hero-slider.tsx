"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/* Hero image slider, framed like a ledger statement: a header bar with a
   slide counter, captions that tie each image to a line of work, and the
   audit-tick motif kept as the brand seal. Autoplay pauses on hover/focus
   and is disabled under reduced-motion. */

type Slide = {
  src: string;
  alt: string;
  eyebrow: string;
  caption: string;
};

const SLIDES: Slide[] = [
  {
    src: "/hero/handshake.jpg",
    alt: "Two professionals shaking hands in an office",
    eyebrow: "Since day one",
    caption: "A trusted financial consultant.",
  },
  {
    src: "/hero/calculator-ledger.jpg",
    alt: "Tax forms, an envelope and a calculator on a desk",
    eyebrow: "Tax & GST",
    caption: "Returns filed right, filed on time.",
  },
  {
    src: "/hero/advisory-meeting.jpg",
    alt: "A boardroom advisory session in progress",
    eyebrow: "Audit & advisory",
    caption: "Assurance that reads clearly to any board.",
  },
  {
    src: "/hero/laptop-data.jpg",
    alt: "A laptop showing a financial analytics dashboard",
    eyebrow: "Data & analytics",
    caption: "Numbers turned into decisions.",
  },
  {
    src: "/hero/finance-report.jpg",
    alt: "A green seedling growing from a pile of coins",
    eyebrow: "Investment & growth",
    caption: "Planning that compounds, year on year.",
  },
];

const INTERVAL = 5000;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useRef(false);

  const go = useCallback(
    (dir: number) =>
      setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length),
    []
  );
  const to = useCallback((i: number) => setIndex(i), []);

  useEffect(() => {
    reduced.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reduced.current) return;
    const t = setInterval(() => go(1), INTERVAL);
    return () => clearInterval(t);
  }, [paused, go, index]);

  const current = SLIDES[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="The firm at work"
      className="sheet relative overflow-hidden rounded-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* statement header */}
      <div className="flex items-center justify-between border-b border-sage px-5 py-3.5">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink-soft">
          The firm at work
        </p>
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ledger">
          {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
        </p>
      </div>

      {/* frame */}
      <div className="relative aspect-[4/5] w-full bg-ink sm:aspect-[5/5]">
        {SLIDES.map((s, i) => (
          <div
            key={s.src}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        ))}

        {/* ink wash for caption legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/15" />
        {/* faint ruled overlay keeps the ledger texture */}
        <div className="ruled pointer-events-none absolute inset-0 opacity-10" />

        {/* caption */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <p className="eyebrow !text-brass-soft before:!bg-brass-soft">
            {current.eyebrow}
          </p>
          <p
            key={index}
            className="post mt-2 max-w-sm font-display text-2xl leading-tight text-paper sm:text-[1.7rem]"
          >
            {current.caption}
          </p>
        </div>

        {/* arrows */}
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous slide"
          className="group absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-paper/40 bg-ink/30 text-paper backdrop-blur-sm transition-colors hover:bg-ink/60"
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next slide"
          className="group absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-paper/40 bg-ink/30 text-paper backdrop-blur-sm transition-colors hover:bg-ink/60"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      {/* dots / posting indicators */}
      <div className="flex items-center justify-between border-t border-sage px-5 py-3">
        <div className="flex gap-2" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${s.eyebrow}`}
              onClick={() => to(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-6 bg-ledger"
                  : "w-1.5 bg-sage hover:bg-ink-soft"
              }`}
            />
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-ledger">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
            <path
              d="M6 12.5 L10 16.5 L18 7.5"
              fill="none"
              stroke="var(--color-ledger)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Verified work
        </span>
      </div>
    </section>
  );
}
