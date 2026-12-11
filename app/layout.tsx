import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProsPertize | Founder-side operating partner for restaurant-led F&B brands",
  description:
    "ProsPertize helps restaurant founders and founder-led restaurant brands diagnose operating reality, build restaurant operating strategy, execute boardroom-to-floor, protect unit economics, and scale with control.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-white text-[#3d3d3d] antialiased">
        {children}
      </body>
    </html>
  );
}
