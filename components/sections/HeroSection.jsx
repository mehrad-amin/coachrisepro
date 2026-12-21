import HeroVisual from "@/components/sections/HeroVisual";
import { HERO_CONTENT } from "@/data/siteContent";

/**
 * Coach Rise — Section 01: Hero (Beyond the Fog)
 *
 * Server Component wrapper passing approved Hero copy from centralized
 * data/siteContent.js into the interactive fogged-glass HeroVisual experience.
 */
export default function HeroSection() {
  return <HeroVisual content={HERO_CONTENT} />;
}
