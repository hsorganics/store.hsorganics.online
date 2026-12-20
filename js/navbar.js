// Mobile menu toggle, header "scrolled" state and active-link highlighting.

const MOBILE_BREAKPOINT = 991;

function initNavbar() {
  const header = document.getElementById("header");
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  const backdrop = document.getElementById("navBackdrop");
  if (!header || !toggle || !nav || !backdrop) return;

  /* ---- open / close ---- */
  const isOpen = () => nav.classList.contains("open");

  function setOpen(open) {
    nav.classList.toggle("open", open);
    backdrop.classList.toggle("show", open);
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", () => setOpen(!isOpen()));
  backdrop.addEventListener("click", () => setOpen(false));

  // close after tapping any link in the drawer
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });

  // Esc closes and returns focus to the button
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // rotating the phone / resizing to desktop must not leave the page locked
  window.addEventListener("resize", () => {
    if (window.innerWidth > MOBILE_BREAKPOINT && isOpen()) setOpen(false);
  });

  /* ---- header background once the page is scrolled ---- */
  const progress = document.getElementById("scrollProgress");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 100);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- highlight the link for the section currently in view ---- */
  const links = [...nav.querySelectorAll('a[href^="#"]')].filter(
    (a) => a.getAttribute("href").length > 1 && !a.classList.contains("nav-cta"),
  );
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`),
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => spy.observe(s));
}
