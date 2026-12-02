/* Conversor de IPv4 — decimal, binário e hex. Client-side, ao vivo. */
(function () {
  const ip = document.getElementById('ip-input');
  if (!ip) return;
  const dec = document.getElementById('ip-dec');
  const bin = document.getElementById('ip-bin');
  const hex = document.getElementById('ip-hex');
  const statusEl = document.getElementById('ip-status');

  function parseIp(s) {
    const p = s.trim().split('.');
    if (p.length !== 4) return null;
    const n = p.map((x) => (/^\d+$/.test(x) ? Number(x) : NaN));
    if (n.some((x) => !Number.isInteger(x) || x < 0 || x > 255)) return null;
    return n;
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const octs = parseIp(ip.value);
    if (!octs) {
      dec.value = bin.value = hex.value = '';
      if (ip.value.trim()) { statusEl.className = 'tool-status error'; statusEl.textContent = '無効なIPアドレスです'; }
      return;
    }
    const num = octs.reduce((a, o) => a * 256 + o, 0);
    dec.value = String(num >>> 0);
    bin.value = octs.map((o) => o.toString(2).padStart(8, '0')).join('.');
    hex.value = '0x' + octs.map((o) => o.toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  ip.addEventListener('input', run);
  run();
})();
