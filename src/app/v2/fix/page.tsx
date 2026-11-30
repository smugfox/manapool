import type { Metadata } from "next";
import CartFix from "@/components/cart-fix/CartFix";

export const metadata: Metadata = {
  title: { absolute: "Cart shipping check, before and after" },
  description:
    "A working prototype for finding 1 of the Mana Pool audit: tell buyers when shipping costs more than their cards, and offer the optimizer in the cart.",
  openGraph: {
    title: "Tell people when shipping costs more than their cards",
    description:
      "A working before and after for the Mana Pool cart. $28.66 in 12 packages, down to $17.48 in 3.",
    url: "/v2/fix",
    siteName: "Mana Pool audit by Robin Fox",
    images: [{ url: "/og-fix.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tell people when shipping costs more than their cards",
    description: "A working before and after for the Mana Pool cart.",
    images: ["/og-fix.png"],
  },
};

export default function FixPage() {
  return (
    <div className="wrap fix-page">
      <header className="hero fix-hero">
        <div className="kicker">
          <a className="label" href="/v2#findings">
            Finding 1 of the Mana Pool audit
          </a>
        </div>
        <h1>Tell people when shipping costs more than their cards</h1>
        <p className="standfirst">
          Today the cart from Mass entry shows $16.20 of shipping on $11.96 of
          cards, with Checkout as the main button. With the fix, the cart says
          so at the top and runs the optimizer right there. Press &ldquo;Use
          this cart&rdquo; and the total drops to $17.48.
        </p>
      </header>

      <CartFix />

      <section className="fix-notes">
        <h2>What changes</h2>
        <ul className="keeps">
          <li>
            <b>One check, using numbers the cart already has.</b> If shipping
            is more than the card subtotal, show the message. Otherwise the
            cart stays exactly as it is today. Switch to &ldquo;4 cards, 1 seller&rdquo; above to see that case.
          </li>
          <li>
            <b>The optimizer runs on its own.</b> No second button. It reports
            its best result so far while it searches, the same way the live
            optimizer does.
          </li>
          <li>
            <b>Two choices, not three.</b> On my cart, Balanced and Fewest
            packages returned the same result, so the cart shows Lowest price
            and Fewest packages. The full optimizer page stays for people who
            want the settings.
          </li>
          <li>
            <b>Easy to back out.</b> &ldquo;Keep my cart&rdquo; shrinks the
            message to one line, and Undo restores the original cart.
          </li>
        </ul>
        <p className="fix-fine">
          Totals, package counts and fees match my cart and the optimizer
          results on manapool.com on 30 November 2026. Seller names and
          per-card prices are made up for the prototype.
        </p>
      </section>
    </div>
  );
}
