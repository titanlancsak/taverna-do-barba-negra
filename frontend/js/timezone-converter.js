/* Conversor de fuso horário — hora local → outro fuso. Client-side (Intl). */
(function () {
  const dt = document.getElementById('tz-dt');
  if (!dt) return;
  const zone = document.getElementById('tz-zone');
  const out = document.getElementById('tz-out');

  function run() {
    if (!dt.value) { out.textContent = '—'; return; }
    const instant = new Date(dt.value);
    if (isNaN(instant)) { out.textContent = '—'; return; }
    try {
      out.textContent = new Intl.DateTimeFormat('en-GB', {
        timeZone: zone.value, dateStyle: 'medium', timeStyle: 'long',
      }).format(instant);
    } catch (_) { out.textContent = '—'; }
  }

  function nowLocal() {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    dt.value = d.toISOString().slice(0, 16);
  }

  [dt, zone].forEach((el) => el.addEventListener('input', run));
  document.getElementById('tz-now').addEventListener('click', () => { nowLocal(); run(); });
  nowLocal();
  run();
})();
