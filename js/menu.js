// Alder & Bean: hamburger menu (phones only, 600px and below)
const header = document.querySelector('header');
const toggle = document.querySelector('.menu-toggle');
const phone = window.matchMedia('(max-width: 600px)');

function setMenu(open) {
  header.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

// Tells the CSS that JavaScript is running, so it's safe to hide the menu
header.classList.add('has-menu');

// Open / close on button tap
toggle.addEventListener('click', () => {
  setMenu(!header.classList.contains('is-open'));
});

// Close after choosing a link
header.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Close with the Escape key, and return focus to the button
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});

// Close when tapping outside the header
document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) setMenu(false);
});

// Reset if the screen grows past phone size
phone.addEventListener('change', () => setMenu(false));
