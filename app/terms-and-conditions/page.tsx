import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/legal/LegalPolicyPage";
import { termsOfService } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: termsOfService.metaTitle,
  description: termsOfService.metaDescription,
};

export default function TermsAndConditionsPage() {
  return <LegalPolicyPage policy={termsOfService} />;
}
