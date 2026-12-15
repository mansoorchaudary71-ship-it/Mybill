/**
 * Generic renderer for ContentBlock[] (see src/router/routes.ts).
 * Wave 2 agents write data, not JSX — this keeps every content page on
 * the same design system and keeps visible text identical to its JSON-LD.
 * All text is plain text (rendered as React children, never innerHTML).
 */

import { useState, type ReactNode } from "react";
import { AlertTriangle, Info } from "lucide-react";
import type { ContentBlock } from "../router/routes";
import { toHref, publicAsset } from "../router/router";
import { PortalHandoff } from "./PortalHandoff";
import { WhatsAppIcon, EmailIcon, ContactIconButton } from "./ContactIcons";

function CtaLink({ href, label }: { href: string; label: string }) {
  // Internal route paths go through the router (client-side nav);
  // absolute URLs are plain links.
  const internal = href.startsWith("/") && !href.startsWith("//");
  if (href.startsWith("mailto:") || href.includes("wa.me") || href.startsWith("tel:")) {
    return <ContactIconButton href={href} label={label} />;
  }
  return (
    <a
      href={internal ? toHref(href) : href}
      className="btn-gradient inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-white shadow-oneui transition-all hover:brightness-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oneui"
    >
      {label}
    </a>
  );
}

/**
 * Shared FAQ accordion — used by every DISCO page (plain-text answers) and
 * by the home page FAQ section (rich ReactNode answers). One component, one
 * look: white rounded-2xl cards, teal "+" that rotates into an "×".
 * Answers render in a div (not a <p>) so multi-block bodies — paragraphs,
 * lists — are valid HTML; plain-text answers render identically.
 */
