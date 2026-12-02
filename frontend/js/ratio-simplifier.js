/* Simplificador de razão a:b. Client-side, ao vivo. */
(function () {
  const aEl = document.getElementById('rs-a');
  if (!aEl) return;
  const bEl = document.getElementById('rs-b');
  const ratioEl = document.getElementById('rs-ratio');
  const decEl = document.getElementById('rs-dec');

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }

  function run() {
    let a = parseFloat(aEl.value), b = parseFloat(bEl.value);
    if (!isFinite(a) || !isFinite(b) || b === 0) { ratioEl.textContent = '—'; decEl.textContent = ''; return; }
    // leva a inteiros se houver decimais
    const dec = Math.max((String(a).split('.')[1] || '').length, (String(b).split('.')[1] || '').length);
    const f = Math.pow(10, dec);
    let ai = Math.round(a * f), bi = Math.round(b * f);
    const g = gcd(Math.abs(ai), Math.abs(bi)) || 1;
    ratioEl.textContent = (ai / g) + ' : ' + (bi / g);
    decEl.textContent = (Math.round((a / b) * 1e6) / 1e6).toString();
  }

  [aEl, bEl].forEach((el) => el.addEventListener('input', run));
  run();
})();
