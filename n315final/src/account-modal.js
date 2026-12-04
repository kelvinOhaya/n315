const trigger = document.querySelector('#account-trigger');
const icon = document.querySelector('#account-icon');
const modal = document.querySelector('#account-modal');
const mobileHeader = document.querySelector('.header__main');
const closeButton = modal.querySelector('.account-modal__close');
const desktop = window.matchMedia(
  getComputedStyle(document.documentElement).getPropertyValue('--header-desktop-query').trim(),
);

function positionModal() {
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const iconBounds = icon.getBoundingClientRect();
  const triggerCenter = iconBounds.left + iconBounds.width / 2;
  const width = modal.offsetWidth;
  const preferredLeft = desktop.matches ? triggerCenter - width + 20 : (viewportWidth - width) / 2;
  const left = Math.max(12, Math.min(preferredLeft, viewportWidth - width - 12));
  const anchorBottom = desktop.matches
    ? trigger.getBoundingClientRect().bottom
    : mobileHeader.getBoundingClientRect().bottom;
  const top = Math.max(12, Math.min(anchorBottom + 9, viewportHeight - 112));
  const caret = Math.max(12, Math.min(triggerCenter - left, width - 12));

  modal.style.setProperty('--account-top', `${top}px`);
  modal.style.setProperty('--account-left', `${left}px`);
  modal.style.setProperty('--account-caret', `${caret}px`);
}

export function openAccountModal() {
  modal.showModal();
  positionModal();
  trigger.setAttribute('aria-expanded', 'true');
}

closeButton.addEventListener('click', () => modal.close());

let startedOnBackdrop = false;
modal.addEventListener('pointerdown', (event) => {
  startedOnBackdrop = event.target === modal;
});

modal.addEventListener('click', (event) => {
  if (startedOnBackdrop && event.target === modal) modal.close();
  startedOnBackdrop = false;
});

modal.addEventListener('close', () => {
  startedOnBackdrop = false;
  trigger.setAttribute('aria-expanded', 'false');
  trigger.focus({ preventScroll: true });
});

window.addEventListener('resize', () => {
  if (modal.open) positionModal();
});
