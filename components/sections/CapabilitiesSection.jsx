"use client";

import { useState } from "react";
import { Layers, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionIndex from "@/components/ui/SectionIndex";
import FogGlassSection from "@/components/glass/FogGlassSection";
import GlassWriteText from "@/components/glass/GlassWriteText";
import { CAPABILITIES_CONTENT } from "@/data/siteContent";
import CapabilitiesMobileCarousel from "@/components/sections/CapabilitiesMobileCarousel";

/**
 * Section 04 — What We Build
 * Atmosphere: Warm Architectural Light (alabaster / linen-mist frosted glass)
 * Composition: Interactive Website System Blueprint (6 modular layers) paired
 * with live architectural layer specification on the right.
 */
export default function CapabilitiesSection() {
  const { index, eyebrow, heading, lead, items } = CAPABILITIES_CONTENT;
  const [selectedId, setSelectedId] = useState(items[0].id);

  const selected = items.find((item) => item.id === selectedId) || items[0];

  return (
    <FogGlassSection
      id="capabilities"
      ariaLabelledBy="capabilities-heading"
      theme="warm-architectural"
      seedOffset={4}
      className="border-b border-[#0C1622]/15 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        {/* Top Editorial Band */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="relative z-30 mb-5">
              <SectionIndex index={index} label={eyebrow} surface="light" />
            </div>
            <GlassWriteText
              as="h2"
              id="capabilities-heading"
              text={heading}
              className="relative z-10 max-w-[19ch] font-display text-[clamp(1.85rem,6.8vw,2.85rem)] font-semibold leading-[1.07] tracking-[-0.032em] text-text-dark"
            />
          </div>

          <div className="cr-pane-wipe relative z-30 lg:col-span-5 lg:pb-1">
            <p className="max-w-[46ch] font-sans text-[15.5px] leading-[1.64] text-[#1D2B3A] sm:text-[16.5px]">
              {lead}
            </p>
          </div>
        </div>

        {/* Mobile Stacked 3D Glass Carousel (< lg) */}
        <CapabilitiesMobileCarousel items={items} />

        {/* Desktop Interactive Website System Blueprint (lg+ — preserved unchanged) */}
        <div className="relative z-30 mt-14 hidden grid-cols-12 items-start gap-10 lg:grid">
          {/* Left: 6 Lightweight Separator-Based System Layers */}
          <div
            role="tablist"
            aria-label="Website system capabilities"
            className="cr-pane-wipe divide-y divide-[#0C1622]/12 border-y border-[#0C1622]/14 lg:col-span-7"
          >
            {items.map((item) => {
              const active = item.id === selected.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(item.id)}
                  className={`group relative flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600 sm:py-5 ${
                    active
                      ? "bg-white/55 pl-4 pr-3 sm:pl-5 sm:pr-4"
                      : "px-1 hover:bg-white/26 sm:px-2"
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-3 left-0 w-[2px] bg-cobalt-600"
                    />
                  )}
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                    <span
                      className={`shrink-0 font-mono text-[11px] font-medium tracking-[0.12em] transition-colors duration-200 ${
                        active ? "text-cobalt-600" : "text-[#586675]"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-display text-[16.5px] font-semibold tracking-[-0.018em] transition-colors duration-200 sm:text-[18px] ${
                        active
                          ? "text-[#0C1622]"
                          : "text-[#2A3847] group-hover:text-[#0C1622]"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <ArrowRight
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-200 ${
                      active
                        ? "translate-x-0.5 text-cobalt-600"
                        : "text-[#586675]/55 group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Blueprint Layer Specification */}
          <div
            role="tabpanel"
            className="cr-pane-wipe cr-glass-light-active flex flex-col justify-between rounded-[8px] p-6 backdrop-blur-[10px] sm:p-7 lg:col-span-5"
          >
            <div key={selected.id} className="cr-panel-swap">
              <div className="flex items-center justify-between border-b border-[#0C1622]/10 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-cobalt-600">
                  <Layers size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{selected.code} / ACTIVE LAYER</span>
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#586675]">
                  SYSTEM BLUEPRINT
                </span>
              </div>

              {/* Architectural Stack Schematic */}
              <div
                aria-hidden="true"
                className="mt-5 grid grid-cols-6 gap-1.5"
              >
                {items.map((layer) => (
                  <div
                    key={layer.id}
                    className={`h-1.5 rounded-[1px] transition-colors duration-200 ${
                      layer.id === selected.id
                        ? "bg-cobalt-600"
                        : "bg-[#0C1622]/12"
                    }`}
                  />
                ))}
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold leading-[1.16] tracking-[-0.024em] text-[#0C1622]">
                {selected.title}
              </h3>

              <p className="mt-3.5 font-sans text-[15.5px] leading-[1.64] text-[#293746]">
                {selected.summary}
              </p>

              <div className="mt-6 space-y-3 border-t border-[#0C1622]/10 pt-5">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#586675]">
                    ROLE IN SYSTEM
                  </p>
                  <p className="mt-1 font-sans text-sm font-medium text-[#0C1622]">
                    {selected.roleInSystem}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#586675]">
                    BUSINESS OUTCOME
                  </p>
                  <p className="mt-1 font-sans text-sm font-medium text-[#0C1622]">
                    {selected.outcome}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-[#0C1622]/10 pt-4">
              <a
                href="#project-inquiry"
                className="inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-cobalt-600 transition-colors duration-200 hover:text-[#0C1622]"
              >
                <span>Discuss your website scope</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </FogGlassSection>
  );
}
