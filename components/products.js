// Component: products
// (The product list itself lives in data/products.js)

const formatPrice = (p) => "₹" + p.price.toLocaleString("en-IN");

// "Add to Cart" button that turns into a quantity stepper once the product is in the cart
// (the switch is done in js/cart.js by toggling the .in-cart class)
function cartControl(id) {
  return `
    <div class="cart-ctl" data-id="${id}">
      <button type="button" class="add-btn" data-add="${id}">
        <i class="fa-solid fa-cart-plus"></i> Add to Cart
      </button>
      ${stepperHTML(id, 1)}
    </div>`;
}

function productCard(p, id) {
  const price = formatPrice(p);
  const safeName = p.name.replace(/&/g, "&amp;");
  const attrName = p.name.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

  return `
    <article class="flip-card">
      <div class="flip-inner">

        <!-- FRONT -->
        <div class="flip-face flip-front">
          <div class="pc-media">
            <img src="${p.image}" alt="${attrName}" loading="lazy" />
            <button type="button" class="info-btn" data-flip aria-expanded="false"
              aria-label="Show details for ${attrName}">
              <i class="fa-solid fa-info"></i>
            </button>
          </div>
          <div class="pc-body">
            <h3>${safeName}</h3>
            <p>${p.description}</p>
            <div class="pc-foot">
              <span class="pc-price">${price}</span>
              ${cartControl(id)}
            </div>
          </div>
        </div>

        <!-- BACK -->
        <div class="flip-face flip-back">
          <button type="button" class="flip-close" data-flip aria-expanded="false"
            aria-label="Back to ${attrName}">
            <i class="fa-solid fa-rotate-left"></i>
          </button>
          <span class="pb-label">Product details</span>
          <h3>${safeName}</h3>
          <p class="pb-desc">${p.description}</p>
          <ul class="pb-list">
            ${p.features.map((f) => `<li><i class="fa-solid fa-check"></i>${f.replace(/&/g, "&amp;")}</li>`).join("")}
          </ul>
          <div class="pb-foot">
            <span class="pc-price">${price}</span>
            ${cartControl(id)}
          </div>
        </div>

      </div>
    </article>`;
}

registerComponent(
  "products",
  `
<section class="products reveal" id="products">
  <div class="container">
    <span class="eyebrow">Our Collection</span>
    <h2 class="section-title">Featured Products</h2>
    <p class="section-subtitle">
      Discover our most loved herbal care products made with nature's finest
      ingredients. Tap <i class="fa-solid fa-circle-info"></i> on any card to see the full details.
    </p>

    <div class="pc-grid">
      ${PRODUCTS.map((p, i) => productCard(p, i)).join("")}
    </div>
  </div>
</section>
`,
);
