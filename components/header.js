// Component: header
registerComponent("header", `
<header id="header" class="site-header">
  <a href="#home" class="logo text-decoration-none">HS Organics</a>

  <div class="header-actions">
    <button type="button" class="cart-btn" id="cartBtn" data-open-cart aria-label="Open cart">
      <i class="fa-solid fa-bag-shopping"></i>
      <span class="cart-count" id="cartCount" hidden>0</span>
    </button>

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
  </div>

  <nav class="nav-links" id="siteNav" aria-label="Main navigation">
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#products">Products</a>
    <a href="#reviews">Reviews</a>
    <a href="#faq">FAQ</a>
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

  <!-- reading-progress bar -->
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
</header>
`);
