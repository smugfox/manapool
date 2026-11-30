/* Entry for the standalone, attachable version of the cart prototype.
   Bundled by scripts/build-standalone.mjs into deliverables/mana-pool-cart-fix.html. */
import { createRoot } from "react-dom/client";
import CartFix from "../components/cart-fix/CartFix";

function Page() {
  return (
    <main className="sa-wrap">
      <p className="sa-kicker">Mana Pool audit, finding 1. Robin Fox, 30 November 2026.</p>
      <h1>Tell people when shipping costs more than their cards</h1>
      <p className="sa-lede">
        Today the cart from Mass entry shows $16.20 of shipping on $11.96 of cards, with Checkout as
        the main button. With the fix, the cart says so at the top and runs the optimizer right
        there. Press &ldquo;Use this cart&rdquo; and the total drops to $17.48.
      </p>
      <CartFix />
      <h2>What changes</h2>
      <ul>
        <li>
          <b>One check, using numbers the cart already has.</b> If shipping is more than the card
          subtotal, show the message. Otherwise the cart stays as it is today. Switch to &ldquo;4 cards, 1 seller&rdquo; to see that case.
        </li>
        <li>
          <b>The optimizer runs on its own.</b> No second button. It reports its best result so far
          while it searches, the same way the live optimizer does.
        </li>
        <li>
          <b>Two choices, not three.</b> On my cart, Balanced and Fewest packages returned the same
          result, so the cart shows Lowest price and Fewest packages. The full optimizer page stays
          for people who want the settings.
        </li>
        <li>
          <b>Easy to back out.</b> &ldquo;Keep my cart&rdquo; shrinks the message to one line, and
          Undo restores the original cart.
        </li>
      </ul>
      <p className="sa-fine">
        Totals, package counts and fees match my cart and the optimizer results on manapool.com on
        30 November 2026. Seller names and per-card prices are made up for the prototype.
      </p>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<Page />);
