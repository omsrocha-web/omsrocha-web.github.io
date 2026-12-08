(() => {
  const buttons = document.querySelectorAll('.language-button');
  const translated = document.querySelectorAll('[data-en][data-es]');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');

  function setLanguage(language) {
    document.documentElement.lang = language;
    translated.forEach((element) => { element.innerHTML = element.dataset[language]; });
    buttons.forEach((button) => {
      const active = button.dataset.language === language;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    try { localStorage.setItem('omsrocha-language', language); } catch (_) {}
  }

  buttons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  try {
    const saved = localStorage.getItem('omsrocha-language');
    if (saved === 'en' || saved === 'es') setLanguage(saved);
  } catch (_) {}

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      nav.classList.remove('is-open');
    }));
  }

  const hero = document.querySelector('.hero-image');
  if (hero) hero.addEventListener('error', () => { hero.style.display = 'none'; });
})();
