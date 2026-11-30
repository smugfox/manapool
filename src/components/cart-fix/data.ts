/* Cart data for the before/after prototype.
   Totals match the live cart and optimizer results from 30 Nov 2026:
     Mass entry cart: 12 packages, $11.96 cards, $16.20 shipping, $0.50 fee, $28.66 total
     Lowest price:     3 packages, $12.89 cards,  $4.05 shipping, $0.54 fee, $17.48 total
     Fewest packages:  1 package,  $15.70 cards,  $1.35 shipping, $0.66 fee, $17.71 total
   The per-card prices and seller names are illustrative; only the totals are real. */

export type Line = { name: string; set: string; cond: "NM" | "LP"; price: number };
export type Seller = { name: string; lines: Line[] };

export const LETTER_SHIPPING = 1.35;
export const FEE_RATE = 0.042;
export const FREE_TRACKED_AT = 60;

const r2 = (n: number) => Math.round(n * 100) / 100;

export function totals(sellers: Seller[]) {
  const subtotal = r2(sellers.reduce((s, x) => s + x.lines.reduce((a, l) => a + l.price, 0), 0));
  const items = sellers.reduce((s, x) => s + x.lines.length, 0);
  const packages = sellers.length;
  const shipping = r2(packages * LETTER_SHIPPING);
  const fee = r2(subtotal * FEE_RATE);
  const total = r2(subtotal + shipping + fee);
  return { subtotal, items, packages, shipping, fee, total };
}
export type Totals = ReturnType<typeof totals>;

export const money = (n: number) => `$${n.toFixed(2)}`;
export const sellerSubtotal = (s: Seller) => r2(s.lines.reduce((a, l) => a + l.price, 0));

/* What Mass entry produced: every card from a different seller. */
export const MASS_ENTRY: Seller[] = [
  { name: "Northgate Games", lines: [{ name: "Sol Ring", set: "Commander Masters", cond: "LP", price: 1.18 }] },
  { name: "Tidewater Cards", lines: [{ name: "Arcane Signet", set: "Commander Legends", cond: "NM", price: 0.62 }] },
  { name: "Copper Dragon TCG", lines: [{ name: "Command Tower", set: "Commander 2021", cond: "NM", price: 0.28 }] },
  { name: "Mesa Collectibles", lines: [{ name: "Swords to Plowshares", set: "Commander Masters", cond: "LP", price: 1.6 }] },
  { name: "Lakeshore Hobby", lines: [{ name: "Counterspell", set: "Dominaria Remastered", cond: "NM", price: 1.05 }] },
  { name: "Pine Street Cards", lines: [{ name: "Lightning Greaves", set: "Commander Masters", cond: "NM", price: 2.1 }] },
  { name: "Old Mill Games", lines: [{ name: "Swiftfoot Boots", set: "Commander 2021", cond: "LP", price: 1.45 }] },
  { name: "Redrock TCG", lines: [{ name: "Path to Exile", set: "Double Masters", cond: "LP", price: 1.7 }] },
  { name: "Harbor Light Cards", lines: [{ name: "Fellwar Stone", set: "Commander Legends", cond: "NM", price: 0.55 }] },
  { name: "Blue Heron Games", lines: [{ name: "Exotic Orchard", set: "Commander 2021", cond: "LP", price: 0.15 }] },
  { name: "Foxglove Cards", lines: [{ name: "Cultivate", set: "Commander Masters", cond: "NM", price: 0.36 }] },
  { name: "Summit Singles", lines: [{ name: "Beast Within", set: "Commander Legends", cond: "NM", price: 0.92 }] },
];

/* Optimizer: lowest price. */
export const LOWEST: Seller[] = [
  {
    name: "Summit Singles",
    lines: [
      { name: "Sol Ring", set: "Commander Masters", cond: "NM", price: 1.25 },
      { name: "Arcane Signet", set: "Commander Legends", cond: "NM", price: 0.7 },
      { name: "Command Tower", set: "Commander 2021", cond: "NM", price: 0.3 },
      { name: "Swords to Plowshares", set: "Commander Masters", cond: "NM", price: 1.75 },
    ],
  },
  {
    name: "Northgate Games",
    lines: [
      { name: "Counterspell", set: "Dominaria Remastered", cond: "NM", price: 1.1 },
      { name: "Lightning Greaves", set: "Commander Masters", cond: "NM", price: 2.2 },
      { name: "Swiftfoot Boots", set: "Commander 2021", cond: "LP", price: 1.5 },
      { name: "Path to Exile", set: "Double Masters", cond: "LP", price: 1.8 },
    ],
  },
  {
    name: "Copper Dragon TCG",
    lines: [
      { name: "Fellwar Stone", set: "Commander Legends", cond: "NM", price: 0.6 },
      { name: "Exotic Orchard", set: "Commander 2021", cond: "NM", price: 0.25 },
      { name: "Cultivate", set: "Commander Masters", cond: "NM", price: 0.45 },
      { name: "Beast Within", set: "Commander Legends", cond: "NM", price: 0.99 },
    ],
  },
];

/* Optimizer: fewest packages. */
export const FEWEST: Seller[] = [
  {
    name: "Summit Singles",
    lines: [
      { name: "Sol Ring", set: "Commander Masters", cond: "NM", price: 1.5 },
      { name: "Arcane Signet", set: "Commander Legends", cond: "NM", price: 0.85 },
      { name: "Command Tower", set: "Commander 2021", cond: "NM", price: 0.4 },
      { name: "Swords to Plowshares", set: "Commander Masters", cond: "NM", price: 2.1 },
      { name: "Counterspell", set: "Dominaria Remastered", cond: "NM", price: 1.35 },
      { name: "Lightning Greaves", set: "Commander Masters", cond: "NM", price: 2.6 },
      { name: "Swiftfoot Boots", set: "Commander 2021", cond: "NM", price: 1.85 },
      { name: "Path to Exile", set: "Double Masters", cond: "NM", price: 2.2 },
      { name: "Fellwar Stone", set: "Commander Legends", cond: "NM", price: 0.8 },
      { name: "Exotic Orchard", set: "Commander 2021", cond: "NM", price: 0.35 },
      { name: "Cultivate", set: "Commander Masters", cond: "NM", price: 0.6 },
      { name: "Beast Within", set: "Commander Legends", cond: "NM", price: 1.1 },
    ],
  },
];

/* A cart where shipping is already fine: the banner should not appear. */
export const HEALTHY: Seller[] = [
  {
    name: "Summit Singles",
    lines: [
      { name: "Sol Ring", set: "Commander Masters", cond: "NM", price: 1.25 },
      { name: "Swords to Plowshares", set: "Commander Masters", cond: "NM", price: 1.75 },
      { name: "Lightning Greaves", set: "Commander Masters", cond: "NM", price: 2.2 },
      { name: "Path to Exile", set: "Double Masters", cond: "LP", price: 1.8 },
    ],
  },
];

/* The interim results the optimizer reports while it searches, like the live one does. */
export const SEARCH_STEPS = [
  { at: 500, label: "5 packages", total: 19.92 },
  { at: 1100, label: "1 package", total: 17.71 },
];
export const SEARCH_DONE_AT = 1700;
