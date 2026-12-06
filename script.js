const toggle = document.getElementById('languageToggle');
let currentLanguage = 'en';
toggle.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'ml' : 'en';
  document.body.classList.toggle('ml', currentLanguage === 'ml');
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll('[data-en][data-ml]').forEach(el => {
    const value = el.dataset[currentLanguage];
    if (value.includes('\n')) el.innerHTML = value.replace(/\n/g, '<br>');
    else el.textContent = value;
  });
  toggle.textContent = currentLanguage === 'en' ? 'മലയാളം' : 'English';
});
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
