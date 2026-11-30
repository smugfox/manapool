/* Scoped styles for the cart prototype. Kept as a string so the same component
   renders inside the Next app and in the standalone HTML file.
   The carts are drawn in a plain marketplace style (white panels, system font,
   one blue) so the fix reads as part of the store, not part of the audit. */
export const CART_FIX_CSS = `
.cf-root{
  --cf-ink:#111827; --cf-muted:#6b7280; --cf-line:#e5e7eb; --cf-bg:#f3f4f6; --cf-panel:#ffffff;
  --cf-blue:#1e40af; --cf-blue-hover:#1e3a8a;
  --cf-green:#15803d; --cf-ship:#B42318; --cf-cards:#94a3b8;
  font: 400 14px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: var(--cf-ink);
  color-scheme: light;
}
.cf-root *{box-sizing:border-box}
.cf-root button{font:inherit}
.cf-root p{margin:0}
.cf-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.cf-root :focus-visible{outline:2px solid var(--cf-blue);outline-offset:2px}

/* controls: one style for every toggle */
.cf-controls{display:flex;align-items:center;gap:10px;margin-bottom:18px;flex-wrap:wrap}
.cf-controls-label{font-size:13px;color:var(--cf-muted)}
.cf-seg{display:inline-flex;border:1px solid #cbd5e1;background:#fff;border-radius:6px;overflow:hidden}
.cf-seg button{border:0;background:none;padding:7px 12px;color:#334155;cursor:pointer;white-space:nowrap}
.cf-seg button+button{border-left:1px solid #cbd5e1}
.cf-seg button[aria-pressed="true"],.cf-seg button[aria-selected="true"]{background:var(--cf-ink);color:#fff}
.cf-seg button:hover{background:#f8fafc}
.cf-seg button[aria-pressed="true"]:hover,.cf-seg button[aria-selected="true"]:hover{background:#1f2937}
.cf-replay{margin-left:auto;border:0;background:none;padding:7px 2px;color:#334155;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.cf-tabs{display:none}

/* comparison */
.cf-compare{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:stretch}
.cf-pane{min-width:0;display:flex;flex-direction:column}
.cf-pane>.cf-cart{flex:1}
.cf-pane-label{font-weight:600;font-size:15px;color:var(--cf-ink);margin:0 0 10px !important}
.cf-pane-before .cf-pane-label{color:var(--cf-muted)}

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
.cf-collapsed{margin-top:12px;width:100%;display:flex;justify-content:space-between;align-items:center;background:var(--cf-panel);border:1px solid var(--cf-line);border-radius:8px;padding:11px 14px;cursor:pointer;color:var(--cf-ink);text-align:left}
.cf-collapsed:hover{background:#f9fafb}
.cf-collapsed-act{color:var(--cf-blue);font-weight:500}

/* the shipping check */
.cf-check{background:#fff;border:1px solid #d6d9df;border-radius:8px;padding:16px;margin-bottom:12px;box-shadow:0 1px 2px rgba(17,24,39,.06)}
.cf-check-title{font-weight:700;font-size:16px;color:var(--cf-ink)}
.cf-check-body{margin-top:10px !important;color:#374151}
.cf-bars{margin-top:12px;display:grid;gap:6px}
.cf-bars>div{display:grid;grid-template-columns:64px 1fr 64px;align-items:center;gap:10px;font-size:13px;color:#374151}
.cf-bars i{display:block;height:10px;border-radius:2px;background:var(--cf-cards);min-width:4px}
.cf-bars .is-ship i{background:var(--cf-ship)}
.cf-bars b{text-align:right;font-variant-numeric:tabular-nums;font-weight:600;color:var(--cf-ink)}
.cf-searching{display:flex;flex-direction:column;gap:8px;margin-top:14px;color:#374151}
.cf-progress{display:block;height:4px;background:#e5e7eb;border-radius:2px;overflow:hidden}
.cf-progress i{display:block;height:100%;background:var(--cf-blue);transition:width .1s linear}
.cf-options{border:0;margin:14px 0 0;padding:0;display:grid;gap:8px;min-width:0}
.cf-option{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px;cursor:pointer}
.cf-option.is-on{border-color:var(--cf-blue);box-shadow:0 0 0 1px var(--cf-blue)}
.cf-option input{accent-color:var(--cf-blue);margin:0}
.cf-option-main{display:flex;flex-direction:column;flex:1;min-width:0}
.cf-option-label{font-weight:600}
.cf-option-meta{color:var(--cf-muted);font-size:12.5px}
.cf-option-price{font-weight:700;font-size:17px;font-variant-numeric:tabular-nums}
.cf-note{font-size:12.5px;color:var(--cf-muted)}
.cf-actions{display:flex;gap:8px;margin-top:4px}
.cf-actions .cf-primary{flex:1}
.cf-actions .cf-secondary{width:auto;flex:none}
.cf-actions .cf-btn+.cf-btn{margin-top:0}
.cf-link{border:0;background:none;padding:0;color:var(--cf-blue);font-weight:600;cursor:pointer;text-decoration:underline;text-underline-offset:2px}
.cf-check-done .cf-check-title{color:var(--cf-green)}
.cf-check-min{padding:10px 14px;box-shadow:none}
.cf-quiet{margin:0 0 12px !important;padding:10px 14px;border:1px dashed #cbd5e1;border-radius:8px;color:var(--cf-muted);font-size:13px}

@media (max-width: 860px){
  .cf-tabs{display:flex;width:100%;margin-bottom:12px;border:0;border-bottom:1px solid #cbd5e1;border-radius:0;background:none;gap:20px}
  .cf-tabs button,.cf-tabs button+button{flex:none;border:0;padding:8px 0;background:none;color:var(--cf-muted);border-bottom:2px solid transparent;margin-bottom:-1px}
  .cf-tabs button[aria-selected="true"],.cf-tabs button[aria-selected="true"]:hover{background:none;color:var(--cf-ink);border-bottom-color:var(--cf-ink);font-weight:600}
  .cf-compare{grid-template-columns:1fr}
  .cf-compare[data-tab="before"] .cf-pane-after,
  .cf-compare[data-tab="after"] .cf-pane-before{display:none}
  .cf-pane-label{display:none}
  .cf-controls-label{display:none}
  .cf-controls .cf-seg{flex:1}
  .cf-controls .cf-seg button{flex:1;padding:7px 8px}
}
@media (prefers-reduced-motion: reduce){ .cf-progress i{transition:none} }
`;
