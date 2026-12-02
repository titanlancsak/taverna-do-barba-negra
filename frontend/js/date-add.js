/* Somar/subtrair tempo a uma data. Client-side, ao vivo. */
(function () {
  const dateEl = document.getElementById('da-date');
  if (!dateEl) return;
  const amount = document.getElementById('da-amount');
  const unit = document.getElementById('da-unit');
  const out = document.getElementById('da-output');

  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function run() {
    if (!dateEl.value) { out.value = ''; return; }
    const d = new Date(dateEl.value + 'T00:00:00');
    if (isNaN(d)) { out.value = ''; return; }
    const amt = parseInt(amount.value, 10) || 0;
    if (unit.value === 'days') d.setDate(d.getDate() + amt);
    else if (unit.value === 'weeks') d.setDate(d.getDate() + amt * 7);
    else if (unit.value === 'months') d.setMonth(d.getMonth() + amt);
    else d.setFullYear(d.getFullYear() + amt);
    const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    out.value = iso + ' (' + WD[d.getDay()] + ')';
  }

  [dateEl, amount, unit].forEach((el) => el.addEventListener('input', run));
  run();
})();
