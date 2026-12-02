/* Verificador de número primo + fatoração. Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('pr-input');
  if (!inp) return;
  const primeEl = document.getElementById('pr-prime');
  const factEl = document.getElementById('pr-factors');

  function isPrime(n) {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    if (n % 3 === 0) return n === 3;
    for (let i = 5; i * i <= n; i += 6) if (n % i === 0 || n % (i + 2) === 0) return false;
    return true;
  }
  function factorize(n) {
    const f = []; let d = 2;
    while (d * d <= n) { while (n % d === 0) { f.push(d); n /= d; } d++; }
    if (n > 1) f.push(n);
    return f;
  }

  function run() {
    const n = parseInt(inp.value, 10);
    if (!Number.isInteger(n) || n < 1 || n > 9e15) { primeEl.textContent = '—'; primeEl.className = 'kv-val'; factEl.textContent = ''; return; }
    const p = isPrime(n);
    primeEl.textContent = p ? '✓' : '✗';
    primeEl.className = 'kv-val ' + (p ? 'cc-ok' : 'cc-bad');
    factEl.textContent = n < 2 ? String(n) : factorize(n).join(' × ');
  }
  inp.addEventListener('input', run);
  run();
})();
