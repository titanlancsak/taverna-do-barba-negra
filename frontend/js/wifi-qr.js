/* QR de Wi-Fi — gera um QR com as credenciais (padrão WIFI:). Client-side. */
(function () {
  const ssid = document.getElementById('wq-ssid');
  if (!ssid) return;
  const pass = document.getElementById('wq-pass');
  const auth = document.getElementById('wq-auth');
  const hidden = document.getElementById('wq-hidden');
  const img = document.getElementById('wq-image');
  const dl = document.getElementById('wq-download');
  const statusEl = document.getElementById('wq-status');

  function esc(s) { return String(s).replace(/([\\;,":])/g, '\\$1'); }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    if (!ssid.value) { img.removeAttribute('src'); img.style.display = 'none'; return; }
    const a = auth.value;
    let str = 'WIFI:T:' + a + ';S:' + esc(ssid.value) + ';';
    if (a !== 'nopass') str += 'P:' + esc(pass.value) + ';';
    if (hidden.checked) str += 'H:true;';
    str += ';';
    try {
      const qr = qrcode(0, 'M');
      qr.addData(str);
      qr.make();
      const url = qr.createDataURL(8, 16);
      img.src = url; img.style.display = 'block'; dl.href = url;
    } catch (_) {
      img.style.display = 'none';
      statusEl.className = 'tool-status error'; statusEl.textContent = '無効な入力です';
    }
  }

  [ssid, pass, auth, hidden].forEach((el) => el.addEventListener('input', run));
  run();
})();
