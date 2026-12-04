import { products } from "./products.js";

const storageKey = "coffee-maker-cart";
export const cartEvents = new EventTarget();
let items = readCart();

function readCart() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    if (!Array.isArray(saved)) return [];

    return saved.filter((item) =>
      Number.isInteger(item?.index) && Number.isSafeInteger(item.quantity) && item.quantity > 0 &&
      products[item.index]?.colors.some(([color]) => color === item.color),
    );
  } catch {
    return [];
  }
}

function cartChanged() {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(items));
  } catch {
    // The in-memory cart still works when browser storage is unavailable.
  }
  cartEvents.dispatchEvent(new Event("change"));
}

export function addCartItem(index, color) {
  const item = items.find((entry) => entry.index === index && entry.color === color);
  if (item) {
    item.quantity += 1;
  } else {
    items.push({ index, color, quantity: 1 });
  }
  cartChanged();
}

export function getCartItems() {
  return items.map(({ index, color, quantity }) => ({ product: products[index], color, quantity }));
}

export function getCartCount() {
  return items.reduce((count, item) => count + item.quantity, 0);
}

export function emptyCart() {
  items = [];
  cartChanged();
}
