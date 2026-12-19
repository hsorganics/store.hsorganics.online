// Component: header
// Edit the HTML between the backticks.
registerComponent("header", `
<header id="header" class="site-header">
  <a href="#home" class="logo text-decoration-none">HS Organics</a>

  <button
    type="button"
    class="nav-toggle"
    id="navToggle"
    aria-label="Open menu"
    aria-expanded="false"
    aria-controls="siteNav"
  >
    <span class="nav-toggle__bar"></span>
    <span class="nav-toggle__bar"></span>
    <span class="nav-toggle__bar"></span>
  </button>

  <nav class="nav-links" id="siteNav" aria-label="Main navigation">
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#products">Products</a>
    <a href="#enquiry">Enquiry</a>
    <a href="#contact">Contact</a>

    <!-- Only visible inside the mobile drawer -->
    <div class="nav-drawer-footer">
      <a href="#enquiry" class="nav-cta">
        Order Now <i class="fa-solid fa-arrow-right ms-2"></i>
      </a>
      <a href="tel:+918169388270" class="nav-phone">
        <i class="fa-solid fa-phone"></i> +91 8169388270
      </a>
    </div>
  </nav>

  <div class="nav-backdrop" id="navBackdrop"></div>
</header>
`);
