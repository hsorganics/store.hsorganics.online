// Enquiry form: sends the customer's details plus any products/quantities they picked
// (the picker and the cart are the same thing - see js/cart.js).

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
    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return; // spam trap

    const items = Cart.items();
    const hasItems = items.length > 0;

    const originalLabel = label.textContent;
    label.textContent = "Sending...";
    submitBtn.disabled = true;
    formResult.className = "";

    const result = await sendToWeb3Forms({
      subject: hasItems
        ? `New enquiry with ${items.length} product${items.length > 1 ? "s" : ""} from ${data.full_name} - ${SITE.brand}`
        : `New enquiry from ${data.full_name} - ${SITE.brand}`,
      from_name: SITE.brand,
      full_name: data.full_name,
      contact_number: data.contact_number,
      requirements: data.requirements || "-",
      order_items: hasItems ? cartLines(items) : "No products selected",
      order_total: hasItems ? money(Cart.total()) + " (estimated)" : "-",
    });

    label.textContent = originalLabel;
    submitBtn.disabled = false;

    if (result.ok) {
      showStatus("Thank you! Your enquiry has been submitted successfully.", "success");
      form.reset();
      Cart.clear();
    } else {
      showStatus("Error: " + (result.message || "please try again."), "error");
    }
  });
}
