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
    title: "The cart doesn’t tell you shipping costs more than the cards",
    body: "Checkout is the big blue button. “Optimize price” sits under it, with nothing to say it would save $11.18 on this cart.",
    rating: "High impact, low effort",
    rows: [
      { label: "Now", text: "Checkout first, Optimize price underneath", was: true },
      { label: "Change to", text: "When shipping is more than the cards, say so at the top of the cart and run the optimizer right there" },
    ],
    link: { href: "#fix", text: "Try it in the cart above" },
  },
  {
    n: "02",
    title: "“Mass entry” doesn’t tell you what you’ll get",
    body: "It’s the only nav link to the optimizer. The name describes the text box, not what happens after you paste your list. Even the URL, /add-deck, says it better.",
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
    title: "The return policy is hidden in the footer",
    body: "The return policy covers damaged cards, wrong items, and condition disputes, and Mana Pool makes the final call. That’s reassuring, but buyers have to find the policy themselves. Next to + Add you see a seller name, a sales count and a city. Nothing about what happens if the card shows up wrong.",
    rating: "Medium impact, low effort",
    rows: [
      { label: "Now", text: "A “Returns” link in the footer", was: true },
      { label: "Change to", text: "One line next to Shipping and fees: “Every order is covered by our return policy.”" },
    ],
    shots: [
      {
        src: "/media/v3/listing-2x.png",
        alt: "Sol Ring listing on Mana Pool: filters, one seller row with a + Add button, and a Shipping and fees link at the top right",
        mark: { left: 83.2, top: 13, width: 15.2, height: 14 },
      },
    ],
    caption: "Card page, 1512px. The line would go next to Shipping and fees.",
  },
  {
    n: "04",
    title: "Search looks broken while it’s loading",
    body: "On a slower connection, the suggestion box opens empty for about a second. If you change your search, the old results stay up until the new ones arrive, with nothing to show they’re out of date.",
    rating: "Medium impact, low effort",
    rows: [
      { label: "Now", text: "An empty box, then results", was: true },
      { label: "Change to", text: "Show placeholder rows while it loads, and fade the old results as soon as the search changes" },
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
    title: "The homepage talks up the optimizer but never shows it",
    body: "The headline says Mana Pool has the best Cart Optimizer in the business. Then it shows a search box. One real example would be more convincing.",
    rating: "High impact, medium effort",
    rows: [
      { label: "Now", text: "“…with the best Cart Optimizer in the business.”", was: true },
      { label: "Change to", text: "Show a real result: “12 cards from 12 sellers: $28.66. Optimized: 3 packages, $17.48.”" },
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
    title: "The price on the listing isn’t the price you pay",
    body: "The 4.2% singles fee shows up for the first time in the cart. Your fee page says prices on affiliate sites already include it. Your own listings don’t.",
    rating: "Medium impact, medium effort",
    rows: [
      { label: "Now", text: "$8.47 on the listing, $8.82 in the cart", was: true },
      { label: "Change to", text: "Show $8.82 on the listing, like you already do for affiliates" },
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
  { n: "07", what: "The header is different on the homepage", now: "Full menu on the homepage, a hamburger everywhere else", to: "Use the same header on every page" },
  { n: "08", what: "URLs use two naming styles", now: "/browse_sealed next to /add-deck", to: "Switch to dashes and redirect the old URLs" },
  { n: "09", what: "Pages don’t line up with each other", now: "Page titles start 16px, 148px and 444px from the edge", to: "One page container and one title style" },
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
            I pasted a 12-card Commander list into Mass entry. The cart split it across 12 sellers, so I’d be
            paying for 12 packages. Your optimizer finds a cart that’s $11.18 cheaper, but the cart never tells you.
          </p>
          <p className="lede">I have no connection to Mana Pool. Nobody asked me to do this.</p>
        </div>
        <dl className="c2 receipt">
          <div><dt>12 cards</dt><dd>$11.96</dd></div>
          <div className="cost"><dt>Shipping, 12 packages</dt><dd>$16.20</dd></div>
          <div className="sum"><dt>Cart total</dt><dd>$28.66</dd></div>
          <div className="save"><dt>Same cards from your optimizer, 3 packages</dt><dd>$17.48</dd></div>
          <div className="diff"><dt>What you’d save</dt><dd>$11.18</dd></div>
        </dl>
      </section>

      <section className="v3-fix" id="fix" aria-labelledby="fix-title">
        <div className="v3-stack v3-fix-head">
          <h2 id="fix-title">A better cart</h2>
          <p>
            When shipping costs more than the cards, the cart says so and shows what the optimizer found. This is
            Mana Pool’s cart rebuilt as a working prototype. Hit Replay to watch the search.
          </p>
        </div>
        <CartFix compact settled />
      </section>

      <section className="v3-sec" aria-labelledby="findings">
        <div className="v3-stack v3-sec-head">
          <h2 id="findings">Findings</h2>
          <p>Here’s what I’d fix first, starting with the biggest wins.</p>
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
          <h3>A few smaller things. None of them matter much on their own, and a shared page layout would fix most of them.</h3>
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
          <p>A lot of Mana Pool is already good. Most of my fixes just move the good parts to where people make decisions.</p>
        </div>
        <ul className="v3-stack v3-works">
          <li><b>The optimizer.</b> It found three ways to buy my list and took 39% off. It’s the best thing on the site.</li>
          <li><b>Browsing.</b> Big card images, lots of filters, and clear condition badges.</li>
          <li><b>Deck entry.</b> Paste a list in almost any format and it figures it out, with thumbnails as you type.</li>
          <li><b>The cart.</b> Grouped by seller, with letter or tracked shipping and every fee listed.</li>
          <li><b>Phones.</b> Card pages were clearly designed for phones, not just shrunk down.</li>
          <li><b>Guest checkout.</b> You can go straight to payment without making an account.</li>
        </ul>
      </section>

      <section className="v3-sec v3-method" aria-labelledby="method">
        <div className="v3-stack">
          <h2 id="method">How I did this</h2>
          <div>
            <p>
              I first used Mana Pool as a new buyer in August 2026. On 30 November 2026 I checked every finding again
              on the live site, signed out, in a clean browser, at 1512px and 390px. I went through checkout up to the
              payment form but didn’t enter payment details or place an order.
            </p>
            <p>
              The numbers come from one 12-card Commander list. Prices change daily, so the same list will give you
              different totals. I tested search on a connection slowed to about 0.7 Mbps and measured layout in the
              browser. The seller names and per-card prices in the prototype are made up, but its totals are real.
            </p>
          </div>
        </div>
      </section>

      <footer className="v3-close v3-stack">
        <p>If this is useful, I’m happy to walk you through it. It takes about 20 minutes.</p>
        <p className="links">
          <a href="mailto:robinfoxin@gmail.com">robinfoxin@gmail.com</a>
          <span className="sep" aria-hidden="true" />
          <a href="https://mrkitsune.com/">mrkitsune.com</a>
        </p>
      </footer>
    </div>
  );
}
