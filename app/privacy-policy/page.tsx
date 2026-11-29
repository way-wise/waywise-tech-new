import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/legal/LegalPolicyPage";
import { privacyPolicy } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: privacyPolicy.metaTitle,
  description: privacyPolicy.metaDescription,
};

export default function PrivacyPolicyPage() {
  return <LegalPolicyPage policy={privacyPolicy} />;
}
