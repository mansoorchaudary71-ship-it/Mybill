/**
 * Shared chrome for the /tools/ pages: page heading, guide link card,
 * FAQ accordion and the "manual calculator" callout. Keeps the four
 * tools on the same design system (white cards, pill controls, Inter,
 * JetBrains Mono tabular numbers, green #2FB457 via the oneui tokens).
 *
 * NOTE: App renders a route component directly inside PageShell and
 * does not render the record's `content`/`faq` for component routes,
 * so each tool renders its own FAQs here — the record's `faq` field
 * stays in sync and feeds the FAQPage JSON-LD.
 */

import { useState, type ReactNode } from "react";
import { AlertTriangle, BookOpen, ChevronDown, Info } from "lucide-react";
import { toHref } from "../../router/router";

export function ToolHead({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
}) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-widest text-oneui-text">
        {eyebrow}
      </p>
      <h1 className="text-2xl sm:text-3xl font-semibold text-ink leading-[1.45]">
        {title}
      </h1>
      <p className="text-sm sm:text-base text-ink-2 leading-relaxed max-w-2xl">
        {intro}
      </p>
    </div>
  );
}

export function ToolFaq({
  items,
  heading = "Frequently asked questions",
}: {
  items: Array<{ q: string; a: string }>;
  /** FAQ section heading — tool-specific so each tool page's h2 is unique. */
  heading?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-label="Frequently asked questions" className="space-y-4">
      <h2 className="text-lg font-semibold text-ink">{heading}</h2>
      <div className="divide-y divide-line rounded-2xl border border-slate-200/80 dark:border-line bg-surface overflow-hidden">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-3 text-left text-sm font-medium text-ink hover:text-oneui-text transition-colors"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <p className="px-5 pb-4 text-sm text-ink-2 leading-relaxed">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function GuideLink({
  href,
  title,
  text,
}: {
  href: string;
  title: string;
  text: string;
}) {
  return (
    <a
      href={toHref(href)}
      className="flex items-start gap-3 rounded-2xl border border-slate-200/80 dark:border-line bg-surface p-5 hover:border-oneui transition-colors"
    >
      <BookOpen className="w-5 h-5 shrink-0 mt-0.5 text-oneui-text" aria-hidden="true" />
      <span>
        <span className="block text-sm font-medium text-ink">{title}</span>
        <span className="block text-sm text-ink-2 leading-relaxed mt-0.5">
          {text}
        </span>
      </span>
    </a>
  );
}

export function ManualNotice({ text }: { text: string }) {
  return (
    <p className="flex items-start gap-2 rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm text-ink-2 leading-relaxed">
      <Info className="w-4 h-4 shrink-0 mt-0.5 text-oneui-text" aria-hidden="true" />
      <span>{text}</span>
    </p>
  );
}

export function WarningCallout({ text }: { text: string }) {
  return (
    <p
      role="alert"
      className="flex items-start gap-2 bg-oneui-amber-soft text-oneui-amber-text font-semibold text-sm px-4 py-3 rounded-2xl"
    >
      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
      <span>{text}</span>
    </p>
  );
}

export function OkCallout({ text }: { text: string }) {
  return (
    <p className="flex items-start gap-2 bg-oneui-green-soft text-oneui-green-text font-semibold text-sm px-4 py-3 rounded-2xl">
      <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
      <span>{text}</span>
    </p>
  );
}

/** Shared input styling for tool forms. Uses .input-gradient (same white
 * surface + sky→teal hairline + teal focus glow as the search bar). */
export const inputClass =
  "input-gradient w-full min-h-[52px] px-4 rounded-2xl font-mono-tabular text-base font-semibold focus:outline-none";

/** Shared label styling for tool forms. */
export const labelClass = "block text-sm font-medium";
