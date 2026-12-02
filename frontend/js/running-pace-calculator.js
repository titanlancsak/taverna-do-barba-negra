/* Calculadora de pace (corrida) — distância + tempo → pace e velocidade. */
(function () {
  const dist = document.getElementById('pc-dist');
  if (!dist) return;
  const time = document.getElementById('pc-time');
  const paceEl = document.getElementById('pc-pace');
  const speedEl = document.getElementById('pc-speed');

  function run() {
    const d = parseFloat(dist.value), t = parseFloat(time.value);
    if (!(d > 0) || !(t > 0)) { paceEl.textContent = '—'; speedEl.textContent = '—'; return; }
    const paceMin = t / d; // minutos por km
    const mm = Math.floor(paceMin);
    const ss = Math.round((paceMin - mm) * 60);
    const mmss = (ss === 60) ? (mm + 1) + ':00' : mm + ':' + String(ss).padStart(2, '0');
    paceEl.textContent = mmss + ' /km';
    speedEl.textContent = (Math.round((d / (t / 60)) * 100) / 100) + ' km/h';
  }
  [dist, time].forEach((el) => el.addEventListener('input', run));
  run();
})();
