import Image from "next/image";
import { SITE_BRAND } from "@/data/siteContent";

const SIZE_MAP = {
  sm: { imgClass: "h-6 w-auto", textClass: "text-base" },
  md: { imgClass: "h-7 w-auto", textClass: "text-lg" },
  lg: { imgClass: "h-9 w-auto", textClass: "text-xl" },
};

export default function BrandLogo({
  size = "md",
  showWordmark = true,
  priority = false,
  className = "",
}) {
  const styles = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <Image
        src={SITE_BRAND.logo.primarySrc}
        alt={showWordmark ? "" : SITE_BRAND.logo.alt}
        width={SITE_BRAND.logo.width}
        height={SITE_BRAND.logo.height}
        priority={priority}
        className={`${styles.imgClass} shrink-0 object-contain`}
      />
      {showWordmark && (
        <span
          data-glass-wordmark="true"
          className={`whitespace-nowrap font-display font-semibold tracking-[-0.02em] text-text-light ${styles.textClass}`}
        >
          {SITE_BRAND.name}
        </span>
      )}
    </span>
  );
}
