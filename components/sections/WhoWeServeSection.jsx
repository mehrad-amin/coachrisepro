"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionIndex from "@/components/ui/SectionIndex";
import FogGlassSection from "@/components/glass/FogGlassSection";
import GlassWriteText from "@/components/glass/GlassWriteText";
import { WHO_WE_SERVE_CONTENT } from "@/data/siteContent";

/**
 * Section 03 — Who We Work With
 * Atmosphere: Soft Charcoal Studio Glass (dark architectural slate-charcoal)
 * Composition: Interactive 4-row sector index paired with a cleared-glass
 * editorial photography stage on desktop; expandable detail panes on mobile.
 */
export default function WhoWeServeSection() {
  const { index, eyebrow, heading, lead, sectors } = WHO_WE_SERVE_CONTENT;
  const [activeId, setActiveId] = useState(sectors[0].id);

  const activeSector =
    sectors.find((sector) => sector.id === activeId) || sectors[0];

  return (
    <FogGlassSection
      id="who-we-serve"
      ariaLabelledBy="who-we-serve-heading"
      theme="charcoal-studio"
      seedOffset={3}
      className="border-b border-white/[0.10] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        {/* Header Row */}
        <div className="max-w-[44rem]">
          <div className="cr-hero-glass-copy relative z-30 mb-5">
            <SectionIndex index={index} label={eyebrow} surface="dark" />
          </div>

          <GlassWriteText
            as="h2"
            id="who-we-serve-heading"
            text={heading}
            className="relative z-10 max-w-[20ch] font-display text-[clamp(1.85rem,6.8vw,2.85rem)] font-semibold leading-[1.07] tracking-[-0.032em] text-text-light"
          />

          <div className="cr-pane-wipe relative z-30 mt-5 max-w-[56ch]">
            <p className="cr-hero-glass-copy font-sans text-[15.5px] leading-[1.64] text-[#EDF3F9] sm:text-[17px]">
              {lead}
            </p>
          </div>
        </div>

        {/* Interactive Sector Index + Framed Photography Stage */}
        <div className="relative z-30 mt-12 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: 4-Row Lightweight Smoked-Glass Index */}
          <div className="cr-pane-wipe cr-glass-dark divide-y divide-white/[0.11] rounded-[8px] px-4 sm:px-5 lg:col-span-6">
            {sectors.map((sector) => {
              const isSelected = sector.id === activeSector.id;
              return (
                <div key={sector.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(sector.id)}
                    aria-expanded={isSelected}
                    className={`group relative flex min-h-14 w-full items-start justify-between gap-4 py-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-400 ${
                      isSelected
                        ? "bg-white/[0.045] pl-4 pr-3"
                        : "px-1 hover:bg-white/[0.025]"
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-4 left-0 w-[2px] bg-cobalt-400"
                      />
                    )}
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-1 font-mono text-xs font-medium transition-colors duration-200 ${
                          isSelected ? "text-cobalt-400" : "text-[#94A3B8]"
                        }`}
                      >
                        {sector.index}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-lg font-semibold tracking-[-0.02em] transition-colors duration-200 sm:text-xl ${
                            isSelected ? "text-text-light" : "text-[#CBD5E1] group-hover:text-text-light"
                          }`}
                        >
                          {sector.title}
                        </h3>
                        <p className="mt-1 font-sans text-sm text-[#A6B6C7]">
                          {sector.subtitle}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      size={17}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className={`mt-1.5 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? "translate-x-0.5 text-cobalt-400"
                          : "text-[#94A3B8]/60 group-hover:translate-x-0.5"
                      }`}
                    />
                  </button>

                  {/* Mobile Inline Detail Expansion (< lg) */}
                  {isSelected && (
                    <div className="cr-panel-swap pb-6 pt-2 lg:hidden">
                      <div className="cr-glass-dark overflow-hidden rounded-[6px]">
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <Image
                            src={sector.image}
                            alt={sector.imageAlt}
                            fill
                            sizes="(max-width: 1023px) 100vw, 50vw"
                            className={`object-cover ${sector.imagePosition}`}
                          />
                        </div>
                        <div className="p-4">
                          <p className="font-sans text-sm leading-[1.6] text-[#E2EAF2]">
                            {sector.description}
                          </p>
                          <ul className="mt-4 space-y-2 border-t border-white/[0.10] pt-3">
                            {sector.focusAreas.map((area) => (
                              <li
                                key={area}
                                className="flex items-center gap-2 font-sans text-xs font-medium text-[#D2DCE6]"
                              >
                                <Check
                                  size={13}
                                  strokeWidth={2}
                                  aria-hidden="true"
                                  className="shrink-0 text-cobalt-400"
                                />
                                <span>{area}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Desktop Smoked-Glass Editorial Visual Stage */}
          <div className="cr-pane-wipe cr-glass-dark hidden overflow-hidden rounded-[8px] lg:col-span-6 lg:block">
            <div key={activeSector.id} className="cr-panel-swap">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.10]">
                <Image
                  src={activeSector.image}
                  alt={activeSector.imageAlt}
                  fill
                  sizes="50vw"
                  className={`object-cover ${activeSector.imagePosition}`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09121D]/65 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cobalt-400">
                    SECTOR {activeSector.index}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">
                    CUSTOM ARCHITECTURE
                  </span>
                </div>
              </div>

              <div className="p-6 lg:p-7">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.024em] text-text-light">
                  {activeSector.title}
                </h3>
                <p className="mt-3 font-sans text-[15.5px] leading-[1.64] text-[#D8E2EC]">
                  {activeSector.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/[0.10] pt-5">
                  {activeSector.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2.5 font-sans text-sm text-[#E8EFF6]"
                    >
                      <Check
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="shrink-0 text-cobalt-400"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </FogGlassSection>
  );
}
