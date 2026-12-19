// Component: products
//
// >>> EDIT YOUR PRODUCTS HERE <<<
// Every card, the flip-side details and the enquiry-form drop-down are all
// generated from this one list.
//
// TODO: the prices below are PLACEHOLDERS - replace them with your real prices.
// Set `from: true` to show "From ₹..." (useful for products with variants).
const PRODUCTS = [
  {
    name: "Organic Herbal Soap",
    image: "img/organicherbalsoap.png",
    price: 149,
    description:
      "Deep cleansing soap enriched with herbal extracts and nourishing oils.",
    features: ["Tan & Acne Removal", "Healthy & Brighter Skin", "Handmade Quality"],
  },
  {
    name: "Bridal, Normal & Practice Mehndi Cones",
    image: "img/mehndi.png",
    price: 35,
    from: false,
    description:
      "Rich colour formula prepared using carefully selected henna leaves.",
    features: ["Dark Stain", "Chemical Free", "Long Lasting"],
  },
  {
    name: "Organic Shampoo Bar",
    image: "img/shampoobar.png",
    price: 199,
    description:
      "Eco-conscious shampoo bar for healthy, shiny and stronger hair.",
    features: ["Reduces Hair Fall", "Shiny Hair", "Supports Hair Growth"],
  },
  {
    name: "Uptan Face Pack",
    image: "img/ubtan.jpeg",
    price: 69,
    description:
      "Absorbs excess oil and deeply cleanses, giving you clear, hydrated and glowing skin.",
    features: [
      "Reduces Pigmentation and Oil",
      "Even Tone Skin",
      "Suitable for Kids, Adults and all Skin Types",
    ],
  },
  {
    name: "Halal Nail Paint",
    image: "img/nailpaint.png",
    price: 49,
    description:
      "Breathable paint for beautiful, vibrant and well-groomed nails. Not a nail polish but Mehndi.",
    features: ["Chemical Free", "Washable With Water", "Quick Color Application"],
  },
  {
    name: "Hair Growth Pack",
    image: "img/hairgrowthpack.jpeg",
    price: 249,
    description:
      "Nourishing hair care pack designed to strengthen hair roots and support healthy, thicker-looking hair.",
    features: [
      "Helps Reduce Hair Fall",
      "Supports Hair Growth",
      "Strengthens Hair Roots",
    ],
  },
  {
    // TODO: this card previously had the Hair Growth Pack text copied into it.
    // The wording below is a placeholder - please replace it with your own.
    name: "Lip Tint and Blush",
    image: "img/liptintandblush.png",
    price: 99,
    description:
      "A soft, natural-looking colour that works beautifully on both lips and cheeks.",
    features: ["Doubles as Lip Tint and Blush", "Easy to Blend", "Natural-looking Colour"],
  },
];

const formatPrice = (p) => "₹" + p.price.toLocaleString("en-IN");

function productCard(p) {
  const price = `${p.from ? '<small>From</small> ' : ""}${formatPrice(p)}`;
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
              <a href="#enquiry" class="pc-enquire js-enquire" data-product="${attrName}">
                Order Now <i class="fa-solid fa-arrow-right"></i>
              </a>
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
            <a href="#enquiry" class="pb-enquire js-enquire" data-product="${attrName}">
              Order Now <i class="fa-solid fa-arrow-right"></i>
            </a>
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
      ${PRODUCTS.map(productCard).join("")}
    </div>
  </div>
</section>
`,
);
