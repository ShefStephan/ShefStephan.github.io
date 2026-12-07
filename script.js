const toggle = document.querySelector('#billingToggle');
const cards = document.querySelectorAll('.tariff-card');
toggle.addEventListener('click', () => {
  const yearly = toggle.getAttribute('aria-checked') !== 'true';
  toggle.setAttribute('aria-checked', String(yearly));
  cards.forEach(card => {
    const monthly = Number(card.dataset.month);
    card.querySelector('.price strong').textContent = `${yearly ? Math.round(monthly * 0.85) : monthly} ₽`;
  });
});
document.querySelectorAll('.tariff-button').forEach(button => button.addEventListener('click', () => {
  document.querySelector('#coverage').scrollIntoView({ behavior: 'smooth' });
  document.querySelector('#address').focus({ preventScroll: true });
  document.querySelector('#addressResult').textContent = `Вы выбрали тариф «${button.dataset.plan}». Введите адрес для демонстрации проверки.`;
}));
document.querySelector('#addressForm').addEventListener('submit', event => {
  event.preventDefault();
  const address = document.querySelector('#address').value.trim();
  document.querySelector('#addressResult').textContent = address.length < 5 ? 'Введите адрес подробнее.' : `Адрес «${address}» получен. Это демонстрация интерфейса — доступность подключения не проверяется.`;
});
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
