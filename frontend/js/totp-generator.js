/* 2FA/TOTP — códigos ao vivo de um secret ou otpauth://, + QR de setup. */
(function () {
  const secretEl = document.getElementById('totp-secret');
  if (!secretEl) return;
  const label = document.getElementById('totp-label');
  const issuer = document.getElementById('totp-issuer');
  const codeEl = document.getElementById('totp-code');
  const ring = document.getElementById('totp-seconds');
  const status = document.getElementById('totp-status');
  const qrImg = document.getElementById('totp-qr');

  function b32decode(s) {
    s = (s || '').replace(/=+$/, '').toUpperCase().replace(/\s/g, '');
    const AL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    let bits = 0, val = 0; const out = [];
    for (const c of s) { const i = AL.indexOf(c); if (i < 0) continue; val = (val << 5) | i; bits += 5; if (bits >= 8) { out.push((val >>> (bits - 8)) & 0xff); bits -= 8; } }
    return new Uint8Array(out);
  }
  function parseInput(raw) {
    raw = (raw || '').trim();
    if (raw.toLowerCase().startsWith('otpauth://')) {
      try { const u = new URL(raw); return { secret: u.searchParams.get('secret') || '', label: decodeURIComponent((u.pathname || '').replace(/^\/+/, '')), issuer: u.searchParams.get('issuer') || '' }; } catch (e) { return { secret: raw }; }
    }
    return { secret: raw };
  }
  async function totp(secretBytes, t) {
    const counter = Math.floor(t / 1000 / 30);
    const buf = new ArrayBuffer(8); const dv = new DataView(buf);
    dv.setUint32(0, 0); dv.setUint32(4, counter);
    const key = await crypto.subtle.importKey('raw', secretBytes, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
    const h = new Uint8Array(await crypto.subtle.sign('HMAC', key, buf));
    const off = h[19] & 0xf;
    const code = ((h[off] & 0x7f) << 24) | ((h[off + 1] & 0xff) << 16) | ((h[off + 2] & 0xff) << 8) | (h[off + 3] & 0xff);
    return (code % 1000000).toString().padStart(6, '0');
  }
  function buildOtpauth(secret, lbl, iss) {
    const path = encodeURIComponent((iss ? iss + ':' : '') + (lbl || 'account'));
    let q = 'secret=' + encodeURIComponent(secret);
    if (iss) q += '&issuer=' + encodeURIComponent(iss);
    return 'otpauth://totp/' + path + '?' + q;
  }
  function renderQr(uri) {
    if (typeof qrcode === 'undefined') return;
    try { const q = qrcode(0, 'M'); q.addData(uri); q.make(); qrImg.src = q.createDataURL(5, 8); qrImg.hidden = false; } catch (e) { qrImg.hidden = true; }
  }
  let timer = null;
  async function tick() {
    const p = parseInput(secretEl.value);
    const sb = b32decode(p.secret);
    if (!sb.length) { codeEl.textContent = '——————'; ring.textContent = ''; qrImg.hidden = true; return; }
    try {
      const now = Date.now();
      codeEl.textContent = await totp(sb, now);
      const rem = 30 - Math.floor((now / 1000) % 30);
      ring.textContent = rem + 's';
      status.textContent = '';
      const lbl = label.value || p.label || '';
      const iss = issuer.value || p.issuer || '';
      renderQr(buildOtpauth(p.secret.replace(/\s/g, '').toUpperCase(), lbl, iss));
    } catch (e) { codeEl.textContent = '——————'; status.textContent = '無効なシークレットです'; }
  }
  const copyBtn = document.getElementById('totp-copy');
  if (copyBtn) copyBtn.addEventListener('click', () => {
    const code = (codeEl.textContent || '').replace(/[^0-9]/g, '');
    if (code) navigator.clipboard.writeText(code).then(() => { status.textContent = 'コピーしました'; });
  });
  [secretEl, label, issuer].forEach((e) => e.addEventListener('input', tick));
  if (timer) clearInterval(timer);
  timer = setInterval(tick, 1000);
  tick();
})();
