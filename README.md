# S R Agiwal & Associates — website

A redesign of the firm's site (chartered accountants, Jaipur), built with
Next.js 16 (App Router) + Tailwind CSS v4. Same content and functionality as
the original, with a distinct visual identity.

## Design language — "The Ledger"

Everything is drawn from the double-entry ledger, the actual instrument of the
trade: ruled columnar paper, ink-on-paper precision, tabular figures, the
accountant's green and a brass seal accent.

- **Palette** — Ink `#16201B`, Ledger green `#1F6B4A`, Brass `#B0894C`,
  Paper `#F1F4EC`, Sage rules `#CDD9CF`.
- **Type** — Fraunces (display serif) · IBM Plex Sans (body) ·
  IBM Plex Mono (every figure and label — the "accountant's numbers" voice).
- **Signature** — the hero is a self-balancing ledger: a statement of work
  that posts its lines one by one and reconciles to a "Balanced" audit tick.

Tokens live in `app/globals.css`; content lives in `lib/content.ts`.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero ledger, pillars, about, service ledger, knowledge bank, gallery |
| `/about` | Firm story, principal, ways of working |
| `/services` | All nine service lines with deep-link anchors |
| `/knowledge-bank` | Articles + the official-portal "Important links" rail |
| `/tools` | Working calculators (see below) |
| `/contact` | Enquiry form (opens a pre-filled mail) + office details |
| `/terms`, `/privacy` | Plain-language legal pages |

### Working tools (`/tools`)

- **Loan EMI** — instalment, total interest, principal/interest split.
- **Depreciation** — written-down-value & straight-line schedules.
- **Cost inflation index** — indexed cost of acquisition & long-term gain
  (CBDT CII table, base 2001-02 = 100).
- **Income tax & TDS** — new-regime estimate (FY 2024-25) + common TDS rates.
- **IFSC lookup** — live branch lookup via the public IFSC directory.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all routes prerender static)
npm start        # serve the production build
```

## Deploy

Push to a Git provider and import into Vercel — no configuration needed. The
site prerenders to static HTML.

## Notes

- `playwright` is a dev-only dependency used for screenshot QA; it is not part
  of the shipped bundle and can be removed (`npm rm playwright`) if unwanted.
- The contact form has no backend wired; it opens the visitor's mail client
  addressed to the firm so no enquiry is lost. Swap in a form endpoint (e.g. a
  route handler or a service like Formspree) when ready.
