/* Scoped styles for the cart prototype. Kept as a string so the same component
   renders inside the Next app and in the standalone HTML file.
   The carts are drawn in a plain marketplace style (white panels, system font,
   one blue) so the fix reads as part of the store, not part of the audit. */
export const CART_FIX_CSS = `
.cf-root{
  --cf-ink:#111827; --cf-muted:#6b7280; --cf-line:#e5e7eb; --cf-bg:#f3f4f6; --cf-panel:#ffffff;
  --cf-blue:#1e40af; --cf-blue-hover:#1e3a8a; --cf-blue-soft:#eef2ff;
  --cf-green:#15803d; --cf-amber:#b45309; --cf-amber-soft:#fffbeb; --cf-amber-line:#f2c46d;
  font: 400 14px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: var(--cf-ink);
  color-scheme: light;
}
.cf-root *{box-sizing:border-box}
.cf-root button{font:inherit}
.cf-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* controls */
.cf-controls{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:16px}
.cf-seg{display:inline-flex;border:1px solid #cbd5e1;background:#fff;border-radius:6px;overflow:hidden}
.cf-seg button{border:0;background:none;padding:8px 14px;color:#334155;cursor:pointer}
.cf-seg button+button{border-left:1px solid #cbd5e1}
.cf-seg button[aria-pressed="true"]{background:var(--cf-blue);color:#fff}
.cf-replay{margin-left:auto;border:1px solid #cbd5e1;background:#fff;border-radius:6px;padding:8px 14px;color:#334155;cursor:pointer}
.cf-replay:hover,.cf-seg button:hover{background:#f8fafc}
.cf-seg button[aria-pressed="true"]:hover{background:var(--cf-blue-hover)}
.cf-root :focus-visible{outline:2px solid var(--cf-blue);outline-offset:2px}

.cf-tabs{display:none}

/* comparison */
.cf-compare{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start}
.cf-pane{min-width:0}
.cf-pane-label{font-weight:600;font-size:13px;color:#334155;margin:0 0 8px;display:flex;align-items:center;gap:8px}
.cf-pane-label::before{content:"";width:9px;height:9px;background:#94a3b8}
.cf-pane-after .cf-pane-label::before{background:var(--cf-green)}

.cf-cart{background:var(--cf-bg);border:1px solid var(--cf-line);border-radius:8px;padding:16px}
.cf-cart-head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.cf-cart-head h3{margin:0;font-size:20px;font-weight:700;letter-spacing:0}
.cf-cart-head span{color:var(--cf-muted)}

/* summary */
.cf-summary{background:var(--cf-panel);border:1px solid var(--cf-line);border-radius:8px;padding:14px 16px 16px}
.cf-summary h4{margin:0 0 8px;font-size:15px;font-weight:600}
.cf-summary dl{margin:0 0 14px}
.cf-summary dl>div{display:flex;justify-content:space-between;padding:5px 0;border-top:1px solid #f1f5f9}
.cf-summary dt{color:#374151}
.cf-summary dd{margin:0;font-variant-numeric:tabular-nums}
.cf-summary .cf-total{border-top:1px solid var(--cf-line);padding-top:8px;margin-top:2px}
.cf-summary .cf-total dt,.cf-summary .cf-total dd{font-weight:700;font-size:16px}
.cf-btn{display:block;width:100%;border-radius:6px;padding:9px 14px;font-weight:600;cursor:pointer;text-align:center}
.cf-btn+.cf-btn{margin-top:8px}
.cf-primary{background:var(--cf-blue);color:#fff;border:1px solid var(--cf-blue)}
.cf-primary:hover{background:var(--cf-blue-hover)}
.cf-secondary{background:#fff;color:var(--cf-ink);border:1px solid #d1d5db}
.cf-secondary:hover{background:#f9fafb}
.cf-summary .cf-btn[aria-disabled="true"]{cursor:default}

/* sellers */
.cf-sellers{margin-top:12px;display:grid;gap:10px}
.cf-seller{background:var(--cf-panel);border:1px solid var(--cf-line);border-radius:8px;padding:12px 14px}
.cf-seller-name{font-weight:600;margin-bottom:6px}
.cf-line{display:flex;gap:10px;align-items:center;padding:6px 0;border-top:1px solid #f3f4f6}
.cf-thumb{width:26px;height:36px;border-radius:3px;background:linear-gradient(150deg,#cbd5e1,#94a3b8);flex:none}
.cf-line-main{display:flex;flex-direction:column;min-width:0;flex:1}
.cf-line-name{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cf-line-set{color:var(--cf-muted);font-size:12.5px}
.cf-cond{display:inline-block;font-size:11px;font-weight:600;padding:0 5px;border-radius:3px;margin-left:4px}
.cf-nm{background:#dbeafe;color:#1e40af}
.cf-lp{background:#dcfce7;color:#166534}
.cf-line-price{font-weight:600;font-variant-numeric:tabular-nums}
.cf-ship{margin-top:6px;padding-top:8px;border-top:1px solid #f3f4f6;font-size:13px;color:#374151}
.cf-free{margin-top:4px;font-size:12.5px;color:var(--cf-green)}
.cf-free-bar{display:block;width:120px;height:5px;background:#e5e7eb;border-radius:3px;margin-top:5px;overflow:hidden}
.cf-free-bar i{display:block;height:100%;background:#22c55e}
.cf-more{border:1px dashed #cbd5e1;background:#fff;border-radius:8px;padding:10px;color:var(--cf-blue);cursor:pointer;font-weight:500}
.cf-more:hover{background:#f8fafc}

/* the shipping check */
.cf-check{background:var(--cf-amber-soft);border:1px solid var(--cf-amber-line);border-left:4px solid var(--cf-amber);border-radius:8px;padding:14px 16px;margin-bottom:12px}
.cf-check p{margin:0}
.cf-check p+p,.cf-check p+div{margin-top:6px}
.cf-check-title{font-weight:700;font-size:15px;color:#78350f}
.cf-searching{display:flex;flex-direction:column;gap:8px;margin-top:12px;color:#374151}
.cf-progress{display:block;height:6px;background:#fde7b0;border-radius:3px;overflow:hidden}
.cf-progress i{display:block;height:100%;background:var(--cf-amber);transition:width .1s linear}
.cf-options{border:0;margin:12px 0 0;padding:0;display:grid;gap:8px}
.cf-option{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px;cursor:pointer}
.cf-option.is-on{border-color:var(--cf-blue);box-shadow:0 0 0 1px var(--cf-blue)}
.cf-option input{accent-color:var(--cf-blue);margin:0}
.cf-option-main{display:flex;flex-direction:column;flex:1;min-width:0}
.cf-option-label{font-weight:600}
.cf-option-meta{color:var(--cf-muted);font-size:12.5px}
.cf-option-price{display:flex;flex-direction:column;align-items:flex-end;font-weight:700;font-size:16px;font-variant-numeric:tabular-nums}
.cf-option-save{font-size:12px;font-weight:600;color:var(--cf-green)}
.cf-note{font-size:12.5px;color:var(--cf-muted)}
.cf-actions{display:flex;gap:8px;margin-top:4px}
.cf-actions .cf-btn{width:auto;flex:1}
.cf-actions .cf-btn+.cf-btn{margin-top:0}
.cf-link{border:0;background:none;padding:0;color:var(--cf-blue);font-weight:600;cursor:pointer;text-decoration:underline;text-underline-offset:2px}
.cf-check-done{background:#f0fdf4;border-color:#a7e3bd;border-left-color:var(--cf-green)}
.cf-check-done .cf-check-title{color:#14532d}
.cf-check-done .cf-link{margin-top:8px}
.cf-check-min{padding:10px 14px}

.cf-rule{margin:14px 0 0;font-size:13px;color:inherit;opacity:.8}

@media (max-width: 860px){
  .cf-tabs{display:flex;border:1px solid #cbd5e1;border-radius:6px;overflow:hidden;margin-bottom:12px;background:#fff}
  .cf-tabs button{flex:1;border:0;background:none;padding:9px;color:#334155;cursor:pointer;font-weight:500}
  .cf-tabs button[aria-selected="true"]{background:#0f172a;color:#fff}
  .cf-compare{grid-template-columns:1fr}
  .cf-compare[data-tab="before"] .cf-pane-after,
  .cf-compare[data-tab="after"] .cf-pane-before{display:none}
  .cf-pane-label{display:none}
  .cf-replay{margin-left:0}
}
@media (prefers-reduced-motion: reduce){ .cf-progress i{transition:none} }
`;
