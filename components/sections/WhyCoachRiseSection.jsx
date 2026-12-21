"use client";

import Container from "@/components/ui/Container";
import SectionIndex from "@/components/ui/SectionIndex";
import FogGlassSection from "@/components/glass/FogGlassSection";
import GlassWriteText from "@/components/glass/GlassWriteText";
import { WHY_COACH_RISE_CONTENT } from "@/data/siteContent";

/**
 * Section 05 — Why Coach Rise
 * Atmosphere: Neutral Silver-Gray Glass (calm architectural mist, deep ink)
 * Composition: Swiss Monograph Ledger — 6 full-width hairline-separated rows
 * with clear typographic hierarchy and zero boxed card grids.
 */
export default function WhyCoachRiseSection() {
  const { index, eyebrow, heading, lead, principles } = WHY_COACH_RISE_CONTENT;

  return (
    <FogGlassSection
      id="why-coach-rise"
      ariaLabelledBy="why-coach-rise-heading"
      theme="silver-mist"
      seedOffset={5}
      className="border-b border-[#0C1622]/15 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="max-w-[44rem]">
          <div className="relative z-30 mb-5">
            <SectionIndex index={index} label={eyebrow} surface="light" />
          </div>

          <GlassWriteText
            as="h2"
            id="why-coach-rise-heading"
            text={heading}
            className="relative z-10 max-w-[19ch] font-display text-[clamp(1.85rem,6.8vw,2.85rem)] font-semibold leading-[1.07] tracking-[-0.032em] text-text-dark"
          />

          <div className="cr-pane-wipe relative z-30 mt-4 max-w-[50ch]">
            <p className="font-sans text-[15.5px] leading-[1.64] text-[#1D2B3A] sm:text-[17px]">
              {lead}
            </p>
          </div>
        </div>

        {/* Editorial Monograph Ledger — directly on the silver-mist glass */}
        <ol className="cr-pane-wipe cr-glass-light relative z-30 mt-12 divide-y divide-[#0C1622]/13 rounded-[8px] px-4 backdrop-blur-[10px] sm:px-6 lg:mt-14 lg:px-8">
          {principles.map((item) => (
            <li
              key={item.index}
              className="grid grid-cols-1 gap-2.5 py-6 sm:py-7 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <span className="font-mono text-xs font-medium tracking-[0.14em] text-cobalt-600 md:col-span-2">
                {item.index}
              </span>
              <h3 className="font-display text-xl font-semibold tracking-[-0.022em] text-[#0C1622] md:col-span-4 lg:text-[22px]">
                {item.title}
              </h3>
              <p className="max-w-[54ch] font-sans text-[15px] leading-[1.64] text-[#283746] md:col-span-6">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </FogGlassSection>
  );
}
