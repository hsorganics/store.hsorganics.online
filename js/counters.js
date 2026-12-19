// Animated number counters. They start when the stats section scrolls into view.

const DURATION = 1600; // ms

function animate(counter) {
  const target = Number(counter.dataset.target);
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / DURATION, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out
    counter.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

function initCounters() {
  const counters = document.querySelectorAll(".counter");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.4 },
  );

  counters.forEach((c) => observer.observe(c));
}
