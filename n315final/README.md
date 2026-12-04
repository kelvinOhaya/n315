# Keurig Storefront Demo

This practice storefront brings a Keurig-inspired shopping experience to life with semantic HTML5, Sass (SCSS), and vanilla JavaScript. I built it step by step for my final in n315, starting with responsive layouts and then adding dynamic view injection, client-side form validation, shopping cart state, and Firebase Authentication.

## Live Demo / URL

[[https://in-info-web4.luddy.indianapolis.iu.edu/~kelohaya/n315final/#home](https://in-info-web4.luddy.indianapolis.iu.edu/~kelohaya/n315final/#home)]

## What to demo

- **Responsive storefront.** Resize the window to see the header, promo strip, hero banner, and 10-card coffee maker grid adapt across screen sizes. The Account icon opens a keyboard-accessible popover.
- **Sign in and create an account.** The `#/auth` view switches between both forms in place. Client-side validation runs before Firebase Authentication, and green or red snackbars report the result. Once signed in, the header shows a Logout control with a confirmation dialog.
- **Shopping cart.** Choose a finish and click **Buy Now** to add a coffee maker and update the header badge. Open `#/cart` to review quantities and prices or empty the cart. The cart survives reloads in the same browser tab.
- **Navigation.** The hash router swaps views inside `#app` without a full page reload. The brand logo returns to the storefront, and the demo link guard blocks external links during a walkthrough.

## Run locally

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.
