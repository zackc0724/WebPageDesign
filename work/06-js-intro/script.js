(() => {
  "use strict";

  const nav = document.querySelector(".site-nav");
  const button = document.getElementById("menuToggle");
  const dropdown = document.getElementById("menu-dropdown");

  if (!nav || !button || !dropdown) return;

  button.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
      dropdown.removeAttribute("hidden");
    } else {
      dropdown.setAttribute("hidden", "");
    }
  });
})();
