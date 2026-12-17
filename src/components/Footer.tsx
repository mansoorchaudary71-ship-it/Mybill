/**
 * SiteFooter — compact dark footer (Ronin overhaul).
 *
 * No company-name columns: the DISCO / WASA / gas / telecom provider
 * links live on the home page and in the header nav, not here. The
 * footer is one slim row — brand, tools, guides, company — plus a
 * single-line independence note. Every link is real.
 */

import { LogoLockup } from "./Logo";
import { ContactIconButtons } from "./ContactIcons";
import { toHref } from "../router/router";

type ActiveTab = "home" | "check" | "status" | "help";

const TOOL_LINKS = [
  { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
  { label: "Meter Reading Tracker", href: "/tools/meter-reading-tracker/" },
  { label: "Net Metering Calculator", href: "/tools/net-metering-calculator/" },
  { label: "Peak Hours", href: "/tools/peak-hours/" },
];

const GUIDE_LINKS = [
  { label: "All Guides", href: "/guides/" },
  { label: "Find Your Reference Number", href: "/guides/find-reference-number-consumer-id/" },
  { label: "Protected vs Unprotected Slabs", href: "/guides/protected-vs-unprotected-electricity-slabs/" },
  { label: "Helplines & Complaints", href: "/guides/utility-helplines-complaint-numbers/" },
  { label: "Help Center", href: "/help-center/" },
];

const PORTAL_LINKS = [
  { label: "Pakistan Portal", href: "/pak-portal/" },
  { label: "Punjab Portal", href: "/punjab-portal/" },
  { label: "Sindh Portal", href: "/sindh-portal/" },
  { label: "Khyber Pakhtunkhwa Portal", href: "/kpk-portal/" },
  { label: "Balochistan Portal", href: "/balochistan-portal/" },
];

const LEGAL_LINKS = [
  { label: "About MyBillPak", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Use", href: "/terms/" },
  { label: "Disclaimer", href: "/disclaimer/" },
  { label: "Cookie Policy", href: "/cookie-policy/" },
  { label: "Methodology", href: "/methodology/" },
];

function FooterColumn({
  title,
  children,
  className = "",
  twoColOnMobile = false,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  /** On phones, lay this column's links out in two columns to save height. */
  twoColOnMobile?: boolean;
}) {
  return (
    <div className={`space-y-2.5 ${className}`}>
      <h3 className="font-display text-sm font-bold text-white">{title}</h3>
      <div
        className={
          twoColOnMobile
            ? "grid grid-cols-2 gap-x-4 gap-y-1.5 md:flex md:flex-col md:items-start"
            : "flex flex-col items-start gap-1.5"
        }
      >
        {children}
      </div>
    </div>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={toHref(href)}
      className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
    >
      {label}
    </a>
  );
}

export function SiteFooter({
  onNavigateTab,
}: {
  onNavigateTab: (tab: ActiveTab) => void;
}) {
  return (
    <>
      {/* Banner-gradient hairline above the dark footer — the banner's
          sky -> teal, closing the page the way the banner opens it. */}
      <div aria-hidden="true" className="banner-gradient mt-16 h-1 w-full no-print" />
      <footer className="no-print bg-[#0F172A] py-6 text-sm text-slate-300 dark:bg-[#0F172A]">
        <div className="mx-auto max-w-[1060px] px-[18px]">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            {/* Brand + contact */}
            <div className="max-w-sm space-y-2.5">
              <span className="inline-flex rounded-2xl bg-white px-3 py-2 shadow-sm">
                <LogoLockup iconClassName="h-10 w-10" />
              </span>
              <p className="leading-relaxed">
                Check duplicate bills for every Pakistani utility — free, no
                sign-up, from the official portal.
              </p>
              <div className="pt-1">
                <ContactIconButtons
                  email="support@mybillpak.com"
                  tel="tel:+923409290101"
                  wa="https://wa.me/923409290101"
                  phoneDisplay="03409290101"
                  dark
                />
              </div>
              <p>
                Electricity complaints:{" "}
                <a href="tel:118" className="font-medium text-green-400">
                  118
                </a>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-6 md:flex md:flex-wrap md:gap-x-10 md:gap-y-6">
              <FooterColumn title="Tools">
                {TOOL_LINKS.map((link) => (
                  <FooterLink key={link.href} href={link.href} label={link.label} />
                ))}
              </FooterColumn>

              <FooterColumn title="Guides">
                {GUIDE_LINKS.map((link) => (
                  <FooterLink key={link.href} href={link.href} label={link.label} />
                ))}
              </FooterColumn>

              <FooterColumn title="Government Portals">
                {PORTAL_LINKS.map((link) => (
                  <FooterLink key={link.href} href={link.href} label={link.label} />
                ))}
              </FooterColumn>

              <FooterColumn
                title="Company"
                className="col-span-2"
                twoColOnMobile
              >
                {LEGAL_LINKS.map((link) => (
                  <FooterLink key={link.href} href={link.href} label={link.label} />
                ))}
                <button
                  type="button"
                  onClick={() => onNavigateTab("status")}
                  className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
                >
                  Saved Bills
                </button>
                <a
                  href="https://bill.pitc.com.pk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
                >
                  Official PITC Portal
                </a>
              </FooterColumn>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-1 border-t border-white/10 pt-4 text-[13px] text-slate-400 sm:flex-row">
            <p>
              &copy; 2026 MyBillPak — made for everyone waiting on a paper
              bill.
            </p>
            <p>
              Independent directory — MyBillPak is an independent
              information &amp; utility platform, not affiliated with any
              federal or provincial government department, electricity
              company, PITC or NEPRA.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
