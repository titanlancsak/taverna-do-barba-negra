/* Conversor de algarismos romanos — inteiro ⇄ romano (1–3999). Client-side. */
(function () {
  const intEl = document.getElementById('rn-int');
  if (!intEl) return;

  const romEl = document.getElementById('rn-rom');
  const statusEl = document.getElementById('rn-status');

  const MAP = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];

  function toRoman(n) {
    let out = '';
    for (const [v, s] of MAP) { while (n >= v) { out += s; n -= v; } }
    return out;
  }

  function fromRoman(s) {
    const vals = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let total = 0, prev = 0;
    for (let i = s.length - 1; i >= 0; i--) {
      const v = vals[s[i]];
      if (v === undefined) return NaN;
      if (v < prev) total -= v; else { total += v; prev = v; }
    }
    return total;
  }

  function err(msg) { statusEl.className = 'tool-status error'; statusEl.textContent = msg; }
  function ok() { statusEl.className = 'tool-status'; statusEl.textContent = ''; }

  intEl.addEventListener('input', () => {
    ok();
    const n = parseInt(intEl.value, 10);
    if (!isFinite(n)) { romEl.value = ''; return; }
    if (n < 1 || n > 3999) { romEl.value = ''; err('1〜3999の範囲で入力してください'); return; }
    romEl.value = toRoman(n);
  });

  romEl.addEventListener('input', () => {
    ok();
    const s = romEl.value.trim().toUpperCase();
    romEl.value = s;
    if (!s) { intEl.value = ''; return; }
    const n = fromRoman(s);
    // Valida reconstruindo (rejeita formas inválidas como "IC").
    if (!isFinite(n) || n < 1 || n > 3999 || toRoman(n) !== s) { intEl.value = ''; err('無効なローマ数字です'); return; }
    intEl.value = String(n);
  });

  // Conversão inicial se já houver um inteiro no campo.
  if (intEl.value) intEl.dispatchEvent(new Event('input'));
})();
