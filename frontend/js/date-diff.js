/* Diferença entre datas — dias (e semanas) entre duas datas. Client-side. */
(function () {
  const start = document.getElementById('dd-start');
  if (!start) return;

  const end = document.getElementById('dd-end');
  const daysEl = document.getElementById('dd-days');
  const weeksEl = document.getElementById('dd-weeks');

  function run() {
    if (!start.value || !end.value) { daysEl.textContent = '—'; weeksEl.textContent = ''; return; }
    const a = new Date(start.value);
    const b = new Date(end.value);
    const days = Math.round(Math.abs(b - a) / 86400000);
    daysEl.textContent = String(days);
    const w = Math.floor(days / 7);
    const d = days % 7;
    weeksEl.textContent = `${w}w ${d}d`;
  }

  [start, end].forEach((el) => el.addEventListener('input', run));
  run();
})();
