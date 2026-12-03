"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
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

const EPS = 16; // positions this close count as the same stop
const MIN_SECTION = 120; // shorter blocks (spacers, thin strips) join the section before them
const QUIET_MS = 160; // wheel gap that ends a gesture
const MAX_LOCK_MS = 1500; // a gesture lock never lasts longer than this after a move

/**
 * A stop range, in scroll positions. A section that fits the screen has one stop (a === b); a section
 * whose content is taller than the screen scrolls freely from a (its top) to b (its content's last screen).
 */
type Range = { a: number; b: number };

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "LINK", "META"]);

/**
 * An element’s layout box in document coordinates (offsetTop chain), which ignores transforms, so
 * an entrance animation still in progress (content rising 12px into place) never shifts a stop.
 */
function docBox(el: Element) {
  if (el instanceof HTMLElement) {
    let top = 0;
    for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) {
      top += node.offsetTop;
    }
    return { top, bottom: top + el.offsetHeight };
  }
  const rect = el.getBoundingClientRect();
  return { top: rect.top + window.scrollY, bottom: rect.bottom + window.scrollY };
}

function flowChildren(el: Element) {
  return [...el.children].filter((child) => {
    if (SKIP_TAGS.has(child.tagName) || child.getClientRects().length === 0) return false;
    const position = getComputedStyle(child).position;
    return position !== "fixed" && position !== "absolute" && position !== "sticky";
  });
}

/**
 * Where a section's real content starts and ends (document coordinates), without the empty top and
 * bottom padding: it walks down single-child wrappers (pin wrappers, Containers) and takes the union
 * of the first level with several children. Sticky and absolutely placed children (card-stack
 * headers, background artwork) are left out, so their scroll-dependent boxes never skew it.
 */
function contentBounds(el: Element) {
  let current = el;
  for (let depth = 0; depth < 8; depth++) {
    const kids = flowChildren(current);
    if (kids.length !== 1) {
      if (kids.length === 0) break;
      let top = Infinity;
      let bottom = -Infinity;
      for (const kid of kids) {
        const box = docBox(kid);
        if (box.bottom - box.top < 1) continue;
        top = Math.min(top, box.top);
        bottom = Math.max(bottom, box.bottom);
      }
      if (top < bottom) return { top, bottom };
      break;
    }
    current = kids[0];
  }
  return docBox(current);
}

/**
 * The scroll positions where each card of a sticky card stack (Our Work, Industry Solutions) has
 * just settled into its pin, so one gesture brings in exactly one card and the page never rests with
 * a card half over another (owner, 2026-12-02). A card’s natural place is the list top plus the cards
 * and gaps before it (sticky offsets ignored); it pins when that place reaches its computed `top`.
 */
function cardStops(el: Element): number[] {
  const list = el.querySelector("[data-card-stack]");
  if (!(list instanceof HTMLElement) || list.getClientRects().length === 0) return [];
  const cards = [...list.children].filter((c): c is HTMLElement => c instanceof HTMLElement);
  if (!cards.length || getComputedStyle(cards[0]).position !== "sticky") return [];
  const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
  let natural = docBox(list).top;
  return cards.map((card) => {
    const pin = parseFloat(getComputedStyle(card).top) || 0;
    const stop = natural - pin;
    natural += card.offsetHeight + gap;
    return stop;
  });
}

