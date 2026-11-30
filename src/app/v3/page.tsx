import CartFix from "@/components/cart-fix/CartFix";

/* Copy is draft. Facts verified on manapool.com, 30 Nov 2026. */

type Row = { label: string; text: string; was?: boolean };
type Mark = { left: number; top: number; width: number; height: number };
type Shot = { src: string; alt: string; mark?: Mark };
type Finding = {
  n: string;
  title: string;
  body: string;
  rating: string;
  rows: Row[];
  shots?: Shot[];
  caption?: string;
  link?: { href: string; text: string };
};

/* Sorted by impact for the effort: high/low, then medium/low, then high/medium, then medium/medium. */
const FINDINGS: Finding[] = [
  {
    n: "01",
    title: "Shipping costs more than the cards, and the cart doesn’t say so",
    body: "Checkout is the main button. “Optimize price” sits under it, and nothing says it’s worth $11.18.",
    rating: "High impact, low effort",
    rows: [
      { label: "Now", text: "Checkout first, Optimize price under it", was: true },
      { label: "Change to", text: "A shipping check at the top of the cart that runs the optimizer on its own" },
    ],
    link: { href: "#fix", text: "The working version is above" },
  },
  {
    n: "02",
    title: "“Mass entry” doesn’t say what it does",
    body: "It’s the only link to the optimizer in the main nav, and it names the input box instead of the result. The URL behind it, /add-deck, says it better.",
    rating: "Medium impact, low effort",
    rows: [
      { label: "Now", text: "Mass entry", was: true },
      { label: "Change to", text: "Price a decklist" },
    ],
    shots: [
      {
        src: "/media/v3/nav-2x.png",
        alt: "Mana Pool homepage navigation: Mass entry, Singles, Sealed, Decks, Sets",
        mark: { left: 3.5, top: 24, width: 24.5, height: 52 },
      },
    ],
    caption: "Homepage nav, 1512px",
  },
  {
    n: "03",
    title: "The return policy only shows up in the footer",
    body: "The policy is good: damaged cards, wrong cards and condition disputes are covered, and Mana Pool makes the final call. Next to + Add, a first-time buyer sees a seller name, a sales count and a city, and nothing about what happens if the card shows up wrong.",
    rating: "Medium impact, low effort",
    rows: [
      { label: "Now", text: "A “Returns” link in the footer", was: true },
      { label: "Change to", text: "“Every order is covered by our return policy,” next to Shipping and fees" },
    ],
    shots: [
      {
        src: "/media/v3/listing-2x.png",
        alt: "Sol Ring listing on Mana Pool: filters, one seller row with a + Add button, and a Shipping and fees link at the top right",
        mark: { left: 83.2, top: 13, width: 15.2, height: 14 },
      },
    ],
    caption: "Card page, 1512px. The line would go beside Shipping and fees.",
  },
  {
    n: "04",
    title: "Search opens an empty panel while it loads",
    body: "On a slower connection the suggestion panel is a blank white box for about a second. Change the query and the old results stay at full strength until the new ones land.",
    rating: "Medium impact, low effort",
    rows: [
      { label: "Now", text: "Empty panel, then results", was: true },
      { label: "Change to", text: "Placeholder rows while loading, and old results faded when the query changes" },
    ],
    shots: [
      {
        src: "/media/v3/search-empty-tight.png",
        alt: "Mana Pool search with the query sol r and an empty white suggestion panel below it",
        mark: { left: 3, top: 35, width: 93, height: 63 },
      },
    ],
    caption: "“sol r”, 0.7 seconds after typing, slowed connection",
  },
  {
    n: "05",
    title: "The homepage names the optimizer but never shows it",
    body: "The hero claims the best Cart Optimizer in the business, then shows a search box. One real result would do more than the claim.",
    rating: "High impact, medium effort",
    rows: [
      { label: "Now", text: "“…with the best Cart Optimizer in the business.”", was: true },
      { label: "Change to", text: "“12 cards from 12 sellers: $28.66. Optimized: 3 packages, $17.48.”" },
    ],
    shots: [
      {
        src: "/media/v3/tagline-2x.png",
        alt: "Mana Pool homepage hero: the tagline about the Cart Optimizer above a search box",
        mark: { left: 1, top: 10, width: 98, height: 34 },
      },
    ],
    caption: "Homepage hero, 1512px",
  },
  {
    n: "06",
    title: "Listing prices leave out the 4.2% singles fee",
    body: "The fee first shows up in the cart. Your fee page says prices on affiliate sites already include it. Your own listings don’t.",
    rating: "Medium impact, medium effort",
    rows: [
      { label: "Now", text: "$8.47 on the listing, $8.82 in the cart", was: true },
      { label: "Change to", text: "$8.82 on the listing, the way affiliates already show it" },
    ],
    shots: [
      {
        src: "/media/v3/listing-2x.png",
        alt: "Sol Ring listing priced at $8.47",
        mark: { left: 76.6, top: 61, width: 9.2, height: 16 },
      },
      {
        src: "/media/v3/cart-fee-2x.png",
        alt: "Mana Pool cart for the same card: subtotal $8.47, singles fee $0.35, shipping $1.35, total $10.17",
        mark: { left: 5, top: 22, width: 90, height: 22 },
      },
    ],
    caption: "The same Sol Ring on the card page, then in the cart",
  },
];

