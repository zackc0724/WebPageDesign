"use strict";
(() => {
  const form = document.getElementById("registration-form");
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const confirmEmailField = document.getElementById("confirm-email");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const confirmError = document.getElementById("confirm-email-error");

  let triedSubmit = false;

  function setError(el, msg) {
    el.textContent = msg;
  }
  function clearError(el) {
    el.textContent = "";
  }

  function validateName(show) {
    const ok = nameField.value.trim() !== "";
    if (!ok && show) setError(nameError, "Name is required.");
    else if (ok) clearError(nameError);
    return ok;
  }

  function validateEmail(show) {
    const ok = emailField.value.trim() !== "";
    if (!ok && show) setError(emailError, "Email is required.");
    else if (ok && triedSubmit) clearError(emailError);
    return ok;
  }

  function validateConfirmEmail(show) {
    const ok =
      confirmEmailField.value.trim() !== "" &&
      confirmEmailField.value === emailField.value;
    if (!ok && show) setError(confirmError, "Confirm Email must match Email.");
    else if (ok && triedSubmit) clearError(confirmError);
    return ok;
  }

  nameField.addEventListener("input", () => validateName(true));

  form.addEventListener("submit", (e) => {
    triedSubmit = true;
    const nameOk = validateName(true);
    const emailOk = validateEmail(true);
    const confirmOk = validateConfirmEmail(true);
    if (!(nameOk && emailOk && confirmOk)) {
      e.preventDefault();
      if (!nameOk) nameField.focus();
      else if (!emailOk) emailField.focus();
      else confirmEmailField.focus();
    }
  });
})();
