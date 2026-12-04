import { openAccountModal } from "./account-modal.js";
import { logout, observeAuthState } from "./firebase/auth.js";
import { showSnackbar } from "./snackbar.js";

const trigger = document.querySelector("#account-trigger");
const accountIcon = document.querySelector("#account-icon");
const logoutIcon = document.querySelector("#logout-icon");
const accountModal = document.querySelector("#account-modal");
const dialog = document.querySelector("#logout-modal");
const cancel = dialog.querySelector("[data-logout-cancel]");
const confirm = dialog.querySelector("[data-logout-confirm]");
let signedIn = false;
let pending = false;
let startedOnBackdrop = false;

observeAuthState((user) => {
  signedIn = Boolean(user);
  const label = signedIn ? "Logout" : "Account";
  accountIcon.toggleAttribute("hidden", signedIn);
  logoutIcon.toggleAttribute("hidden", !signedIn);
  trigger.querySelector("span").textContent = label;
  trigger.setAttribute("aria-label", label);
  trigger.setAttribute("aria-controls", signedIn ? dialog.id : accountModal.id);
  if (signedIn && accountModal.open) accountModal.close();
  if (!signedIn && dialog.open && !pending) dialog.close();
});

trigger.addEventListener("click", () => {
  if (signedIn) {
    dialog.showModal();
    trigger.setAttribute("aria-expanded", "true");
  } else {
    openAccountModal();
  }
});

cancel.addEventListener("click", () => dialog.close());
dialog.addEventListener("cancel", (event) => {
  if (pending) event.preventDefault();
});

dialog.addEventListener("pointerdown", (event) => {
  startedOnBackdrop = event.target === dialog;
});

dialog.addEventListener("click", (event) => {
  if (!pending && startedOnBackdrop && event.target === dialog) dialog.close();
  startedOnBackdrop = false;
});

dialog.addEventListener("close", () => {
  startedOnBackdrop = false;
  trigger.setAttribute("aria-expanded", "false");
  trigger.focus({ preventScroll: true });
});

confirm.addEventListener("click", async () => {
  if (pending) return;
  pending = true;
  cancel.disabled = true;
  confirm.disabled = true;
  dialog.setAttribute("aria-busy", "true");

  try {
    await logout();
    dialog.close();
    showSnackbar("Logged out successfully", "success");
  } catch {
    dialog.close();
    showSnackbar("Could not log out. Try again.", "error");
  } finally {
    pending = false;
    cancel.disabled = false;
    confirm.disabled = false;
    dialog.removeAttribute("aria-busy");
  }
});