const SMALLER = [
  { n: "07", what: "The header changes between pages", now: "Full menu on the homepage, a hamburger elsewhere", to: "One header on every page" },
  { n: "08", what: "URLs mix two styles", now: "/browse_sealed next to /add-deck", to: "Dashes everywhere, old routes redirected" },
  { n: "09", what: "No shared page container", now: "Titles start 16px, 148px and 444px from the edge", to: "One container and one title style" },
];

function Shots({ shots, caption }: { shots: Shot[]; caption?: string }) {
  return (
    <figure className={`ev ev-${shots.length}`}>
      <div className="ev-row">
        {shots.map((s) => (
          <div className="ev-frame" key={s.src + (s.mark?.left ?? "")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} />
            {s.mark && (
              <span
                className="ev-mark"
                aria-hidden="true"
                style={{ left: `${s.mark.left}%`, top: `${s.mark.top}%`, width: `${s.mark.width}%`, height: `${s.mark.height}%` }}
              />
            )}
          </div>
        ))}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function AuditV3() {
  return (
    <div className="v3-wrap">
      <header className="v3-head" id="top">
        <span className="who">Robin Fox</span>
        <span className="what">An audit of manapool.com for the Mana Pool team. Rechecked 30 November 2026.</span>
      </header>

      <section className="v3-open v3-cols" aria-labelledby="thesis">
        <div className="c1">
          <h1 id="thesis">Your cart charges more for shipping than for the cards.</h1>
          <p className="lede">
            I pasted a 12-card Commander list into Mass entry. Every card came from a different seller, so the cart
            shipped 12 packages. Your optimizer already finds a cart that costs $11.18 less. The cart never mentions
            it.
          </p>
          <p className="lede">I have no connection to Mana Pool. Nobody asked me to do this.</p>
        </div>
        <dl className="c2 receipt">
          <div><dt>12 cards</dt><dd>$11.96</dd></div>
          <div className="cost"><dt>Shipping, 12 packages</dt><dd>$16.20</dd></div>
          <div className="sum"><dt>The cart’s total</dt><dd>$28.66</dd></div>
          <div className="save"><dt>Same cards, 3 packages, from your optimizer</dt><dd>$17.48</dd></div>
          <div className="diff"><dt>Left on the table</dt><dd>$11.18</dd></div>
        </dl>
      </section>

      <section className="v3-fix" id="fix" aria-labelledby="fix-title">
        <div className="v3-stack v3-fix-head">
          <h2 id="fix-title">The fix, working</h2>
          <p>
            When shipping is more than the cards, the cart says so and offers the optimizer’s result right there.
            This is Mana Pool’s cart, rebuilt as a working prototype. Press Replay to watch the search.
          </p>
        </div>
        <CartFix compact settled />
      </section>

      <section className="v3-sec" aria-labelledby="findings">
        <div className="v3-stack v3-sec-head">
          <h2 id="findings">Findings, cheapest wins first</h2>
          <p>Each one is a change you could ship. Sorted by impact for the effort.</p>
        </div>

        {FINDINGS.map((f) => (
          <article className="v3-cols v3-f" key={f.n}>
            <div className="c1">
              <p className="v3-f-meta">
                <span className="n">{f.n}</span>
                <span className="rating">{f.rating}</span>
              </p>
              <h3>{f.title}</h3>
              <p className="body">{f.body}</p>
              {f.link && (
                <p className="body">
                  <a href={f.link.href}>{f.link.text}</a>
                </p>
              )}
            </div>
            <div className="c2">
              <dl className="chg">
                {f.rows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd className={r.was ? "was" : "to"}>{r.text}</dd>
                  </div>
                ))}
              </dl>
              {f.shots && <Shots shots={f.shots} caption={f.caption} />}
            </div>
          </article>
        ))}

        <div className="v3-small">
          <h3>Smaller fixes. Low impact on their own; one shared page container covers most of them.</h3>
          <table>
            <thead>
              <tr><th></th><th>Finding</th><th>Now</th><th>Change to</th></tr>
            </thead>
            <tbody>
              {SMALLER.map((s) => (
                <tr key={s.n}>
                  <td className="n">{s.n}</td>
                  <td className="what">{s.what}</td>
                  <td className="was">{s.now}</td>
                  <td className="to">{s.to}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="works">
        <div className="v3-stack v3-sec-head">
          <h2 id="works">What already works</h2>
          <p>Most of the changes above move things you already have to where people decide.</p>
        </div>
        <ul className="v3-stack v3-works">
          <li><b>The optimizer.</b> Three ways to buy the same list, with the tradeoff in plain numbers. It took 39% off mine.</li>
          <li><b>The cart’s math.</b> It already knows shipping and the card subtotal, which is all the shipping check needs.</li>
          <li><b>The return policy.</b> Strong, with Mana Pool as the final call. It needs one line where people buy.</li>
          <li><b>Affiliate pricing.</b> Already all-in. The same number fits your own listings.</li>
          <li><b>Browsing and deck entry.</b> Big card images, deep filters, and a list parser that takes most formats.</li>
          <li><b>Mobile and checkout.</b> Card pages built for phones, and guest checkout that goes straight to payment.</li>
        </ul>
      </section>

      <section className="v3-sec v3-method" aria-labelledby="method">
        <div className="v3-stack">
          <h2 id="method">Method</h2>
          <div>
            <p>
              First visit as a new buyer in August 2026. Every finding rechecked on the live site on 30 November 2026,
              signed out, in a clean browser, at 1512px and 390px, through checkout up to the payment form. No
              payment details entered, no order placed.
            </p>
            <p>
              The numbers come from one 12-card Commander list. Prices change daily, so the same list will give
              different totals. Search was tested on a connection slowed to about 0.7 Mbps. Layout measurements come
              from the browser. Seller names and per-card prices in the prototype are made up; its totals are real.
            </p>
          </div>
        </div>
      </section>

      <footer className="v3-close v3-stack">
        <p>If this is useful, I’d like to walk you through it. 20 minutes.</p>
        <p className="links">
          <a href="mailto:robinfoxin@gmail.com">robinfoxin@gmail.com</a>
          <span className="sep" aria-hidden="true" />
          <a href="https://mrkitsune.com/">mrkitsune.com</a>
        </p>
      </footer>
    </div>
  );
}
