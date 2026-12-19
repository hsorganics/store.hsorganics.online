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
