/* Conversor de timestamp Unix <-> data — client-side. */
(function () {
  const unixIn = document.getElementById('ts-unix');
  if (!unixIn) return;

  const dateOut = document.getElementById('ts-date-out');
  const dateIn = document.getElementById('ts-date');
  const unixOut = document.getElementById('ts-unix-out');

  function pad(n) { return String(n).padStart(2, '0'); }

  document.getElementById('ts-to-date').addEventListener('click', () => {
    const sec = Number(unixIn.value);
    if (!unixIn.value || Number.isNaN(sec)) { dateOut.value = ''; return; }
    const d = new Date(sec * 1000);
    dateOut.value = d.toLocaleString() + '  (UTC: ' + d.toUTCString() + ')';
  });

  document.getElementById('ts-now').addEventListener('click', () => {
    const now = Math.floor(Date.now() / 1000);
    unixIn.value = now;
    document.getElementById('ts-to-date').click();
  });

  document.getElementById('ts-to-unix').addEventListener('click', () => {
    if (!dateIn.value) { unixOut.value = ''; return; }
    const d = new Date(dateIn.value);
    if (Number.isNaN(d.getTime())) { unixOut.value = ''; return; }
    unixOut.value = Math.floor(d.getTime() / 1000);
  });

  // Preenche o campo de data com "agora" como ponto de partida.
  const n = new Date();
  dateIn.value = `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}T${pad(n.getHours())}:${pad(n.getMinutes())}`;
})();
