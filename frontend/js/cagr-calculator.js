/* CAGR — taxa de crescimento anual composta. Client-side, ao vivo. */
(function () {
  const begin = document.getElementById('cg-begin');
  if (!begin) return;
  const end = document.getElementById('cg-end');
  const years = document.getElementById('cg-years');
  const out = document.getElementById('cg-cagr');

  function run() {
    const b = parseFloat(begin.value), e = parseFloat(end.value), y = parseFloat(years.value);
    if (!(b > 0) || !(e > 0) || !(y > 0)) { out.textContent = '—'; return; }
    const cagr = (Math.pow(e / b, 1 / y) - 1) * 100;
    out.textContent = (Math.round(cagr * 100) / 100) + ' %';
  }
  [begin, end, years].forEach((el) => el.addEventListener('input', run));
  run();
})();
