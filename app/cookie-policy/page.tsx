import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/legal/LegalPolicyPage";
import { cookiePolicy } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: cookiePolicy.metaTitle,
  description: cookiePolicy.metaDescription,
};

export default function CookiePolicyPage() {
  return <LegalPolicyPage policy={cookiePolicy} />;
}
