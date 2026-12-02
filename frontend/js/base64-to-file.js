/* Base64 / data URI → arquivo para download. Client-side. */
(function () {
  const inp = document.getElementById('bf-input');
  if (!inp) return;

  const nameEl = document.getElementById('bf-name');
  const dl = document.getElementById('bf-download');
  const statusEl = document.getElementById('bf-status');

  function decode() {
    let raw = inp.value.trim();
    let mime = 'application/octet-stream';
    const m = raw.match(/^data:([^;,]+)?[^,]*,(.*)$/s);
    if (m) { if (m[1]) mime = m[1]; raw = m[2]; }
    raw = raw.replace(/\s+/g, '');
    const bin = atob(raw); // lança se inválido
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  dl.addEventListener('click', () => {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    if (!inp.value.trim()) return;
    let blob;
    try { blob = decode(); }
    catch (_) { statusEl.className = 'tool-status error'; statusEl.textContent = '無効なBase64です'; return; }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nameEl.value.trim() || 'file.bin';
    a.click();
    URL.revokeObjectURL(url);
  });
})();
