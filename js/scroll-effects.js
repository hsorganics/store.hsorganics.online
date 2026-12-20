// Scroll animations.
//  - every section with .reveal fades up when it comes into view
//  - cards inside it (features, products, reviews, FAQ items, stats) rise in one after another

const STAGGER_ITEMS =
  ".feature, .flip-card, .tm-card, .faq-item, .stat, .tm-chip, .enq-info, .enq-form, .ft-brand, .ft-col";

function initScrollReveal() {
  const sections = document.querySelectorAll(".reveal");

  // give each card an index so CSS can delay them one after another
  sections.forEach((section) => {
    section.querySelectorAll(STAGGER_ITEMS).forEach((el, i) => {
      el.classList.add("rv-item");
      el.style.setProperty("--i", i % 8); // restart the stagger after 8 so late cards don't wait long
    });
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("active");
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -100px 0px" },
  );

  sections.forEach((el) => observer.observe(el));
}
