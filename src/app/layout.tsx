import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/data/config";
import { services } from "@/data/services";
import { Header } from "@/components/Header";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { PageTransition } from "@/components/PageTransition";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { RouteLoader } from "@/components/RouteLoader";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.shortDescription,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.shortDescription,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-agency.jpg",
        width: 1200,
        height: 675,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.shortDescription,
    images: ["/images/hero-agency.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05161B",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  slogan: siteConfig.tagline,
  description: siteConfig.shortDescription,
  url: siteConfig.siteUrl,
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phoneDisplay,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${siteConfig.name} Services`,
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.shortDescription,
      },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = siteConfig.analytics.gaMeasurementId.trim();

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {gaId && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`,
              }}
            />
          </>
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-bg text-fg antialiased relative">
        {/* Teal Blueprint ambient glow + subtle architectural grid */}
        <div
          aria-hidden="true"
          className="glass-ambient-canvas pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <span className="aurora-grid" />
          <span className="blueprint-light-beam" />
          <span className="glass-orb glass-orb-gold" />
          <span className="glass-orb glass-orb-it" />
          <span className="glass-orb glass-orb-gomap" />
          <span className="glass-orb glass-orb-gocars" />
        </div>
        <CursorSpotlight />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-on-accent focus:rounded"
        >
          Skip to main content
        </a>
        <ScrollProgressBar />
        <RouteLoader />
        <Header />
        <main id="main-content" className="flex-1 w-full relative z-10">
          <PageTransition>{children}</PageTransition>
        </main>
        <PreFooterCta />
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
