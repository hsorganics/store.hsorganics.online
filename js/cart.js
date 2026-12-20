// Shopping cart: state + drawer + order popup.
//
// One cart is shared by every place a product can be chosen:
//   - "Add to Cart" buttons and steppers on the product cards
//   - the cart drawer (header bag icon)
//   - the product picker in the enquiry form
// Items are remembered in the browser (localStorage) so a refresh doesn't empty the cart.

const CART_STORAGE_KEY = "hsorganics_cart_v1";
const CART_MAX_QTY = 999;

const money = (n) => SITE.currency + n.toLocaleString("en-IN");

/* =====================================================================
   Cart state
   ===================================================================== */
const Cart = (() => {
  let qtyById = {}; // PRODUCTS index -> quantity
  const listeners = [];

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
      PRODUCTS.forEach((p, id) => {
        const q = Math.floor(Number(saved[p.name]));
        if (q > 0) qtyById[id] = Math.min(q, CART_MAX_QTY);
      });
    } catch (e) {
      /* storage unavailable - the cart simply works for this visit only */
    }
  }

  function save() {
    try {
      const out = {};
      Object.keys(qtyById).forEach((id) => (out[PRODUCTS[id].name] = qtyById[id]));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(out));
    } catch (e) {}
  }

  function notify() {
    save();
    listeners.forEach((fn) => fn());
  }

  const api = {
    load,
    onChange: (fn) => listeners.push(fn),
    qty: (id) => qtyById[id] || 0,

    set(id, q) {
      q = Math.max(0, Math.min(CART_MAX_QTY, Math.floor(Number(q)) || 0));
      if (q === 0) delete qtyById[id];
      else qtyById[id] = q;
      notify();
    },

    add: (id) => api.set(id, api.qty(id) + 1),
    clear() {
      qtyById = {};
      notify();
    },

    items: () =>
      Object.keys(qtyById)
        .map(Number)
        .sort((a, b) => a - b)
        .map((id) => ({
          id,
          product: PRODUCTS[id],
          qty: qtyById[id],
          line: PRODUCTS[id].price * qtyById[id],
        })),

    count: () => Object.values(qtyById).reduce((a, b) => a + b, 0),
    total: () => api.items().reduce((sum, i) => sum + i.line, 0),
  };
  return api;
})();

/* text version of the cart, used in e-mails and the WhatsApp message */
function cartLines(items = Cart.items()) {
  return items
    .map((i, n) => `${n + 1}. ${i.product.name} x ${i.qty} = ${money(i.line)}`)
    .join("\n");
}

