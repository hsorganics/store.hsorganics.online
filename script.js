const header = document.getElementById("header");

<<<<<<< HEAD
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


=======
>>>>>>> 721f1716e6546c73d32bbd44cec40c12bd668f1c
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

<<<<<<< HEAD
// document
//     .getElementById("enquiryForm")
//     .addEventListener("submit", function (e) {
//         e.preventDefault();

//         alert(
//             "Thank you for contacting H.S Organics. Our team will contact you shortly.",
//         );

//         this.reset();
//     });
=======
document
    .getElementById("enquiryForm")
    .addEventListener("submit", function (e) {
        e.preventDefault();

        alert(
            "Thank you for contacting H.S Organics. Our team will contact you shortly.",
        );

        this.reset();
    });
>>>>>>> 721f1716e6546c73d32bbd44cec40c12bd668f1c
