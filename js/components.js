// Tiny component system that works everywhere (even when index.html is
// opened by double-click): each file in /components calls registerComponent(),
// then renderComponents() swaps every <div data-component="name"> for its HTML.

const componentRegistry = {};

function registerComponent(name, html) {
  componentRegistry[name] = html;
}

function renderComponents() {
  document.querySelectorAll("[data-component]").forEach((el) => {
    const name = el.dataset.component;
    if (componentRegistry[name] === undefined) {
      console.error(`Component "${name}" is not registered.`);
      return;
    }
    el.outerHTML = componentRegistry[name];
  });
}

// Quantity stepper:  [-] 2 [+]   (behaviour is wired up once, in js/cart.js)
// id = index of the product in PRODUCTS (data/products.js)
function stepperHTML(id, qty) {
  return `
    <div class="stepper" data-id="${id}">
      <button type="button" class="step-btn" data-step="-1" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
      <input class="qty-input" type="text" inputmode="numeric" value="${qty}" aria-label="Quantity" />
      <button type="button" class="step-btn" data-step="1" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
    </div>`;
}
