// Component: testimonials
//
// Add or edit reviews here. The round avatar shows the first letter of the
// first word and the first letter of the last word of the name ("Riya M." -> "RM").
const REVIEWS = [
  {
    name: "Riya M.",
    text: "The soap feels luxurious and natural. My skin feels soft after every wash.",
  },
  {
    name: "Ankit P.",
    text: "Best herbal shampoo bar I have used. Hair feels stronger and healthier.",
  },
  {
    name: "Neha S.",
    text: "The mehndi cone gives amazing colour and smooth application.",
  },
  {
    name: "Ayesha M.",
    text: "The cone is comfortable to use and the mehndi flows smoothly. Great for practising different designs.",
    product: "Bridal, Normal & Practice Mehndi Cones",
    rating: 5,
  },{
    name: "Meera T.",
    text: "The texture is nice and easy to apply. It makes my skincare routine feel simple and refreshing.",
    product: "Uptan Face Pack",
    rating: 5,
  },{
    name: "Sana F.",
    text: "Really liked the concept of breathable nail colour. It is easy to apply and gives a lovely finish.",
    product: "Halal Nail Paint",
    rating: 5,
  },
];

function initials(name) {
  const words = name.replace(/[^\p{L}\s]/gu, "").trim().split(/\s+/);
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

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

    <div class="tm-grid">
      ${REVIEWS.map(
        (r, i) => `
        <figure class="tm-card tm-card-${i % 3}">
          <i class="fa-solid fa-quote-right tm-quote" aria-hidden="true"></i>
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
  </div>
</section>
`,
);
