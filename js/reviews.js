// Reviews: product filter chips + slider (arrows and auto-slide) once there are many reviews.

const REVIEW_AUTOPLAY = 5000; // ms

function initReviews() {
  const root = document.querySelector(".tm-carousel");
  if (!root) return;

  const track = root.querySelector(".tm-track");
  const cards = [...root.querySelectorAll(".tm-card")];
  const chips = [...root.querySelectorAll(".tm-chip")];
  const arrows = [...root.querySelectorAll(".tm-arrow")];

  const hasOverflow = () => track.scrollWidth > track.clientWidth + 4;
  const updateControls = () => root.classList.toggle("has-overflow", hasOverflow());

  function step(dir) {
    const card = cards.find((c) => !c.hidden);
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const atStart = track.scrollLeft <= 4;

    if (dir > 0 && atEnd) track.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && atStart) track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
    else track.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  }

  arrows.forEach((a) => a.addEventListener("click", () => step(Number(a.dataset.dir))));

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;
      chips.forEach((c) => c.classList.toggle("active", c === chip));
      cards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.product !== filter;
      });
      track.scrollTo({ left: 0 });
      updateControls();
    }),
  );

  /* gentle auto-slide, only when there is something to slide to */
  let hovering = false;
  let visible = false;
  root.addEventListener("mouseenter", () => (hovering = true));
  root.addEventListener("mouseleave", () => (hovering = false));
  root.addEventListener("focusin", () => (hovering = true));
  root.addEventListener("focusout", () => (hovering = false));
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 }).observe(root);

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    setInterval(() => {
      if (hasOverflow() && visible && !hovering && !document.hidden) step(1);
    }, REVIEW_AUTOPLAY);
  }

  window.addEventListener("resize", updateControls);
  updateControls();
}
