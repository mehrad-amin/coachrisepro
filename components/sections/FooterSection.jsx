"use client";

import { ArrowUpRight } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import Container from "@/components/ui/Container";
import FogGlassSection from "@/components/glass/FogGlassSection";
import { FOOTER_CONTENT, SITE_BRAND } from "@/data/siteContent";

/**
 * Section 09 — Footer
 * Atmosphere: Deepest Night Glass (settling mist, etched brand anchor)
 */
export default function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <FogGlassSection
      as="footer"
      ariaLabel="Site footer"
      theme="deep-night"
      seedOffset={9}
      className="border-t border-white/[0.08] py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="cr-glass-dark relative z-30 grid grid-cols-1 gap-10 rounded-[8px] p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="#top"
              aria-label="Coach Rise home"
              className="inline-flex items-center"
            >
              <BrandLogo size="md" />
            </a>

            <p className="mt-4 max-w-[40ch] font-sans text-sm leading-[1.65] text-[#B6C5D6]">
              {FOOTER_CONTENT.description}
            </p>

            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-cobalt-400">
              {SITE_BRAND.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A8BD]">
              NAVIGATION
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {FOOTER_CONTENT.links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-9 items-center font-sans text-sm text-[#D6E0EB] transition-colors duration-200 hover:text-text-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A8BD]">
              CONNECT
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={SITE_BRAND.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-9 items-center gap-2 font-sans text-sm text-[#D6E0EB] transition-colors duration-200 hover:text-cobalt-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-400"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0 text-[#94A8BD] transition-colors duration-200 group-hover:text-cobalt-400"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{SITE_BRAND.contact.instagramHandle}</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 text-[#94A8BD]/70 transition-colors duration-200 group-hover:text-cobalt-400"
                />
              </a>
              <a
                href={SITE_BRAND.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="group inline-flex min-h-9 items-center gap-2 font-sans text-sm text-[#D6E0EB] transition-colors duration-200 hover:text-cobalt-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-400"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0 text-[#94A8BD] transition-colors duration-200 group-hover:text-cobalt-400"
                >
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
                <span>{SITE_BRAND.contact.whatsappLabel}</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 text-[#94A8BD]/70 transition-colors duration-200 group-hover:text-cobalt-400"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Rail */}
        <div className="cr-hero-glass-copy relative z-30 mt-6 flex flex-col gap-2 border-t border-white/[0.12] pt-6 font-mono text-[11px] text-[#DCE6F2]/85 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {SITE_BRAND.name}. All rights reserved.</p>
          <p className="uppercase tracking-[0.14em]">
            FITNESS / WELLNESS / HEALTH WEB ARCHITECTURE
          </p>
        </div>
      </Container>
    </FogGlassSection>
  );
}
