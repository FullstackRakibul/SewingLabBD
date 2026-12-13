import { menuConfig } from "@/data/menu";
import { BrandLogo } from "@/components/common/BrandLogo";
import type { PageRoute, ProductDivision } from "@/types/navigation";
import { ArrowUpRight } from "lucide-react";

interface SiteFooterProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Youtube", href: "https://youtube.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Linkedin", href: "https://linkedin.com" },
];

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="border-t border-neutral-800 bg-[#0A0A0A] text-white pb-16 md:pb-0">
      {/* Top Infinite Brand Marquee Strip */}
      <div className="overflow-hidden border-b border-neutral-800 bg-[#111111] py-3">
        <div className="animate-sl-marquee">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span
              key={idx}
              className="mx-6 font-mono text-xs tracking-[0.24em] text-neutral-300 uppercase whitespace-nowrap"
            >
              SEWING LAB <span className="text-[var(--sl-accent)]">•</span> QUALITY{" "}
              <span className="text-[var(--sl-accent)]">•</span> PRECISION{" "}
              <span className="text-[var(--sl-accent)]">•</span> CRAFT{" "}
              <span className="text-[var(--sl-accent)]">•</span> DHAKA &amp; LONDON
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Business Address: Dhaka HQ & UK Ltd */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              aria-label="Sewing Lab Home"
              className="inline-flex items-center cursor-pointer"
            >
              <BrandLogo variant="dark" />
            </button>

            <div className="space-y-3 pt-1">
              <div>
                <h4 className="font-display text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                  Business Address
                </h4>
                <p className="mt-1.5 text-xs font-semibold text-white">
                  Bangladesh HQ:
                </p>
                <p className="text-xs leading-relaxed text-neutral-300">
                  {menuConfig.company.address}
                </p>
              </div>

              {menuConfig.company.ukAddress && (
                <div>
                  <p className="text-xs font-semibold text-white">
                    Sewing Lab UK Ltd
                  </p>
                  <p className="text-xs leading-relaxed text-neutral-300">
                    Anchor Business Park, Anchor Mill, Oldham OL9 6AZ, United
                    Kingdom
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-white">
                  Advising Bank
                </p>
                <p className="text-xs text-neutral-400">
                  {menuConfig.company.advisingBank ??
                    "Available upon LC / Trade Verification"}
                </p>
              </div>
            </div>
          </div>

          {/* JSON-Driven Footer Columns */}
          {menuConfig.footerColumns.map((col) => (
            <div key={col.title} className="md:col-span-2 space-y-3">
              <h4 className="font-display text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={`${link.route}-${link.label}`}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.route, link.division)}
                      className="text-sm text-neutral-300 transition-colors hover:text-[var(--sl-accent)] cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Direct Contact & Social Channels */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-semibold tracking-wider text-neutral-400 uppercase">
              Direct Desk &amp; Socials
            </h4>
            <div className="space-y-1.5 text-xs text-neutral-300 tabular-nums">
              <p>Tel / WhatsApp: {menuConfig.company.phone}</p>
              <p>Email: {menuConfig.company.email}</p>
              <p className="text-neutral-400">{menuConfig.company.hours}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-sm border border-neutral-800 bg-neutral-900 px-2.5 py-1 text-[11px] font-medium text-neutral-300 transition-colors hover:border-[var(--sl-accent)] hover:text-white"
                >
                  {soc.label}
                </a>
              ))}
            </div>

            <div>
              <a
                href={menuConfig.company.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[var(--sl-accent)] hover:bg-[var(--sl-accent)]"
              >
                WhatsApp Desk
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-neutral-800 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright By Sewinglab@2025</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate("sustainability")}
              className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              Sustainability
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate("terms")}
              className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <span aria-hidden="true">·</span>
            <p className="tabular-nums">
              Dhaka, Bangladesh · {menuConfig.company.domain}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
