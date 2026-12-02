/* Calculadora de idade — a partir da data de nascimento. Client-side. */
(function () {
  const birth = document.getElementById('ag-birth');
  if (!birth) return;
  const yEl = document.getElementById('ag-years');
  const mEl = document.getElementById('ag-months');
  const dEl = document.getElementById('ag-days');
  const tEl = document.getElementById('ag-total');

  function run() {
    if (!birth.value) { [yEl, mEl, dEl, tEl].forEach((e) => { e.textContent = '—'; }); return; }
    const bd = new Date(birth.value + 'T00:00:00');
    const now = new Date();
    if (isNaN(bd) || bd > now) { [yEl, mEl, dEl, tEl].forEach((e) => { e.textContent = '—'; }); return; }
    let y = now.getFullYear() - bd.getFullYear();
    let m = now.getMonth() - bd.getMonth();
    let d = now.getDate() - bd.getDate();
    if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    yEl.textContent = String(y);
    mEl.textContent = String(m);
    dEl.textContent = String(d);
    tEl.textContent = String(Math.floor((now - bd) / 86400000));
  }

  birth.addEventListener('input', run);
  run();
})();
