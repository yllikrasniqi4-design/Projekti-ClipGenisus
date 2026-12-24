const cards = document.querySelectorAll('.card-starter');
const billingSwitch = document.getElementById('billingSwitch');
const monthlyLabel = document.getElementById('monthlyLabel');
const annualLabel = document.getElementById('annualLabel');

function updateBilling() {
  const isAnnual = billingSwitch.checked;
  monthlyLabel.classList.toggle('active', !isAnnual);
  annualLabel.classList.toggle('active', isAnnual);

  
}

billingSwitch.addEventListener('change', updateBilling);

monthlyLabel.addEventListener('click', () => {
  billingSwitch.checked = false;
  updateBilling();
});

annualLabel.addEventListener('click', () => {
  billingSwitch.checked = true;
  updateBilling();
});

const prices = [
  { monthly: '$0', annual: '$0' },
  { monthly: '$24', annual: '$19' },
  { monthly: '$79', annual: '$63' }
];

cards.forEach((card, index) => {
  
  card.style.transition = 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease';


  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-8px)';
    card.style.boxShadow = '0 12px 30px rgba(255, 107, 0, 0.25)';
    card.style.borderColor = '#ff6b00';
  });

  card.addEventListener('mouseleave', () => {
    if (!card.classList.contains('selected')) {
      card.style.transform = 'translateY(0)';
      card.style.boxShadow = 'none';
      card.style.borderColor = '';
    }
  });

  
  card.addEventListener('click', (e) => {
    if (e.target.closest('.cart-btn')) return;

    cards.forEach(c => {
      c.classList.remove('selected');
      c.style.transform = 'translateY(0)';
      c.style.boxShadow = 'none';
      c.style.borderColor = '';
    });

    card.classList.add('selected');
    card.style.transform = 'translateY(-8px)';
    card.style.boxShadow = '0 12px 30px rgba(255, 107, 0, 0.35)';
    card.style.borderColor = '#ff6b00';
  });

  const btn = card.querySelector('.cart-btn');
  if (btn) {
    btn.style.transition = 'transform 0.15s ease';
    btn.addEventListener('click', () => {
      const p = btn.querySelector('p') || btn;
      const originalText = p.textContent;
      btn.style.transform = 'scale(0.95)';
      p.textContent = 'Selected ✓';

      setTimeout(() => {
        btn.style.transform = 'scale(1)';
        p.textContent = originalText;
      }, 1200);
    });
  }
});


if (billingSwitch) {
  billingSwitch.addEventListener('change', () => {
    const isAnnual = billingSwitch.checked;

    cards.forEach((card, index) => {
      const h1 = card.querySelector('h1');
      if (!h1 || !prices[index]) return;

      const periodSpan = h1.querySelector('span');
      const newPrice = isAnnual ? prices[index].annual : prices[index].monthly;

      h1.style.transition = 'opacity 0.2s ease';
      h1.style.opacity = '0';

      setTimeout(() => {
        h1.innerHTML = `${newPrice} `;
        if (periodSpan) h1.appendChild(periodSpan);
        h1.style.opacity = '1';
      }, 180);
    });
  });
}
