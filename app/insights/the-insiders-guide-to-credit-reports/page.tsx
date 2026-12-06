import { permanentRedirect } from "next/navigation";

/** Preserve links to the former template article while using its new software-focused URL. */
export default function FormerCreditArticlePage() {
  permanentRedirect("/insights/planning-a-successful-software-project");
}
