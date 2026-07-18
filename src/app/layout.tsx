import type { Metadata } from "next";
import "./globals.css";
import "@/styles/uiverse.css";
import { LayoutShell } from "@/components/layout-shell";
import { GrainOverlay } from "@/components/grain-overlay";
import { CursorGlow } from "@/components/cursor-glow";
import { AmbientBg } from "@/components/ambient-bg";
import { StatusBar } from "@/components/status-bar";
import { site, siteUrl } from "@/lib/site";

const description =
  "Sumith S Shet — final-year AI/ML engineer at RVCE, Bengaluru. Portfolio of multimodal models, computer vision, and production ML systems (EmotiSense, CardioEdge, and more).";

/** Name-first title wins brand / people search better than role-first */
const defaultTitle = "Sumith S Shet | AI/ML Engineer Portfolio";

export const metadata: Metadata = {
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultTitle,
    description,
    url: siteUrl,
    siteName: `${site.name} Portfolio`,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: [
    "Sumith S Shet",
    "Sumith Shet",
    "Sumith S. Shet",
    "SumithSShet",
    "Sumith S Shet portfolio",
    "Sumith S Shet AI ML",
    "Sumith S Shet RVCE",
    "AI/ML engineer",
    "computer vision",
    "multimodal AI",
    "machine learning",
    "portfolio",
    "RVCE",
    "R.V. College of Engineering",
    "Bengaluru",
    "PyTorch",
  ],
  category: "portfolio",
  /**
   * Google Search Console HTML-tag verification.
   * Set GOOGLE_SITE_VERIFICATION in Vercel → Settings → Environment Variables
   * to the content value from Search Console (not the full meta tag).
   */
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: site.name,
  alternateName: [...site.nameVariants],
  url: siteUrl,
  image: `${siteUrl}/portrait.jpg`,
  jobTitle: site.role,
  description,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location,
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: site.educationFull,
    alternateName: site.education,
  },
  sameAs: [site.github, site.linkedin],
  knowsAbout: [
    "Machine Learning",
    "Artificial Intelligence",
    "Computer Vision",
    "Multimodal AI",
    "Deep Learning",
    "MLOps",
    "PyTorch",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: `${site.name} Portfolio`,
  alternateName: [
    "Sumith S Shet",
    "Sumith Shet Portfolio",
    "Sumith S Shet AI/ML Portfolio",
  ],
  url: siteUrl,
  description,
  inLanguage: "en",
  publisher: { "@id": `${siteUrl}/#person` },
  author: { "@id": `${siteUrl}/#person` },
};

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/#profilepage`,
  url: siteUrl,
  name: defaultTitle,
  description,
  mainEntity: { "@id": `${siteUrl}/#person` },
  about: { "@id": `${siteUrl}/#person` },
  isPartOf: { "@id": `${siteUrl}/#website` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Orbitron:wght@500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              personJsonLd,
              websiteJsonLd,
              profilePageJsonLd,
            ]),
          }}
        />
      </head>
      <body className="relative flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-surface-2 focus:px-4 focus:py-2 focus:eyebrow focus:text-accent"
        >
          Skip to content
        </a>
        <AmbientBg />
        <GrainOverlay />
        <CursorGlow />
        <StatusBar />
        <div className="relative z-10 flex min-h-full flex-1 flex-col">
          <LayoutShell>{children}</LayoutShell>
        </div>
      </body>
    </html>
  );
}
