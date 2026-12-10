import type { ComponentProps } from "react";

const tones = {
  /** Services. */
  ink: "text-ink",
  /** Our Work, Our Process, FAQ. */
  navy: "text-navy",
  /** Industries. */
  black: "text-ink",
};

type SectionHeadingProps = ComponentProps<"h2"> & {
  as?: "h1" | "h2" | "h3";
  tone?: keyof typeof tones;
  size?: "title" | "subtitle";
};

/**
 * Section titles are 42px at 1920 on every page (owner, 2026-11-25): 26–36px below 1024px, 32–42px
 * from 1024px. The same two classes are repeated on the sections that style their own `<h2>`. Hero
 * titles are excluded, so an `h1` (the 404 and /book page titles) keeps the earlier 26–48 / 34–52px.
 */
const sizes = {
  title:
    "text-[clamp(26px,7vw,36px)] lg:text-[clamp(32px,2.1875vw,42px)] leading-[1.154] tracking-[-0.015em]",
  subtitle:
    "text-[clamp(18px,4.8vw,22px)] lg:text-[clamp(21px,1.458vw,28px)] leading-[1.3] tracking-[-0.008em]",
  page: "text-[clamp(26px,7.4vw,48px)] lg:text-[clamp(34px,2.71vw,52px)] leading-[1.154] tracking-[-0.015em]",
};

/**
 * The section title used under an eyebrow.
 * Put the red part in `<span className="text-brand">`; use flow-enabled `MaskLine` fragments for
 * natural wrapping, and reserve hard breaks for headings whose layout specifically requires them.
 * To change line height or letter spacing for one design, use `style`: a conflicting class would
 * not reliably win over the built-in one.
 */
export function SectionHeading({
  as: Tag = "h2",
  tone = "ink",
  size = "title",
  className = "",
  ...props
}: SectionHeadingProps) {
  const sizeClass = Tag === "h1" ? sizes.page : sizes[size];

  return (
    <Tag
      className={`${sizeClass} font-semibold ${tones[tone]} ${className}`}
      {...props}
    />
  );
}
