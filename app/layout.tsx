import type { Metadata } from "next";
import { Oxanium, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import { ChromeGate } from "@/components/layout/ChromeGate";

const display = Oxanium({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agrawalcycles.com"),
  title: {
    default: "Agrawal Cycles — Premium Bike Store",
    template: "%s | Agrawal Cycles",
  },
  description:
    "Agrawal Cycles bicycle store — premium bikes, parts and accessories with expert service for every ride.",
  openGraph: {
    type: "website",
    siteName: "Agrawal Cycles",
    title: "Agrawal Cycles — Premium Bike Store",
    description:
      "Premium bikes, parts and accessories with expert service for every ride.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Providers>
          <ChromeGate
            header={<Header />}
            footer={<Footer />}
            extras={<BackToTop />}
          >
            {children}
          </ChromeGate>
        </Providers>
      </body>
    </html>
  );
}
