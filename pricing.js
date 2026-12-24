const plans = document.querySelectorAll('.plan');
const billingSwitch = document.getElementById('billingSwitch');
const monthlyLabel = document.getElementById('monthlyLabel');
const annualLabel = document.getElementById('annualLabel');

function updateBilling() {
  const period = billingSwitch.checked ? 'annual' : 'monthly';
  monthlyLabel.classList.toggle('active', period === 'monthly');
  annualLabel.classList.toggle('active', period === 'annual');

  document.querySelectorAll('.price span').forEach(price => {
    price.style.opacity = 0;
    setTimeout(() => {
      price.textContent = price.dataset[period];
      price.style.opacity = 1;
    }, 180);
  });
}

billingSwitch.addEventListener('change', updateBilling);
monthlyLabel.addEventListener('click', () => { billingSwitch.checked = false; updateBilling(); });
annualLabel.addEventListener('click', () => { billingSwitch.checked = true; updateBilling(); });

plans.forEach(plan => {
  plan.addEventListener('pointermove', e => {
    const box = plan.getBoundingClientRect();
    plan.style.setProperty('--x', `${e.clientX - box.left}px`);
    plan.style.setProperty('--y', `${e.clientY - box.top}px`);
  });

  plan.addEventListener('click', () => {
    plans.forEach(p => p.classList.toggle('selected', p === plan));
  });
});
