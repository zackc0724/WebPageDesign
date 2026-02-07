"use strict";

(() => {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navToggle.addEventListener("keydown", (evt) => {
      if (evt.key === " " || evt.key === "Enter") {
        evt.preventDefault();
        navToggle.click();
      }
    });
  }

  const dialog = document.querySelector(".subscribe-dialog");
  const subscribeButtons = document.querySelectorAll(".subscribe-btn");
  const cancelBtn = document.querySelector(".js-cancel-dialog");

  const emailInput = document.getElementById("email");
  const confirmInput = document.getElementById("confirm");
  const catInput = document.getElementById("catname");

  const emailErr = document.getElementById("email-error");
  const confirmErr = document.getElementById("confirm-error");
  const catErr = document.getElementById("catname-error");

  function openDialogForCat(catName) {
    if (!dialog) return;
    if (catInput) {
      catInput.value = catName || "";
    }
    dialog.showModal();
  }

  subscribeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const catName = btn.getAttribute("data-cat") || "";
      openDialogForCat(catName);
    });
  });

  if (cancelBtn && dialog) {
    cancelBtn.addEventListener("click", () => {
      dialog.close();
    });
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      emailErr.textContent = "Email is required.";
      return false;
    }
    if (!value.includes("@")) {
      emailErr.textContent = "Email must contain @.";
      return false;
    }
    emailErr.textContent = "";
    return true;
  }

  function validateConfirm() {
    const value = confirmInput.value.trim();
    if (!value) {
      confirmErr.textContent = "Please confirm your email.";
      return false;
    }
    if (value !== emailInput.value.trim()) {
      confirmErr.textContent = "Emails do not match.";
      return false;
    }
    confirmErr.textContent = "";
    return true;
  }

  function validateCat() {
    const value = catInput.value.trim();
    if (!value) {
      catErr.textContent = "Please enter the cat name.";
      return false;
    }
    catErr.textContent = "";
    return true;
  }

  if (emailInput) {
    emailInput.addEventListener("change", validateEmail);
  }
  if (confirmInput) {
    confirmInput.addEventListener("change", validateConfirm);
  }
  if (catInput) {
    catInput.addEventListener("change", validateCat);
  }

  const form = dialog ? dialog.querySelector("form") : null;
  if (form) {
    form.addEventListener("submit", (evt) => {
      const okEmail = validateEmail();
      const okConfirm = validateConfirm();
      const okCat = validateCat();
      if (!okEmail || !okConfirm || !okCat) {
        evt.preventDefault();
      }
    });
  }
})();
