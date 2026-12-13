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
    default: "NETPET — Global Business & Technology Solutions",
    template: "%s · NETPET",
  },
  description:
    "NETPET combines innovative technology solutions, strategic business partnerships, and customer acquisition services to help businesses grow in a connected world.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  openGraph: {
    title: "NETPET — Global Business & Technology Solutions",
    description:
      "Connecting businesses through technology, partnerships, and customer acquisition.",
    images: [{ url: "/media/hero-poster.jpg", width: 1280, height: 720 }],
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
