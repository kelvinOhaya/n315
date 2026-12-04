import { cartEvents, emptyCart, getCartCount, getCartItems } from "./cart-state.js";
import { showSnackbar } from "./snackbar.js";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function itemCount() {
  const count = getCartCount();
  return `${count} ${count === 1 ? "item" : "items"}`;
}

export function initCartHeader(trigger) {
  const badge = trigger.querySelector(".header__cart-count");
  function updateBadge() {
    badge.textContent = getCartCount();
    trigger.setAttribute("aria-label", `Shopping cart, ${itemCount()}`);
  }

  cartEvents.addEventListener("change", updateBadge);
  updateBadge();
}

function renderCart() {
  const items = getCartItems();
  const empty = items.length === 0;
  document.querySelector("#cart-summary").textContent = itemCount();
  document.querySelector("#emptyCart").hidden = empty;
  document.querySelector("#cart-empty").hidden = !empty;
  const list = document.querySelector("#cart-items");
  list.hidden = empty;
  list.innerHTML = items.map(({ product, color, quantity }) => `
    <li class="cart__item">
      <img src="${product.image}" alt="">
      <div>
        <h2>${product.name}</h2>
        <p>Color: ${color}</p>
        <p>Quantity: ${quantity}</p>
      </div>
      <p class="cart__price">${money.format(product.deal)} each</p>
    </li>
  `).join("");
}

function clearCart() {
  emptyCart();
  renderCart();
  document.querySelector("#cart-empty a").focus();
  showSnackbar("Cart emptied", "success");
}

export function initCartPage() {
  renderCart();
  document.querySelector("#emptyCart").addEventListener("click", clearCart);
}