function cartWhatsAppLink() {
  const items = Cart.items();
  const text =
    `Hello ${SITE.brand}! I would like to order:\n\n${cartLines(items)}\n\n` +
    `Estimated total: ${money(Cart.total())}`;
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

const escapeText = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/* =====================================================================
   UI
   ===================================================================== */
function initCart() {
  Cart.load();

  const $ = (id) => document.getElementById(id);
  const overlay = $("cartOverlay");
  const drawer = $("cartDrawer");
  const modal = $("orderModal");
  const toast = $("cartToast");
  const countBadge = $("cartCount");
  const cartBtn = $("cartBtn");
  if (!overlay || !drawer || !modal) return;

  /* ---------- opening / closing (with focus handling) ---------- */
  let lastFocus = null;
  let openLayer = null; // "drawer" | "modal" | null

  const focusables = (root) =>
    [...root.querySelectorAll('a[href], button:not([disabled]), input:not([type="hidden"]):not([tabindex="-1"]), textarea, select')].filter(
      (el) => el.offsetParent !== null,
    );

  function openLayerEl(name, el, firstFocus) {
    closeAll(false);
    lastFocus = document.activeElement;
    openLayer = name;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    overlay.classList.add("show");
    document.body.classList.add("no-scroll", name === "drawer" ? "cart-open" : "order-open");
    setTimeout(() => (firstFocus && firstFocus() || focusables(el)[0])?.focus?.(), 60);
  }

  function closeAll(restoreFocus = true) {
    [drawer, modal].forEach((el) => {
      el.classList.remove("open");
      el.setAttribute("aria-hidden", "true");
    });
    overlay.classList.remove("show");
    document.body.classList.remove("no-scroll", "cart-open", "order-open");
    openLayer = null;
    if (restoreFocus && lastFocus && document.contains(lastFocus)) lastFocus.focus?.();
  }

  const openCart = () => {
    render();
    openLayerEl("drawer", drawer, () => drawer.querySelector(".cd-close"));
  };

  function openOrder() {
    if (Cart.count() === 0) return openCart();
    $("orderFormView").hidden = false;
    $("orderSuccess").hidden = true;
    $("orderStatus").className = "";
    render();
    openLayerEl("modal", modal, () => $("ordName"));
  }

  overlay.addEventListener("click", () => closeAll());

  document.addEventListener("keydown", (e) => {
    if (!openLayer) return;
    if (e.key === "Escape") return closeAll();

    // keep Tab inside the open drawer / popup
    if (e.key === "Tab") {
      const root = openLayer === "drawer" ? drawer : modal;
      const f = focusables(root);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- "added to cart" toast ---------- */
  let toastTimer;
  function showToast(message) {
    $("toastText").textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
  }

  /* ---------- rendering ---------- */
  let lastCount = Cart.count();

  function render() {
    const items = Cart.items();
    const count = Cart.count();
    const total = Cart.total();

    // header badge
    countBadge.textContent = count > 99 ? "99+" : count;
    countBadge.hidden = count === 0;
    cartBtn.setAttribute("aria-label", count ? `Open cart, ${count} item${count > 1 ? "s" : ""}` : "Open cart");
    if (count !== lastCount) {
      cartBtn.classList.remove("bump");
      void cartBtn.offsetWidth; // restart the animation
      cartBtn.classList.add("bump");
      lastCount = count;
    }

    // product cards: Add to Cart <-> stepper
    document.querySelectorAll(".cart-ctl").forEach((ctl) => {
      const q = Cart.qty(ctl.dataset.id);
      ctl.classList.toggle("in-cart", q > 0);
      const input = ctl.querySelector(".qty-input");
      if (q > 0 && document.activeElement !== input) input.value = q;
    });

    // enquiry picker
    document.querySelectorAll(".pick-row").forEach((row) => {
      const q = Cart.qty(row.dataset.id);
      row.classList.toggle("selected", q > 0);
      const input = row.querySelector(".qty-input");
      if (document.activeElement !== input) input.value = q;
      row.querySelector('[data-step="-1"]').disabled = q === 0;
    });
    const pickerTotal = $("pickerTotal");
    if (pickerTotal) {
      pickerTotal.innerHTML = count
        ? `<i class="fa-solid fa-bag-shopping"></i> ${count} item${count > 1 ? "s" : ""} selected &middot; Estimated total <strong>${money(total)}</strong>`
        : "Tap a product to add it, or use the + button.";
    }

    renderDrawer(items, total);
    renderModalSummary(items, total);
  }

  function renderDrawer(items, total) {
    const body = $("cartItems");
    const foot = $("cartFoot");

    // remember which control had focus so +/- can be pressed repeatedly
    const focusKey = document.activeElement?.dataset?.key;

    if (!items.length) {
      body.innerHTML = `
        <div class="cd-empty">
          <span class="cd-empty-ico"><i class="fa-solid fa-bag-shopping"></i></span>
          <h3>Your cart is empty</h3>
          <p>Add some of our herbal products and they'll show up here.</p>
          <a href="#products" class="cd-browse" data-close-cart>Browse Products</a>
        </div>`;
      foot.hidden = true;
      return;
    }

    foot.hidden = false;
    body.innerHTML = `<ul class="cd-list">${items
      .map(
        (i) => `
      <li class="cd-line">
        <img src="${i.product.image}" alt="" />
        <div class="cd-info">
          <strong>${escapeText(i.product.name)}</strong>
          <small>${money(i.product.price)} each</small>
          <div class="cd-row">
            ${stepperHTML(i.id, i.qty).replace('data-step="-1"', `data-step="-1" data-key="dec${i.id}"`).replace('data-step="1"', `data-step="1" data-key="inc${i.id}"`)}
            <button type="button" class="cd-remove" data-remove="${i.id}" data-key="rm${i.id}"
                    aria-label="Remove ${escapeText(i.product.name)}"><i class="fa-regular fa-trash-can"></i></button>
          </div>
        </div>
        <span class="cd-line-total">${money(i.line)}</span>
      </li>`,
      )
      .join("")}</ul>`;

    $("cartTotal").textContent = money(total);
    $("cartWhatsapp").href = cartWhatsAppLink();

    if (focusKey) body.querySelector(`[data-key="${focusKey}"]`)?.focus();
  }

  function renderModalSummary(items, total) {
    $("orderSummary").innerHTML = items
      .map(
        (i) => `
      <li>
        <img src="${i.product.image}" alt="" />
        <span class="om-name">${escapeText(i.product.name)}<small>${i.qty} &times; ${money(i.product.price)}</small></span>
        <b>${money(i.line)}</b>
      </li>`,
      )
      .join("");
    $("orderTotal").textContent = money(total);
  }

  /* ---------- one set of click handlers for the whole page ---------- */
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      const id = Number(add.dataset.add);
      Cart.add(id);
      showToast(`${PRODUCTS[id].name} added to cart`);
      return;
    }

    const stepBtn = e.target.closest(".step-btn");
    if (stepBtn) {
      const id = stepBtn.closest(".stepper").dataset.id;
      Cart.set(id, Cart.qty(id) + Number(stepBtn.dataset.step));
      return;
    }

    const remove = e.target.closest("[data-remove]");
    if (remove) return Cart.set(remove.dataset.remove, 0);

    // clicking a product row in the enquiry picker adds it
    const row = e.target.closest(".pick-row");
    if (row && !e.target.closest(".stepper") && Cart.qty(row.dataset.id) === 0) {
      return Cart.add(row.dataset.id);
    }

    if (e.target.closest("[data-open-cart]")) return openCart();
    if (e.target.closest("[data-close-cart]") || e.target.closest("[data-close-order]")) return closeAll();
    if (e.target.closest("[data-edit-cart]")) return openCart();
    if (e.target.closest("#placeOrderBtn")) return openOrder();

    if (e.target.closest("#clearCartBtn") && confirm("Remove all items from your cart?")) Cart.clear();
  });

  // typing a quantity
  document.addEventListener("input", (e) => {
    if (e.target.matches(".qty-input")) e.target.value = e.target.value.replace(/\D/g, "").slice(0, 3);
  });
  document.addEventListener("change", (e) => {
    if (!e.target.matches(".qty-input")) return;
    const id = e.target.closest(".stepper").dataset.id;
    Cart.set(id, e.target.value === "" ? Cart.qty(id) : e.target.value);
    render(); // also resets the box if the value was unchanged
  });

  Cart.onChange(render);

  /* ---------- placing the order ---------- */
  const form = $("orderForm");
  const status = $("orderStatus");
  const submit = $("orderSubmit");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const items = Cart.items();
    if (!items.length) {
      status.textContent = "Your cart is empty. Please add a product first.";
      status.className = "show error";
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return; // spam trap

    const label = submit.querySelector(".label");
    const originalLabel = label.textContent;
    label.textContent = "Placing order...";
    submit.disabled = true;
    status.className = "";

    const result = await sendToWeb3Forms({
      subject: `New order from ${data.full_name} - ${SITE.brand}`,
      from_name: SITE.brand,
      full_name: data.full_name,
      contact_number: data.contact_number,
      address: data.address,
      notes: data.notes || "-",
      order_items: cartLines(items),
      order_total: money(Cart.total()) + " (estimated)",
    });

    label.textContent = originalLabel;
    submit.disabled = false;

    if (!result.ok) {
      status.textContent = result.message || "Could not place the order. Please try again.";
      status.className = "show error";
      return;
    }

    // success view
    $("orderSuccessText").textContent =
      `Thank you, ${data.full_name.split(" ")[0]}! We'll contact you on ${data.contact_number} shortly to confirm your order.`;
    $("orderSuccessList").innerHTML =
      items.map((i) => `<li><span>${escapeText(i.product.name)}</span><b>&times; ${i.qty}</b></li>`).join("") +
      `<li class="om-success-total"><span>Estimated total</span><b>${money(Cart.total())}</b></li>`;
    $("orderFormView").hidden = true;
    $("orderSuccess").hidden = false;
    form.reset();
    Cart.clear();
    modal.querySelector(".om-continue")?.focus();
  });

  render();
}
