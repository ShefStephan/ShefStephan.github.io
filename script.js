const toggle = document.querySelector('#billingToggle');
const cards = document.querySelectorAll('.tariff-card');
const metricaId = 114935294;

// Шаг 2 воронки: заголовок блока тарифов появился на экране.
const tariffsHeading = document.querySelector('#tariffs .section-heading');
if (tariffsHeading && 'IntersectionObserver' in window) {
  const tariffsObserver = new window.IntersectionObserver((entries, observer) => {
    if (entries.some(entry => entry.isIntersecting)) {
      if (typeof window.ym === 'function') window.ym(metricaId, 'reachGoal', 'tariffs_viewed');
      observer.disconnect();
    }
  }, { threshold: 0.5 });
  tariffsObserver.observe(tariffsHeading);
}

toggle.addEventListener('click', () => {
  const yearly = toggle.getAttribute('aria-checked') !== 'true';
  toggle.setAttribute('aria-checked', String(yearly));
  // Шаг 3: посетитель включил годовую оплату.
  if (yearly && typeof window.ym === 'function') {
    window.ym(metricaId, 'reachGoal', 'annual_selected');
  }
  cards.forEach(card => {
    const monthly = Number(card.dataset.month);
    card.querySelector('.price strong').textContent = `${yearly ? Math.round(monthly * 0.85) : monthly} ₽`;
  });
});
document.querySelectorAll('.tariff-button').forEach(button => button.addEventListener('click', () => {
  const plan = button.dataset.plan;
  const billing = toggle.getAttribute('aria-checked') === 'true' ? 'year' : 'month';
  const destination = `payment.html?plan=${encodeURIComponent(plan)}&billing=${billing}`;
  try {
    sessionStorage.setItem('liniyaSelection', JSON.stringify({ plan, billing, at: Date.now() }));
  } catch (_) { /* Хранилище может быть отключено браузером. */ }
  let navigating = false;
  const navigate = () => {
    if (navigating) return;
    navigating = true;
    location.href = destination;
  };
  // Шаг 4: существующую цель Комфорта записываем до открытия оформления.
  if (plan === 'Комфорт' && typeof window.ym === 'function') {
    const fallback = setTimeout(navigate, 1200);
    try {
      window.ym(metricaId, 'reachGoal', 'comfort_checkout', {}, () => {
        clearTimeout(fallback);
        navigate();
      });
    } catch (_) {
      clearTimeout(fallback);
      navigate();
    }
  } else {
    navigate();
  }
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
