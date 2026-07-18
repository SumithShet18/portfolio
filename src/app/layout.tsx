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
  "Final-year AI/ML engineer at RVCE, Bengaluru. Multimodal models, computer vision, and production ML systems — EmotiSense, CardioEdge, and more.";

export const metadata: Metadata = {
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.name} · ${site.role}`,
    description,
    url: siteUrl,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.role}`,
    description,
  },
  robots: { index: true, follow: true },
  keywords: [
    "AI/ML engineer",
    "computer vision",
    "multimodal AI",
    "machine learning",
    "portfolio",
    "RVCE",
    "Bengaluru",
    "PyTorch",
    "Sumith S Shet",
  ],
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
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: site.name,
              url: siteUrl,
              jobTitle: site.role,
              email: site.email,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bengaluru",
                addressCountry: "IN",
              },
              sameAs: [site.github, site.linkedin],
              knowsAbout: [
                "Machine Learning",
                "Computer Vision",
                "Multimodal AI",
                "Deep Learning",
                "MLOps",
              ],
            }),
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
