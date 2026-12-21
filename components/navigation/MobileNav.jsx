"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import { NAV_CTA, NAV_ITEMS, SITE_BRAND } from "@/data/siteContent";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);

  const closeMenu = useCallback((restoreFocus = true) => {
    setIsOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeMenu]);

  const drawerMarkup =
    isOpen && typeof document !== "undefined"
      ? createPortal(
          <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
            {/* Backdrop */}
            <div
              aria-hidden="true"
              onClick={() => closeMenu(true)}
              className="fixed inset-0 bg-[#050C14]/52 backdrop-blur-[6px] transition-opacity duration-200"
            />

            {/* Dark Smoked-Glass Modal Drawer */}
            <div
              id="mobile-navigation-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="relative z-10 flex h-full w-full max-w-sm flex-col justify-between border-l border-white/[0.16] bg-[#07111D]/74 px-6 py-5 shadow-[-18px_0_48px_rgba(3,8,14,0.52),inset_1px_0_0_rgba(255,255,255,0.14),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl backdrop-saturate-[1.35]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.025) 20%, rgba(255,255,255,0) 52%, rgba(255,255,255,0.025) 100%)",
              }}
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-white/[0.12] pb-4">
                  <a
                    href="#top"
                    onClick={() => closeMenu(false)}
                    aria-label="Coach Rise home"
                  >
                    <BrandLogo size="sm" />
                  </a>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => closeMenu(true)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-[5px] border border-white/22 bg-white/[0.06] text-text-light shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-[8px] transition-colors duration-200 hover:border-white/38 hover:bg-white/[0.12]"
                  >
                    <X size={20} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>

                {/* Navigation Links */}
                <nav aria-label="Mobile primary" className="mt-6">
                  <ul className="divide-y divide-white/[0.10] border-b border-white/[0.12]">
                    {NAV_ITEMS.map((item, idx) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => closeMenu(false)}
                          className="flex min-h-14 items-center justify-between py-3 text-[#F4F8FC] drop-shadow-[0_1px_2px_rgba(4,10,18,0.4)] transition-colors duration-200 hover:text-cobalt-400"
                        >
                          <span className="font-display text-xl font-medium tracking-[-0.02em]">
                            {item.label}
                          </span>
                          <span className="font-mono text-xs text-[#B8C7D8]/85">
                            {idx + 1}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Drawer Primary CTA */}
                <div className="mt-8">
                  <a
                    href={NAV_CTA.href}
                    onClick={() => closeMenu(false)}
                    className="inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-[5px] border border-white/25 bg-[#1D4ED8]/80 px-6 py-3 font-sans text-[15px] font-medium tracking-[0.01em] text-paper-0 shadow-[0_6px_20px_rgba(4,10,18,0.28),inset_0_1px_0_rgba(255,255,255,0.32)] backdrop-blur-[8px] transition-all duration-200 ease-[var(--ease-studio)] hover:border-white/40 hover:bg-[#2563EB]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-400"
                  >
                    {NAV_CTA.label}
                  </a>
                </div>
              </div>

              {/* Quiet Studio Footer */}
              <div className="border-t border-white/[0.12] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8C7D8]/85">
                  {SITE_BRAND.tagline}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        aria-label="Open navigation menu"
        className="inline-flex h-12 w-12 items-center justify-center rounded-[5px] border border-white/22 bg-white/[0.06] text-text-light shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-[8px] transition-colors duration-200 hover:border-white/38 hover:bg-white/[0.12]"
      >
        <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
      </button>

      {drawerMarkup}
    </div>
  );
}
