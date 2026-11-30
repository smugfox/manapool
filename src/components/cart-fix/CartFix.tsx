"use client";

import { useEffect, useRef, useState } from "react";
import {
  FEWEST,
  FREE_TRACKED_AT,
  HEALTHY,
  LETTER_SHIPPING,
  LOWEST,
  MASS_ENTRY,
  SEARCH_DONE_AT,
  SEARCH_STEPS,
  money,
  sellerSubtotal,
  totals,
  type Seller,
  type Totals,
} from "./data";
import { CART_FIX_CSS } from "./styles";

type Scenario = "mass" | "healthy";
type Phase = "checking" | "found" | "applied" | "dismissed";
type Choice = "lowest" | "fewest";

/* ---------------- shared cart pieces ---------------- */

function Summary({ t, emphasizeOptimize = false }: { t: Totals; emphasizeOptimize?: boolean }) {
  return (
    <div className="cf-summary">
      <h4>Order summary</h4>
      <dl>
        <div><dt>Items</dt><dd>{t.items}</dd></div>
        <div><dt>Packages</dt><dd>{t.packages}</dd></div>
        <div><dt>Subtotal</dt><dd>{money(t.subtotal)}</dd></div>
        <div><dt>Singles fee</dt><dd>{money(t.fee)}</dd></div>
        <div><dt>Shipping</dt><dd>{money(t.shipping)}</dd></div>
        <div className="cf-total"><dt>Total</dt><dd>{money(t.total)}</dd></div>
      </dl>
      <button type="button" className="cf-btn cf-primary" tabIndex={-1} aria-disabled="true">
        Checkout
      </button>
      {!emphasizeOptimize && (
        <button type="button" className="cf-btn cf-secondary" tabIndex={-1} aria-disabled="true">
          Optimize price
        </button>
      )}
    </div>
  );
}

function SellerBlock({ s }: { s: Seller }) {
  const sub = sellerSubtotal(s);
  const toFree = Math.max(0, FREE_TRACKED_AT - sub);
  return (
    <div className="cf-seller">
      <div className="cf-seller-name">{s.name}</div>
      {s.lines.map((l) => (
        <div className="cf-line" key={l.name}>
          <span className="cf-thumb" aria-hidden="true" />
          <span className="cf-line-main">
            <span className="cf-line-name">{l.name}</span>
            <span className="cf-line-set">
              {l.set} <span className={`cf-cond cf-${l.cond.toLowerCase()}`}>{l.cond}</span>
            </span>
          </span>
          <span className="cf-line-price">{money(l.price)}</span>
        </div>
      ))}
      <div className="cf-ship">Letter {money(LETTER_SHIPPING)}</div>
      {toFree > 0 && (
        <div className="cf-free">
          For free tracked shipping, spend {money(toFree)} more with this seller.
          <span className="cf-free-bar"><i style={{ width: `${(sub / FREE_TRACKED_AT) * 100}%` }} /></span>
        </div>
      )}
    </div>
  );
}

function SellerList({ sellers }: { sellers: Seller[] }) {
  const [open, setOpen] = useState(false);
  const shown = open ? sellers : sellers.slice(0, 3);
  const hidden = sellers.length - shown.length;
  return (
    <div className="cf-sellers">
      {shown.map((s) => (
        <SellerBlock s={s} key={s.name} />
      ))}
      {hidden > 0 && (
        <button type="button" className="cf-more" onClick={() => setOpen(true)}>
          Show {hidden} more sellers
        </button>
      )}
    </div>
  );
}

/* ---------------- the fix: shipping check + inline optimizer ---------------- */

