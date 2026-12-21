import Link from "next/link";

const BASE_CLASSES =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] px-6 py-3 font-sans text-[15px] font-medium leading-none tracking-[0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-500 disabled:pointer-events-none disabled:opacity-50";

const VARIANT_CLASSES = {
  dark: {
    primary:
      "bg-cobalt-500 text-paper-0 hover:bg-cobalt-400 active:bg-cobalt-600",
    secondary:
      "border border-ink-700 bg-transparent text-text-light hover:border-text-muted-light hover:bg-ink-800 active:bg-ink-950",
  },
  light: {
    primary:
      "bg-cobalt-600 text-paper-0 hover:bg-cobalt-500 active:bg-ink-900",
    secondary:
      "border border-stone-200 bg-transparent text-text-dark hover:border-text-dark hover:bg-paper-50 active:bg-stone-200/40",
  },
};

export default function Button({
  variant = "primary",
  surface = "dark",
  href,
  type = "button",
  className = "",
  children,
  ...props
}) {
  const surfaceMap = VARIANT_CLASSES[surface] || VARIANT_CLASSES.dark;
  const variantClass = surfaceMap[variant] || surfaceMap.primary;
  const classes = `${BASE_CLASSES} ${variantClass} ${className}`.trim();

  if (href) {
    const isHashOrExternal =
      href.startsWith("#") ||
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:");

    if (isHashOrExternal) {
      return (
        <a href={href} className={classes} {...props}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
