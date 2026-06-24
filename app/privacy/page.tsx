import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { LegalProse } from "@/components/legal-prose";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" />
      <LegalProse
        sections={[
          {
            h: "What we collect",
            p: "When you submit an enquiry we collect the name, email, phone number and message you provide. We do not collect more than is needed to respond to you and deliver the services you ask for.",
          },
          {
            h: "How we use it",
            p: "Your details are used to reply to your enquiry, scope an engagement and meet our professional and statutory obligations. We do not sell your information or share it for marketing.",
          },
          {
            h: "Storage",
            p: "Client records are retained for the periods required by tax and company law, then securely disposed of. Access is limited to the people working on your engagement.",
          },
          {
            h: "Your choices",
            p: "You can ask us what we hold about you, correct it, or request deletion where we are not required to retain it. Write to us at the email on the contact page.",
          },
        ]}
      />
    </>
  );
}
