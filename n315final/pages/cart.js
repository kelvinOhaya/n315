const cart = /*html*/ `
  <section class="page cart" aria-labelledby="cart-heading">
    <div class="cart__header">
      <div>
        <h1 id="cart-heading" tabindex="-1">Shopping Cart</h1>
        <p id="cart-summary"></p>
      </div>
      <button class="cart__action" id="emptyCart" type="button">Empty Cart</button>
    </div>
    <ul class="cart__items" id="cart-items"></ul>
    <div class="cart__empty" id="cart-empty" hidden>
      <p>Your cart is empty.</p>
      <a class="cart__action" data-route-default href="#home">Back to shopping</a>
    </div>
  </section>
`;

export default cart;
