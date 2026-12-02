/* Conversor de base numérica (BIN/OCT/DEC/HEX) — BigInt, client-side. */
(function () {
  const fields = [...document.querySelectorAll('#nb-dec, #nb-bin, #nb-oct, #nb-hex')];
  if (!fields.length) return;

  const statusEl = document.getElementById('nb-status');
  const valid = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^\d+$/, 16: /^[0-9a-fA-F]+$/ };

  function parseBig(str, base) {
    const B = BigInt(base);
    let v = 0n;
    for (const ch of str) v = v * B + BigInt(parseInt(ch, base));
    return v;
  }

  function update(src) {
    statusEl.className = 'tool-status';
    statusEl.textContent = '';
    const raw = src.value.trim();
    if (raw === '') { fields.forEach((f) => { if (f !== src) f.value = ''; }); return; }

    const base = Number(src.dataset.base);
    if (!valid[base].test(raw)) {
      statusEl.className = 'tool-status error';
      statusEl.textContent = '無効な数値です';
      return;
    }
    const v = parseBig(raw, base);
    fields.forEach((f) => {
      if (f === src) return;
      f.value = v.toString(Number(f.dataset.base));
    });
  }

  fields.forEach((f) => f.addEventListener('input', () => update(f)));
  document.getElementById('nb-clear').addEventListener('click', () => {
    fields.forEach((f) => { f.value = ''; });
    statusEl.className = 'tool-status';
    statusEl.textContent = '';
  });
})();
