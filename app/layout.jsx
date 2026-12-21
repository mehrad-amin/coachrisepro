import {
  Bricolage_Grotesque,
  DM_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { SITE_BRAND } from "@/data/siteContent";
import "./globals.css";

const rawSiteUrl = process.env.SITE_URL?.trim() || "";
let resolvedSiteUrl = null;
if (rawSiteUrl) {
  try {
    resolvedSiteUrl = new URL(rawSiteUrl);
  } catch {
    resolvedSiteUrl = null;
  }
}

const SITE_TITLE =
  "Coach Rise | Websites for Fitness, Wellness & Health Businesses";
const SITE_DESCRIPTION =
  "Coach Rise creates custom websites for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage-grotesque",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  ...(resolvedSiteUrl ? { metadataBase: resolvedSiteUrl } : {}),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  ...(resolvedSiteUrl ? { alternates: { canonical: "/" } } : {}),
  icons: {
    icon: "/images/brand/icon.jpg",
    apple: "/images/brand/apple-icon.jpg",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    ...(resolvedSiteUrl ? { url: "/" } : {}),
    type: "website",
    locale: "en_US",
    siteName: SITE_BRAND.name,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09121C",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_BRAND.name,
  description: SITE_DESCRIPTION,
  ...(resolvedSiteUrl ? { url: resolvedSiteUrl.origin } : {}),
  sameAs: [SITE_BRAND.contact.instagramUrl],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/glass/hero-condensation-twilight.webp"
          type="image/webp"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <noscript>
          <style>{`
            .cr-glass-section[data-glass-hero="true"] .cr-glass-written { color: inherit !important; }
            .cr-glass-section[data-glass-hero="true"] [data-glass-write="logo"] img,
            .cr-glass-section[data-glass-hero="true"] [data-glass-write="logo"] [data-glass-wordmark="true"],
            .cr-glass-section .cr-hero-support-reveal,
            .cr-glass-section .cr-hero-cta-reveal { opacity: 1 !important; filter: none !important; transform: none !important; }
          `}</style>
        </noscript>
      </head>
      <body className="min-h-svh bg-ink-900 font-sans text-text-light antialiased">
        {children}
      </body>
    </html>
  );
}
