/**
 * Contact icon buttons — Email / WhatsApp / Call.
 *
 * Bold filled circular icon buttons (48px, white glyph on a solid
 * brand disc + small caption) replacing written contact buttons
 * site-wide and in the footer, uniform across all three sites.
 * Solid discs keep the glyph visible in light and dark themes.
 */
export function WhatsAppIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} shrink-0`} aria-hidden="true" focusable="false">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path fill="currentColor" stroke="none" d="M9.2 7.6c.1-.3.3-.4.5-.4h.7c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.5c.2-.1.4-.2.6-.1l1.5.6c.3.1.4.3.4.5v.7c0 .2-.1.4-.4.5-2.9.8-7.7-4-6.9-6.9z" />
    </svg>
  );
}
export function EmailIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} shrink-0`} aria-hidden="true" focusable="false">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
export function CallIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} shrink-0`} aria-hidden="true" focusable="false">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

const DISC =
  "flex h-12 w-12 items-center justify-center rounded-full text-white shadow-md ring-1 ring-black/10 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/40";

/** Single circular icon button for a contact href (mailto / wa.me / tel). */
export function ContactIconButton({
  href,
  label,
  caption = true,
  dark = false,
}: {
  href: string;
  label: string;
  caption?: boolean;
  dark?: boolean;
}) {
  const kind = href.startsWith("mailto:")
    ? "email"
    : href.includes("wa.me")
      ? "whatsapp"
      : "call";
  const bg =
    kind === "whatsapp"
      ? "bg-[#128c4a]"
      : kind === "email"
        ? "bg-[#0d0c22]"
        : "bg-[#14532d]";
  const name = kind === "whatsapp" ? "WhatsApp" : kind === "email" ? "Email" : "Call";
  return (
    <a
      href={href}
      {...(kind === "whatsapp"
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      aria-label={label}
      title={label}
      className="group inline-flex flex-col items-center gap-1.5"
    >
      <span className={`${DISC} ${bg}`}>
        {kind === "whatsapp" ? (
          <WhatsAppIcon />
        ) : kind === "email" ? (
          <EmailIcon />
        ) : (
          <CallIcon />
        )}
      </span>
      {caption ? (
        <span
          className={`text-xs font-semibold ${dark ? "text-slate-200" : "text-ink-2"}`}
        >
          {name}
        </span>
      ) : null}
    </a>
  );
}

/** Uniform Email + WhatsApp + Call icon row (footer, founder/contact cards). */
export function ContactIconButtons({
  email,
  tel,
  wa,
  phoneDisplay,
  dark = false,
}: {
  email: string;
  tel: string;
  wa: string;
  phoneDisplay: string;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-start gap-5" aria-label="Contact MyBillPak">
      <ContactIconButton href={`mailto:${email}`} label={`Email ${email}`} dark={dark} />
      <ContactIconButton href={wa} label={`WhatsApp ${phoneDisplay}`} dark={dark} />
      <ContactIconButton href={tel} label={`Call ${phoneDisplay}`} dark={dark} />
    </div>
  );
}
