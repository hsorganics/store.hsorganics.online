// Product cards: the info button flips the card.
// (Add-to-cart buttons are handled in js/cart.js)

function setFlipped(card, flipped) {
  card.classList.toggle("flipped", flipped);
  card.querySelectorAll("[data-flip]").forEach((b) =>
    b.setAttribute("aria-expanded", String(flipped)),
  );

  // move keyboard focus to the button that is now visible
  const target = card.querySelector(flipped ? ".flip-close" : ".info-btn");
  setTimeout(() => target && target.focus({ preventScroll: true }), 450);
}

function initProductCards() {
  const grid = document.querySelector(".pc-grid");
  if (!grid) return;

  grid.addEventListener("click", (e) => {
    const flipBtn = e.target.closest("[data-flip]");
    if (flipBtn) {
      const card = flipBtn.closest(".flip-card");
      const willFlip = !card.classList.contains("flipped");

      // keep it tidy: only one card open at a time
      if (willFlip) {
        grid.querySelectorAll(".flip-card.flipped").forEach((c) => {
          if (c !== card) c.classList.remove("flipped");
        });
      }
      setFlipped(card, willFlip);
      return;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = grid.querySelector(".flip-card.flipped");
    if (open) setFlipped(open, false);
  });
}
