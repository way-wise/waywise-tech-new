"use client";

import { useEffect } from "react";
import { SCROLL_EFFECTS, SECTION_SCROLL } from "./scrollEffects";

/**
 * Full-page, section-by-section scrolling for every page (owner, 2026-12-01). Mounted once in
 * app/layout.tsx; no page or section needs its own code.
 *
 * Sections are found on demand: the direct children of the visible <main> plus whatever follows
 * <main> (the Footer). Visited pages stay mounted but hidden, so only the visible <main> counts.
 *
 * - One wheel gesture or one key press moves to the next or previous section with a smooth eased
 *   scroll. Further wheel events of the same gesture (trackpad inertia, a spun wheel) are swallowed
 *   until the wheel goes quiet, so one gesture never skips several sections.
 * - A section taller than the screen scrolls normally inside itself; only at its ends does the next
 *   gesture move to the neighbouring section, so no content is ever out of reach.
 * - Left alone: horizontal and Ctrl+wheel (zoom), wheel over an inner element that can still scroll
 *   that way, keys already handled by a component (carousels, menus, the booklet), keys typed in
 *   form fields or editable content, a scroll-locked page (open overlay or menu), full screen,
 *   touch scrolling, and reduced motion (native scrolling throughout).
 * - `data-section-scroll-ignore` on any element opts its subtree out.
 *
 * Built for normal-flow sections; off while SCROLL_EFFECTS (pinned sections) is on.
 */

const EPS = 2;
const MIN_SECTION = 120; // shorter blocks (spacers, thin strips) join the section before them
const QUIET_MS = 160; // wheel gap that ends a gesture
const MAX_LOCK_MS = 1500; // a gesture lock never lasts longer than this after a move

type Section = { top: number; bottom: number };

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "LINK", "META"]);

function getSections(): Section[] {
  const main = [...document.querySelectorAll("main")].find((m) => m.getClientRects().length > 0);
  if (!main) return [];
  const blocks: Element[] = [...main.children];
  for (let next = main.nextElementSibling; next; next = next.nextElementSibling) blocks.push(next);

  const y = window.scrollY;
  const sections: Section[] = [];
  for (const el of blocks) {
    if (SKIP_TAGS.has(el.tagName) || el.getClientRects().length === 0) continue;
    const position = getComputedStyle(el).position;
    if (position === "fixed" || position === "absolute") continue;
    const rect = el.getBoundingClientRect();
    if (rect.height < 1) continue;
    const section = { top: rect.top + y, bottom: rect.bottom + y };
    const previous = sections[sections.length - 1];
    if (previous && (section.bottom - section.top < MIN_SECTION || section.top < previous.top + EPS)) {
      previous.bottom = Math.max(previous.bottom, section.bottom);
    } else {
      sections.push(section);
    }
  }
  if (sections[0]) sections[0].top = 0; // the first stop is always the top of the page
  return sections;
}

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
const clampScroll = (value: number) => Math.min(Math.max(value, 0), Math.max(0, maxScroll()));

/** Index of the section whose top is at or above `y`, or -1. */
function sectionAt(sections: Section[], y: number) {
  let index = -1;
  for (let i = 0; i < sections.length; i++) if (sections[i].top <= y + EPS) index = i;
  return index;
}

/**
 * Where a move from `y` lands. `step` is how far the inside of a tall section may scroll in one go:
 * the wheel's own delta (passed through natively when it fits) or a keyboard page.
 * `native: true` means the browser's own scroll is fine (inside a tall section, away from its ends).
 */
function plan(sections: Section[], y: number, dir: 1 | -1, step: number): { native: boolean; target: number } {
  const vh = window.innerHeight;
  const index = sectionAt(sections, y);
  const here = sections[index];

  if (dir > 0) {
    if (here) {
      const end = here.bottom - vh; // scroll position that shows the section's last screen
      if (end > y + EPS) return inside(end - y, step, y + Math.min(end - y, step), end);
    }
    const next = sections[index + 1];
    return { native: false, target: clampScroll(next ? next.top : maxScroll()) };
  }

  if (!here) return { native: false, target: 0 };
  if (y > here.top + EPS) {
    // Inside the section, below its top.
    const tall = here.bottom - here.top > vh + EPS;
    if (tall) return inside(y - here.top, step, y - Math.min(y - here.top, step), here.top);
    return { native: false, target: clampScroll(here.top) };
  }
  const previous = sections[index - 1];
  if (!previous) return { native: false, target: 0 };
  const tall = previous.bottom - previous.top > vh + EPS;
  return { native: false, target: clampScroll(tall ? previous.bottom - vh : previous.top) };
}

