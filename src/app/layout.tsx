import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Suspense } from "react";

import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

/* Keep --font-display aliased for admin/legacy classNames */
const fontVars = `${manrope.variable}`;

export const metadata: Metadata = {
  title: {
    default: "COPLOK — Your Growth, Our Connection.",
    template: "%s · COPLOK",
  },
  description:
    "COPLOK delivers tailored lead generation, multi-channel marketing, dedicated calling, and smart lead qualification to help your business grow with conversion-ready prospects.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  openGraph: {
    title: "COPLOK — Your Growth, Our Connection.",
    description:
      "Quality leads, multi-channel marketing, and conversion-focused connections for growing businesses.",
    images: [{ url: "/media/hero-poster.jpg", width: 1280, height: 720 }],
  },
  icons: {
    icon: [{ url: "/brand/mainlogo.jpeg" }],
    apple: [{ url: "/brand/mainlogo.jpeg" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fontVars} h-full antialiased`}
      style={{ ["--font-display" as string]: "var(--font-sans)" }}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/media/hero-poster.jpg"
          fetchPriority="high"
        />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <Suspense fallback={null}>{children}</Suspense>
        <Toaster />
      </body>
    </html>
  );
}
