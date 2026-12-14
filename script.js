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
  const plan = button.dataset.plan;
  const billing = toggle.getAttribute('aria-checked') === 'true' ? 'year' : 'month';
  try {
  sessionStorage.setItem('liniyaSelection', JSON.stringify({
    plan,
    billing,
    at: Date.now()
  }));
} catch (_) {}
  location.href = `payment.html?plan=${encodeURIComponent(plan)}&billing=${billing}`;
}));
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