function getRanges(): Range[] {
  const main = [...document.querySelectorAll("main")].find((m) => m.getClientRects().length > 0);
  if (!main) return [];
  const blocks: Element[] = [...main.children];
  for (let next = main.nextElementSibling; next; next = next.nextElementSibling) blocks.push(next);

  const vh = window.innerHeight;
  type Block = { top: number; bottom: number; cTop: number; cBottom: number; cards: number[] };
  const sections: Block[] = [];
  for (const el of blocks) {
    if (SKIP_TAGS.has(el.tagName) || el.getClientRects().length === 0) continue;
    const position = getComputedStyle(el).position;
    if (position === "fixed" || position === "absolute") continue;
    const box = docBox(el);
    if (box.bottom - box.top < 1) continue;
    const content = contentBounds(el);
    const block = {
      top: box.top,
      bottom: box.bottom,
      cTop: Math.max(box.top, content.top),
      cBottom: Math.min(box.bottom, content.bottom),
      cards: cardStops(el),
    };
    const previous = sections[sections.length - 1];
    if (previous && (block.bottom - block.top < MIN_SECTION || block.top < previous.top + EPS)) {
      previous.bottom = Math.max(previous.bottom, block.bottom);
      previous.cBottom = Math.max(previous.cBottom, block.cBottom);
      previous.cards.push(...block.cards);
    } else {
      sections.push(block);
    }
  }

  const max = Math.max(0, maxScroll());
  const clamp = (value: number) => Math.min(Math.max(value, 0), max);
  const ranges = sections.flatMap((s, i): Range | Range[] => {
    const top = i === 0 ? 0 : s.top;
    if (s.cards.length && s.cBottom - s.cTop > vh + EPS) {
      // A card stack: a stop at the section top and one per settled card, then on to the next section.
      const stops = [clamp(top), ...s.cards.map(clamp)].sort((p, q) => p - q);
      return stops
        .filter((stop, k) => k === 0 || stop > stops[k - 1] + EPS)
        .map((stop) => ({ a: stop, b: stop }));
    }
    if (s.cBottom - s.cTop <= vh + EPS) {
      // The content fits: one stop, as high as possible while its last line is on screen. Usually the
      // section's top; for a section a little taller than the screen only its empty padding is skipped.
      const stop = clamp(Math.min(Math.max(top, s.cBottom - vh), s.cTop));
      // The first section starts at the page top, and its remainder below the screen (the client logo
      // strip under the Hero) gets its own stop, so the strip is seen at rest (owner, 2026-12-02).
      if (i === 0) return { a: 0, b: stop };
      return { a: stop, b: stop };
    }
    const end = clamp(Math.max(top, s.cBottom - vh));
    if (i === 0) return { a: 0, b: end };
    if (end - top < vh * SMALL) return { a: clamp(top), b: clamp(top) };
    return { a: clamp(top), b: end };
  });
  // The last section (the Footer) is one stop at the page end, so a single gesture shows its
  // copyright line (owner, 2026-12-02), unless it is far taller than the screen (stacked on tablets
  // and phones), where it keeps scrolling inside itself.
  const last = ranges[ranges.length - 1];
  const lastBlock = sections[sections.length - 1];
  if (last && lastBlock && !lastBlock.cards.length && lastBlock.bottom - lastBlock.top <= vh * 1.5) {
    last.a = max;
    last.b = max;
  } else if (last && max - last.b < vh * SMALL) {
    last.b = max;
  }
  return ranges;
}

const SMALL = 0.25; // a leftover under a quarter of the screen never costs its own gesture

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
const clampScroll = (value: number) => Math.min(Math.max(value, 0), Math.max(0, maxScroll()));

/**
 * Where a move from `y` lands. `step` is how far the inside of a tall section may scroll in one go:
 * the wheel's own delta (passed through natively when it fits) or a keyboard page.
 * `native: true` means the browser's own scroll is fine (inside a tall section, away from its ends).
 */
function plan(ranges: Range[], y: number, dir: 1 | -1, step: number): { native: boolean; target: number } {
  if (dir > 0) {
    const tall = ranges.find((r) => r.b > r.a && y >= r.a - EPS && y < r.b - EPS);
    if (tall) return inside(tall.b - y, step, y + Math.min(tall.b - y, step), tall.b);
    const next = ranges.find((r) => r.a > y + EPS);
    return { native: false, target: clampScroll(next ? next.a : maxScroll()) };
  }
  const tall = ranges.find((r) => r.b > r.a && y > r.a + EPS && y <= r.b + EPS);
  if (tall) return inside(y - tall.a, step, y - Math.min(y - tall.a, step), tall.a);
  const previous = [...ranges].reverse().find((r) => r.b < y - EPS);
  return { native: false, target: clampScroll(previous ? previous.b : 0) };
}

/**
 * A move inside a tall section with `remaining` px left before its end in that direction. A short
 * remainder (under 60% of a screen) is finished in one eased move; otherwise the wheel scrolls natively.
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

/**
 * The coloured section inside a page block: the block itself or the first <section> down its chain
 * of single-child wrappers (pin wrappers, `relative` divs). Blocks holding several parts are left alone.
 */
function sectionSkin(block: Element): HTMLElement | null {
  let el: Element = block;
  for (let depth = 0; depth < 6; depth++) {
    if (el.tagName === "SECTION") return el as HTMLElement;
    const kids = flowChildren(el);
    if (kids.length !== 1) return null;
    el = kids[0];
  }
  return null;
}

