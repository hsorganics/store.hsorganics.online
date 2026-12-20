// Component: ticker  (the scrolling strip under the hero)
const TICKER_ITEMS = [
  ["fa-leaf", "100% Organic"],
  ["fa-hand-holding-heart", "Handmade With Love"],
  ["fa-flask-vial", "Chemical Free"],
  ["fa-spa", "Skin Friendly"],
  ["fa-seedling", "Herbal Extracts"],
  ["fa-recycle", "Eco Friendly"],
];

const tickerGroup = (hidden) => `
  <ul class="ticker-group"${hidden ? ' aria-hidden="true"' : ""}>
    ${TICKER_ITEMS.map(([icon, text]) => `<li><i class="fa-solid ${icon}"></i>${text}</li>`).join("")}
  </ul>`;

registerComponent(
  "ticker",
  `
<div class="ticker" aria-label="Our promise">
  <div class="ticker-track">
    ${tickerGroup(false)}
    ${tickerGroup(true)}
  </div>
</div>
`,
);
