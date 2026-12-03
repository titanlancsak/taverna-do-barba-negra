/* Decriptar texto — abre Base64 cifrado com Encrypt Text. Client-side. */
(function () {
  const input = document.getElementById('dt-in');
  if (!input) return;
  const pass = document.getElementById('dt-pass');
  const out = document.getElementById('dt-out');
  const run = document.getElementById('dt-run');
  const copy = document.getElementById('dt-copy');
  const status = document.getElementById('dt-status');

  function unb64(str) { const s = atob(str.trim()); const a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
  async function deriveKey(p, salt) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(p), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  }
  run.addEventListener('click', async () => {
    const data = input.value, p = pass.value;
    if (!data || !p) return;
    status.textContent = '…';
    try {
      const blob = unb64(data);
      const salt = blob.slice(0, 16), iv = blob.slice(16, 28), ct = blob.slice(28);
      const key = await deriveKey(p, salt);
      const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
      out.value = new TextDecoder().decode(pt); status.textContent = '';
    } catch (e) { out.value = ''; status.textContent = '復号に失敗しました（パスワードを確認）'; }
  });
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
})();
