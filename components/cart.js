// Component: cart  (slide-in cart drawer + order popup + "added" toast)
// All behaviour is in js/cart.js. The lists inside are filled in by that script.
registerComponent("cart", `
<!-- dim background behind the cart drawer / order popup -->
<div class="cart-overlay" id="cartOverlay"></div>

<!-- ============ CART DRAWER ============ -->
<aside class="cart-drawer" id="cartDrawer" role="dialog" aria-modal="true"
       aria-labelledby="cartTitle" aria-hidden="true">
  <div class="cd-head">
    <h2 id="cartTitle"><i class="fa-solid fa-bag-shopping"></i> Your Cart</h2>
    <button type="button" class="cd-close" data-close-cart aria-label="Close cart">
      <i class="fa-solid fa-xmark"></i>
    </button>
  </div>

  <div class="cd-body" id="cartItems"></div>

  <div class="cd-foot" id="cartFoot">
    <div class="cd-total">
      <span>Estimated total</span>
      <strong id="cartTotal">₹0</strong>
    </div>
    <p class="cd-note">Final price is confirmed when we contact you.</p>

    <button type="button" class="cd-order" id="placeOrderBtn">
      Place Order <i class="fa-solid fa-arrow-right"></i>
    </button>
    <a class="cd-wa" id="cartWhatsapp" href="#" target="_blank" rel="noopener">
      <i class="fa-brands fa-whatsapp"></i> Order on WhatsApp
    </a>
    <button type="button" class="cd-clear" id="clearCartBtn">Clear cart</button>
  </div>
</aside>

<!-- ============ ORDER POPUP ============ -->
<div class="order-modal" id="orderModal" role="dialog" aria-modal="true"
     aria-labelledby="orderTitle" aria-hidden="true">
  <div class="om-card">
    <button type="button" class="om-close" data-close-order aria-label="Close">
      <i class="fa-solid fa-xmark"></i>
    </button>

    <!-- step: details -->
    <div class="om-layout" id="orderFormView">
      <section class="om-summary">
        <span class="eyebrow eyebrow-light">Order summary</span>
        <ul class="om-list" id="orderSummary"></ul>
        <div class="om-total">
          <span>Estimated total</span>
          <strong id="orderTotal">₹0</strong>
        </div>
        <button type="button" class="om-edit" data-edit-cart>
          <i class="fa-solid fa-pen"></i> Edit cart
        </button>
      </section>

      <form class="om-form" id="orderForm" novalidate>
        <h2 id="orderTitle">Place your order</h2>
        <p class="om-sub">Tell us where to deliver. We'll contact you to confirm your order.</p>

        <div class="field">
          <label for="ordName">Full Name</label>
          <div class="control"><i class="fa-solid fa-user"></i>
            <input id="ordName" type="text" name="full_name" placeholder="Your name" autocomplete="name" required />
          </div>
        </div>

        <div class="field">
          <label for="ordPhone">Contact Number</label>
          <div class="control"><i class="fa-solid fa-phone"></i>
            <input id="ordPhone" type="tel" name="contact_number" placeholder="Your phone number"
                   autocomplete="tel" inputmode="tel" pattern="[0-9 +]{8,15}"
                   title="Enter a valid phone number" required />
          </div>
        </div>

        <div class="field">
          <label for="ordAddress">Delivery Address</label>
          <div class="control control-area"><i class="fa-solid fa-location-dot"></i>
            <textarea id="ordAddress" name="address" placeholder="House no., street, city, pincode"
                      autocomplete="street-address" required></textarea>
          </div>
        </div>

        <div class="field">
          <label for="ordNotes">Notes <span class="optional">(optional)</span></label>
          <div class="control control-area"><i class="fa-solid fa-comment-dots"></i>
            <textarea id="ordNotes" name="notes" placeholder="Anything we should know?"></textarea>
          </div>
        </div>

        <input type="checkbox" name="botcheck" style="display: none" tabindex="-1" autocomplete="off" />

        <button class="enq-submit" type="submit" id="orderSubmit">
          <span class="label">Confirm Order</span>
          <i class="fa-solid fa-paper-plane"></i>
        </button>
        <p id="orderStatus" role="status" aria-live="polite"></p>
      </form>
    </div>

    <!-- step: success -->
    <div class="om-success" id="orderSuccess" hidden>
      <div class="om-check"><i class="fa-solid fa-check"></i></div>
      <h2>Order received!</h2>
      <p id="orderSuccessText"></p>
      <ul class="om-list om-list-light" id="orderSuccessList"></ul>
      <button type="button" class="enq-submit om-continue" data-close-order>
        Continue Shopping
      </button>
    </div>
  </div>
</div>

<!-- small "added to cart" message -->
<div class="cart-toast" id="cartToast" role="status" aria-live="polite">
  <i class="fa-solid fa-circle-check"></i>
  <span id="toastText"></span>
  <button type="button" id="toastView" data-open-cart>View Cart</button>
</div>
`);
