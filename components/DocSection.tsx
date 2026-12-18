import type { ReactNode } from "react";

interface DocSectionProps {
  /** Two-digit section number shown in the margin, e.g. "01". */
  number: string;
  /** Id of the section heading, used by aria-labelledby. */
  id: string;
  title: string;
  lede?: string;
  /** Extra content under the heading in the margin column (e.g. a link). */
  aside?: ReactNode;
  children: ReactNode;
}

/**
 * A numbered document section: heading and lede in the margin column,
 * content in the body column. Stacks on small screens.
 */
export default function DocSection({ number, id, title, lede, aside, children }: DocSectionProps) {
  return (
    <section aria-labelledby={id} className="border-t border-[var(--rule-strong)] bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="doc-margin lg:col-span-5">
          <div className="flex gap-4 lg:sticky lg:top-28 lg:pr-10">
            <span aria-hidden className="section-number pt-[0.55em]">
              {number}
            </span>
            <div>
              <h2 id={id} className="section-title">
                {title}
              </h2>
              {lede ? <p className="section-lede mt-5">{lede}</p> : null}
              {aside ? <div className="mt-6">{aside}</div> : null}
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">{children}</div>
      </div>
    </section>
  );
}
