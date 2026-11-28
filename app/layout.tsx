import type { Metadata, Viewport } from "next";
import { Antonio, Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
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
  title: "Aceraa: the persistent intelligence layer for learning",
  description:
    "Aceraa is the learning intelligence that remembers every student, finds the real reason behind every wrong answer, fixes that one thing, and checks days later that the fix held.",
  openGraph: {
    title: "Aceraa",
    description: "The intelligence layer for every student.",
  },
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
      lang="en"
      className={`${display.variable} ${body.variable} ${label.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
