import type { CSSProperties, ReactNode } from "react";
import ChapNav from "@/components/ChapNav";

type Cat = "fix" | "conv" | "craft" | "good" | "meta";
const tier = (c: Cat) => ({ "--tier": `var(--cat-${c})` }) as CSSProperties;

const CHAPTERS = [
  { id: "strengths", label: "Strengths" },
  { id: "findings", label: "Findings" },
  { id: "leverage", label: "Leverage" },
  { id: "method", label: "Method" },
];

type Finding = {
  title: string;
  impact: string;
  effort: string;
  cat: Cat;
  body: ReactNode;
  fix: ReactNode;
  extra?: ReactNode;
};

/* Ranked by impact for the effort. Rechecked on the live site 30 Nov 2026. */
const FINDINGS: Finding[] = [
  {
    cat: "fix",
    title: "Shipping costs more than the cards, and the cart doesn’t say so",
    impact: "High",
    effort: "Small",
    body: (
      <>
        <p>
          I pasted a 12-card Commander list into Mass entry and pressed
          Optimize Price. Every card came from a different seller. That&rsquo;s
          12 packages, and the shipping cost more than the cards.
        </p>
        <table className="nums">
          <thead>
            <tr>
              <th>Same 12 cards</th>
              <th>Packages</th>
              <th>Cards</th>
              <th>Shipping</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cart from Mass entry</td>
              <td>12</td>
              <td>$11.96</td>
              <td className="hi">$16.20</td>
              <td className="hi">$28.66</td>
            </tr>
            <tr>
              <td>After the optimizer</td>
              <td>3</td>
              <td>$12.89</td>
              <td>$4.05</td>
              <td className="good">$17.48</td>
            </tr>
          </tbody>
        </table>
        <p style={{ marginTop: "var(--space-4)" }}>
          The optimizer takes 39% off. But you have to find it. On the
          optimizer page, the three strategies stay blank until you press a
          second button, &ldquo;Optimize 12 items&rdquo;. In the cart, Checkout
          is the main button and &ldquo;Optimize price&rdquo; sits under it.
          Nothing tells you the second button is worth $11.18. Meanwhile the
          cart shows 12 separate &ldquo;spend $59 more for free
          shipping&rdquo; bars, one per seller. One of them is for a $0.15
          card with $1.35 of shipping.
        </p>
      </>
    ),
    fix: (
      <p>
        When shipping is more than the cards, say it at the top of the cart and
        offer the optimizer right there: &ldquo;Shipping is $16.20 on $11.96 of
        cards. The optimizer can bring this to about $17.48.&rdquo; The cart
        already has both numbers. And start optimizing as soon as someone lands
        on the optimizer page from Mass entry, so nobody has to press a second
        button.{" "}
        <a className="ba-link" href="/v2/fix">
          I built a working before and after of this fix.
        </a>
      </p>
    ),
    extra: (
      <figure className="ev">
        <img
          src="/media/v2/optimizer-nov.jpg"
          alt="Mana Pool cart optimizer. Current cart: $28.66 total, 12 packages, $11.96 subtotal, $16.20 shipping. Lowest price strategy: $17.48 total, 3 packages."
        />
        <figcaption>
          The optimizer on 30 November 2026. Current cart on the right, the
          three strategies below.
        </figcaption>
      </figure>
    ),
  },
  {
    cat: "fix",
    title: "“Mass entry” doesn’t tell a new buyer what it does",
    impact: "Medium",
    effort: "Very small, a copy change",
    body: (
      <p>
        It&rsquo;s the only link to the optimizer in the main nav. The name
        describes the input box, not what you get out of it. The page heading
        says &ldquo;Mass entry&rdquo; too. The URL behind it,{" "}
        <b>/add-deck</b>, says it better. I skipped this link on my first visit
        because I didn&rsquo;t know what it was.
      </p>
    ),
    fix: (
      <p>
        Name it for the result: &ldquo;Price a decklist&rdquo; or &ldquo;Buy a
        deck&rdquo;. Use the same words for the nav link and the page heading.
      </p>
    ),
  },
  {
    cat: "fix",
    title: "The return policy is in the footer, not next to + Add",
    impact: "Medium",
    effort: "Very small, one line of copy",
    body: (
      <>
        <p>
          Each listing shows a verified check, a sales count and a city. That
          helps. Mana Pool also has a good{" "}
          <a href="https://manapool.com/return-policy">return policy</a>:
          damaged cards, wrong cards and condition disputes are covered, and
          Mana Pool makes the final call. I only found it through the
          &ldquo;Returns&rdquo; link in the footer.
        </p>
        <p>
          The card page does have one trust line now: items over $1,000 are
          authenticated by Mana Pool. A first-time buyer adding an $8 Sol Ring
          doesn&rsquo;t see it, and sees nothing else.
        </p>
      </>
    ),
    fix: (
      <p>
        Add one line above the listings, next to the existing &ldquo;Shipping
        and fees&rdquo; link: &ldquo;Every order is covered by our return
        policy.&rdquo; Link it to the policy.
      </p>
    ),
  },
  {
    cat: "conv",
    title: "The homepage claims the best Cart Optimizer but never shows it",
    impact: "High",
    effort: "Medium",
    body: (
      <p>
        The hero says &ldquo;52,407,084 MTG cards in stock, with the best Cart
        Optimizer in the business.&rdquo; Below it are a search box, sealed
        products, Commander staples and unique cards. Nothing on the page lets
        you try the optimizer or shows what it saves. It&rsquo;s the
        best reason to buy a whole list here, and the homepage only names it.
      </p>
    ),
    fix: (
      <p>
        Show one real result on the homepage: &ldquo;12 cards from 12 sellers:
        $28.66. Optimized: 3 packages, $17.48.&rdquo; Then a paste box or a
        button into the decklist page. A small live version would be better
        later, but the static example is most of the value.
      </p>
    ),
  },
  {
    cat: "conv",
    title: "Listing prices leave out the 4.2% singles fee",
    impact: "Medium",
    effort: "Medium",
    body: (
      <>
        <p>
          The &ldquo;Shipping and fees&rdquo; link above the listings explains
          the fee clearly. But the prices next to + Add don&rsquo;t include it.
          It first shows up as a line in the cart. On an $8.47 card it&rsquo;s
          $0.35, so it&rsquo;s small. It still means the price you saw
          isn&rsquo;t the price you pay, and a competitor can point that out.
        </p>
        <p>
          Your fee page says you already include the 4.2% in Mana Pool prices
          shown on affiliate sites, so there are no surprises there. Your own
          listings don&rsquo;t get the same treatment.
        </p>
      </>
    ),
    fix: (
      <p>
        Show the same all-in price on your own listings that you show on
        affiliate sites. If that&rsquo;s too big a change, show it on the cart
        line items first.
      </p>
    ),
  },
  {
    cat: "conv",
    title: "Search shows an empty panel while it loads",
    impact: "Low to medium",
    effort: "Small",
    body: (
      <>
        <p>
          On a slower connection the suggestion panel opens as an empty white
          box for about a second, with no spinner or placeholder. On a phone
          it&rsquo;s a thin empty bar under the search field. When you change
          the query, the old results stay up at full strength until the new
          ones arrive. I typed <b>counters</b> and kept seeing <b>Light of
          Day</b> for about a second.
        </p>
        <p>
          On fast wifi you barely see either. This was worse in August, when
          the panel was see-through. That part has been fixed.
        </p>
      </>
    ),
    fix: (
      <p>
        Show placeholder rows while results load, and fade the old results as
        soon as the query changes.
      </p>
    ),
  },
  {
    cat: "craft",
    title: "The header changes between pages",
    impact: "Low",
    effort: "Small",
    body: (
      <p>
        At 1512px the homepage has the full menu (Mass entry, Singles, Sealed,
        Decks, Sets). Every other page I checked has a hamburger instead, at
        the same window width.
      </p>
    ),
    fix: <p>One header component, the same on every page.</p>,
  },
  {
    cat: "craft",
    title: "URLs mix two naming styles",
    impact: "Low",
    effort: "Small",
    body: (
      <p>
        <b>/browse_sealed</b> sits next to <b>/add-deck</b> and{" "}
        <b>/unique-cards/artist-proof</b>. Underscores in one place, dashes
        everywhere else.
      </p>
    ),
    fix: <p>Use dashes and redirect the old routes.</p>,
  },
  {
    cat: "craft",
    title: "Pages don’t share a layout grid or a type scale",
    impact: "Low on its own",
    effort: "Medium",
    body: (
      <p>
        At 1512px the page title starts 16px from the left edge on Decks, 148px
        on Mass entry and 444px on the return policy. The titles are 20px,
        24px and 36px, at three different weights. With the system font and
        stock blue, the site ends up looking like most other card stores.
      </p>
    ),
    fix: (
      <p>
        One page container, a short type scale and a set of spacing tokens.
        This also fixes the header problem above, and makes new pages faster
        to build.
      </p>
    ),
  },
];

