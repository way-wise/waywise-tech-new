import Link from "next/link";

export type HeroBreadcrumbParent = {
  label: string;
  href?: string;
};

type HeroBreadcrumbProps = {
  /** Current page label shown at the end of the trail. */
  current: string;
  /** Optional parent segments rendered between Home and `current`. */
  parents?: HeroBreadcrumbParent[];
  /** Separator character between segments (defaults to `"•"`). */
  separator?: string;
  className?: string;
};

const linkClass =
  "rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/**
 * Shared inner-page hero breadcrumb (`HOME • PAGE`), matching the Services and Service Details heroes.
 */
export function HeroBreadcrumb({
  current,
  parents,
  separator = "•",
  className,
}: HeroBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-[0.3em] text-[16px] leading-5 font-semibold tracking-[0.003em] text-brand uppercase lg:text-[clamp(14px,0.9375vw,18px)]">
        <li>
          <Link href="/" className={linkClass}>
            Home
          </Link>
        </li>
        {parents?.map((parent) => (
          <li key={parent.label} className="contents">
            <span aria-hidden="true">{separator}</span>
            {parent.href ? (
              <Link href={parent.href} className={linkClass}>
                {parent.label}
              </Link>
            ) : (
              <span>{parent.label}</span>
            )}
          </li>
        ))}
        <li aria-hidden="true">{separator}</li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
