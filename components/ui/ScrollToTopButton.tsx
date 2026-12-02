"use client";

import { useEffect, useRef, useState } from "react";

const SCROLL_THRESHOLD = 300;
const PROXIMITY_RADIUS = 96;

export function ScrollToTopButton() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const [nearCursor, setNearCursor] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nextVisible = window.scrollY > SCROLL_THRESHOLD;
      setVisible(nextVisible);
      if (!nextVisible) {
        setNearCursor(false);
        setIsFocused(false);
        buttonRef.current?.blur();
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const onMouseMove = (e: MouseEvent) => {
      const button = buttonRef.current;
      if (!button) return;

      const rect = button.getBoundingClientRect();
      const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
      const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
      const isNear = Math.hypot(dx, dy) <= PROXIMITY_RADIUS;

      setNearCursor((prev) => (prev === isNear ? prev : isNear));
    };

    const onMouseLeave = () => setNearCursor(false);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [visible]);

  const handleClick = () => {
    setIsFocused(false);
    buttonRef.current?.blur();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      aria-label="Scroll to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      style={{ animationPlayState: nearCursor || isFocused ? "paused" : "running" }}
      className={`fixed right-5 bottom-5 z-40 flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-brand text-white shadow-[0_8px_24px_rgba(13,29,68,0.28)] transition-[opacity,transform,background-color] duration-300 hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:right-8 sm:bottom-8 sm:size-13 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100 motion-safe:animate-bounce"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 16V4M4.5 9.5 10 4l5.5 5.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