function ShippingCheck({
  base,
  phase,
  elapsed,
  choice,
  setChoice,
  onApply,
  onKeep,
  onUndo,
  onReopen,
}: {
  base: Totals;
  phase: Phase;
  elapsed: number;
  choice: Choice;
  setChoice: (c: Choice) => void;
  onApply: () => void;
  onKeep: () => void;
  onUndo: () => void;
  onReopen: () => void;
}) {
  const lowest = totals(LOWEST);
  const fewest = totals(FEWEST);
  const picked = choice === "lowest" ? lowest : fewest;
  const saved = base.total - picked.total;

  if (phase === "applied") {
    return (
      <div className="cf-check cf-check-done" role="status">
        <p className="cf-check-title">
          You saved {money(saved)}.
        </p>
        <p>
          Your {base.items} cards now ship in {picked.packages}{" "}
          {picked.packages === 1 ? "package" : "packages"}. Shipping went from{" "}
          {money(base.shipping)} to {money(picked.shipping)}.
        </p>
        <button type="button" className="cf-link" onClick={onUndo}>
          Undo
        </button>
      </div>
    );
  }

  if (phase === "dismissed") {
    return (
      <div className="cf-check cf-check-min">
        <p>
          Shipping is more than your cards.{" "}
          <button type="button" className="cf-link" onClick={onReopen}>
            Show cheaper options
          </button>
        </p>
      </div>
    );
  }

  const step = [...SEARCH_STEPS].reverse().find((s) => elapsed >= s.at);

  return (
    <div className="cf-check" role="region" aria-label="Shipping check">
      <p className="cf-check-title">Shipping costs more than your cards</p>
      <p>
        {money(base.shipping)} to ship {money(base.subtotal)} of cards. Your{" "}
        {base.items} cards come from {base.packages} sellers, and each one ships
        separately.
      </p>

      <div aria-live="polite">
        {phase === "checking" ? (
          <div className="cf-searching">
            <span className="cf-progress">
              <i style={{ width: `${Math.min(100, (elapsed / SEARCH_DONE_AT) * 100)}%` }} />
            </span>
            <span>
              Finding fewer packages
              {step ? `. Best so far: ${money(step.total)} in ${step.label}.` : "."}
            </span>
          </div>
        ) : (
          <fieldset className="cf-options">
            <legend className="cf-sr">Choose a cheaper cart</legend>
            {(
              [
                ["lowest", "Lowest price", lowest],
                ["fewest", "Fewest packages", fewest],
              ] as const
            ).map(([key, label, t]) => (
              <label key={key} className={`cf-option ${choice === key ? "is-on" : ""}`}>
                <input
                  type="radio"
                  name="cf-choice"
                  checked={choice === key}
                  onChange={() => setChoice(key)}
                />
                <span className="cf-option-main">
                  <span className="cf-option-label">{label}</span>
                  <span className="cf-option-meta">
                    {t.packages} {t.packages === 1 ? "package" : "packages"}, {money(t.shipping)} shipping
                  </span>
                </span>
                <span className="cf-option-price">
                  {money(t.total)}
                  <span className="cf-option-save">Save {money(base.total - t.total)}</span>
                </span>
              </label>
            ))}
            <p className="cf-note">Same cards, minimum condition LP. Some come from different printings.</p>
            <div className="cf-actions">
              <button type="button" className="cf-btn cf-primary" onClick={onApply}>
                Use this cart
              </button>
              <button type="button" className="cf-btn cf-secondary" onClick={onKeep}>
                Keep my cart
              </button>
            </div>
          </fieldset>
        )}
      </div>
    </div>
  );
}

