import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { MobileBookNow } from "@/components/layout/MobileBookNow";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bello Balloons | Luxury Balloon Decor & Event Styling",
  description:
    "Melbourne's premier balloon decor and event styling studio. Balloon arches, organic garlands, ceiling installs and full event design.",
  keywords: [
    "balloon decor",
    "balloon arches",
    "event styling",
    "organic garlands",
    "Melbourne balloons",
    "luxury event decor",
  ],
  openGraph: {
    title: "Bello Balloons | Luxury Balloon Decor & Event Styling",
    description:
      "Melbourne's premier balloon decor and event styling studio. Balloon arches, organic garlands, ceiling installs and full event design.",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body
        className="min-h-screen antialiased"
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <MobileBookNow />
      </body>
    </html>
  );
}
