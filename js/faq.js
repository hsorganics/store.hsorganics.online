// FAQ accordion: one answer open at a time.

function initFaq() {
  const list = document.querySelector(".faq-list");
  if (!list) return;

  list.addEventListener("click", (e) => {
    const button = e.target.closest(".faq-q");
    if (!button) return;

    const item = button.closest(".faq-item");
    const willOpen = !item.classList.contains("open");

    list.querySelectorAll(".faq-item.open").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
    });

    if (willOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
}
