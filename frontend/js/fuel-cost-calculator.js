/* Custo de combustível — distância, consumo e preço. Client-side. */
(function () {
  const dist = document.getElementById('fc-dist');
  if (!dist) return;
  const eff = document.getElementById('fc-eff');
  const price = document.getElementById('fc-price');
  const litersEl = document.getElementById('fc-liters');
  const costEl = document.getElementById('fc-cost');
  const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

  function run() {
    const d = parseFloat(dist.value), e = parseFloat(eff.value), p = parseFloat(price.value);
    if (!(d >= 0) || !(e > 0) || !(p >= 0)) { litersEl.textContent = '—'; costEl.textContent = '—'; return; }
    const liters = d / e;
    litersEl.textContent = fmt(liters) + ' L';
    costEl.textContent = fmt(liters * p);
  }
  [dist, eff, price].forEach((el) => el.addEventListener('input', run));
  run();
})();
