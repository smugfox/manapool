import type { Metadata } from "next";
import { Schibsted_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./v3.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--v3-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--v3-mono" });

export const metadata: Metadata = {
  title: { absolute: "Mana Pool audit, Robin Fox" },
  description:
    "A first-time buyer's audit of manapool.com, with a working fix for the cart. Rechecked 30 November 2026.",
  openGraph: {
    title: "Shipping can cost more than the cards. Your optimizer already fixes that.",
    description:
      "An independent audit of manapool.com, November 2026, with a working fix for the cart.",
    url: "/v3",
    siteName: "Mana Pool audit by Robin Fox",
    images: [{ url: "/og-v2.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/og-v2.png"] },
};

export default function V3Layout({ children }: { children: React.ReactNode }) {
  return <div className={`v3 ${sans.variable} ${mono.variable}`}>{children}</div>;
}
