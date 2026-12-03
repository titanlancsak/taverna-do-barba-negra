/* JWT generator / signer — HS256/384/512, RS256, PS256, ES256, EdDSA. Client-side. */
(function () {
  const algEl = document.getElementById('jg-alg');
  if (!algEl) return;
  const keyEl = document.getElementById('jg-key');
  const payloadEl = document.getElementById('jg-payload');
  const out = document.getElementById('jg-out');
  const run = document.getElementById('jg-run');
  const copy = document.getElementById('jg-copy');
  const status = document.getElementById('jg-status');

  const enc = (s) => new TextEncoder().encode(s);
  function b64urlBytes(bytes) { let s = ''; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function b64urlStr(str) { return b64urlBytes(enc(str)); }
  function pemToDer(pem) { const b = pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, ''); const s = atob(b); const a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }

  async function signWith(alg, keyText, data) {
    if (alg.startsWith('HS')) {
      const hash = 'SHA-' + alg.slice(2);
      const key = await crypto.subtle.importKey('raw', enc(keyText), { name: 'HMAC', hash }, false, ['sign']);
      return new Uint8Array(await crypto.subtle.sign('HMAC', key, data));
    }
    const der = pemToDer(keyText);
    if (alg === 'RS256') {
      const key = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
      return new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, data));
    }
    if (alg === 'PS256') {
      const key = await crypto.subtle.importKey('pkcs8', der, { name: 'RSA-PSS', hash: 'SHA-256' }, false, ['sign']);
      return new Uint8Array(await crypto.subtle.sign({ name: 'RSA-PSS', saltLength: 32 }, key, data));
    }
    if (alg === 'ES256') {
      const key = await crypto.subtle.importKey('pkcs8', der, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
      return new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, data));
    }
    if (alg === 'EdDSA') {
      const key = await crypto.subtle.importKey('pkcs8', der, { name: 'Ed25519' }, false, ['sign']);
      return new Uint8Array(await crypto.subtle.sign('Ed25519', key, data));
    }
    throw new Error('alg');
  }
  run.addEventListener('click', async () => {
    const alg = algEl.value;
    let payloadObj;
    try { payloadObj = JSON.parse(payloadEl.value || '{}'); } catch (e) { status.textContent = 'ペイロードが不正なJSONです'; return; }
    status.textContent = '…';
    try {
      const header = { alg, typ: 'JWT' };
      const signingInput = b64urlStr(JSON.stringify(header)) + '.' + b64urlStr(JSON.stringify(payloadObj));
      const sig = await signWith(alg, keyEl.value || '', enc(signingInput));
      out.value = signingInput + '.' + b64urlBytes(sig);
      status.textContent = '';
    } catch (e) { out.value = ''; status.textContent = '署名に失敗しました（鍵を確認）'; }
  });
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
})();
