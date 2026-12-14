const plans = {
  'Старт': { speed: 100, price: 490 },
  'Комфорт': { speed: 500, price: 690 },
  'Максимум': { speed: 1000, price: 990 }
};
const params = new URLSearchParams(location.search);
const planName = Object.hasOwn(plans, params.get('plan')) ? params.get('plan') : 'Комфорт';
const yearly = params.get('billing') === 'year';
const plan = plans[planName];
// Учитываем именно переход с кнопки тарифа, а не прямое открытие URL.
let selection = null;
try {
  selection = JSON.parse(sessionStorage.getItem('liniyaSelection') || 'null');
  sessionStorage.removeItem('liniyaSelection');
} catch (_) { /* Хранилище может быть отключено браузером. */ }
const cameFromTariffs = selection && selection.plan === planName &&
  selection.billing === (yearly ? 'year' : 'month') &&
  Date.now() - selection.at < 10 * 60 * 1000;
if (cameFromTariffs && typeof window.ym === 'function') {
  if (yearly) window.ym(114935294, 'reachGoal', 'annual_checkout');
}
document.querySelector('#selectedPlan').textContent = planName;
document.querySelector('#selectedSpeed').textContent = `${plan.speed} Мбит/с`;
document.querySelector('#selectedBilling').textContent = yearly ? 'За год (скидка 15%)' : 'За месяц';
document.querySelector('#selectedPrice').textContent = yearly ? `${Math.round(plan.price * 0.85) * 12} ₽/год` : `${plan.price} ₽/мес.`;
document.querySelector('#orderForm').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#orderResult').textContent = 'Демонстрация завершена. Заявка не отправлена, оплата не списана.';
  if (typeof window.ym === 'function') window.ym(114935294, 'reachGoal', 'demo_checkout_complete');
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
