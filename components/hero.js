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
            <h3>5000+</h3>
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

              <!-- Image Slider -->
              <div class="hero-slider">

                <img
                  src="img/organicherbalsoap.png"
                  alt="Organic Herbal Soap"
                  class="hero-slide active"
                />

                <img
                  src="img/mehndi.png"
                  alt="Organic Shampoo"
                  class="hero-slide"
                />

                <img
                  src="img/shampoobar.png"
                  alt="Organic Hair Oil"
                  class="hero-slide"
                />

                <img
                  src="img/ubtan.jpeg"
                  alt="Organic Products"
                  class="hero-slide"
                />

                <img
                  src="img/nailpaint.png"
                  alt="Organic Products"
                  class="hero-slide"
                />

                <img
                  src="img/hairgrowthpack.jpeg"
                  alt="Organic Products"
                  class="hero-slide"
                />

                <img
                  src="img/liptintandblush.png"
                  alt="Organic Products"
                  class="hero-slide"
                />

                <div class="product-title">
                  <span id="slideProductName">Organic Herbal Soap</span>
                </div>

              </div>

              <!-- Product Badges -->
              <div class="product-badge badge-top">🌿 Handmade</div>
              <div class="product-badge badge-bottom">Chemical Free 🌿</div>

              <!-- Slider Indicators -->
              <div class="slider-indicators">
                <span class="indicator active"></span>
                <span class="indicator"></span>
                <span class="indicator"></span>
                <span class="indicator"></span>
                <span class="indicator"></span>
                <span class="indicator"></span>
                <span class="indicator"></span>
              </div>

            </div>
            <label class="lbl-info text-center">Special Pricing Available on Bulk Orders <i class="fa-solid fa-exclamation"></i></label>
          </div>
    </div>
  </div>
</section>
`);
document.addEventListener("DOMContentLoaded", function () {

  const slides = document.querySelectorAll(".hero-slide");
  const indicators = document.querySelectorAll(".indicator");
  const productName = document.getElementById("slideProductName");
  const titleContainer = document.querySelector(".product-title");

   const productNames = [
    "Organic Herbal Soap",
    "Bridal, Normal & Practice Mehndi Cones",
    "Organic Shampoo Bar",
    "Uptan Face Pack",
    "Halal Nail Paint",
    "Hair Growth Pack",
    "Lip Tint and Blush"
  ];
  

  let currentIndex = 0;
  let sliderInterval;

  function showSlide(index) {

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });

    indicators.forEach((indicator, i) => {
      indicator.classList.toggle("active", i === index);
    });

    // Animate product title
    titleContainer.style.animation = "none";
    void titleContainer.offsetWidth;

    productName.textContent = productNames[index];

    titleContainer.style.animation =
      "titleFadeIn 1s ease forwards";

    currentIndex = index;
  }

  function nextSlide() {
    let nextIndex = (currentIndex + 1) % slides.length;
    showSlide(nextIndex);
  }

  function startSlider() {
    clearInterval(sliderInterval);
    sliderInterval = setInterval(nextSlide, 5000);
  }

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", function () {
      showSlide(index);
      startSlider();
    });
  });

  if (slides.length > 0) {
    showSlide(0);
    startSlider();
  }

  

});
