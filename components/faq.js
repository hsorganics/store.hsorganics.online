// Component: faq
// Add or edit questions in this list.
const FAQS = [
  {
    q: "Are your products chemical free?",
    a: "Yes, all products are created using natural ingredients and herbal extracts.",
    icon: "fa-leaf",
  },
  {
    q: "Do you provide bulk orders?",
    a: "Yes, we accept wholesale and bulk enquiries.",
    icon: "fa-boxes-stacked",
  },
  {
    q: "Are your products suitable for sensitive skin?",
    a: "Yes, our products are formulated to be gentle and skin-friendly.",
    icon: "fa-spa",
  },
];

registerComponent(
  "faq",
  `
<section class="faq reveal" id="faq">
  <!-- floating question marks (decorative) -->
  <div class="deco deco-q" aria-hidden="true"><span>?</span><span>?</span><span>?</span><span>?</span><span>?</span><span>?</span></div>
  <div class="container">
    <div class="faq-layout">

      <div class="faq-intro">
        <span class="eyebrow">Got questions?</span>
        <h2 class="section-title">Frequently Asked Questions</h2>
        <p class="m-0">Everything you need to know before you order. Can't find your answer? Send us a message and we'll help.</p>
        <a href="#enquiry" class="faq-cta">
          Ask us anything <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>

      <div class="faq-list">
        ${FAQS.map(
          (f, i) => `
          <div class="faq-item${i === 0 ? " open" : ""}">
            <button type="button" class="faq-q" id="faq-q-${i}"
              aria-expanded="${i === 0}" aria-controls="faq-a-${i}">
              <span class="faq-icon"><i class="fa-solid ${f.icon}"></i></span>
              <span class="faq-text">${f.q}</span>
              <span class="faq-chevron"><i class="fa-solid fa-plus"></i></span>
            </button>
            <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">
              <div><p class="m-0">${f.a}</p></div>
            </div>
          </div>`,
        ).join("")}
      </div>

    </div>
  </div>
</section>
`,
);
