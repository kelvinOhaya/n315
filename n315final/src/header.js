const announcement = document.querySelector('.announcement');
const menuToggle = document.querySelector('.header__toggle');
const navigation = document.querySelector('.header__nav');
const searchInput = document.querySelector('.header__search input');

announcement.querySelector('.announcement__dismiss').addEventListener('click', () => {
  announcement.hidden = true;
  const nextControl = menuToggle.getClientRects().length ? menuToggle : searchInput;
  nextControl.focus();
});

function setMenuOpen(open) {
  navigation.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

export function closeMenu() {
  setMenuOpen(false);
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') === 'false');
});

document.querySelector('.header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const desktopQuery = getComputedStyle(document.documentElement)
  .getPropertyValue('--header-desktop-query').trim();
const desktop = window.matchMedia(desktopQuery);
desktop.addEventListener('change', () => setMenuOpen(false));

const promoStrip = document.querySelector('.promo-strip');
const offers = [...promoStrip.querySelectorAll('.promo-strip__offer')];
const dots = [...promoStrip.querySelectorAll('.promo-strip__dot')];
let activeIndex = offers.findIndex((offer) => offer.classList.contains('is-active'));

function showOffer(index) {
  activeIndex = (index + offers.length) % offers.length;
  offers.forEach((offer, position) => {
    offer.classList.toggle('is-active', position === activeIndex);
  });
  dots.forEach((dot, position) => {
    if (position === activeIndex) {
      dot.setAttribute('aria-current', 'true');
    } else {
      dot.removeAttribute('aria-current');
    }
  });
}

promoStrip.querySelector('.promo-strip__arrow--previous').addEventListener('click', () => {
  showOffer(activeIndex - 1);
});
promoStrip.querySelector('.promo-strip__arrow--next').addEventListener('click', () => {
  showOffer(activeIndex + 1);
});
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => showOffer(index));
});
