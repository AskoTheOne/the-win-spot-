import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Noto_Kufi_Arabic } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/context/LanguageContext";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const notoKufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-kufi",
  display: "swap",
});

const SITE_URL = "https://www.thewinspot.com";
const SITE_NAME = "The Win Spot";
const SITE_DESCRIPTION =
  "Gamify your marketing campaigns. Turn passive visitors into engaged customers with spin-to-win and scratch-card games. Built for cafés, restaurants, gyms, and retail.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Gamification Platform for Local Businesses`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "gamification",
    "marketing",
    "lead generation",
    "spin to win",
    "scratch card",
    "WhatsApp leads",
    "small business marketing",
    "Morocco",
    "QR code marketing",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      fr: "/",
      ar: "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR", "ar_MA"],
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Gamification Platform for Local Businesses`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png", // 1200x630 — see note below
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Spin-to-win and scratch-card campaigns for local businesses`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Gamification Platform`,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  category: "business",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="scroll-smooth overflow-x-hidden" suppressHydrationWarning>
      <head>
        {/* Google Fonts for Vegas-style game page */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Preload the Google Fonts CSS to prevent layout shift from late font swap */}
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800;900&family=Dancing+Script:wght@600;700&family=Great+Vibes&family=Playfair+Display:wght@600;700;800;900&display=swap"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800;900&family=Dancing+Script:wght@600;700&family=Great+Vibes&family=Playfair+Display:wght@600;700;800;900&display=swap"
          rel="stylesheet"
          media="print"
          // @ts-expect-error — Next.js react types might complain about this.media
          onLoad="this.media='all'"
        />
        <noscript>
          <link
            href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800;900&family=Dancing+Script:wght@600;700&family=Great+Vibes&family=Playfair+Display:wght@600;700;800;900&display=swap"
            rel="stylesheet"
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "TheWinSpot",
              "url": "https://thewinspot.com",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Web",
              "description": "Gamification SaaS for restaurants and cafés in Morocco. Uses QR codes and a spin-to-win wheel to collect Google reviews, social followers, and customer data.",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "MAD",
                "description": "Free trial available. Paid plans via subscription."
              },
              "audience": {
                "@type": "Audience",
                "audienceType": "Restaurant and café owners in Morocco"
              },
              "inLanguage": ["ar", "fr"],
              "keywords": "Google reviews Morocco, QR code loyalty, spin to win, restaurant marketing Morocco, gamification",
              "provider": {
                "@type": "Organization",
                "name": "TheWinSpot",
                "url": "https://thewinspot.com"
              }
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoKufiArabic.variable} antialiased overflow-x-hidden`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark">
          <LanguageProvider>
            {children}
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}