import auth from "../pages/auth.js";
import cart from "../pages/cart.js";

const pages = new Map([["/auth", auth], ["/cart", cart]]);
const app = document.querySelector("#app");
const home = document.createDocumentFragment();
let activePage = "home";

export function loadPages(pageID) {
  const nextPage = pages.has(pageID) ? pageID : "home";
  if (nextPage === activePage) return;

  if (activePage === "home") {
    // Keep the existing storefront nodes so their listeners and selections survive Back.
    home.append(...app.childNodes);
  }

  if (nextPage === "home") {
    app.replaceChildren(home);
  } else {
    app.innerHTML = pages.get(nextPage);
  }

  activePage = nextPage;
}
