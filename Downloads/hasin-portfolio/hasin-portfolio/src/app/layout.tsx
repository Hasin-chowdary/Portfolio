import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { settings, SITE_URL } from "@/data/site";
import { TechBackdrop } from "@/components/TechBackdrop";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

const siteTitle = settings.seoTitle || settings.name;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: siteTitle, template: `%s · ${settings.name}` },
  description: settings.seoDescription,
  applicationName: siteTitle,
  authors: [{ name: settings.name, url: SITE_URL }],
  creator: settings.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: siteTitle,
    description: settings.seoDescription,
    type: "profile",
    url: "/",
    siteName: siteTitle,
    locale: "en_IN",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${settings.name}, portfolio` }],
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: settings.seoDescription, images: ["/og.jpg"] },
  verification: settings.googleSiteVerification ? { google: settings.googleSiteVerification } : undefined,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#071a2d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={hanken.variable}>
      <body>
        <TechBackdrop />
        {children}
      </body>
    </html>
  );
}
