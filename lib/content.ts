/* ------------------------------------------------------------------
   Single source of truth for site content. Mirrors the original
   S R Agiwal & Associates site so functionality stays identical.
   ------------------------------------------------------------------ */

export const firm = {
  name: "S R Agiwal & Associates",
  shortName: "S R Agiwal",
  principal: "CA. Anshul Agiwal",
  tagline: "From strategy to delivery, on time every time",
  est: "More than a decade",
  address:
    "611, Mahima Trinity Mall, Swej Farm, Vivek Vihar, Jaipur, Rajasthan, India",
  phone: "+91 77377 11604",
  phoneHref: "tel:+917737711604",
  email: "caanshulagiwal@gmail.com",
  copyright:
    "Copyright © 2023 S R Agiwal and Associates — All rights reserved.",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Knowledge Bank", href: "/knowledge-bank" },
  { label: "Tools", href: "/tools" },
  { label: "Contact", href: "/contact" },
];

/* Full nine-service roster from the original Services menu.
   `code` is a ledger-style account code used as a structural device. */
export const services = [
  {
    code: "01",
    slug: "gst",
    name: "GST Consultation",
    blurb: "Preparation, filing, reconciliation, audits, refunds and GST compliances.",
    detail:
      "End-to-end Goods & Services Tax support: registration, monthly and annual returns, input-credit reconciliation, departmental audits, refund claims and notice handling — kept current with every council revision.",
  },
  {
    code: "02",
    slug: "income-tax",
    name: "Income Tax Consultation",
    blurb: "Annual returns, tax audits, TDS compliances and income tax planning.",
    detail:
      "Return preparation and filing for individuals, firms and companies, statutory tax audits, TDS/TCS compliance, advance-tax planning and representation before the assessing authorities.",
  },
  {
    code: "03",
    slug: "audits",
    name: "Audits",
    blurb: "Income Tax Audits, GST Audits, Internal Audits, MIS Audits, System Audits.",
    detail:
      "Independent assurance across statutory, internal, management-information and systems audits — designed to surface risk early and read clearly to a board, a banker or a regulator.",
  },
  {
    code: "04",
    slug: "management-consultancy",
    name: "Management Consultancy",
    blurb: "Improving operational efficiency, profitability and sustainable growth.",
    detail:
      "Hands-on advisory on cost structure, working-capital cycles, pricing and process — translating the numbers in your books into decisions that move the business forward.",
  },
  {
    code: "05",
    slug: "accounting-services",
    name: "Accounting Services",
    blurb: "Accounting system design, implementation and reconciliations.",
    detail:
      "Books that stay clean: chart-of-accounts design, day-to-day bookkeeping, bank and ledger reconciliations, payroll and period-end closes you can rely on.",
  },
  {
    code: "06",
    slug: "corporate-law",
    name: "Corporate Law Consultancy",
    blurb: "Company incorporation, ROC filings and Companies Act compliance.",
    detail:
      "Incorporations, annual ROC filings, board and statutory registers, dematerialisation of securities and ongoing Companies Act compliance for private and closely-held companies.",
  },
  {
    code: "07",
    slug: "business-automation",
    name: "Business Automation",
    blurb: "Advisory to automate accounting, billing and compliance workflows.",
    detail:
      "Practical automation of invoicing, reconciliation and return-filing workflows — fewer manual entries, fewer errors, and a finance function that scales with the business.",
  },
  {
    code: "08",
    slug: "data-analytics",
    name: "Data & Analytics",
    blurb: "Insightful data and analytics services for prompt business decisions.",
    detail:
      "Turning transactional data into dashboards and management reports — so the people running the business can see margin, cash and exposure without waiting for month-end.",
  },
  {
    code: "09",
    slug: "investment-planning",
    name: "Investment & Financial Planning",
    blurb: "Personal and corporate investment and financial planning.",
    detail:
      "Goal-based planning for individuals and promoters: cash-flow mapping, tax-efficient investment structuring and a review rhythm that keeps the plan honest year on year.",
  },
];

/* The three pillars summarised on the original home page. */
export const pillars = [
  {
    title: "Income Tax",
    line: "Returns, audits, TDS and planning — filed right, filed on time.",
  },
  {
    title: "GST",
    line: "Registration, returns, reconciliation, audits and refunds.",
  },
  {
    title: "Growth",
    line: "Automation, analytics and advisory that compound over years.",
  },
];

export const knowledgeBank = [
  {
    title: "How to use AIS & TIS statements in ITR filing",
    topic: "Income Tax",
    date: "2023-07-18",
    read: "6 min",
    excerpt:
      "The Annual Information Statement and Taxpayer Information Summary now pre-fill much of your return. Here is how to reconcile them line by line before you file.",
  },
  {
    title: "Issue of securities in dematerialised form by private companies",
    topic: "Corporate Law",
    date: "2023-10-30",
    read: "5 min",
    excerpt:
      "Private companies above the threshold must now issue and hold securities in demat form. What the rule covers, the deadlines, and the practical filing steps.",
  },
  {
    title: "Important decisions taken in the 50th GST Council meeting",
    topic: "GST",
    date: "2023-07-11",
    read: "7 min",
    excerpt:
      "Rate changes, the casino and online-gaming levy, and compliance relaxations — a working summary of what the 50th Council meeting actually changes for businesses.",
  },
  {
    title: "Year-end checklist in a GST perspective",
    topic: "GST",
    date: "2023-03-15",
    read: "8 min",
    excerpt:
      "Before the financial year closes: reconcile input credit, true-up your turnover, square off the e-invoice trail and avoid the notices that arrive every April.",
  },
  {
    title: "E-invoicing in GST",
    topic: "GST",
    date: "2022-08-02",
    read: "6 min",
    excerpt:
      "Who must generate e-invoices, how the IRP and IRN flow works, and the common reconciliation gaps between the portal, your books and your e-way bills.",
  },
  {
    title: "Impact of Covid-19: now and the future",
    topic: "Advisory",
    date: "2021-05-20",
    read: "5 min",
    excerpt:
      "A view from the books on liquidity, deferred compliance and the structural changes that outlasted the lockdowns for small and mid-sized firms.",
  },
];

/* External government & regulatory portals (the "Important Links" menu). */
export const importantLinks = [
  { label: "Income Tax e-Filing", href: "https://www.incometax.gov.in" },
  { label: "GST Portal", href: "https://www.gst.gov.in" },
  { label: "ICEGATE (Customs)", href: "https://www.icegate.gov.in" },
  { label: "PAN — Protean (NSDL)", href: "https://www.protean-tinpan.com" },
  { label: "Udyam Registration", href: "https://udyamregistration.gov.in" },
  { label: "MCA — Ministry of Corporate Affairs", href: "https://www.mca.gov.in" },
  { label: "EPFO", href: "https://www.epfindia.gov.in" },
  { label: "TRACES (TDS)", href: "https://www.tdscpc.gov.in" },
];

export const toolsList = [
  { slug: "emi", label: "Loan EMI calculator" },
  { slug: "depreciation", label: "Depreciation calculator" },
  { slug: "capital-gains", label: "Cost inflation index" },
  { slug: "income-tax", label: "Income tax & TDS rates" },
  { slug: "ifsc", label: "IFSC code lookup" },
];

export const social = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "WhatsApp", href: "https://wa.me/917737711604" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Instagram", href: "https://instagram.com" },
];
