/* Conversor de duração — dias/horas/minutos/segundos. Client-side, ao vivo. */
(function () {
  const valEl = document.getElementById('du-value');
  if (!valEl) return;
  const unit = document.getElementById('du-unit');
  const out = {
    days: document.getElementById('du-days'),
    hours: document.getElementById('du-hours'),
    minutes: document.getElementById('du-minutes'),
    seconds: document.getElementById('du-seconds'),
  };
  const FACTOR = { days: 86400, hours: 3600, minutes: 60, seconds: 1 };
  const fmt = (n) => (Number.isInteger(n) ? String(n) : (Math.round(n * 1e6) / 1e6).toString());

  function run() {
    const v = parseFloat(valEl.value);
    if (!isFinite(v)) { Object.values(out).forEach((e) => { e.textContent = '—'; }); return; }
    const total = v * FACTOR[unit.value];
    out.days.textContent = fmt(total / 86400);
    out.hours.textContent = fmt(total / 3600);
    out.minutes.textContent = fmt(total / 60);
    out.seconds.textContent = fmt(total);
  }

  [valEl, unit].forEach((el) => el.addEventListener('input', run));
  run();
})();
