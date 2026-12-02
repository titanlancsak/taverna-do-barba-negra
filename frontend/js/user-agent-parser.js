/* Parser de user agent (melhor esforço: navegadores/SO comuns). Client-side. */
(function () {
  const inp = document.getElementById('ua-input');
  if (!inp) return;
  const out = document.getElementById('ua-output');
  const statusEl = document.getElementById('ua-status');

  function parse(ua) {
    const r = { browser: '?', version: '?', engine: '?', os: '?' };
    if (/Firefox\//.test(ua) && !/Seamonkey/.test(ua)) r.engine = 'Gecko';
    else if (/AppleWebKit/.test(ua)) r.engine = /Edg|Chrome|Chromium|OPR/.test(ua) ? 'Blink' : 'WebKit';
    else if (/Trident/.test(ua)) r.engine = 'Trident';

    let m;
    if ((m = ua.match(/Edg(?:A|iOS)?\/([\d.]+)/))) { r.browser = 'Edge'; r.version = m[1]; }
    else if ((m = ua.match(/OPR\/([\d.]+)/))) { r.browser = 'Opera'; r.version = m[1]; }
    else if ((m = ua.match(/Firefox\/([\d.]+)/))) { r.browser = 'Firefox'; r.version = m[1]; }
    else if ((m = ua.match(/Chrome\/([\d.]+)/))) { r.browser = 'Chrome'; r.version = m[1]; }
    else if ((m = ua.match(/Version\/([\d.]+).*Safari/))) { r.browser = 'Safari'; r.version = m[1]; }
    else if (/MSIE|Trident/.test(ua)) { r.browser = 'Internet Explorer'; }

    if (/Windows NT 10/.test(ua)) r.os = 'Windows 10/11';
    else if (/Windows NT 6\.3/.test(ua)) r.os = 'Windows 8.1';
    else if (/Windows NT/.test(ua)) r.os = 'Windows';
    else if (/Android ([\d.]+)/.test(ua)) r.os = 'Android ' + RegExp.$1;
    else if (/(iPhone|iPad|iPod)/.test(ua)) r.os = 'iOS';
    else if (/Mac OS X/.test(ua)) r.os = 'macOS';
    else if (/CrOS/.test(ua)) r.os = 'ChromeOS';
    else if (/Linux/.test(ua)) r.os = 'Linux';
    return r;
  }

  function run() {
    const s = inp.value.trim();
    if (!s) { out.value = ''; return; }
    out.value = JSON.stringify(parse(s), null, 2);
  }

  inp.addEventListener('input', run);
  document.getElementById('ua-mine').addEventListener('click', () => { inp.value = navigator.userAgent; run(); });
  document.getElementById('ua-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  run();
})();
