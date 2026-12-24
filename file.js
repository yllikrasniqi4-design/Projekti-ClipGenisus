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