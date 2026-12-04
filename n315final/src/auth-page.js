import { showSnackbar } from "./snackbar.js";
import { authenticate, authErrorMessage } from "./firebase/auth.js";

let returnTimer;
let requestPending = false;

export function cancelAuthReturn() {
  window.clearTimeout(returnTimer);
}

function setMode(page, mode) {
  const signingUp = mode === "signup";
  page.querySelector("#loginForm").hidden = signingUp;
  page.querySelector("#signupForm").hidden = !signingUp;
  page.querySelector("#auth-heading").textContent = signingUp ? "Create Account" : "Sign In";
  page.querySelector("#loginFeedback").textContent = "";

  page.querySelectorAll("[aria-pressed][data-auth-mode]").forEach((button) => {
    const activeMode = signingUp ? "signup" : "signin";
    button.setAttribute("aria-pressed", String(button.dataset.authMode === activeMode));
  });
}

function switchMode(event) {
  const button = event.target.closest("[data-auth-mode]");
  if (!button) return;

  cancelAuthReturn();
  const page = event.currentTarget;
  setMode(page, button.dataset.authMode);
  if (!button.hasAttribute("aria-pressed")) page.querySelector("#auth-heading").focus();
}

function clearSignupError(event) {
  if (!event.target.closest("#signupForm")) return;

  event.target.removeAttribute("aria-invalid");
  if (event.target.id === "signup-password") {
    event.currentTarget.querySelector("#signup-confirm").removeAttribute("aria-invalid");
  }
}

function submitSignup(form) {
  const name = form.querySelector("#signup-name");
  const email = form.querySelector("#signup-email");
  const password = form.querySelector("#signup-password");
  const confirm = form.querySelector("#signup-confirm");
  email.value = email.value.trim();

  const error = [
    [!email.value || email.validity.typeMismatch, email, "Enter a valid email address."],
    [password.value.length < 6, password, "Password must be at least 6 characters."],
    [!name.value.trim(), name, "Enter your name."],
    [password.value !== confirm.value, confirm, "Enter the same password in both fields."],
  ].find(([invalid]) => invalid);

  form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));

  if (error) {
    const [, field, message] = error;
    field.setAttribute("aria-invalid", "true");
    field.focus();
    showSnackbar(message, "error");
    return false;
  }

  return true;
}

function setAuthPending(page, pending) {
  page.setAttribute("aria-busy", String(pending));
  page.querySelectorAll("input, button").forEach((control) => {
    control.disabled = pending;
  });
}

async function submitAuth(event, returnToDefault) {
  event.preventDefault();
  if (requestPending) return;

  cancelAuthReturn();
  const page = event.currentTarget;
  const form = event.target;
  const signingUp = form.id === "signupForm";
  page.querySelector("#loginFeedback").textContent = "";
  if (signingUp && !submitSignup(form)) return;

  const email = form.querySelector('input[type="email"]').value.trim();
  const password = form.querySelector('input[type="password"]').value;
  const authHash = window.location.hash;
  const isCurrentView = () => form.isConnected && window.location.hash === authHash;
  requestPending = true;
  setAuthPending(page, true);

  try {
    await authenticate({ email, password, signingUp });
  } catch (error) {
    if (isCurrentView()) showSnackbar(authErrorMessage(error, signingUp), "error");
    return;
  } finally {
    requestPending = false;
    const currentPage = document.querySelector(".auth-page");
    if (currentPage) setAuthPending(currentPage, false);
  }

  if (!isCurrentView()) return;
  form.reset();
  form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
  showSnackbar(signingUp ? "Account created successfully" : "Logged in successfully", "success");

  returnTimer = window.setTimeout(() => {
    if (isCurrentView()) returnToDefault();
  }, 1000);
}

export function initAuthPage(mode, returnToDefault) {
  const page = document.querySelector(".auth-page");
  setMode(page, mode);
  setAuthPending(page, requestPending);
  page.addEventListener("click", switchMode);
  page.addEventListener("input", clearSignupError);
  page.addEventListener("invalid", cancelAuthReturn, true);
  page.onsubmit = (event) => submitAuth(event, returnToDefault);
}

