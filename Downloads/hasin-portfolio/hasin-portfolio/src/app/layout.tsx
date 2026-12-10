import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { profile } from "@/data/profile";
import { TechBackdrop } from "@/components/TechBackdrop";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} · AI/ML Engineer Portfolio`,
  description:
    "Hasin Chowdary is a Data Science undergraduate building machine learning, deep learning and LLM systems, from city-scale traffic forecasting to classification pipelines.",
  openGraph: {
    title: `${profile.name} · AI/ML Engineer Portfolio`,
    description: profile.headline,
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