/**
 * A move inside a tall section with `remaining` px left before its end in that direction. A short
 * remainder (under 60% of a screen) is finished in one eased move, so a section just taller than the
 * screen costs one extra gesture, not several small ones; otherwise the wheel scrolls natively.
 */
function inside(remaining: number, step: number, stepped: number, end: number) {
  if (remaining <= window.innerHeight * 0.6) return { native: false, target: clampScroll(end) };
  return { native: remaining > step, target: clampScroll(stepped) };
}

/** True when `start` or an ancestor can still scroll vertically in `dir` (its own scroll wins). */
function innerScroller(start: EventTarget | null, dir: 1 | -1) {
  for (
    let el = start instanceof Element ? start : null;
    el && el !== document.body && el !== document.documentElement;
    el = el.parentElement
  ) {
    if (el.hasAttribute("data-section-scroll-ignore")) return true;
    if (el.scrollHeight <= el.clientHeight + 1) continue;
    if (!/(auto|scroll|overlay)/.test(getComputedStyle(el).overflowY)) continue;
    if (dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
  }
  return false;
}

const KEY_OWNERS =
  'input, textarea, select, [contenteditable=""], [contenteditable="true"], video, audio, ' +
  '[role="listbox"], [role="menu"], [role="menubar"], [role="slider"], [role="spinbutton"], ' +
  '[role="tree"], [role="grid"], [role="radiogroup"], [role="tablist"], [role="combobox"], ' +
  '[aria-roledescription="carousel"], [data-section-scroll-ignore]';

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function SectionScroll() {
  useEffect(() => {
    if (!SECTION_SCROLL || SCROLL_EFFECTS) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;

    let frame = 0;
    let animating = false;
    let animTarget = 0;
    let locked = false;
    let lockStart = 0;
    let lastWheel = 0;
    let savedBehavior = "";

    const enabled = () =>
      !reducedMotion.matches &&
      !document.fullscreenElement &&
      getComputedStyle(root).overflowY !== "hidden" &&
      getComputedStyle(document.body).overflowY !== "hidden";

    const stop = () => {
      if (!animating) return;
      cancelAnimationFrame(frame);
      animating = false;
      root.style.scrollBehavior = savedBehavior;
    };

    const animateTo = (target: number) => {
      stop();
      const start = window.scrollY;
      const distance = target - start;
      if (Math.abs(distance) < 1) return;
      const duration = Math.min(1000, Math.max(650, 500 + Math.abs(distance) * 0.25));
      const t0 = performance.now();
      animating = true;
      animTarget = target;
      // Landing pages set `scroll-behavior: smooth` on <html>, which would fight each step.
      savedBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      const tick = (now: number) => {
        const progress = Math.min(1, (now - t0) / duration);
        window.scrollTo(0, start + distance * easeInOutCubic(progress));
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          stop();
          locked = true;
          lockStart = performance.now();
        }
      };
      frame = requestAnimationFrame(tick);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (event.deltaY === 0 || !enabled()) return;
      const dir = event.deltaY > 0 ? 1 : -1;
      if (innerScroller(event.target, dir)) return;

      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;

      if (animating) {
        event.preventDefault();
        return;
      }
      if (locked) {
        if (gap < QUIET_MS && now - lockStart < MAX_LOCK_MS) {
          event.preventDefault();
          return;
        }
        locked = false;
      }

      const sections = getSections();
      if (sections.length < 2) return;
      const delta = Math.abs(event.deltaY) * (event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? window.innerHeight : 1);
      const move = plan(sections, window.scrollY, dir, delta);
      if (move.native) return;
      event.preventDefault();
      // At the end of a tall section the last stretch is short; snap it, then the next gesture moves on.
      animateTo(move.target);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const key = event.key;
      if (!["PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"].includes(key)) {
        stop();
        return;
      }
      const focused = document.activeElement;
      if (focused instanceof Element && focused !== document.body && focused.closest(KEY_OWNERS)) return;
      if (!enabled()) return;
      const dir = key === "PageDown" || key === "ArrowDown" || key === "End" ? 1 : -1;
      if (key !== "Home" && key !== "End" && innerScroller(focused, dir)) return;

      const sections = getSections();
      if (sections.length < 2) return;
      event.preventDefault();
      // Repeated presses build on the move in progress, so two presses go two sections.
      const from = animating ? animTarget : window.scrollY;
      if (key === "Home") return animateTo(0);
      if (key === "End") return animateTo(clampScroll(maxScroll()));
      animateTo(plan(sections, from, dir, window.innerHeight * 0.8).target);
    };

    // Any direct handling of the page (scrollbar drag, touch, a click) cancels a move in progress.
    const onPointerDown = () => stop();

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("touchstart", onPointerDown, { passive: true });
    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("touchstart", onPointerDown);
    };
  }, []);

  return null;
}
