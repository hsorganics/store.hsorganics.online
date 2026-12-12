const header = document.getElementById("header");

const enquiryForm = document.getElementById("enquiryForm");
const submitBtn = document.getElementById("submitBtn");
const formResult = document.getElementById("formResult");

enquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(enquiryForm);
    formData.append("access_key", "28e05407-9694-4d34-bf09-fdd35d2b0c21");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("Success! Your message has been sent.");
            formResult.textContent =
                "Thank you! Your enquiry has been submitted successfully.";
            enquiryForm.reset();
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});


window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

const reveals = document.querySelectorAll(".reveal");

function reveal() {
    reveals.forEach((el) => {
        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
reveal();

const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
    const update = () => {
        const target = +counter.dataset.target;
        const current = +counter.innerText;

        const increment = target / 80;

        if (current < target) {
            counter.innerText = Math.ceil(current + increment);
            setTimeout(update, 20);
        } else {
            counter.innerText = target;
        }
    };

    update();
});

// document
//     .getElementById("enquiryForm")
//     .addEventListener("submit", function (e) {
//         e.preventDefault();

//         alert(
//             "Thank you for contacting H.S Organics. Our team will contact you shortly.",
//         );

//         this.reset();
//     });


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