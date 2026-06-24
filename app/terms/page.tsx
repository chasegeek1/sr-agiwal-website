import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { LegalProse } from "@/components/legal-prose";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of service" />
      <LegalProse
        sections={[
          {
            h: "Engagement",
            p: "These terms govern the professional services provided by S R Agiwal & Associates. The specific scope, fees and deliverables of any engagement are confirmed in a separate letter of engagement agreed before work begins.",
          },
          {
            h: "Information you provide",
            p: "Advice and filings depend on the accuracy and completeness of the records you supply. You remain responsible for the integrity of the underlying data; we reconcile and act on it in good faith.",
          },
          {
            h: "Confidentiality",
            p: "All client information is treated as confidential and used only to deliver the agreed services, except where disclosure is required by law or a regulatory authority.",
          },
          {
            h: "Limitation",
            p: "Our liability for any engagement is limited to the fees paid for that engagement. We are not liable for losses arising from information withheld from us or from changes in law after advice is given.",
          },
        ]}
      />
    </>
  );
}
