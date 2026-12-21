"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Progressive-enhancement reveal wrapper.
 * Content is visible by default during SSR and without JavaScript.
 * Elements below the fold animate gently on first viewport entry unless
 * the user prefers reduced motion.
 */
export default function Reveal({
  as: Component = "div",
  delay = 0,
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);
  const [state, setState] = useState("visible");

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    setState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setState("visible");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref}
      data-reveal={state}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`cr-reveal ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
