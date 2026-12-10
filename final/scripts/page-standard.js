// Navigation

const navButton = document.querySelector('#nav-button');
const navBar = document.querySelector('#nav-bar');

navButton.addEventListener('click', () => {
  const isOpen = navButton.classList.toggle('show');
  navButton.setAttribute('aria-expanded', isOpen);
  navBar.classList.toggle('show');
});

// Footer Time

const current = new Date();
const currentYear = document.querySelector('#current-year');

currentYear.innerHTML = current.getFullYear();
document.querySelector('#last-modified').innerHTML = document.lastModified;