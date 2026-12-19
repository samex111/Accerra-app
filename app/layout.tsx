import type { Metadata, Viewport } from "next";
import { Antonio, Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import { seo, siteJsonLd, siteUrl } from "@/lib/seo";
import "./globals.css";

const display = Antonio({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-face",
  display: "swap",
});

const body = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const label = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-label",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
  variable: "--font-serif-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: "%s | Aceraa" },
  description: seo.description,
  applicationName: seo.name,
  category: "education",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: seo.name,
    locale: seo.locale,
    title: seo.title,
    description: seo.description,
  },
  twitter: {
    card: "summary_large_image",
    site: seo.twitter,
    title: seo.title,
    description: seo.description,
  },
  /* Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel only if Search Console
     is verified by HTML tag; DNS verification needs nothing here. */
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#1c1c1a",
};

// Runs before first paint so scroll-reveal content starts hidden
// without a flash, and stays visible if JS never runs.
const jsFlag = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${body.variable} ${label.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: siteJsonLd() }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