/** A section’s height without any fitting: its padding plus its children (and their outer margins). */
function naturalHeight(section: HTMLElement) {
  const style = getComputedStyle(section);
  let top = Infinity;
  let bottom = -Infinity;
  for (const kid of flowChildren(section)) {
    const box = docBox(kid);
    const kidStyle = getComputedStyle(kid);
    top = Math.min(top, box.top - parseFloat(kidStyle.marginTop));
    bottom = Math.max(bottom, box.bottom + parseFloat(kidStyle.marginBottom));
  }
  const inner = top < bottom ? bottom - top : 0;
  return (
    inner +
    parseFloat(style.paddingTop) +
    parseFloat(style.paddingBottom) +
    parseFloat(style.borderTopWidth) +
    parseFloat(style.borderBottomWidth)
  );
}

/** A structural selector (nth-child from <body>) for one element, unique on the page. */
function pathOf(el: Element) {
  const parts: string[] = [];
  for (let node: Element | null = el; node && node.parentElement; node = node.parentElement) {
    parts.unshift(`${node.tagName.toLowerCase()}:nth-child(${[...node.parentElement.children].indexOf(node) + 1})`);
  }
  return parts.join(" > ");
}

/**
 * Sections shorter than the screen grow to one screen with their content centred (from lg), so the
 * next section never shows below a section at rest (owner, 2026-12-02). The Hero (first block), the
 * Footer and the landing pages are left alone. No display is changed: block and grid sections centre
 * with align-content, flex columns with justify-content.
 *
 * The rules go in a stylesheet this component owns (selectors by position), not in attributes on the
 * sections: React hydrates sections after this runs, and a changed attribute would be a hydration
 * mismatch.
 */
function fitSections() {
  let sheet = document.getElementById("section-fit") as HTMLStyleElement | null;
  if (!sheet) {
    sheet = document.createElement("style");
    sheet.id = "section-fit";
    document.head.appendChild(sheet);
  }
  const main = [...document.querySelectorAll("main")].find((m) => m.getClientRects().length > 0);
  const desktopLandscapeQuery = "(min-width: 1280px) and (min-aspect-ratio: 1/1)";
  const on =
    !!main &&
    window.innerWidth > window.innerHeight &&
    window.matchMedia(desktopLandscapeQuery).matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !main.closest(".landing-root");
  const boxes: string[] = [];
  const columns: string[] = [];
  if (on && main) {
    const vh = window.innerHeight;
    [...main.children].forEach((block, index) => {
      if (index === 0) return;
      const skin = sectionSkin(block);
      if (!skin) return;
      const style = getComputedStyle(skin);
      const flex = style.display === "flex" || style.display === "inline-flex";
      if (flex && !style.flexDirection.startsWith("column")) return;
      // Measured without any fit applied, so the decision never feeds back into itself.
      if (naturalHeight(skin) >= vh - 1) return;
      const selector = pathOf(skin);
      boxes.push(selector);
      if (flex) columns.push(selector);
    });
  }
  const css = boxes.length
    ? `@media ${desktopLandscapeQuery} { ${boxes.join(", ")} { min-height: 100svh; align-content: center; }` +
      (columns.length ? ` ${columns.join(", ")} { justify-content: center; }` : "") +
      " }"
    : "";
  if (sheet.textContent !== css) sheet.textContent = css;
}

export function SectionScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (!SECTION_SCROLL || SCROLL_EFFECTS) return;
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fitSections);
    };
    schedule();
    // Late images and fonts can change heights after the first frame.
    const late = [window.setTimeout(schedule, 400), window.setTimeout(schedule, 1500)];
    window.addEventListener("resize", schedule);
    const main = [...document.querySelectorAll("main")].find((m) => m.getClientRects().length > 0);
    const observer = new ResizeObserver(schedule);
    if (main) [...main.children].forEach((block) => observer.observe(block));
    return () => {
      cancelAnimationFrame(frame);
      late.forEach(clearTimeout);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, [pathname]);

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

      const ranges = getRanges();
      if (ranges.length < 2) return;
      const delta = Math.abs(event.deltaY) * (event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? window.innerHeight : 1);
      const move = plan(ranges, window.scrollY, dir, delta);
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

      const ranges = getRanges();
      if (ranges.length < 2) return;
      event.preventDefault();
      // Repeated presses build on the move in progress, so two presses go two sections.
      const from = animating ? animTarget : window.scrollY;
      if (key === "Home") return animateTo(0);
      if (key === "End") return animateTo(clampScroll(maxScroll()));
      animateTo(plan(ranges, from, dir, window.innerHeight * 0.8).target);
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
