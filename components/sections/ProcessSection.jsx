"use client";

import Container from "@/components/ui/Container";
import SectionIndex from "@/components/ui/SectionIndex";
import FogGlassSection from "@/components/glass/FogGlassSection";
import GlassWriteText from "@/components/glass/GlassWriteText";
import { PROCESS_CONTENT } from "@/data/siteContent";

/**
 * Section 06 — Our Process
 * Atmosphere: Deep Slate & Cobalt Dusk (evening glass with restrained cobalt light)
 * Composition: 4-stage horizontal architectural sequence on desktop, vertical
 * timeline spine on mobile.
 */
export default function ProcessSection() {
  const { index, eyebrow, heading, lead, stages } = PROCESS_CONTENT;

  return (
    <FogGlassSection
      id="process"
      ariaLabelledBy="process-heading"
      theme="cobalt-dusk"
      seedOffset={6}
      className="border-b border-white/[0.11] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="max-w-[46rem]">
          <div className="cr-hero-glass-copy relative z-30 mb-5">
            <SectionIndex index={index} label={eyebrow} surface="dark" />
          </div>

          <GlassWriteText
            as="h2"
            id="process-heading"
            text={heading}
            className="relative z-10 max-w-[20ch] font-display text-[clamp(1.85rem,6.8vw,2.85rem)] font-semibold leading-[1.07] tracking-[-0.032em] text-text-light"
          />

          <div className="cr-pane-wipe relative z-30 mt-5 max-w-[52ch]">
            <p className="cr-hero-glass-copy font-sans text-[15.5px] leading-[1.64] text-[#EDF3F9] sm:text-[17px]">
              {lead}
            </p>
          </div>
        </div>

        {/* 4-Stage Continuous Smoked-Glass Architectural Surface */}
        <ol className="cr-pane-wipe cr-glass-dark relative z-30 mt-12 grid grid-cols-1 overflow-hidden rounded-[8px] sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {stages.map((stage, idx) => (
            <li
              key={stage.index}
              className={`relative flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-white/[0.025] sm:p-7 lg:p-8 ${
                idx < stages.length - 1 ? "border-b border-white/[0.11] sm:border-b-0" : ""
              } ${idx < 2 ? "sm:border-b sm:border-white/[0.11] lg:border-b-0" : ""} ${
                idx % 2 === 0 ? "sm:border-r sm:border-white/[0.11]" : ""
              } ${idx < stages.length - 1 ? "lg:border-r lg:border-white/[0.11]" : ""}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium tracking-[0.16em] text-cobalt-400">
                    {stage.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-white/[0.12]"
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]">
                    STAGE
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.022em] text-text-light">
                  {stage.title}
                </h3>

                <p className="mt-2.5 font-sans text-[15px] font-medium leading-[1.52] text-[#E6EFF8]">
                  {stage.summary}
                </p>

                <p className="mt-3 font-sans text-sm leading-[1.64] text-[#B2C2D4]">
                  {stage.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </FogGlassSection>
  );
}
