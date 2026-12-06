const header = document.getElementById("header");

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

document
    .getElementById("enquiryForm")
    .addEventListener("submit", function (e) {
        e.preventDefault();

        alert(
            "Thank you for contacting H.S Organics. Our team will contact you shortly.",
        );

        this.reset();
    });