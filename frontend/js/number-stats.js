/* Estatística de uma lista de números. Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('ns-input');
  if (!inp) return;
  const els = {
    count: document.getElementById('ns-count'),
    sum: document.getElementById('ns-sum'),
    avg: document.getElementById('ns-avg'),
    min: document.getElementById('ns-min'),
    max: document.getElementById('ns-max'),
    median: document.getElementById('ns-median'),
  };

  const fmt = (n) => (Number.isInteger(n) ? String(n) : (Math.round(n * 1e6) / 1e6).toString());

  function run() {
    const nums = inp.value.split(/[\s,;]+/).filter((x) => x !== '').map(Number).filter((n) => Number.isFinite(n));
    if (!nums.length) { Object.values(els).forEach((e) => { e.textContent = '—'; }); return; }
    const sorted = [...nums].sort((x, y) => x - y);
    const sum = nums.reduce((x, y) => x + y, 0);
    const n = sorted.length;
    const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    els.count.textContent = String(n);
    els.sum.textContent = fmt(sum);
    els.avg.textContent = fmt(sum / n);
    els.min.textContent = fmt(sorted[0]);
    els.max.textContent = fmt(sorted[n - 1]);
    els.median.textContent = fmt(median);
  }

  inp.addEventListener('input', run);
  run();
})();
