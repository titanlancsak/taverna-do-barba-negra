/* Password generator — 100% client-side, usa crypto.getRandomValues. */
(function () {
  const form = document.getElementById('pw-form');
  if (!form) return;

  const lenInput = document.getElementById('pw-length');
  const lenVal = document.getElementById('pw-length-val');
  const result = document.getElementById('pw-result');
  const output = document.getElementById('pw-output');
  const copyBtn = document.getElementById('pw-copy');
  const status = document.getElementById('status-message');

  const SETS = {
    'pw-upper': 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    'pw-lower': 'abcdefghijklmnopqrstuvwxyz',
    'pw-digits': '0123456789',
    'pw-symbols': '!@#$%^&*()-_=+[]{};:,.?/',
  };

  lenInput.addEventListener('input', () => { lenVal.textContent = lenInput.value; });

  // Seleção uniforme sem viés de módulo.
  function randIndex(max) {
    const limit = Math.floor(0xffffffff / max) * max;
    const buf = new Uint32Array(1);
    let x;
    do { crypto.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % max;
  }

  function generate() {
    let pool = '';
    for (const id of Object.keys(SETS)) {
      if (document.getElementById(id).checked) pool += SETS[id];
    }
    if (!pool) {
      status.textContent = '少なくとも1種類を選んでください。';
      result.hidden = true;
      return;
    }
    const len = Number(lenInput.value);
    let pw = '';
    for (let i = 0; i < len; i++) pw += pool[randIndex(pool.length)];
    output.value = pw;
    result.hidden = false;
    status.textContent = '';
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); generate(); });

  copyBtn.addEventListener('click', () => {
    if (!output.value) return;
    navigator.clipboard.writeText(output.value).then(() => {
      status.textContent = 'コピーしました';
      setTimeout(() => { status.textContent = ''; }, 1500);
    });
  });

  generate();
})();
