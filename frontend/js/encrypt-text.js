/* Encriptar texto — AES-256-GCM com senha (PBKDF2). Saída Base64. Client-side. */
(function () {
  const input = document.getElementById('et-in');
  if (!input) return;
  const pass = document.getElementById('et-pass');
  const out = document.getElementById('et-out');
  const run = document.getElementById('et-run');
  const copy = document.getElementById('et-copy');
  const status = document.getElementById('et-status');

  function b64(bytes) { let s = ''; for (const b of bytes) s += String.fromCharCode(b); return btoa(s); }
  async function deriveKey(p, salt) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(p), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  }
  run.addEventListener('click', async () => {
    const text = input.value, p = pass.value;
    if (!text || !p) { status.textContent = ''; return; }
    status.textContent = '…';
    try {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveKey(p, salt);
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text)));
      const blob = new Uint8Array(28 + ct.length); blob.set(salt, 0); blob.set(iv, 16); blob.set(ct, 28);
      out.value = b64(blob); status.textContent = '';
    } catch (e) { status.textContent = '暗号化に失敗しました'; }
  });
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
})();
