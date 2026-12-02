"use client";

import { useEffect, useRef, type ReactNode } from "react";

type CardStackProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Gives each card its measured height, because CSS cannot read an element's own height for `top`.
 * A card that would not fit at its usual pin can then stop higher, so its bottom is never cut off.
 * It also measures where the list sits in its parent: --stack-head (the parent's top padding, where
 * the sticky header rests) on the parent, and --stack-top (that plus the list's distance below the
 * parent's content top, i.e. below the header) on the list. Layout boxes only, so the header's
 * sticky shift and reveal translate never skew it.
 * Until this runs the variables are unset, `top` is invalid and the cards scroll normally.
 */
export function CardStack({ children, className }: CardStackProps) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = list.current;
    const parent = ul?.parentElement;
    if (!ul || !parent) return;

    const measureStack = () => {
      const style = getComputedStyle(parent);
      // The header rests at the parent's top padding, so the list's arrival position is its distance
      // from the parent's padding edge (border excluded).
      const offset = ul.getBoundingClientRect().top - parent.getBoundingClientRect().top;
      parent.style.setProperty("--stack-head", style.paddingTop);
      ul.style.setProperty("--stack-top", `${offset - parseFloat(style.borderTopWidth)}px`);

      /*
        Release the sticky header together with the cards (owner, 2026-11-30). The cards stick inside
        the list and let go when its bottom reaches the last card's bottom, but the header sticks
        inside the parent and only let go much later, so the cards slid up over it. The list now
        ends `release` px early for the header's purposes (a negative bottom margin), and the parent's
        bottom padding grows by the same amount, so nothing moves and the page length is unchanged.
      */
      ul.style.marginBottom = "";
      parent.style.paddingBottom = "";
      const header = parent.firstElementChild;
      const last = ul.lastElementChild;
      if (!header || header === ul || !last || getComputedStyle(header).position !== "sticky") return;
      const lastTop = parseFloat(getComputedStyle(last).top);
      const release =
        lastTop +
        last.getBoundingClientRect().height -
        parseFloat(style.paddingTop) -
        header.getBoundingClientRect().height;
      if (!(release > 0)) return;
      ul.style.marginBottom = `${-release}px`;
      parent.style.paddingBottom = `calc(${style.paddingBottom} + ${release}px)`;
    };

    const cards = new Set<Element>(ul.children);
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        if (cards.has(target)) {
          (target as HTMLElement).style.setProperty(
            "--card-height",
            `${target.getBoundingClientRect().height}px`,
          );
        }
      }
      measureStack();
    });
    cards.forEach((card) => observer.observe(card));
    observer.observe(parent);
    if (parent.firstElementChild && parent.firstElementChild !== ul) {
      observer.observe(parent.firstElementChild);
    }
    // The last card's pin can depend on the screen height (100svh), which no element resize reports.
    window.addEventListener("resize", measureStack);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureStack);
    };
  }, []);

  return (
    // data-card-stack: SectionScroll gives each card its own stop (one gesture per card).
    <ul ref={list} className={className} data-card-stack="">
      {children}
    </ul>
  );
}
