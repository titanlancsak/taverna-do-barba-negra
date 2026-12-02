/* Validador de número de cartão (Luhn) + bandeira. Formato apenas. */
(function () {
  const inp = document.getElementById('cc-input');
  if (!inp) return;
  const luhnEl = document.getElementById('cc-luhn');
  const brandEl = document.getElementById('cc-brand');

  function luhn(num) {
    let s = 0, alt = false;
    for (let i = num.length - 1; i >= 0; i--) {
      let d = +num[i];
      if (alt) { d *= 2; if (d > 9) d -= 9; }
      s += d; alt = !alt;
    }
    return s % 10 === 0;
  }

  function brand(n) {
    if (/^4/.test(n)) return 'Visa';
    if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(n)) return 'Mastercard';
    if (/^3[47]/.test(n)) return 'American Express';
    if (/^6(011|5)/.test(n)) return 'Discover';
    if (/^35/.test(n)) return 'JCB';
    if (/^3(0[0-5]|[68])/.test(n)) return 'Diners Club';
    return '不明';
  }

  function run() {
    const n = inp.value.replace(/\D/g, '');
    if (!n) { luhnEl.textContent = '—'; luhnEl.className = 'kv-val'; brandEl.textContent = '—'; return; }
    const ok = n.length >= 12 && luhn(n);
    luhnEl.textContent = ok ? '✓' : '✗';
    luhnEl.className = 'kv-val ' + (ok ? 'cc-ok' : 'cc-bad');
    brandEl.textContent = brand(n);
  }

  inp.addEventListener('input', run);
  run();
})();
