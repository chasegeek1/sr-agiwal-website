import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ToolsApp } from "@/components/tools/tools-app";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Working calculators from S R Agiwal & Associates — loan EMI, depreciation, cost inflation index, income-tax estimate, TDS rates and IFSC lookup.",
};

export default function ToolsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The toolkit"
        title={
          <>
            Run the numbers,{" "}
            <span className="italic text-ledger">before the meeting.</span>
          </>
        }
        intro="Quick, honest calculators for the questions that come up between filings — each laid out like a worksheet you could check by hand."
      />
      <section className="section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ToolsApp />
        </div>
      </section>
    </>
  );
}
