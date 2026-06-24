/* "Office moments" rendered as an archival contact sheet. No stock photos —
   each frame is a duotone plate with a ledger reference and caption, so the
   section reads as an intentional archive rather than broken images. */

const FRAMES = [
  { ref: "IMG-014", caption: "Filing season, March", tone: "from-ledger/80 to-ink" },
  { ref: "IMG-027", caption: "Audit walkthrough", tone: "from-brass/70 to-ink" },
  { ref: "IMG-031", caption: "Client review, Q2", tone: "from-ledger-bright/60 to-ink" },
  { ref: "IMG-046", caption: "The Jaipur desk", tone: "from-ink-soft to-ink" },
  { ref: "IMG-052", caption: "Year-end close", tone: "from-rust/60 to-ink" },
];

export function GalleryStrip() {
  return (
    <ul
      role="list"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
    >
      {FRAMES.map((f, i) => (
        <li
          key={f.ref}
          className={`group relative overflow-hidden rounded-sm border border-paper/15 ${
            i === 0 ? "col-span-2 sm:col-span-1" : ""
          }`}
        >
          <div
            className={`relative aspect-[3/4] bg-gradient-to-br ${f.tone}`}
          >
            {/* faint ruled overlay */}
            <div className="ruled absolute inset-0 opacity-10" />
            <span className="absolute left-3 top-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-paper/55">
              {f.ref}
            </span>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-3 pt-8">
              <span className="font-mono text-[0.7rem] text-paper/90">
                {f.caption}
              </span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
