"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionIndex from "@/components/ui/SectionIndex";
import FogGlassSection from "@/components/glass/FogGlassSection";
import GlassWriteText from "@/components/glass/GlassWriteText";
import { FAQ_CONTENT } from "@/data/siteContent";

/**
 * Section 07 — Frequently Asked Questions
 * Atmosphere: Warm Paper-Light Mist (airy frosted daylight glass)
 * Composition: Sticky intro column left + accessible hairline glass accordion right.
 */
export default function FaqSection() {
  const { index, eyebrow, heading, lead, items } = FAQ_CONTENT;
  const [openId, setOpenId] = useState(items[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <FogGlassSection
      id="faq"
      ariaLabelledBy="faq-heading"
      theme="paper-mist"
      seedOffset={7}
      className="border-b border-[#0C1622]/15 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Header */}
          <div className="lg:col-span-5">
            <div className="relative z-30 mb-5">
              <SectionIndex index={index} label={eyebrow} surface="light" />
            </div>

            <GlassWriteText
              as="h2"
              id="faq-heading"
              text={heading}
              className="relative z-10 max-w-[16ch] font-display text-[clamp(1.85rem,6.8vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.032em] text-text-dark"
            />

            <div className="cr-pane-wipe relative z-30 mt-5 max-w-[42ch]">
              <p className="font-sans text-[15.5px] leading-[1.64] text-[#1D2B3A] sm:text-[16.5px]">
                {lead}
              </p>
            </div>
          </div>

          {/* Right Accessible Light-Glass Accordion */}
          <div className="cr-pane-wipe cr-glass-light relative z-30 divide-y divide-[#0C1622]/12 rounded-[8px] px-5 backdrop-blur-[10px] sm:px-7 lg:col-span-7">
            {items.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600"
                    >
                      <span
                        className={`font-display text-[17px] font-semibold leading-[1.32] tracking-[-0.018em] transition-colors duration-200 sm:text-[18.5px] ${
                          isOpen
                            ? "text-cobalt-600"
                            : "text-[#0C1622] group-hover:text-cobalt-600"
                        }`}
                      >
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] transition-colors duration-200 ${
                          isOpen
                            ? "bg-cobalt-600/10 text-cobalt-600"
                            : "text-[#3B4A5B] group-hover:bg-[#0C1622]/[0.05] group-hover:text-[#0C1622]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus size={16} strokeWidth={1.75} />
                        ) : (
                          <Plus size={16} strokeWidth={1.75} />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    data-open={isOpen ? "true" : "false"}
                    aria-hidden={!isOpen}
                    className="cr-faq-collapse"
                  >
                    <div>
                      <p className="pb-5 pr-8 font-sans text-[15px] leading-[1.66] text-[#283645]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </FogGlassSection>
  );
}
