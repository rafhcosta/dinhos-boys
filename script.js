const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');
const quoteForm = document.querySelector('#quote-form');
const currentYear = document.querySelector('#current-year');

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    primaryNav.classList.toggle('is-open', !isOpen);
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      primaryNav.classList.remove('is-open');
    });
  });
}

if (quoteForm) {
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!quoteForm.reportValidity()) {
      return;
    }

    const formData = new FormData(quoteForm);
    const message = [
      'Olá! Gostaria de solicitar um orçamento.',
      `Meu nome: ${formData.get('name')}`,
      `Serviço: ${formData.get('service')}`,
      `Trajeto: ${formData.get('route')}`,
    ].join('\n');

    window.location.assign(`https://wa.me/5511995581733?text=${encodeURIComponent(message)}`);
  });
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}
