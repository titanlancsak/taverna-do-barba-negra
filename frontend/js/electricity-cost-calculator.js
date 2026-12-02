/* Custo de eletricidade — potência, horas, dias e preço por kWh. Client-side. */
(function () {
  const power = document.getElementById('ec-power');
  if (!power) return;
  const hours = document.getElementById('ec-hours');
  const days = document.getElementById('ec-days');
  const price = document.getElementById('ec-price');
  const kwhEl = document.getElementById('ec-kwh');
  const costEl = document.getElementById('ec-cost');
  const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

  function run() {
    const w = parseFloat(power.value), h = parseFloat(hours.value), d = parseFloat(days.value), p = parseFloat(price.value);
    if ([w, h, d, p].some((x) => !isFinite(x))) { kwhEl.textContent = '—'; costEl.textContent = '—'; return; }
    const kwh = (w / 1000) * h * d;
    kwhEl.textContent = fmt(kwh) + ' kWh';
    costEl.textContent = fmt(kwh * p);
  }
  [power, hours, days, price].forEach((el) => el.addEventListener('input', run));
  run();
})();
