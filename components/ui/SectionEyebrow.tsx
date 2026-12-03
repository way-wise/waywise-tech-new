import type { ReactNode } from "react";

/** Size from 1024px up. Below that every eyebrow is 16px. */
const sizes = {
  /** Service List Hero. */
  sm: "lg:text-[clamp(14px,0.833vw,16px)]",
  /** Services, Industries. */
  md: "lg:text-[18px]",
  /** Our Work, Our Process, FAQ. */
  lg: "lg:text-[clamp(16px,1.042vw,20px)]",
  /** Large uppercase section title (matches Services.tsx). */
  title:
    "text-[clamp(21px,6vw,36px)] leading-[1.15] lg:text-[clamp(32px,2.1875vw,42px)]",
};

const weights = {
  semibold: "font-semibold",
  bold: "font-bold",
};

type SectionEyebrowProps = {
  children: ReactNode;
  size?: keyof typeof sizes;
  weight?: keyof typeof weights;
  /** The short red bar before the text. The Service List Hero label has none. */
  bar?: boolean;
  /** Extra classes for the bar, such as an optical nudge like `-translate-y-px`. */
  barClassName?: string;
  /**
   * Letter spacing. Figma sections use 0.078em (most), 0.09em (Our Process) and 0.066em (Service
   * List Hero). Set inline so it never conflicts with a class.
   */
  tracking?: string;
  /** Spacing and layout classes. */
  className?: string;
};

/** The small red uppercase label above a section heading. */
export function SectionEyebrow({
  children,
  size = "md",
  weight = "semibold",
  bar = true,
  barClassName = "",
  tracking = "0.078em",
  className = "",
}: SectionEyebrowProps) {
  const isTitle = size === "title";
  const isCentered = className.includes("justify-center");

  return (
    <p
      style={{ letterSpacing: isTitle ? "-0.015em" : tracking }}
      className={`${
        bar
          ? isCentered
            ? "text-center"
            : `flex items-center ${isTitle ? "gap-2.5 sm:gap-3" : "gap-2"}`
          : ""
      } ${isTitle ? "" : "text-[16px] leading-5"} ${weights[weight]} text-brand uppercase ${sizes[size]} ${className}`}
    >
      {bar && (
        <span
          className={`${
            isTitle ? "h-1 w-5.5 sm:w-8" : "h-0.75 w-5.5"
          } shrink-0 bg-brand ${
            isCentered
              ? "mr-2.5 inline-block -translate-y-0.5 align-middle sm:mr-3"
              : ""
          } ${barClassName}`}
          aria-hidden="true"
        />
      )}
      {children}
    </p>
  );
}
