"use client";

import { ArrowRight } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import Container from "@/components/ui/Container";
import FogGlassSection from "@/components/glass/FogGlassSection";
import GlassWriteText from "@/components/glass/GlassWriteText";

/**
 * Coach Rise — Section 01: HeroVisual (Beyond the Fog — Round 02)
 *
 * The glass is the canvas:
 * - Original Coach Rise logo (CR mark + wordmark) is slowly wiped directly
 *   onto the fogged glass along its actual geometry (~1.7s).
 * - Monumental Hero headline emerges through slow, organic letter-shaped
 *   condensation clearing with beaded moisture rims (~5.4s).
 * - Supporting copy, CTAs, and tagline sit directly inside the glass
 *   environment without heavy opaque navy containers.
 */
export default function HeroVisual({ content }) {
  const ambientOverlay = (
    <Container className="relative hidden h-full md:block">
      <div className="pointer-events-none grid h-full grid-cols-12">
        <div className="col-span-8 border-r border-white/[0.06]" />
        <div className="relative col-span-4 flex flex-col justify-between py-24 pl-10">
          <div className="border-t border-white/[0.08] pt-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/25">
              COACH RISE / DIGITAL ARCHITECTURE
            </p>
          </div>
          <div className="my-auto flex flex-col gap-3 border-l border-cobalt-400/25 pl-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cobalt-400/45">
              SURFACE 1 / BEYOND THE FOG
            </span>
            <span className="max-w-[24ch] font-sans text-xs leading-relaxed text-white/30">
              Websites built around your business, your audience, and what makes
              your brand different.
            </span>
          </div>
          <div className="border-b border-white/[0.08] pb-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/25">
              BUILT AROUND YOUR BRAND
            </p>
          </div>
        </div>
      </div>
    </Container>
  );

  return (
    <FogGlassSection
      id="top"
      ariaLabelledBy="hero-heading"
      theme="twilight-mist"
      isHero
      seedOffset={1}
      ambientOverlay={ambientOverlay}
      className="flex min-h-svh flex-col border-b border-white/[0.12] pt-[74px] select-none sm:select-auto"
    >
      <Container className="flex min-h-[calc(100svh-74px)] flex-col justify-between">
        {/* Top Architectural Datum Rail — floats cleanly above the condensation veil */}
        <div className="relative z-30 flex items-center justify-between gap-4 border-b border-white/[0.16] py-4 md:h-14 md:py-0">
          <div className="cr-hero-glass-copy inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#EEF4FA]/92">
            <span className="text-cobalt-400">1</span>
            <span aria-hidden="true" className="text-white/45">
              /
            </span>
            <span>{content.eyebrow}</span>
          </div>
          <p className="cr-hero-glass-copy hidden font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#E6EEF6]/90 sm:block">
            {content.sectorsMeta}
          </p>
        </div>

        {/* Main Finger-Written Focal Composition */}
        <div className="my-auto py-10 sm:py-12 md:py-14 lg:py-16">
          <div className="max-w-[49rem]">
            {/* Phase 2: Original Coach Rise Logo Drawn on the Glass (~1.7s) */}
            <div className="relative z-10 inline-flex items-center gap-4 pb-6 sm:pb-7 md:pb-8">
              <span
                aria-hidden="true"
                className="h-8 w-[2px] shrink-0 bg-cobalt-400/90"
              />
              <div data-glass-write="logo" className="inline-flex items-center">
                <BrandLogo size="lg" priority />
              </div>
            </div>

            {/* Phase 3: Approved Monumental Headline Written on the Glass (~5.4s) */}
            <GlassWriteText
              as="h1"
              id="hero-heading"
              role="headline"
              lines={content.headlineLines}
              className="relative z-10 font-display text-[clamp(2.15rem,8.4vw,3.05rem)] font-semibold leading-[1.05] tracking-[-0.036em] text-text-light [text-wrap:balance] md:text-[clamp(3.05rem,5.4vw,4.05rem)] md:leading-[1.03] md:tracking-[-0.038em] md:[text-wrap:initial] lg:text-[clamp(3.65rem,4.9vw,4.8rem)] lg:leading-[1.02] lg:tracking-[-0.04em]"
            />

            {/* Phase 4: Supporting Copy Integrated Directly on the Glass (~2s) */}
            <div className="cr-hero-support-reveal relative z-30 mt-6 max-w-[54ch] sm:mt-8">
              <p className="cr-hero-glass-copy font-sans text-[15.5px] leading-[1.64] text-[#F4F8FC] sm:text-[17px] lg:text-[18px] lg:leading-[1.58]">
                {content.supportingCopy}
              </p>
            </div>

            {/* Phase 5: Individual Translucent Glass CTAs (~1s, no enclosing navy box) */}
            <div className="cr-hero-cta-reveal relative z-30 mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={content.primaryCta.href}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-[5px] border border-white/30 bg-[#1D4ED8]/80 px-6 py-3 font-sans text-[15px] font-medium tracking-[0.01em] text-paper-0 shadow-[0_8px_24px_rgba(4,10,18,0.3),inset_0_1px_0_rgba(255,255,255,0.36)] backdrop-blur-[10px] transition-all duration-250 ease-[var(--ease-studio)] hover:border-white/45 hover:bg-[#2563EB]/92 hover:shadow-[0_10px_28px_rgba(4,10,18,0.36),inset_0_1px_0_rgba(255,255,255,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-400 sm:w-auto"
              >
                <span>{content.primaryCta.label}</span>
                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-200 ease-[var(--ease-studio)] group-hover:translate-x-1"
                />
              </a>

              <a
                href={content.secondaryCta.href}
                className="inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-[5px] border border-white/28 bg-[#0A1624]/30 px-6 py-3 font-sans text-[15px] font-medium tracking-[0.01em] text-[#F4F8FC] shadow-[0_6px_20px_rgba(4,10,18,0.18),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-[8px] transition-all duration-250 ease-[var(--ease-studio)] hover:border-white/45 hover:bg-[#0E1E30]/46 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-400 sm:w-auto"
              >
                {content.secondaryCta.label}
              </a>
            </div>

            {content.paymentReassurance && (
              <p className="cr-hero-glass-copy cr-hero-cta-reveal relative z-30 mt-4 font-sans text-sm font-medium text-[#E2ECF6]/92">
                {content.paymentReassurance}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Tagline & Subtle Interaction Cue — integrated directly on the glass */}
        <div className="cr-hero-cta-reveal relative z-30 flex flex-col gap-2.5 border-t border-white/[0.16] py-5 sm:flex-row sm:items-center sm:justify-between md:py-6">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-3.5 w-[2px] shrink-0 bg-cobalt-400"
            />
            <p className="cr-hero-glass-copy font-display text-[15px] font-medium tracking-[-0.015em] text-[#F4F8FC] sm:text-[16px]">
              {content.tagline}
            </p>
          </div>

          <p className="cr-hero-glass-copy font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#E6EEF6]/80">
            <span className="hidden md:inline">
              MOVE YOUR CURSOR TO CLEAR THE GLASS
            </span>
            <span className="md:hidden">TOUCH &amp; DRAG TO CLEAR THE GLASS</span>
          </p>
        </div>
      </Container>
    </FogGlassSection>
  );
}
