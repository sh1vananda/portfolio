/// <reference types="vite/client" />

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Production HTML is already rendered. React is only needed to mount the page in Vite dev.
if (import.meta.env.DEV) {
  const [{ createElement }, { createRoot }, { default: App }] = await Promise.all([
    import("react"),
    import("react-dom/client"),
    import("./App"),
  ]);
  const root = document.getElementById("root");
  if (!root) throw new Error("Could not find the portfolio root element.");
  createRoot(root).render(createElement(App));
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest('#mobile-menu a[href^="#"]');
  link?.closest("details")?.removeAttribute("open");
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const menu = document.querySelector<HTMLDetailsElement>("#mobile-menu[open]");
  if (menu) {
    menu.open = false;
    menu.querySelector("summary")?.focus();
  }
});
