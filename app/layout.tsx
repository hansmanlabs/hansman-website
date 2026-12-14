import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// Fallback for devices without SF Pro. Not preloaded: Apple devices never request it.
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: [
    "Shopify development",
    "Shopify Plus development",
    "Shopify theme development",
    "Liquid customization",
    "custom Shopify applications",
    "Shopify Functions",
    "marketing operations",
    "conversion rate optimization",
    "technical SEO",
    "software development",
    "business process automation",
  ],
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#faf8f4",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-ink px-5 py-3 text-sm text-canvas focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
