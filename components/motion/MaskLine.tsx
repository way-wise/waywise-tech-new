import type { ReactNode } from "react";
import { revealOrder } from "./revealOrder";
import "./motion.css";

type MaskLineProps = {
  children: ReactNode;
  /** Position in the stagger. */
  order?: number;
  /** Colour or other classes for the line's text. */
  className?: string;
  /** Plays on page load using CSS alone. Otherwise it plays with the surrounding Reveal. */
  onLoad?: boolean;
  /** Keep the text inline so it can wrap naturally across available width. */
  flow?: boolean;
};

/** A masked headline fragment; `flow` lets it wrap naturally with neighboring fragments. */
export function MaskLine({
  children,
  order = 0,
  className = "",
  onLoad = false,
  flow = false,
}: MaskLineProps) {
  return (
    <span
      className={`ww-line ${onLoad ? "ww-line--load" : ""} ${flow ? "ww-line--flow" : ""}`}
    >
      <span
        className={`ww-line__text ${flow ? "ww-line__text--flow" : ""} ${className}`}
        style={revealOrder(order)}
      >
        {children}
      </span>
    </span>
  );
}
