import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { getSeoConfig } from "../lib/seo";
import { buildSiteStructuredData } from "../lib/structured-data";
import "./globals.css";

const seo = getSeoConfig();

export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title:
    "ProsPertize | Founder-side operating partner for restaurant-led F&B brands",
  description:
    "ProsPertize helps restaurant founders and founder-led restaurant brands diagnose operating reality, build restaurant operating strategy, execute boardroom-to-floor, protect unit economics, and scale with control.",
  robots: seo.robots,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-white text-[#3d3d3d] antialiased">
        <JsonLd data={buildSiteStructuredData()} />
        {children}
      </body>
    </html>
  );
}
