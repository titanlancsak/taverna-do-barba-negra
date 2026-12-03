/* Key pair generator — Ed25519 / RSA / ECDSA como PEM, JWK e OpenSSH. Web Crypto. */
(function () {
  const algEl = document.getElementById('kp-alg');
  if (!algEl) return;
  const gen = document.getElementById('kp-gen');
  const pub = document.getElementById('kp-pub');
  const priv = document.getElementById('kp-priv');
  const ssh = document.getElementById('kp-ssh');
  const jwk = document.getElementById('kp-jwk');
  const status = document.getElementById('kp-status');

  function algParams(a) {
    if (a === 'Ed25519') return { name: 'Ed25519' };
    if (a === 'ECDSA') return { name: 'ECDSA', namedCurve: 'P-256' };
    return { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' };
  }
  gen.addEventListener('click', async () => {
    const a = algEl.value;
    status.textContent = '…'; gen.classList.add('is-busy');
    try {
      const usages = a === 'ECDSA' || a === 'Ed25519' ? ['sign', 'verify'] : ['sign', 'verify'];
      const kp = await crypto.subtle.generateKey(algParams(a), true, usages);
      const spki = new Uint8Array(await crypto.subtle.exportKey('spki', kp.publicKey));
      const pkcs8 = new Uint8Array(await crypto.subtle.exportKey('pkcs8', kp.privateKey));
      pub.value = KEYENC.derToPem(spki, 'PUBLIC KEY');
      priv.value = KEYENC.derToPem(pkcs8, 'PRIVATE KEY');
      const jpub = await crypto.subtle.exportKey('jwk', kp.publicKey);
      const jpriv = await crypto.subtle.exportKey('jwk', kp.privateKey);
      jwk.value = JSON.stringify({ publicKey: jpub, privateKey: jpriv }, null, 2);
      if (a === 'Ed25519') { const raw = new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey)); ssh.value = KEYENC.ed25519Public(raw, 'blackbeard'); }
      else if (a === 'ECDSA') { ssh.value = KEYENC.ecdsaP256PublicFromJwk(jpub, 'blackbeard'); }
      else { ssh.value = KEYENC.rsaPublicFromJwk(jpub, 'blackbeard'); }
      status.textContent = '';
    } catch (e) { status.textContent = '生成に失敗しました'; }
    gen.classList.remove('is-busy');
  });
  document.querySelectorAll('.kp-copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = document.getElementById(btn.getAttribute('data-target'));
      navigator.clipboard.writeText((t && t.value) || '').then(() => { status.textContent = 'コピーしました'; });
    });
  });
})();
