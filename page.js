const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  document.querySelector('.header nav').classList.toggle('open', open);
});
document.querySelectorAll('.header nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('.header nav').classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
