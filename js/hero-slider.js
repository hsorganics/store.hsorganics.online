// Hero product slider: slides every 5 seconds, with dots, swipe and keyboard support.
// Pauses on hover / focus, when the tab is hidden, and when the hero is off-screen.

const HERO_SLIDE_INTERVAL = 5000; // ms  <- change this to speed up / slow down

function initHeroSlider() {
  const root = document.getElementById("heroSlider");
  if (!root) return;

  const track = root.querySelector(".hs-track");
  const slides = [...root.querySelectorAll(".hs-slide")];
  const dots = [...root.querySelectorAll(".hs-dot")];
  if (slides.length < 2) return;

  root.style.setProperty("--interval", HERO_SLIDE_INTERVAL + "ms");

  let index = 0;
  let timer = null;
  let remaining = HERO_SLIDE_INTERVAL;
  let startedAt = 0;
  const pauseReasons = new Set();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    pauseReasons.add("reduced-motion"); // no auto-play for people who asked for less motion
  }

  const isPaused = () => pauseReasons.size > 0;

  function schedule() {
    clearTimeout(timer);
    startedAt = performance.now();
    timer = setTimeout(() => go(index + 1), remaining);
  }

  function pause(reason) {
    if (pauseReasons.has(reason)) return;
    const wasRunning = !isPaused();
    pauseReasons.add(reason);
    if (wasRunning) {
      clearTimeout(timer);
      remaining = Math.max(0, remaining - (performance.now() - startedAt));
      root.classList.add("is-paused");
    }
  }

  function resume(reason) {
    if (!pauseReasons.delete(reason)) return;
    if (!isPaused()) {
      root.classList.remove("is-paused");
      schedule();
    }
  }

  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;

    slides.forEach((s, n) => {
      s.classList.toggle("active", n === index);
      s.setAttribute("aria-hidden", String(n !== index));
    });
    dots.forEach((d, n) => {
      d.classList.toggle("active", n === index);
      d.setAttribute("aria-current", String(n === index));
    });

    remaining = HERO_SLIDE_INTERVAL;
    if (!isPaused()) schedule();
  }

  /* dots */
  dots.forEach((dot, n) => dot.addEventListener("click", () => go(n)));

  /* hover / keyboard focus pause */
  root.addEventListener("mouseenter", () => pause("hover"));
  root.addEventListener("mouseleave", () => resume("hover"));
  root.addEventListener("focusin", () => pause("focus"));
  root.addEventListener("focusout", () => resume("focus"));

  /* arrow keys while the slider has focus */
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  });

  /* swipe on touch screens */
  let touchX = null;
  root.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  root.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  });

  /* don't spin in the background */
  document.addEventListener("visibilitychange", () =>
    document.hidden ? pause("hidden") : resume("hidden"),
  );
  new IntersectionObserver(
    ([entry]) => (entry.isIntersecting ? resume("offscreen") : pause("offscreen")),
    { threshold: 0.25 },
  ).observe(root);

  go(0);
}
