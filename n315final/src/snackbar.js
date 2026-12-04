const snackbar = document.querySelector(".snackbar");
const message = snackbar.querySelector(".snackbar__message");
const dismiss = snackbar.querySelector(".snackbar__dismiss");
let timeout;
let returnFocus;

function hideSnackbar() {
  window.clearTimeout(timeout);
  if (document.activeElement === dismiss && returnFocus?.isConnected) {
    returnFocus.focus();
  }
  snackbar.classList.remove("is-visible");
  dismiss.hidden = true;
}

export function showSnackbar(text, variant) {
  window.clearTimeout(timeout);
  if (document.activeElement !== dismiss) returnFocus = document.activeElement;
  snackbar.classList.toggle("snackbar--success", variant === "success");
  snackbar.classList.toggle("snackbar--error", variant === "error");
  message.replaceChildren(text);
  dismiss.hidden = false;
  snackbar.classList.add("is-visible");
  timeout = window.setTimeout(hideSnackbar, 3500);
}

dismiss.addEventListener("click", hideSnackbar);
