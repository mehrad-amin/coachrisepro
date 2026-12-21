"use client";

import { ArrowUpRight, Minus, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionIndex from "@/components/ui/SectionIndex";
import FogGlassSection from "@/components/glass/FogGlassSection";
import GlassWriteText from "@/components/glass/GlassWriteText";
import { CHALLENGE_CONTENT } from "@/data/siteContent";

/**
 * Section 02 — The Challenge
 * Atmosphere: Cool Misty Daylight (light frosted architectural glass, deep wet-glass ink)
 * Composition: Sticky editorial thesis left + etched dual-column comparison right.
 */
export default function ChallengeSection() {
  const { index, eyebrow, heading, lead, note, columns } = CHALLENGE_CONTENT;

  return (
    <FogGlassSection
      id="challenge"
      ariaLabelledBy="challenge-heading"
      theme="cool-daylight"
      seedOffset={2}
      className="border-b border-[#0C1622]/15 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Thesis */}
          <div className="lg:col-span-5">
            <div className="relative z-30 mb-5">
              <SectionIndex index={index} label={eyebrow} surface="light" />
            </div>

            <GlassWriteText
              as="h2"
              id="challenge-heading"
              text={heading}
              className="relative z-10 max-w-[18ch] font-display text-[clamp(1.85rem,6.8vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.032em] text-text-dark"
            />

            <div className="cr-pane-wipe cr-glass-light relative z-30 mt-6 max-w-[46ch] space-y-4 rounded-[6px] p-5 backdrop-blur-[10px] sm:p-6">
              <p className="font-sans text-[15.5px] leading-[1.65] text-[#1A293A] sm:text-[16.5px]">
                {lead}
              </p>
              <p className="border-t border-[#0C1622]/12 pt-4 font-sans text-sm font-medium leading-[1.58] text-[#0C1622]">
                {note}
              </p>
            </div>
          </div>

          {/* Right Structural Comparison on Refined Daylight Glass */}
          <div className="relative z-30 lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
              {/* Column A: Social Media Alone */}
              <div className="cr-pane-wipe cr-glass-light flex flex-col justify-between rounded-[6px] p-6">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#4A5868]">
                    {columns.socialOnly.label}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-[#1D2B3A]">
                    {columns.socialOnly.title}
                  </h3>

                  <ul className="mt-6 divide-y divide-[#0C1622]/10 border-t border-[#0C1622]/10">
                    {columns.socialOnly.points.map((item) => (
                      <li key={item.title} className="py-4 first:pt-4 last:pb-0">
                        <div className="flex items-start gap-2.5">
                          <Minus
                            size={15}
                            strokeWidth={1.75}
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-[#5B6B7C]"
                          />
                          <div>
                            <p className="font-sans text-[15px] font-semibold text-[#162433]">
                              {item.title}
                            </p>
                            <p className="mt-1 font-sans text-sm leading-[1.58] text-[#3B4A5B]">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Column B: Dedicated Brand Website */}
              <div className="cr-pane-wipe cr-glass-light-active flex flex-col justify-between rounded-[6px] p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-cobalt-600">
                      {columns.brandSystem.label}
                    </p>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-cobalt-600"
                    />
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-[#0C1622]">
                    {columns.brandSystem.title}
                  </h3>

                  <ul className="mt-6 divide-y divide-[#0C1622]/10 border-t border-[#0C1622]/10">
                    {columns.brandSystem.points.map((item) => (
                      <li key={item.title} className="py-4 first:pt-4 last:pb-0">
                        <div className="flex items-start gap-2.5">
                          <Check
                            size={15}
                            strokeWidth={2}
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-cobalt-600"
                          />
                          <div>
                            <p className="font-sans text-[15px] font-semibold text-[#0C1622]">
                              {item.title}
                            </p>
                            <p className="mt-1 font-sans text-sm leading-[1.58] text-[#2F3E4E]">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#0C1622]/12 pt-4">
                  <a
                    href="#project-inquiry"
                    className="inline-flex min-h-11 items-center gap-1.5 font-sans text-sm font-semibold text-cobalt-600 transition-colors duration-200 hover:text-[#0C1622]"
                  >
                    <span>Build Your Website</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </FogGlassSection>
  );
}
