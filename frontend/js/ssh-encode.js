/* Helpers de codificação de chaves: PEM (DER) e formato OpenSSH (público/privado).
   window.KEYENC. Sem dependências. */
(function () {
  function b64(bytes) { let s = ''; for (const b of bytes) s += String.fromCharCode(b); return btoa(s); }
  function b64urlToBytes(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const bin = atob(s); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return a; }
  function cat(arrs) { let n = 0; arrs.forEach((a) => n += a.length); const out = new Uint8Array(n); let o = 0; arrs.forEach((a) => { out.set(a, o); o += a.length; }); return out; }
  const enc = (s) => new TextEncoder().encode(s);
  function sshStr(bytes) { const out = new Uint8Array(4 + bytes.length); new DataView(out.buffer).setUint32(0, bytes.length); out.set(bytes, 4); return out; }
  function mpint(bytes) { let i = 0; while (i < bytes.length - 1 && bytes[i] === 0) i++; bytes = bytes.slice(i); if (bytes[0] & 0x80) bytes = cat([new Uint8Array([0]), bytes]); return bytes; }
  function u32(n) { const a = new Uint8Array(4); new DataView(a.buffer).setUint32(0, n >>> 0); return a; }

  function derToPem(der, label) {
    const b = b64(der); let out = '-----BEGIN ' + label + '-----\n';
    for (let i = 0; i < b.length; i += 64) out += b.slice(i, i + 64) + '\n';
    return out + '-----END ' + label + '-----';
  }
  function ed25519Public(pub32, comment) {
    const blob = cat([sshStr(enc('ssh-ed25519')), sshStr(pub32)]);
    return 'ssh-ed25519 ' + b64(blob) + (comment ? ' ' + comment : '');
  }
  function ed25519Private(pub32, seed32, comment) {
    const cmt = enc(comment || '');
    const pubBlob = cat([sshStr(enc('ssh-ed25519')), sshStr(pub32)]);
    const check = crypto.getRandomValues(new Uint32Array(1))[0];
    let priv = cat([u32(check), u32(check), sshStr(enc('ssh-ed25519')), sshStr(pub32), sshStr(cat([seed32, pub32])), sshStr(cmt)]);
    let pad = 1; while (priv.length % 8 !== 0) { priv = cat([priv, new Uint8Array([pad++])]); }
    const whole = cat([
      enc('openssh-key-v1\0'),
      sshStr(enc('none')), sshStr(enc('none')), sshStr(new Uint8Array(0)),
      u32(1), sshStr(pubBlob), sshStr(priv),
    ]);
    const b = b64(whole); let out = '-----BEGIN OPENSSH PRIVATE KEY-----\n';
    for (let i = 0; i < b.length; i += 70) out += b.slice(i, i + 70) + '\n';
    return out + '-----END OPENSSH PRIVATE KEY-----';
  }
  function rsaPublicFromJwk(jwk, comment) {
    const e = mpint(b64urlToBytes(jwk.e)), n = mpint(b64urlToBytes(jwk.n));
    const blob = cat([sshStr(enc('ssh-rsa')), sshStr(e), sshStr(n)]);
    return 'ssh-rsa ' + b64(blob) + (comment ? ' ' + comment : '');
  }
  function ecdsaP256PublicFromJwk(jwk, comment) {
    const x = b64urlToBytes(jwk.x), y = b64urlToBytes(jwk.y);
    const point = cat([new Uint8Array([4]), x, y]);
    const blob = cat([sshStr(enc('ecdsa-sha2-nistp256')), sshStr(enc('nistp256')), sshStr(point)]);
    return 'ecdsa-sha2-nistp256 ' + b64(blob) + (comment ? ' ' + comment : '');
  }

  window.KEYENC = { derToPem, ed25519Public, ed25519Private, rsaPublicFromJwk, ecdsaP256PublicFromJwk, b64urlToBytes };
})();
