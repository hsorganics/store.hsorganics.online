// Component: hero
// Edit the HTML between the backticks.
registerComponent("hero", `
<section class="hero" id="home">
  <div class="floating-leaf leaf1">🍃</div>
  <div class="floating-leaf leaf2">🍃</div>
  <div class="floating-leaf leaf3">🍃</div>

  <div class="container">
    <div class="row align-items-center">
      <div class="col-lg-6">
        <span class="premium-badge"> ✨ 100% Natural & Organic </span>

        <h1 class="hero-title">
          Pure Nature,
          <span>Beautiful You</span>
        </h1>

        <p class="hero-description">
          Discover handcrafted herbal soaps, premium mehndi cones, and
          eco-friendly shampoo bars carefully created from nature's finest
          ingredients.
        </p>

        <div class="hero-buttons">
          <a href="#products" class="btn-primary-custom">
            Explore Products
            <i class="fa-solid fa-cart-shopping ms-2"></i>
          </a>

          <a href="#enquiry" class="btn-secondary-custom">
            Order Now
            <i class="fa-solid fa-arrow-right ms-2"></i>
          </a>
        </div>

        <div class="hero-stats">
          <div class="hero-stat-item">
            <h3>1000+</h3>
            <span>Happy Customers</span>
          </div>

          <div>
            <h3>100%</h3>
            <span>Organic</span>
          </div>

          <div>
            <h3>9+</h3>
            <span>Products</span>
          </div>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="hero-product">

          <!-- Auto-sliding product showcase (see js/hero-slider.js). Slides come from data/products.js -->
          <div class="hero-slider" id="heroSlider" role="region"
               aria-roledescription="carousel" aria-label="Featured products">
            <div class="hs-track">
              ${PRODUCTS.map((p, i) => `
              <figure class="hs-slide${i === 0 ? " active" : ""}" role="group"
                      aria-roledescription="slide" aria-label="${i + 1} of ${PRODUCTS.length}">
                <img src="${p.image}" alt="${p.name.replace(/&/g, "&amp;")}"
                     ${i === 0 ? "" : 'loading="lazy"'} draggable="false" />
                <figcaption class="hs-caption"><span>${p.name.replace(/&/g, "&amp;")}</span></figcaption>
              </figure>`).join("")}
            </div>

            <div class="hs-dots">
              ${PRODUCTS.map((p, i) => `
              <button type="button" class="hs-dot${i === 0 ? " active" : ""}"
                      aria-label="Show ${p.name.replace(/&/g, "&amp;")}"
                      aria-current="${i === 0}"></button>`).join("")}
            </div>
          </div>

          <div class="product-badge badge-top">🌿 Handmade</div>
          <div class="product-badge badge-bottom">Chemical Free 🌿</div>
        </div>
      </div>
    </div>
  </div>
</section>
`);
