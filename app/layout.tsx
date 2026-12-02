import type { Metadata } from "next";
import { Geist, Inter, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { profile } from "@/lib/data";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-instrument-serif" });

const title = `${profile.name} | Full-stack engineer`;
const description = `${profile.headline} ${profile.subtitle}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-jeetpatel1016.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export const viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${geist.variable} ${instrumentSerif.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
