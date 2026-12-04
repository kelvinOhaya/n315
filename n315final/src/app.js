import "./main.js";
import { loadPages } from "./model.js";
import { cancelAuthReturn, initAuthPage } from "./auth-page.js";
import { closeMenu } from "./header.js";
import { initCartHeader, initCartPage } from "./cart-page.js";

const accountModal = document.querySelector("#account-modal");
const cartTrigger = document.querySelector("#cart-trigger");
const demoLinks = "[data-route-default], #loginBtn, .account-modal__signup, .auth-page a[href='#home'], .header__skip-link";

function changeRoute() {
  cancelAuthReturn();
  const [pageID, query] = window.location.hash.replace("#", "").split("?");
  const mode = new URLSearchParams(query).get("mode");
  loadPages(pageID || "home");
  closeMenu();

  if (pageID === "/auth") {
    initAuthPage(mode, () => {
      window.location.hash = "#home";
    });
    if (accountModal.open) {
      accountModal.addEventListener("close", focusAuth, { once: true });
      accountModal.close();
    } else {
      focusAuth();
    }
  } else if (accountModal.open) {
    accountModal.close();
  }

  if (pageID === "/cart") {
    initCartPage();
    document.querySelector("#cart-heading").focus();
  }
}

function focusAuth() {
  document.querySelector("#auth-heading")?.focus();
}

function initURLListener() {
  window.addEventListener("hashchange", changeRoute);
  changeRoute();
}

function handleLink(event) {
  const link = event.target.closest("a[href]");
  if (!link) return;

  event.preventDefault();
  if (!link.matches(demoLinks) || event.type !== "click") return;

  if (link.matches(".header__skip-link")) {
    document.querySelector("#app").focus();
  } else if (window.location.hash === link.hash) {
    changeRoute();
  } else {
    window.location.hash = link.hash;
  }
}

function initApp() {
  initCartHeader(cartTrigger);
  cartTrigger.addEventListener("click", () => {
    if (window.location.hash === "#/cart") {
      changeRoute();
    } else {
      window.location.hash = "#/cart";
    }
  });
  document.addEventListener("click", handleLink);
  document.addEventListener("auxclick", handleLink);
  initURLListener();
}

initApp();
