import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { settings } from "@/data/site";
import { TechBackdrop } from "@/components/TechBackdrop";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: settings.seoTitle || settings.name,
  description: settings.seoDescription,
  openGraph: {
    title: settings.seoTitle || settings.name,
    description: settings.seoDescription,
    type: "website",
  },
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
