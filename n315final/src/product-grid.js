import { banners, products } from './products.js';
import { addCartItem } from './cart-state.js';
import { showSnackbar } from './snackbar.js';

const grid = document.querySelector('.product-grid__cards');
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const number = new Intl.NumberFormat('en-US');

const star = '<path d="m12 2 3 6.5 7 .8-5.2 4.8 1.5 7-6.3-3.6-6.3 3.6 1.5-7L2 9.3l7-.8z"/>';
const truck = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h13v12H7m8-9h4l3 4v5h-2m-5 0h1M2 17h1m-2-7h8m-7 3h5"/><circle cx="5" cy="17" r="2"/><circle cx="18" cy="17" r="2"/></svg>';

function shuffled(values) {
  const result = [...values];

  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }

  return result;
}

function price(value, original, description) {
  const [dollars, cents] = money.format(value).split('.');

  return `<div class="product-card__price-row">
    <div class="product-card__amounts">
      <strong class="product-card__price" aria-label="${money.format(value)}">${dollars}<sup><span class="product-grid__sr-only">.</span>${cents}</sup></strong>
      <s>${money.format(original)}</s>
    </div>
    <span class="product-card__price-description">${description}</span>
  </div>`;
}

function renderCard(product, banner, index) {
  const titleId = `product-title-${index}`;

  return `<li class="product-grid__item">
    <article class="product-card" data-product-index="${index}" aria-labelledby="${titleId}">
      <div class="product-card__badge-slot">
        ${banner ? `<span class="product-card__badge product-card__badge--${banner[0]}">${banner[1]}</span>` : ''}
      </div>
      <img class="product-card__image" src="${product.image}" alt="" loading="lazy">
      <div class="product-card__swatches" role="group" aria-label="Colors for ${product.name}">
        ${product.colors.map(([label, color], position) => `<button class="product-card__swatch"
          type="button" style="--swatch: ${color}" aria-label="${label}" title="${label}" aria-pressed="${position === 0}"></button>`).join('')}
      </div>
      <h2 class="product-card__title" id="${titleId}">${product.name}</h2>
      <div class="product-card__pricing">
        ${price(product.starter, product.original, 'with Keurig® Starter Kit')}
        ${price(product.deal, product.original, `Site deal: ${money.format(product.original - product.deal)} Off`)}
      </div>
      <div class="product-card__rating">
        <span class="product-card__stars" aria-hidden="true">
          ${Array.from({ length: 5 }, (_, position) => {
            const fill = Math.max(0, Math.min(1, Number(product.rating) - position));
            const id = `star-${index}-${position}`;
            return `<svg viewBox="0 0 24 24"><defs><linearGradient id="${id}">
              <stop offset="${fill * 100}%" stop-color="currentColor"/>
              <stop offset="${fill * 100}%" stop-color="#d5d1cb"/>
            </linearGradient></defs><g fill="url(#${id})">${star}</g></svg>`;
          }).join('')}
        </span>
        <span><span class="product-grid__sr-only">Rated </span>${product.rating}<span class="product-grid__sr-only"> out of 5</span></span>
        <span class="product-card__reviews">(${number.format(product.reviews)})<span class="product-grid__sr-only"> reviews</span></span>
      </div>
      <p class="product-card__shipping">${truck} Free shipping</p>
      <label class="product-card__compare"><input type="checkbox" aria-label="Compare ${product.name}"> Compare</label>
      <button class="product-card__buy" type="button" aria-label="Buy now: ${product.name}">BUY NOW</button>
    </article>
  </li>`;
}

const assignedBanners = shuffled(banners);
grid.innerHTML = products.map((product, index) => renderCard(product, assignedBanners[index], index)).join('');

grid.addEventListener('click', (event) => {
  const control = event.target.closest('.product-card__swatch, .product-card__buy');
  if (!control) return;

  const card = control.closest('.product-card');
  const swatches = card.querySelectorAll('.product-card__swatch');
  if (control.matches('.product-card__buy')) {
    const index = Number(card.dataset.productIndex);
    const color = card.querySelector('.product-card__swatch[aria-pressed="true"]').getAttribute('aria-label');
    addCartItem(index, color);
    showSnackbar(`Added ${products[index].name} to your cart`, 'success');
    return;
  }

  swatches.forEach((swatch) => swatch.setAttribute('aria-pressed', String(swatch === control)));
});
