// Bundles the cart prototype into one self-contained HTML file (no network needed).
// Usage: node scripts/build-standalone.mjs
import { build } from "esbuild";
import { mkdirSync, writeFileSync } from "node:fs";

const result = await build({
  entryPoints: ["src/standalone/cart-fix.tsx"],
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  jsx: "automatic",
  target: "es2019",
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "none",
});
const js = result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cart shipping check, before and after</title>
<style>
  :root { --ink:#1b2433; --muted:#47586c; --bg:#eef2f7; --line:#cbd7e5; color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--ink);
         font: 400 16px/1.6 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  .sa-wrap { max-width: 1040px; margin: 0 auto; padding: 48px 16px 80px; }
  .sa-kicker { margin:0 0 16px; font-size:14px; color:var(--muted); }
  h1 { margin:0 0 12px; font-size: clamp(28px, 5vw, 40px); line-height:1.15; letter-spacing:-0.02em; max-width:22ch; }
  .sa-lede { margin:0 0 32px; color:var(--muted); max-width:62ch; }
  h2 { margin:48px 0 8px; font-size:22px; letter-spacing:-0.01em; }
  ul { padding:0; margin:0; list-style:none; max-width:66ch; }
  li { padding:14px 0; border-top:1px solid var(--line); color:var(--muted); }
  li b { color:var(--ink); font-weight:600; }
  .sa-fine { margin-top:24px; font-size:14px; color:var(--muted); max-width:66ch; }
</style>
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>
`;

mkdirSync("deliverables", { recursive: true });
writeFileSync("deliverables/mana-pool-cart-fix.html", html);
console.log(`wrote deliverables/mana-pool-cart-fix.html (${(html.length / 1024).toFixed(0)} KB)`);
