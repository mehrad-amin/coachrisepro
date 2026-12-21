"use client";

import { useEffect, useState } from "react";
import BrandLogo from "@/components/ui/BrandLogo";
import Container from "@/components/ui/Container";
import MobileNav from "@/components/navigation/MobileNav";
import { NAV_CTA, NAV_ITEMS } from "@/data/siteContent";

/**
 * Coach Rise — Refined Glassmorphism Header (Beyond the Fog — Round 02)
 *
 * Floating translucent architectural glass surface:
 * - At top: airy semi-transparent mist-glass with subtle specular edge
 *   that blends naturally into the fogged-glass Hero canvas.
 * - On scroll: gently deepens tint opacity for consistent readability
 *   across both dark and light section atmospheres.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ease-[var(--ease-studio)] backdrop-blur-xl backdrop-saturate-[1.35] ${
        scrolled
          ? "border-white/[0.16] bg-[#081320]/66 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_32px_rgba(4,10,18,0.22)]"
          : "border-white/[0.16] bg-[#0A1622]/26 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_24px_rgba(4,10,18,0.12)]"
      }`}
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 55%, rgba(255,255,255,0) 100%)",
      }}
    >
      <Container>
        <div className="flex h-[74px] items-center justify-between gap-6">
          {/* Brand Mark */}
          <a
            href="#top"
            aria-label="Coach Rise home"
            className="inline-flex items-center rounded-[4px] py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-400"
          >
            <BrandLogo size="md" priority />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-2 font-sans text-sm font-medium text-[#E2EBF4]/90 drop-shadow-[0_1px_2px_rgba(4,10,18,0.35)] transition-colors duration-200 hover:text-paper-0"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-cobalt-400 transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <a
                href={NAV_CTA.href}
                className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-[5px] border border-white/25 bg-[#1D4ED8]/76 px-5 py-2 font-sans text-sm font-medium tracking-[0.01em] text-paper-0 shadow-[0_4px_16px_rgba(4,10,18,0.22),inset_0_1px_0_rgba(255,255,255,0.32)] backdrop-blur-[8px] transition-all duration-200 ease-[var(--ease-studio)] hover:border-white/40 hover:bg-[#2563EB]/88 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-400"
              >
                {NAV_CTA.label}
              </a>
            </div>

            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  );
}