export function FaqAccordion({
  items,
  lang,
}: {
  items: Array<{ q: string; a: ReactNode }>;
  /** lang "ur" = pure Urdu script: questions and answers render
      right-to-left in the Nastaliq face. */
  lang?: "ur";
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className="rounded-2xl border border-line bg-white dark:bg-surface overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              dir={lang === "ur" ? "rtl" : undefined}
              lang={lang}
              className={`flex w-full items-center justify-between gap-4 px-5 py-3 text-sm font-medium text-ink ${
                lang === "ur" ? "text-right" : "text-left"
              }`}
            >
              <span className={lang === "ur" ? "urdu" : undefined}>
                {lang === "ur" ? <UrduInline text={item.q} /> : item.q}
              </span>
              <span
                aria-hidden="true"
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xl leading-none text-teal-600 dark:text-teal-400 transition-all duration-300 ${
                  isOpen
                    ? "rotate-45 border-teal-600 bg-[#E0F2FE] dark:bg-white/10"
                    : "border-line bg-surface"
                }`}
              >
                +
              </span>
            </button>
            {/* Smooth expansion: the grid-rows transition animates the
                height; the answer stays in the DOM so the prerendered
                HTML still carries the FAQ text. */}
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  dir={lang === "ur" ? "rtl" : undefined}
                  lang={lang}
                  className={`px-5 pb-5 text-sm leading-relaxed text-ink-2 space-y-2.5 ${
                    lang === "ur" ? "urdu" : ""
                  }`}
                >
                  {lang === "ur" && typeof item.a === "string" ? (
                    <UrduInline text={item.a} />
                  ) : (
                    item.a
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Urdu inline text: split a pure-Urdu string on Latin/digit runs
 * (reference numbers, URLs, helplines, IDs, English UI words) and isolate
 * each run left-to-right in the mono face, so numbers and URLs read
 * correctly inside RTL Nastaliq text. Urdu segments render as-is.
 */
const LTR_RUN = /([A-Za-z0-9]+(?:[.\-/:@%][A-Za-z0-9]+)*[.\-/:@%]?)/g;
/** Same pattern without /g — .test() on a global regex is stateful. */
const LTR_RUN_SINGLE = /^[A-Za-z0-9]+(?:[.\-/:@%][A-Za-z0-9]+)*[.\-/:@%]?$/;

function UrduInline({ text }: { text: string }) {
  const parts = text.split(LTR_RUN);
  return (
    <>
      {parts.map((part, i) =>
        LTR_RUN_SINGLE.test(part) ? (
          <bdi key={i} dir="ltr" className="urdu-ltr">
            {part}
          </bdi>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    // break-words: long unbreakable strings (e.g. a bare portal URL inside a
    // list step, as on the solar-panel page) must wrap instead of forcing
    // horizontal overflow at 360px.
    <div className="space-y-6 break-words">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            if (block.lang === "ur") {
              return block.level === 2 ? (
                <h2
                  key={i}
                  dir="rtl"
                  lang="ur"
                  className="urdu-heading pt-2 text-2xl text-ink"
                >
                  {block.text}
                </h2>
              ) : (
                <h3
                  key={i}
                  dir="rtl"
                  lang="ur"
                  className="urdu-heading pt-2 text-xl text-ink"
                >
                  {block.text}
                </h3>
              );
            }
            return block.level === 2 ? (
              <h2
                key={i}
                className="text-2xl font-semibold tracking-[-0.01em] text-ink pt-2"
              >
                {block.text}
              </h2>
            ) : (
              <h3 key={i} className="text-xl font-semibold tracking-[-0.01em] text-ink pt-2">
                {block.text}
              </h3>
            );
          case "paragraph":
            if (block.lang === "ur") {
              return (
                <p
                  key={i}
                  dir="rtl"
                  lang="ur"
                  className="urdu text-[15px] text-ink-2"
                >
                  <UrduInline text={block.text} />
                </p>
              );
            }
            return (
              <p key={i} className="text-[15px] leading-relaxed text-ink-2">
                {block.text}
              </p>
            );
          case "list":
            if (block.lang === "ur") {
              return block.ordered ? (
                <ol
                  key={i}
                  dir="rtl"
                  lang="ur"
                  className="urdu-list list-decimal space-y-2 text-[15px] text-ink-2"
                >
                  {block.items.map((item, j) => (
                    <li key={j}>
                      <UrduInline text={item} />
                    </li>
                  ))}
                </ol>
              ) : (
                <ul
                  key={i}
                  dir="rtl"
                  lang="ur"
                  className="urdu-list list-disc space-y-2 text-[15px] text-ink-2"
                >
                  {block.items.map((item, j) => (
                    <li key={j}>
                      <UrduInline text={item} />
                    </li>
                  ))}
                </ul>
              );
            }
            return block.ordered ? (
              <ol
                key={i}
                className="list-decimal space-y-2 pl-6 text-[15px] leading-relaxed text-ink-2"
              >
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ol>
            ) : (
              <ul
                key={i}
                className="list-disc space-y-2 pl-6 text-[15px] leading-relaxed text-ink-2"
              >
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-2xl border border-line">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-surface-2">
                      {block.headers.map((h, j) => (
                        <th
                          key={j}
                          className="px-4 py-3 font-semibold text-ink whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr
                        key={r}
                        className="border-t border-line bg-white dark:bg-surface"
                      >
                        {row.map((cell, c) => (
                          <td key={c} className="px-4 py-3 text-ink-2">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "faq":
            return (
              <FaqAccordion key={i} items={block.items} lang={block.lang} />
            );
          case "callout":
            return (
              <div
                key={i}
                dir={block.lang === "ur" ? "rtl" : undefined}
                lang={block.lang}
                className={`flex gap-3 rounded-2xl border p-4 text-sm leading-relaxed ${
                  block.tone === "warning"
                    ? "border-amber-300 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-100 dark:border-amber-800"
                    : "border-line bg-surface text-ink-2"
                }`}
              >
                {block.tone === "warning" ? (
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                ) : (
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-oneui-text"
                    aria-hidden="true"
                  />
                )}
                {block.lang === "ur" ? (
                  <p className="urdu">
                    <UrduInline text={block.text} />
                  </p>
                ) : (
                  <p>{block.text}</p>
                )}
              </div>
            );
          case "links":
            return (
              <ul
                key={i}
                dir={block.lang === "ur" ? "rtl" : undefined}
                lang={block.lang}
                className={
                  block.lang === "ur" ? "urdu-list space-y-2" : "space-y-2"
                }
              >
                {block.items.map((item, j) => {
                  const internal =
                    item.href.startsWith("/") &&
                    !item.href.startsWith("//");
                  return (
                    <li key={j}>
                      <a
                        href={internal ? toHref(item.href) : item.href}
                        {...(internal
                          ? {}
                          : {
                              target: "_blank",
                              rel: "noopener noreferrer",
                            })}
                        className="inline-flex items-center gap-1.5 font-medium text-oneui-text hover:underline"
                      >
                        {item.href.startsWith("mailto:") ? <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0d0c22] text-white"><EmailIcon className="h-[18px] w-[18px]" /></span> : item.href.includes("wa.me") ? <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#128c4a] text-white"><WhatsAppIcon className="h-[18px] w-[18px]" /></span> : null}
                        {block.lang === "ur" ? (
                          <>
                            <UrduInline text={item.label} /> ←
                          </>
                        ) : (
                          <>{item.label} →</>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            );
          case "cta":
            return (
              <div
                key={i}
                className="rounded-2xl border border-slate-200/80 dark:border-line bg-surface p-6 text-center space-y-2"
              >
                {block.lang === "ur" ? (
                  <>
                    <h3 dir="rtl" lang="ur" className="urdu-heading text-lg text-ink">
                      {block.title}
                    </h3>
                    <p dir="rtl" lang="ur" className="urdu text-sm text-ink-2">
                      {block.text}
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold text-ink">{block.title}</h3>
                    <p className="text-sm text-ink-2">{block.text}</p>
                  </>
                )}
                <div className="pt-2">
                  <CtaLink href={block.href} label={block.label} />
                </div>
              </div>
            );
          case "image":
            const variant = block.variant ?? "wide";
            return (
              <figure
                key={i}
                className={
                  variant === "inset"
                    ? "space-y-2 sm:float-right sm:ml-6 sm:mb-4 sm:w-2/5"
                    : variant === "card"
                      ? "space-y-2 rounded-3xl border border-line bg-surface-2 p-3 shadow-sm"
                      : "space-y-2"
                }
              >
                <img
                  src={publicAsset(block.src)}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  loading="lazy"
                  className={
                    variant === "card"
                      ? "w-full rounded-2xl border border-line bg-white object-cover"
                      : "w-full rounded-2xl border border-line bg-white"
                  }
                />
                {block.caption && (
                  <figcaption
                    className={
                      variant === "inset"
                        ? "text-xs text-ink-3"
                        : "text-xs text-ink-3 text-center"
                    }
                  >
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          case "richParagraph":
            return (
              <p key={i} className="text-[15px] leading-relaxed text-ink-2">
                {block.segments.map((seg, j) => {
                  if ("text" in seg) return <span key={j}>{seg.text}</span>;
                  const internal =
                    seg.href.startsWith("/") && !seg.href.startsWith("//");
                  return (
                    <a
                      key={j}
                      href={internal ? toHref(seg.href) : seg.href}
                      {...(internal
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                      className="font-medium text-oneui-text hover:underline"
                    >
                      {seg.label}
                    </a>
                  );
                })}
              </p>
            );
          case "svgFigure":
            return (
              <figure key={i} className="space-y-2">
                <div
                  role="img"
                  aria-label={block.alt}
                  className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-line bg-surface shadow-sm [&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
                  style={{ aspectRatio: `${block.width} / ${block.height}` }}
                  dangerouslySetInnerHTML={{ __html: block.svg }}
                />
                {block.caption && (
                  <figcaption className="text-center text-xs leading-relaxed text-ink-3">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          case "handoff":
            // Mode B: validated ID input + save toggle + official-portal
            // button, driven by the registry (src/utils/providers.ts).
            return <PortalHandoff key={i} providerId={block.provider} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