function CartAfter({ scenario, runKey }: { scenario: Scenario; runKey: number }) {
  const base = scenario === "mass" ? MASS_ENTRY : HEALTHY;
  const baseT = totals(base);
  const triggered = baseT.shipping > baseT.subtotal;

  const [phase, setPhase] = useState<Phase>("checking");
  const [elapsed, setElapsed] = useState(0);
  const [choice, setChoice] = useState<Choice>("lowest");
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Reset when the scenario changes or Replay is pressed.
  useEffect(() => {
    setPhase("checking");
    setElapsed(0);
    setChoice("lowest");
    setStarted(false);
  }, [scenario, runKey]);

  // Start the search once the cart is on screen, so a reader sees it happen.
  useEffect(() => {
    if (started || !triggered) return;
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setStarted(true);
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setStarted(true);
          io.disconnect();
        }
      },
      // the cart is taller than most screens, so trigger on its top edge entering view
      { threshold: 0, rootMargin: "0px 0px -25% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [started, triggered, scenario, runKey]);

  // Simulated search timing, matching how the live optimizer reports interim results.
  useEffect(() => {
    if (!started || phase !== "checking") return;
    const t0 = performance.now();
    const id = window.setInterval(() => {
      const e = performance.now() - t0;
      setElapsed(e);
      if (e >= SEARCH_DONE_AT) {
        window.clearInterval(id);
        setPhase("found");
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [started, phase]);

  const current = phase === "applied" ? (choice === "lowest" ? LOWEST : FEWEST) : base;
  const t = totals(current);

  return (
    <div className="cf-cart" ref={ref}>
      <div className="cf-cart-head">
        <h3>Cart</h3>
        <span>{t.items} items</span>
      </div>
      {triggered && (
        <ShippingCheck
          base={baseT}
          phase={phase}
          elapsed={elapsed}
          choice={choice}
          setChoice={setChoice}
          onApply={() => setPhase("applied")}
          onKeep={() => setPhase("dismissed")}
          onUndo={() => setPhase("found")}
          onReopen={() => setPhase("found")}
        />
      )}
      <Summary t={t} emphasizeOptimize={triggered && phase !== "dismissed"} />
      <SellerList sellers={current} key={`${scenario}-${phase === "applied" ? choice : "base"}-${runKey}`} />
    </div>
  );
}

function CartBefore({ scenario }: { scenario: Scenario }) {
  const sellers = scenario === "mass" ? MASS_ENTRY : HEALTHY;
  const t = totals(sellers);
  return (
    <div className="cf-cart">
      <div className="cf-cart-head">
        <h3>Cart</h3>
        <span>{t.items} items</span>
      </div>
      <Summary t={t} />
      <SellerList sellers={sellers} key={scenario} />
    </div>
  );
}

/* ---------------- the comparison ---------------- */

export default function CartFix() {
  const [scenario, setScenario] = useState<Scenario>("mass");
  const [tab, setTab] = useState<"before" | "after">("after");
  const [runKey, setRunKey] = useState(0);

  return (
    <div className="cf-root">
      <style dangerouslySetInnerHTML={{ __html: CART_FIX_CSS }} />

      <div className="cf-controls">
        <div className="cf-seg" role="group" aria-label="Cart to show">
          <button type="button" aria-pressed={scenario === "mass"} onClick={() => setScenario("mass")}>
            12 cards, 12 sellers
          </button>
          <button type="button" aria-pressed={scenario === "healthy"} onClick={() => setScenario("healthy")}>
            4 cards, 1 seller
          </button>
        </div>
        <button type="button" className="cf-replay" onClick={() => setRunKey((k) => k + 1)}>
          Replay
        </button>
      </div>

      <div className="cf-tabs" role="tablist" aria-label="Before or after">
        <button type="button" role="tab" aria-selected={tab === "before"} onClick={() => setTab("before")}>
          Today
        </button>
        <button type="button" role="tab" aria-selected={tab === "after"} onClick={() => setTab("after")}>
          With the fix
        </button>
      </div>

      <div className="cf-compare" data-tab={tab}>
        <section className="cf-pane cf-pane-before" aria-label="Today">
          <p className="cf-pane-label">Today</p>
          <CartBefore scenario={scenario} />
        </section>
        <section className="cf-pane cf-pane-after" aria-label="With the fix">
          <p className="cf-pane-label">With the fix</p>
          <CartAfter scenario={scenario} runKey={runKey} />
        </section>
      </div>

      <p className="cf-rule">
        {scenario === "mass"
          ? "The check appears when shipping is more than the card subtotal. The cart already has both numbers."
          : "Shipping here is less than the cards, so the check stays hidden and the cart looks like it does today."}
      </p>
    </div>
  );
}
