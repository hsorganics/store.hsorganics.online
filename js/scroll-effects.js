// Fade-up animation for any element with the .reveal class.

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");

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

  items.forEach((el) => observer.observe(el));
}
