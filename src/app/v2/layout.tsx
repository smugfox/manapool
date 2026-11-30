import type { Metadata } from "next";
import ThemeToggle from "@/components/ThemeToggle";
import "./v2.css";

export const metadata: Metadata = {
  title: { absolute: "Mana Pool audit, November 2026" },
  description:
    "A first-time buyer's audit of manapool.com, rechecked on the live site on 30 November 2026. Nine findings ranked by impact for the effort.",
  openGraph: {
    title: "Shipping can cost more than the cards. Your optimizer already fixes that.",
    description:
      "An independent audit of manapool.com, November 2026. Nine findings ranked by impact for the effort, with a working fix for the first one.",
    url: "/v2",
    siteName: "Mana Pool audit by Robin Fox",
    images: [{ url: "/og-v2.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shipping can cost more than the cards. Your optimizer already fixes that.",
    description:
      "An independent audit of manapool.com, November 2026. Nine findings ranked by impact for the effort.",
    images: ["/og-v2.png"],
  },
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav className="site-nav v2">
        <div className="wrap row">
          <a href="/v2" className="brand">
            Mana Pool <span className="tag">Independent audit</span>
          </a>
          <ThemeToggle />
        </div>
      </nav>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="wrap row">
          <span>Robin Fox. Not affiliated with Mana Pool. Rechecked 30 November 2026.</span>
          <span>
            <a href="https://mrkitsune.com/">mrkitsune.com</a>
            {"  "}
            <a href="mailto:robinfoxin@gmail.com">robinfoxin@gmail.com</a>
          </span>
        </div>
      </footer>
    </>
  );
}
