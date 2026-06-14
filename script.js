const hero = document.querySelector('.site-header');
if (hero) {
  hero.classList.add('loaded');
}

const now = new Date();
const footer = document.querySelector('.site-footer p');
if (footer) {
  footer.textContent = `© ${now.getFullYear()} Jane Doe. Built with HTML, CSS, and JavaScript.`;
}
