// Component: testimonials
//
// >>> ADD YOUR REAL CUSTOMER REVIEWS HERE <<<
// Copy one line, paste it below the others, and fill in the customer's name,
// the product (must match a product name in data/products.js) and their words:
//
//   { name: "Customer Name", product: "Organic Herbal Soap", text: "Their review..." },
//
// - The round avatar shows the first letter of the first word and the first letter of
//   the last word of the name ("Riya M." -> "RM").
// - Filter buttons ("All", "Organic Herbal Soap", ...) appear automatically for every
//   product that has at least one review.
// - With more than 3 reviews the cards become a slider with arrows and auto-slide.
const REVIEWS = [
  {
    name: "Riya M.",
    product: "Organic Herbal Soap",
    text: "The soap feels luxurious and natural. My skin feels soft after every wash.",
  },
  {
    name: "Ankit P.",
    product: "Organic Shampoo Bar",
    text: "Best herbal shampoo bar I have used. Hair feels stronger and healthier.",
  },
  {
    name: "Neha S.",
    product: "Bridal, Normal & Practice Mehndi Cones",
    text: "The mehndi cone gives amazing colour and smooth application.",
  },
];

function initials(name) {
  const words = name.replace(/[^\p{L}\s]/gu, "").trim().split(/\s+/);
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

const escapeHtml = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

registerComponent(
  "testimonials",
  `
<section class="testimonials reveal" id="reviews">
  <!-- soft floating review shapes drifting in the background (decorative only) -->
  <div class="tm-bg" aria-hidden="true">
    <span class="ghost g1"><i class="fa-solid fa-quote-left"></i><b></b><b></b></span>
    <span class="ghost g2"><em>★★★★★</em><b></b><b></b></span>
    <span class="ghost g3"><i class="fa-solid fa-quote-left"></i><b></b><b></b></span>
    <span class="ghost g4"><em>★★★★★</em><b></b><b></b></span>
    <span class="ghost g5"><i class="fa-solid fa-quote-left"></i><b></b><b></b></span>
    <span class="ghost g6"><em>★★★★★</em><b></b><b></b></span>
    <span class="orb o1"></span><span class="orb o2"></span>
  </div>

  <div class="container tm-content">
    <span class="eyebrow">Testimonials</span>
    <h2 class="section-title">Customer Reviews</h2>
    <p class="section-subtitle">Real words from people who made the switch to natural care.</p>

    <div class="tm-carousel">
      <div class="tm-filters" role="group" aria-label="Filter reviews by product">
        <button type="button" class="tm-chip active" data-filter="all">All</button>
        ${[...new Set(REVIEWS.map((r) => r.product))]
          .map(
            (name) =>
              `<button type="button" class="tm-chip" data-filter="${escapeHtml(name)}">${escapeHtml(name)}</button>`,
          )
          .join("")}
      </div>

      <div class="tm-track" tabindex="0" aria-label="Customer reviews">
        ${REVIEWS.map(
          (r, i) => `
        <figure class="tm-card" data-product="${escapeHtml(r.product)}">
          <i class="fa-solid fa-quote-right tm-quote" aria-hidden="true"></i>
          <span class="tm-product"><i class="fa-solid fa-leaf"></i>${escapeHtml(r.product)}</span>
          <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote>${r.text}</blockquote>
          <figcaption>
            <span class="avatar av-${i % 3}" aria-hidden="true">${initials(r.name)}</span>
            <span class="who">
              <strong>${r.name}</strong>
              <small>Happy customer</small>
            </span>
          </figcaption>
        </figure>`,
        ).join("")}
      </div>

      <div class="tm-nav">
        <button type="button" class="tm-arrow" data-dir="-1" aria-label="Previous reviews"><i class="fa-solid fa-arrow-left"></i></button>
        <button type="button" class="tm-arrow" data-dir="1" aria-label="Next reviews"><i class="fa-solid fa-arrow-right"></i></button>
      </div>
    </div>
  </div>
</section>
`,
);
