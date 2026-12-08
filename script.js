(() => {
  const languageButtons = document.querySelectorAll('.language-button');
  const translatable = document.querySelectorAll('[data-en][data-es]');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');

  function setLanguage(language) {
    document.documentElement.lang = language;
    translatable.forEach((element) => {
      element.innerHTML = element.dataset[language];
    });
    languageButtons.forEach((button) => {
      const active = button.dataset.language === language;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    try { localStorage.setItem('omsrocha-language', language); } catch (_) { /* Storage may be disabled. */ }
  }

  languageButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  try {
    const savedLanguage = localStorage.getItem('omsrocha-language');
    if (savedLanguage === 'es' || savedLanguage === 'en') setLanguage(savedLanguage);
  } catch (_) { /* Default to English when storage is unavailable. */ }

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    nav.classList.toggle('is-open', !isOpen);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    nav.classList.remove('is-open');
  }));
})();
