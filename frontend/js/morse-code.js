/* Código Morse — texto ⇄ morse. Client-side. */
(function () {
  const inp = document.getElementById('mo-input');
  if (!inp) return;
  const out = document.getElementById('mo-output');
  const statusEl = document.getElementById('mo-status');

  const MAP = {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---',
    K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-',
    U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
    0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.',
    '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--', '/': '-..-.', '(': '-.--.',
    ')': '-.--.-', '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-', '+': '.-.-.', '-': '-....-',
    _: '..--.-', '"': '.-..-.', '@': '.--.-.',
  };
  const REV = {}; Object.keys(MAP).forEach((k) => { REV[MAP[k]] = k; });

  function clearStatus() { statusEl.className = 'tool-status'; statusEl.textContent = ''; }

  document.getElementById('mo-encode').addEventListener('click', () => {
    clearStatus();
    out.value = inp.value.toUpperCase().split('').map((c) => (c === ' ' ? '/' : (MAP[c] || ''))).filter((x) => x !== '').join(' ');
  });
  document.getElementById('mo-decode').addEventListener('click', () => {
    clearStatus();
    out.value = inp.value.trim().split(/\s+/).map((t) => (t === '/' ? ' ' : (REV[t] || ''))).join('');
  });
  document.getElementById('mo-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('mo-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; clearStatus(); });
})();
