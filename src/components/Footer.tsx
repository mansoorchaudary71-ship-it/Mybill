/**
 * SiteFooter — Ronin-style structured, uncluttered multi-column footer.
 *
 * Every link is real: DISCO / WASA / gas / telecom links come from the
 * provider registry, tools and guides from the existing route tables,
 * legal pages from the site's own pages. Nothing invented.
 */

import {
  FETCH_PROVIDERS,
  PROVIDERS,
} from "../utils/providers";
import { LogoLockup } from "./Logo";
import { toHref } from "../router/router";

type ActiveTab = "home" | "check" | "status" | "help";

const GAS_PROVIDERS = PROVIDERS.filter((p) => p.category === "gas");
const WATER_PROVIDERS = PROVIDERS.filter((p) => p.category === "water");
const TELECOM_PROVIDERS = PROVIDERS.filter(
  (p) => p.category === "internet",
);

const TOOL_LINKS = [
  { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
  { label: "Meter Reading Tracker", href: "/tools/meter-reading-tracker/" },
  { label: "Bill Payment Status", href: "/tools/bill-payment-status/" },
  { label: "Net Metering Calculator", href: "/tools/net-metering-calculator/" },
  { label: "Peak Hours", href: "/tools/peak-hours/" },
];

const GUIDE_LINKS = [
  { label: "Protected vs Unprotected Slabs", href: "/guides/protected-vs-unprotected-electricity-slabs/" },
  { label: "Bill Taxes — FCA & QTA", href: "/guides/electricity-bill-taxes-fca-qta-explained/" },
  { label: "Find Your Reference Number", href: "/guides/find-reference-number-consumer-id/" },
  { label: "Peak Hours Schedule", href: "/guides/wapda-peak-hours-schedule/" },
  { label: "New Connection (ENC)", href: "/guides/new-electricity-connection-enc-guide/" },
  { label: "Helplines & Complaints", href: "/guides/utility-helplines-complaint-numbers/" },
  { label: "All Guides", href: "/guides/" },
];

const LEGAL_LINKS = [
  { label: "About MyBillPak", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Use", href: "/terms/" },
  { label: "Disclaimer", href: "/disclaimer/" },
];

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h3 className="font-display text-sm font-bold text-white">{title}</h3>
      <div className="flex flex-col items-start gap-1.5">{children}</div>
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
      <footer className="no-print bg-[#0F172A] py-10 text-sm text-slate-300 dark:bg-[#0F172A]">
      <div className="mx-auto max-w-[1060px] px-[18px]">
        <div className="mb-10 rounded-[14px] border border-white/10 bg-white/5 px-[18px] py-4 text-slate-200">
          <b className="text-white">MyBillPak is an independent helper site.</b>{" "}
          It is not affiliated with, authorised or endorsed by any
          electricity company, PITC, NEPRA or any government body. All bills
          are issued by your electricity company and checked here from its
          official portal.
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-6">
          {/* Brand + contact */}
          <div className="col-span-2 space-y-3 md:col-span-3 lg:col-span-1">
            <span className="inline-flex rounded-2xl bg-white px-3 py-2 shadow-sm">
              <LogoLockup iconClassName="h-12 w-12" />
            </span>
            <p className="leading-relaxed">
              Check duplicate bills for every Pakistani utility. Free, no
              sign-up — your real bill, from the official portal, right here.
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:support@mybillpak.com"
                className="font-medium text-oneui"
              >
                support@mybillpak.com
              </a>
            </p>
            <p>
              Electricity complaints:{" "}
              <a href="tel:118" className="font-medium text-oneui">
                118
              </a>
            </p>
          </div>

          <FooterColumn title="Electricity">
            {FETCH_PROVIDERS.map((p) => (
              <FooterLink key={p.id} href={p.route} label={`${p.name} Bill`} />
            ))}
            <FooterLink href="/electricity-bills/" label="All Electricity Bills" />
          </FooterColumn>

          <FooterColumn title="Water & Gas">
            {WATER_PROVIDERS.map((p) => (
              <FooterLink key={p.id} href={p.route} label={`${p.name} Bill`} />
            ))}
            {GAS_PROVIDERS.map((p) => (
              <FooterLink key={p.id} href={p.route} label={`${p.name} Bill`} />
            ))}
            <FooterLink href="/water-bills/" label="All Water Bills" />
            <FooterLink href="/gas-bills/" label="All Gas Bills" />
          </FooterColumn>

          <FooterColumn title="Telecom & Internet">
            {TELECOM_PROVIDERS.map((p) => (
              <FooterLink key={p.id} href={p.route} label={`${p.name} Bill`} />
            ))}
            <FooterLink href="/internet-bills/" label="All Internet Bills" />
          </FooterColumn>

          <FooterColumn title="Tools & Guides">
            {TOOL_LINKS.map((link) => (
              <FooterLink key={link.href} href={link.href} label={link.label} />
            ))}
            {GUIDE_LINKS.map((link) => (
              <FooterLink key={link.href} href={link.href} label={link.label} />
            ))}
            <FooterLink href="/help-center/" label="Help Center" />
          </FooterColumn>

          <FooterColumn title="Company">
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

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-[13px] text-slate-400 sm:flex-row">
          <p>
            &copy; 2026 MyBillPak — Made for everyone who has ever waited for
            a paper bill that never came.
          </p>
          <p>
            Independent helper — not affiliated with any electricity company
            or government body.
          </p>
        </div>
      </div>
    </footer>
    </>
  );
}
