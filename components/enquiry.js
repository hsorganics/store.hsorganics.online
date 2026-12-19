// Component: enquiry
// The product drop-down is built from the PRODUCTS list in components/products.js,
// so it always matches the cards (products.js must be loaded before this file).

registerComponent(
  "enquiry",
  `
<section class="enquiry reveal" id="enquiry">
  <div class="container">
    <div class="enq-card">

      <aside class="enq-info">
        <span class="eyebrow eyebrow-light">Let's talk</span>
        <h2>Send an Enquiry</h2>
        <p>Tell us what you're interested in and we'll get back to you with details, prices and availability.</p>

        <ul class="enq-contact">
          <li>
            <span class="enq-ico"><i class="fa-solid fa-phone"></i></span>
            <a href="tel:+918169388270">+91 8169388270</a>
          </li>
          <li>
            <span class="enq-ico"><i class="fa-solid fa-envelope"></i></span>
            <a href="mailto:info@hsorganics.com">info@hsorganics.com</a>
          </li>
          <li>
            <span class="enq-ico"><i class="fa-brands fa-whatsapp"></i></span>
            <a href="https://wa.me/8169388270" target="_blank" rel="noopener">Chat on WhatsApp</a>
          </li>
        </ul>

        <div class="enq-note">
          <i class="fa-solid fa-boxes-stacked"></i>
          Wholesale and bulk orders are welcome.
        </div>
      </aside>

      <form id="enquiryForm" class="enq-form" novalidate>
        <div class="field">
          <label for="enqProduct">Product</label>
          <div class="control">
            <i class="fa-solid fa-leaf"></i>
            <select id="enqProduct" name="product" required>
              <option value="">Select Product</option>
              ${PRODUCTS.map((p) => {
                const n = p.name.replace(/&/g, "&amp;");
                return `<option value="${n}">${n}</option>`;
              }).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="enqName">Full Name</label>
          <div class="control">
            <i class="fa-solid fa-user"></i>
            <input id="enqName" type="text" name="full_name" placeholder="Your name" autocomplete="name" required />
          </div>
        </div>

        <div class="field">
          <label for="enqPhone">Contact Number</label>
          <div class="control">
            <i class="fa-solid fa-phone"></i>
            <input id="enqPhone" type="tel" name="contact_number" placeholder="Your phone number" autocomplete="tel" required />
          </div>
        </div>

        <div class="field">
          <label for="enqMsg">Address / Requirements</label>
          <div class="control control-area">
            <i class="fa-solid fa-location-dot"></i>
            <textarea id="enqMsg" name="requirements" placeholder="Delivery address, quantity or any special requirement"></textarea>
          </div>
        </div>

        <!-- Spam protection -->
        <input type="checkbox" name="botcheck" style="display: none" tabindex="-1" autocomplete="off" />

        <button class="enq-submit" type="submit" id="submitBtn">
          <span class="label">Submit Enquiry</span>
          <i class="fa-solid fa-paper-plane"></i>
        </button>

        <!-- Submission status -->
        <p id="formResult" role="status" aria-live="polite"></p>
      </form>

    </div>
  </div>
</section>
`,
);
