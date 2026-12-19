// Enquiry form submission via Web3Forms (shows inline status instead of pop-ups).

const ACCESS_KEY = "28e05407-9694-4d34-bf09-fdd35d2b0c21";

function initEnquiryForm() {
  const form = document.getElementById("enquiryForm");
  const submitBtn = document.getElementById("submitBtn");
  const formResult = document.getElementById("formResult");
  if (!form || !submitBtn) return;

  const label = submitBtn.querySelector(".label");

  function showStatus(message, type) {
    formResult.textContent = message;
    formResult.className = `show ${type}`;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // native validation messages (the form has "novalidate" so we trigger it ourselves)
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    formData.append("access_key", ACCESS_KEY);

    const originalLabel = label.textContent;
    label.textContent = "Sending...";
    submitBtn.disabled = true;
    formResult.className = "";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (response.ok) {
        showStatus(
          "Thank you! Your enquiry has been submitted successfully.",
          "success",
        );
        form.reset();
      } else {
        showStatus("Error: " + data.message, "error");
      }
    } catch (error) {
      showStatus("Something went wrong. Please try again.", "error");
    } finally {
      label.textContent = originalLabel;
      submitBtn.disabled = false;
    }
  });
}