const LEVERAGE = [
  {
    what: "The optimizer",
    why: "It took 39% off my list. Today it’s behind a nav item called Mass entry and a second button in the cart. Putting it in front of people is placement work, not new engineering.",
    feeds: "Findings 1, 2 and 4",
  },
  {
    what: "The cart’s shipping math",
    why: "The cart already works out shipping per seller and the card subtotal. Comparing those two numbers is all it takes to know when to suggest the optimizer.",
    feeds: "Finding 1",
  },
  {
    what: "The return policy",
    why: "It covers damaged cards, wrong cards and condition disputes, with Mana Pool making the final call. That’s a strong policy. It only needs a line of copy where people decide to buy.",
    feeds: "Finding 3",
  },
  {
    what: "The all-in prices you show affiliates",
    why: "You already add the 4.2% fee to prices on affiliate sites. The same number could show on your own listings.",
    feeds: "Finding 5",
  },
];

export default function AuditV2() {
  return (
    <div className="wrap">
      <header className="hero">
        <div className="kicker">
          <span className="label" style={tier("fix")}>
            An audit of manapool.com. First visit August 2026, rechecked on the
            live site 30 November 2026.
          </span>
        </div>
        <h1>
          Shipping can cost more than the cards.{" "}
          <em>Your optimizer already fixes that.</em>
        </h1>
        <p className="standfirst">
          I pasted a 12-card list into Mass entry. The cart came to{" "}
          <strong>$28.66: $11.96 of cards and $16.20 of shipping</strong>, in
          12 packages. The optimizer got it to $17.48 in 3 packages. Most new
          buyers won&rsquo;t find it. That&rsquo;s the pattern across this
          audit: the important pieces are built, but they show up late or not
          at all.
        </p>
        <p className="byline">
          Robin Fox, product designer and design engineer.
        </p>
      </header>

      <div className="band">
        <div className="cell" data-cat="good" style={tier("good")}>
          <span className="label">Strengths</span>
          <span className="v num">6</span>
          <span className="d">Things that already work well</span>
        </div>
        <div className="cell" data-cat="fix" style={tier("fix")}>
          <span className="label">Do first</span>
          <span className="v num">3</span>
          <span className="d">Copy and placement, small effort</span>
        </div>
        <div className="cell" data-cat="conv" style={tier("conv")}>
          <span className="label">Next</span>
          <span className="v num">3</span>
          <span className="d">More work, still worth it</span>
        </div>
        <div className="cell" data-cat="craft" style={tier("craft")}>
          <span className="label">Smaller</span>
          <span className="v num">3</span>
          <span className="d">Consistency issues</span>
        </div>
      </div>

      <div className="layout">
        <ChapNav chapters={CHAPTERS} />
        <div>
          <section className="chapter" id="strengths">
            <div className="head" style={tier("good")}>
              <span className="label">1. Strengths</span>
              <h2>What already works</h2>
              <p>
                The hard parts are built and they work. I&rsquo;m keeping this
                short, but it matters: most of the findings below are about
                showing these things earlier.
              </p>
            </div>

            <div className="plates">
              <figure className="plate">
                <img
                  src="/media/v2/optimizer-nov.jpg"
                  alt="Mana Pool cart optimizer with three strategies: lowest price, fewest packages and balanced"
                />
                <figcaption>
                  <span className="cap-label label" style={tier("good")}>
                    The cart optimizer
                  </span>
                  It gave me three ways to buy the same list and showed the
                  tradeoff: <b>$17.48 in 3 packages</b> for the lowest price,
                  or $17.71 in 1 package.
                </figcaption>
              </figure>
              <figure className="plate">
                <img
                  src="/media/v2/browse-nov.jpg"
                  alt="Mana Pool singles browse page with large card images and a long filter rail"
                />
                <figcaption>
                  <span className="cap-label label" style={tier("good")}>
                    Browsing
                  </span>
                  Big card images, a long list of filters (set, foil,
                  condition, color identity, format, seller location) and
                  clear condition badges.
                </figcaption>
              </figure>
            </div>

            <ul className="keeps">
              <li>
                <b>Deck entry.</b> It accepts most list formats, shows
                thumbnails as you type, and marks lines it can&rsquo;t read.
              </li>
              <li>
                <b>Mobile card pages are built for phones.</b> The desktop
                columns turn into sections you tap open: other versions, card
                details, sales and supply.
              </li>
              <li>
                <b>The cart.</b> It groups items by seller, offers letter or
                tracked shipping, shows progress toward free shipping, and
                breaks down every fee.
              </li>
              <li>
                <b>Guest checkout.</b> Signed out, Checkout goes straight to
                payment. No account wall.
              </li>
            </ul>
          </section>

          <section className="chapter" id="findings">
            <div className="head" style={tier("fix")}>
              <span className="label">2. Findings</span>
              <h2>Nine findings, ranked by impact for the effort</h2>
              <p>
                The top three are copy and placement changes. I checked each
                one on desktop (1512px) and phone (390px) on 30 November 2026.
              </p>
            </div>

            {FINDINGS.map((f, i) => (
              <div key={f.title}>
                {i === 3 && <p className="tier-divider">Next: more work, still worth it</p>}
                {i === 6 && <p className="tier-divider">Smaller: none of these loses a sale on its own</p>}
                <article className="ranked" style={tier(f.cat)}>
                  <span className="n">{i + 1}</span>
                  <div>
                    <h3>{f.title}</h3>
                    <p className="cost">
                      <span>
                        Impact: <b>{f.impact}</b>
                      </span>
                      <span>
                        Effort: <b>{f.effort}</b>
                      </span>
                    </p>
                    <div className="prose">{f.body}</div>
                    <div className="fx-band">
                      <span className="label">What I&rsquo;d do</span>
                      {f.fix}
                    </div>
                    {f.extra}
                  </div>
                </article>
              </div>
            ))}
          </section>

          <section className="chapter" id="leverage">
            <div className="head" style={tier("conv")}>
              <span className="label">3. Leverage</span>
              <h2>What&rsquo;s already built and could do more</h2>
              <p>
                Most of these findings aren&rsquo;t missing features. They&rsquo;re
                good features in the wrong place. These four things already exist
                and would carry most of the fixes.
              </p>
            </div>
            <ul className="lever">
              {LEVERAGE.map((l) => (
                <li key={l.what}>
                  <b>{l.what}</b>
                  <div>
                    <p>{l.why}</p>
                    <p className="feeds">Supports {l.feeds.toLowerCase()}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="fx-band" style={tier("fix")}>
              <span className="label">If I were picking the first week</span>
              <p>
                Findings 1 to 3. They&rsquo;re copy and placement changes, and
                the first one comes with a dollar figure.
              </p>
            </div>
          </section>

          <section className="chapter" id="method">
            <div className="head" style={tier("meta")}>
              <span className="label">4. Method</span>
              <h2>How I checked</h2>
              <p>
                I first used the site as a new buyer in August 2026. On 30
                November 2026 I rechecked every finding on the live site, signed
                out, in a clean browser, at 1512px and 390px. I went through the
                homepage, search, browsing, card pages, Mass entry, the
                optimizer, the cart, and checkout up to the payment form. I
                didn&rsquo;t enter payment details or place an order.
              </p>
              <p>
                The optimizer numbers come from a 12-card Commander list: Sol
                Ring, Arcane Signet, Command Tower and nine other staples. Prices
                change daily, so the same list will give different numbers. To
                test search loading I slowed the connection to about 0.7 Mbps
                with 300ms of latency. Layout measurements come from the
                browser, not from eyeballing screenshots. I also read the terms,
                the return policy and the fee page.
              </p>
              <p>I have no connection to Mana Pool. Nobody asked me to do this.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
